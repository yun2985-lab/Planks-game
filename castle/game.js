var Cd=0,nu=1,Pd=2;var to=1,Id=2,ca=3,Ki=0,Jn=1,un=2,yi=0,ha=1,iu=2,su=3,ru=4,nn=5;var _r=100,Ld=101,Dd=102,Fd=103,ql=104,Bn=200,Ie=201,Nd=202,zd=203,ua=204,Kn=205,Ud=206,kd=207,Od=208,Bd=209,Hd=210,Vd=211,Gd=212,Wd=213,qd=214,xl=0,vl=1,yl=2,ta=3,_l=4,Ml=5,mr=6,bl=7,au=0,Xd=1,$d=2,_i=0,ou=1,lu=2,cu=3,hu=4,uu=5,fu=6,du=7;var pu=300,Ss=301,Ws=302,eo=303,no=304,Xi=1e3,ei=1001,wl=1002,Ye=1003,Xl=1004;var mu=1005;var Pe=1006,Yd=1007;var Qn=1008;var ci=1009,gu=1010,xu=1011,fa=1012,$l=1013,hi=1014,Mi=1015,Pn=1016,Yl=1017,Zl=1018,Mr=1020,vu=35902,yu=35899,_u=1021,Mu=1022,sn=1023,$i=1026,Qi=1027,bu=1028,Jl=1029,jn=1030,Kl=1031;var Ql=1033,io=33776,so=33777,ro=33778,ao=33779,jl=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,oo=37490,lc=37491,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,vc=37817,yc=37818,_c=37819,Mc=37820,bc=37821,wc=36492,Sc=36494,Ec=36495,Tc=36283,Ac=36284,lo=36285,Rc=36286;var Ua=2300,Sl=2301,ml=2302,Zh=2303,Jh=2400,Kh=2401,Qh=2402;var Zd=3200;var wu=0,Jd=1,Es="",Yn="srgb",gr="srgb-linear",ka="linear",Re="srgb";var gl=7680;var Kd=519,Qd=512,jd=513,tp=514,Su=515,ep=516,np=517,Eu=518,Tu=519,ip=35044,bi=35048;var co="300 es",vi=2e3,Oa=2001;function Bm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=Ba("canvas");return i.style.display="block",i}var id={},ea=null;function Au(...i){let t="THREE."+i.shift();ea?ea("log",t,...i):console.log(t,...i)}function rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=rp(i);let t="THREE."+i.shift();if(ea)ea("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=rp(i);let t="THREE."+i.shift();if(ea)ea("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qi(...i){let t=i.join(" ");t in id||(id[t]=!0,Zt(...i))}function ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var op={[xl]:xl,[yl]:mr,[_l]:_l,[ta]:Ml,[vl]:vl,[mr]:yl,[bl]:bl,[Ml]:ta},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Th=Math.PI/180,El=180/Math.PI;function ho(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Gm(i,t){return(i%t+t)%t}function Ah(i,t,e){return(1-e)*i+e*t}function Cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||o!==u||c!==m||h!==g){let f=o*u+c*m+h*g+d*x;f<0&&(u=-u,m=-m,g=-g,x=-x,f=-f);let p=1-l;if(f<.9995){let _=Math.acos(f),w=Math.sin(_);p=Math.sin(p*_)/w,l=Math.sin(l*_)/w,o=o*p+u*l,c=c*p+m*l,h=h*p+g*l,d=d*p+x*l}else{o=o*p+u*l,c=c*p+m*l,h=h*p+g*l,d=d*p+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=_,c*=_,h*=_,d*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=l*g+h*d+o*m-c*u,t[e+1]=o*g+h*u+c*d-l*m,t[e+2]=c*g+h*m+l*u-o*d,t[e+3]=h*g-l*d-o*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),u=o(n/2),m=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>d){let m=2*Math.sqrt(1+n-l-d);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>d){let m=2*Math.sqrt(1+l-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+d-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new j,sd=new Zn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],x=s[0],f=s[3],p=s[6],_=s[1],w=s[4],y=s[7],E=s[2],S=s[5],v=s[8];return r[0]=a*x+l*_+o*E,r[3]=a*f+l*w+o*S,r[6]=a*p+l*y+o*v,r[1]=c*x+h*_+d*E,r[4]=c*f+h*w+d*S,r[7]=c*p+h*y+d*v,r[2]=u*x+m*_+g*E,r[5]=u*f+m*w+g*S,r[8]=u*p+m*y+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,m=c*r-a*o,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=m*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Qt,rd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var xe=Xm();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Br===void 0&&(Br=Ba("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ho(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ph(s[a].image)):r.push(Ph(s[a]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Ym=0,Ih=new j,Cn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=Pe,a=Qn,l=sn,o=ci,c=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ho(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=pu;Cn.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],m=o[5],g=o[9],x=o[2],f=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(m+1)/2,E=(p+1)/2,S=(h+u)/4,v=(d+x)/4,b=(g+f)/4;return w>y&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,d,u,m,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,d,u,m,g,x,f)}set(t,e,n,s,r,a,l,o,c,h,d,u,m,g,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),a=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,g=l*h,x=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=m+g*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=g+m*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,m=o*d,g=c*h,x=c*d;e[0]=u+x*l,e[4]=g*l-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=m*l-g,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,m=o*d,g=c*h,x=c*d;e[0]=u-x*l,e[4]=-a*d,e[8]=g+m*l,e[1]=m+g*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,m=a*d,g=l*h,x=l*d;e[0]=o*h,e[4]=g*c-m,e[8]=u*c+x,e[1]=o*d,e[5]=x*c+u,e[9]=m*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,m=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=x-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*o,m=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=l*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),zs.crossVectors(n,ri),zs.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),zs.crossVectors(n,ri)),zs.normalize(),Wo.crossVectors(ri,zs),s[0]=zs.x,s[4]=Wo.x,s[8]=ri.x,s[1]=zs.y,s[5]=Wo.y,s[9]=ri.y,s[2]=zs.z,s[6]=Wo.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],x=n[6],f=n[10],p=n[14],_=n[3],w=n[7],y=n[11],E=n[15],S=s[0],v=s[4],b=s[8],P=s[12],T=s[1],I=s[5],L=s[9],D=s[13],H=s[2],q=s[6],Z=s[10],J=s[14],lt=s[3],U=s[7],R=s[11],N=s[15];return r[0]=a*S+l*T+o*H+c*lt,r[4]=a*v+l*I+o*q+c*U,r[8]=a*b+l*L+o*Z+c*R,r[12]=a*P+l*D+o*J+c*N,r[1]=h*S+d*T+u*H+m*lt,r[5]=h*v+d*I+u*q+m*U,r[9]=h*b+d*L+u*Z+m*R,r[13]=h*P+d*D+u*J+m*N,r[2]=g*S+x*T+f*H+p*lt,r[6]=g*v+x*I+f*q+p*U,r[10]=g*b+x*L+f*Z+p*R,r[14]=g*P+x*D+f*J+p*N,r[3]=_*S+w*T+y*H+E*lt,r[7]=_*v+w*I+y*q+E*U,r[11]=_*b+w*L+y*Z+E*R,r[15]=_*P+w*D+y*J+E*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],x=t[7],f=t[11],p=t[15],_=o*m-c*u,w=l*m-c*d,y=l*u-o*d,E=a*m-c*h,S=a*u-o*h,v=a*d-l*h;return e*(x*_-f*w+p*y)-n*(g*_-f*E+p*S)+s*(g*w-x*E+p*v)-r*(g*y-x*S+f*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],x=t[13],f=t[14],p=t[15],_=e*l-n*a,w=e*o-s*a,y=e*c-r*a,E=n*o-s*l,S=n*c-r*l,v=s*c-r*o,b=h*x-d*g,P=h*f-u*g,T=h*p-m*g,I=d*f-u*x,L=d*p-m*x,D=u*p-m*f,H=_*D-w*L+y*I+E*T-S*P+v*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return t[0]=(l*D-o*L+c*I)*q,t[1]=(s*L-n*D-r*I)*q,t[2]=(x*v-f*S+p*E)*q,t[3]=(u*S-d*v-m*E)*q,t[4]=(o*T-a*D-c*P)*q,t[5]=(e*D-s*T+r*P)*q,t[6]=(f*y-g*v-p*w)*q,t[7]=(h*v-u*y+m*w)*q,t[8]=(a*L-l*T+c*b)*q,t[9]=(n*T-e*L-r*b)*q,t[10]=(g*S-x*y+p*_)*q,t[11]=(d*y-h*S-m*_)*q,t[12]=(l*P-a*I-o*b)*q,t[13]=(e*I-n*P+s*b)*q,t[14]=(x*w-g*E-f*_)*q,t[15]=(h*E-d*w+u*_)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,m=r*h,g=r*d,x=a*h,f=a*d,p=l*d,_=o*c,w=o*h,y=o*d,E=n.x,S=n.y,v=n.z;return s[0]=(1-(x+p))*E,s[1]=(m+y)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(m-y)*S,s[5]=(1-(u+p))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(f-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hr.set(s[0],s[1],s[2]).length(),l=Hr.set(s[4],s[5],s[6]).length(),o=Hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let c=1/a,h=1/l,d=1/o;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=vi,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===vi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Oa)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=vi,o=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===vi)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===Oa)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hr=new j,Ii=new be,Zm=new j(0,0,0),Jm=new j(1,1,1),zs=new j,Wo=new j,ri=new j,od=new be,ld=new Zn,Zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,cd=new j,Vr=new Zn,gs=new be,qo=new j,Da=new j,Qm=new j,jm=new Zn,hd=new j(1,0,0),ud=new j(0,1,0),fd=new j(0,0,1),dd={type:"added"},tg={type:"removed"},Gr={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Fh=!0,Ji=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Zi,n=new Zn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Qt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Fh,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Da,qo,this.up):gs.lookAt(qo,Da,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(gs),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh=t}};Ji.DEFAULT_UP=new j(0,1,0);var pr=class extends Ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Gm(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nh(a,r,t+1/3),this.g=Nh(a,r,t),this.b=Nh(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return xe.workingToColorSpace(kn.copy(this),t),Math.round(me(kn.r*255,0,255))*65536+Math.round(me(kn.g*255,0,255))*256+Math.round(me(kn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Yn){xe.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(cr),Li.s===0&&(Li.h=cr.h),cr.s===0&&(cr.h=Li.h);let n=Ah(Li.h,cr.h,e),s=Ah(Li.s,cr.s,e),r=Ah(Li.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new ve;ve.NAMES=lp;var ni=class extends Ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new j,xs=new j,zh=new j,vs=new j,Wr=new j,qr=new j,pd=new j,Uh=new j,kh=new j,Oh=new j,Bh=new re,Hh=new re,Vh=new re,Va=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),xs.subVectors(n,e),zh.subVectors(t,e);let a=Di.dot(Di),l=Di.dot(xs),o=Di.dot(zh),c=xs.dot(xs),h=xs.dot(zh),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,vs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,vs.x),o.addScaledVector(a,vs.y),o.addScaledVector(l,vs.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),Bh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bh,r.x),a.addScaledVector(Hh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),xs.subVectors(t,e),Di.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Di.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Wr.subVectors(s,n),qr.subVectors(r,n),Uh.subVectors(t,n);let o=Wr.dot(Uh),c=qr.dot(Uh);if(o<=0&&c<=0)return e.copy(n);kh.subVectors(t,s);let h=Wr.dot(kh),d=qr.dot(kh);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(Wr,a);Oh.subVectors(t,r);let m=Wr.dot(Oh),g=qr.dot(Oh);if(g>=0&&m<=g)return e.copy(r);let x=m*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(qr,l);let f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return pd.subVectors(r,s),l=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(pd,l);let p=1/(f+x+u);return a=x*p,l=u*p,e.copy(n).addScaledVector(Wr,a).addScaledVector(qr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bs=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fa),$o.subVectors(this.max,Fa),Xr.subVectors(t.a,Fa),$r.subVectors(t.b,Fa),Yr.subVectors(t.c,Fa),!Gh(ng,Xr,$r,Yr,$o)))return!1;Us.subVectors($r,Xr),ks.subVectors(Yr,$r),hr.subVectors(Xr,Yr);let e=[0,-Us.z,Us.y,0,-ks.z,ks.y,0,-hr.z,hr.y,Us.z,0,-Us.x,ks.z,0,-ks.x,hr.z,0,-hr.x,-Us.y,Us.x,0,-ks.y,ks.x,0,-hr.y,hr.x,0];return Gh(e,Xr,$r,Yr,$o)?(Yo.crossVectors(Us,ks),e=[Yo.x,Yo.y,Yo.z],Gh(e,Xr,$r,Yr,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new j,new j,new j,new j,new j,new j,new j,new j],Fi=new j,Xo=new Bs,Xr=new j,$r=new j,Yr=new j,Us=new j,ks=new j,hr=new j,Fa=new j,$o=new j,Yo=new j,ur=new j,ng=[1,0,0,0,1,0,0,0,1];function Gh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ur.fromArray(i,r);let l=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),o=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var cn=new j,Zo=new qt,ig=0,Oe=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?Ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qm(t,this.array)}};var Ga=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},sg=new Bs,Na=new j,Wh=new j,ra=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(Wh)),this.expandByPoint(Na.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,xi=new be,qh=new Ji,Zr=new j,ai=new Bs,za=new Bs,Gi=new j,Jo=new j,Ko=new j,je=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?Wa:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,ai.min),Ko.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(Ko)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ra);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];za.setFromBufferAttribute(l),this.morphTargetsRelative?(Jo.addVectors(ai.min,za.min),Ko.addVectors(ai.max,za.max),ai.expandByPoint(Jo),ai.expandByPoint(Ko)):(ai.expandByPoint(za.min),ai.expandByPoint(za.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Gi.fromBufferAttribute(l,c),o&&(Zr.fromBufferAttribute(t,c),Gi.add(Zr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new j,o[P]=new j;let h=new j,d=new j,u=new j,m=new qt,g=new qt,x=new qt,f=new j,p=new j;function _(P,T,I){c[P]=c[T]=c[I]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),m.fromBufferAttribute(r,P),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(m),x.sub(m);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(L),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(L),l[P].add(f),l[T].add(f),l[I].add(f),o[P].add(p),o[T].add(p),o[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,T=w.length;P<T;++P){let I=w[P],L=I.start,D=I.count;for(let H=L,q=Math.min(t.count,L+D);H<q;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new j,E=new j,S=new j,v=new j;function b(P){S.fromBufferAttribute(s,P),v.copy(S);let T=l[P];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,T);let L=E.dot(o[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,T=n.count;P<T;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,l=new j,o=new j,c=new j,h=new j,d=new j;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),m=0,g=0;for(let x=0,f=o.length;x<f;x++){l.isInterleavedBufferAttribute?m=o[x]*l.data.stride+l.offset:m=o[x]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new Oe(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new j,ag=new j,og=new Qt,Ni=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xh.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lg=0,xr=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=ha,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=Kn,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new j,$h=new j,Qo=new j,jo=new j,qa=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$h.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),l=jo.dot(this.direction),o=-jo.dot(Qo),c=jo.lengthSq(),h=Math.abs(1-a*a),d,u,m,g;if(h>0)if(d=a*o-l,u=a*l-o,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,m=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;else u<=-g?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+u*(u+2*o)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-o),r),m=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($h).addScaledVector(Qo,u),m}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,x=e.y-a.y,f=e.z-a.z,p=n.x-a.x,_=n.y-a.y,w=n.z-a.z,y=Math.abs(o),E=Math.abs(c),S=Math.abs(h),v,b,P,T,I,L,D,H,q,Z,J,lt;if(y>=E&&y>=S?(P=o,L=d,q=g,lt=p,o>=0?(v=c,b=h,T=u,I=m,D=x,H=f,Z=_,J=w):(v=h,b=c,T=m,I=u,D=f,H=x,Z=w,J=_)):E>=S?(P=c,L=u,q=x,lt=_,c>=0?(v=h,b=o,T=m,I=d,D=f,H=g,Z=w,J=p):(v=o,b=h,T=d,I=m,D=g,H=f,Z=p,J=w)):(P=h,L=m,q=f,lt=w,h>=0?(v=o,b=c,T=d,I=u,D=g,H=x,Z=p,J=_):(v=c,b=o,T=u,I=d,D=x,H=g,Z=_,J=p)),P===0)return null;let U=v/P,R=b/P,N=1/P,G=T-U*L,nt=I-R*L,M=D-U*q,k=H-R*q,z=Z-U*lt,O=J-R*lt,V=z*k-O*M,Y=G*O-nt*z,ct=M*nt-k*G;if(s){if(V<0||Y<0||ct<0)return null}else if((V<0||Y<0||ct<0)&&(V>0||Y>0||ct>0))return null;let st=V+Y+ct;if(st===0)return null;let xt=N*(V*L+Y*q+ct*lt);return(st>0?xt<0:xt>0)?null:this.at(xt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new be,fr=new qa,tl=new ra,gd=new j,el=new j,nl=new j,il=new j,xd=new j,vd=new j,yd=new j,sl=new qt,rl=new qt,al=new qt,Yh=new re,ol=new re,_d=new j,ll=new j,ne=class extends Ji{constructor(t=new je,e=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ol.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(Yh.fromBufferAttribute(a[c],e),l?ol.addScaledVector(Yh,d):ol.addScaledVector(Yh.sub(n),d))}n.add(ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(tl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(tl,gd)===null||fr.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),fr.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],p=a[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=_,E=w;y<E;y+=3){let S=l.getX(y),v=l.getX(y+1),b=l.getX(y+2);s=cl(this,p,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let _=l.getX(f),w=l.getX(f+1),y=l.getX(f+2);s=cl(this,a,t,n,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],p=a[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let y=_,E=w;y<E;y+=3){let S=y,v=y+1,b=y+2;s=cl(this,p,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let _=f,w=f+1,y=f+2;s=cl(this,a,t,n,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function cg(i,t,e,n,s,r,a,l){let o;if(t.side===Jn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Ki,l),o===null)return null;ll.copy(l),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,el),i.getVertexAttribute("position",o,nl),i.getVertexAttribute("position",c,il);let h=cg(i,t,e,n,el,nl,il,_d);if(h){let d=new j;Va.getBarycoord(_d,el,nl,il,d),s&&(i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",o,rl),i.getVertexAttribute("uv",c,al),h.uv=new qt().addScaledVector(sl,d.x).addScaledVector(rl,d.y).addScaledVector(al,d.z)),r&&(i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",o,rl),i.getVertexAttribute("uv1",c,al),h.uv1=new qt().addScaledVector(sl,d.x).addScaledVector(rl,d.y).addScaledVector(al,d.z)),a&&(i.getVertexAttribute("normal",l,xd),i.getVertexAttribute("normal",o,vd),i.getVertexAttribute("normal",c,yd),h.normal=new j().addScaledVector(xd,d.x).addScaledVector(vd,d.y).addScaledVector(yd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new j,materialIndex:0};Va.getNormal(el,nl,il,u.normal),h.face=u,h.barycoord=d}return h}var oi=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Ye,h=Ye,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var dr=new ra,hg=new qt(.5,.5),hl=new j,vr=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],x=r[9],f=r[10],p=r[11],_=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,p-g,E-_).normalize(),s[1].setComponents(c+a,m+h,p+g,E+_).normalize(),s[2].setComponents(c+l,m+d,p+x,E+w).normalize(),s[3].setComponents(c-l,m-d,p-x,E-w).normalize(),n)s[4].setComponents(o,u,f,y).normalize(),s[5].setComponents(c-o,m-u,p-f,E-y).normalize();else if(s[4].setComponents(c-o,m-u,p-f,E-y).normalize(),e===vi)s[5].setComponents(c+o,m+u,p+f,E+y).normalize();else if(e===Oa)s[5].setComponents(o,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=hg.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new be,Pl=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vr),n[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xa=class extends Cn{constructor(t=[],e=Ss,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends Cn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Cn{constructor(t,e,n=hi,s,r,a,l=Ye,o=Ye,c,h=$i,d=1){if(h!==$i&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ya=class extends zi{constructor(t,e=hi,n=Ss,s,r,a=Ye,l=Ye,o,c=$i){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},aa=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function g(x,f,p,_,w,y,E,S,v,b,P){let T=y/v,I=E/b,L=y/2,D=E/2,H=S/2,q=v+1,Z=b+1,J=0,lt=0,U=new j;for(let R=0;R<Z;R++){let N=R*I-D;for(let G=0;G<q;G++){let nt=G*T-L;U[x]=nt*_,U[f]=N*w,U[p]=H,c.push(U.x,U.y,U.z),U[x]=0,U[f]=0,U[p]=S>0?1:-1,h.push(U.x,U.y,U.z),d.push(G/v),d.push(1-R/b),J+=1}}for(let R=0;R<b;R++)for(let N=0;N<v;N++){let G=u+N+q*R,nt=u+N+q*(R+1),M=u+(N+1)+q*(R+1),k=u+(N+1)+q*R;o.push(G,nt,k),o.push(nt,M,k),lt+=6}l.addGroup(m,lt,P),m+=lt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ja=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,x=[],f=n/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(m,2));function _(){let y=new j,E=new j,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let P=[],T=b/r,I=T*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,H=D*o+l,q=Math.sin(H),Z=Math.cos(H);E.x=I*q,E.y=-T*n+f,E.z=I*Z,d.push(E.x,E.y,E.z),y.set(q,v,Z).normalize(),u.push(y.x,y.y,y.z),m.push(D,1-T),P.push(g++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let T=x[P][b],I=x[P+1][b],L=x[P+1][b+1],D=x[P][b+1];(t>0||P!==0)&&(h.push(T,I,D),S+=3),(e>0||P!==r-1)&&(h.push(I,L,D),S+=3)}c.addGroup(p,S,0),p+=S}function w(y){let E=g,S=new qt,v=new j,b=0,P=y===!0?t:e,T=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,f*T,0),u.push(0,T,0),m.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let H=L/s*o+l,q=Math.cos(H),Z=Math.sin(H);v.x=P*Z,v.y=f*T,v.z=P*q,d.push(v.x,v.y,v.z),u.push(0,T,0),S.x=q*.5+.5,S.y=Z*.5*T+.5,m.push(S.x,S.y),g++}for(let L=0;L<s;L++){let D=E+L,H=I+L;y===!0?h.push(H,H+1,D):h.push(H+1,H,D),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qe=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,m=[],g=[],x=[],f=[];for(let p=0;p<h;p++){let _=p*u-a;for(let w=0;w<c;w++){let y=w*d-r;g.push(y,-_,0),x.push(0,0,1),f.push(w/l),f.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<l;_++){let w=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;m.push(w,y,S),m.push(y,E,S)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ka=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new j,u=new j,m=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let _=[],w=p/n,y=a+w*l,E=t*Math.cos(y),S=Math.sqrt(t*t-E*E),v=0;p===0&&a===0?v=.5/e:p===n&&o===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,T=s+P*r;d.x=-S*Math.cos(T),d.y=E,d.z=S*Math.sin(T),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(P+v,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],y=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&m.push(w,y,S),(p!==n-1||o<Math.PI)&&m.push(y,E,S)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var cp={clone:br,merge:Hn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oa=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Il=class extends xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,l=2*e-n;break;case Qh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,o=2*n-e;break;case Qh:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,f=x*g,p=-u*f+2*u*x-u*g,_=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-m)*f+(1.5+m)*x+.5*g,y=m*f-m*x;for(let E=0;E!==l;++E)r[E]=p*a[h+E]+_*a[c+E]+w*a[o+E]+y*a[d+E];return r}},Fl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},Nl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let f=0;f!==l;++f)r[f]=a[c+f]*x+a[o+f]*g;return r}let u=l*2,m=t-1;for(let g=0;g!==l;++g){let x=a[c+g],f=a[o+g],p=m*u+g*2,_=d[p],w=d[p+1],y=t*u+g*2,E=h[y],S=h[y+1],v=mg(n,e,_,E,s);r[g]=hp(v,x,w,S,f)}return r}};function hp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=hp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=pg(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:Jr(t.settings.inTangents,Array),outTangents:Jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Xt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Vm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[m+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Sl;var Vs=class extends li{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ua;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="color";var kl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="number";var Ol=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Qa=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends li{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ua;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new Hl,Vl=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fl=new j,dl=new Zn,Wi=new j,ws=class extends Ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,dl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,dl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new j,Ed=new qt,Td=new qt,On=class extends ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,Td),e.subVectors(Td,Ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Th*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gl=class extends ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var An=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kr=-90,Qr=1,la=class extends Ji{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Kr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new On(Kr,Qr,t,e);r.layers=this.layers,this.add(r);let a=new On(Kr,Qr,t,e);a.layers=this.layers,this.add(a);let l=new On(Kr,Qr,t,e);l.layers=this.layers,this.add(l);let o=new On(Kr,Qr,t,e);o.layers=this.layers,this.add(o);let c=new On(Kr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",gg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",xg="[^"+Pu.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),yg=/(WCOD+)?/.source.replace("WCOD",xg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),bg=new RegExp("^"+vg+yg+_g+Mg+"$"),wg=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(n)||pl.includes(e.objectIndex)||pl.includes(s)||pl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=jh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Ad=new be,ja=class{constructor(t,e,n=0,s=1/0){this.ray=new qa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(Rd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(Rd),n}};function Rd(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)tu(r[a],t,e,!0)}}var eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ms=Sg();function Sg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Eg(i){Math.abs(i)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),i=me(i,-65504,65504),Ms.floatView[0]=i;let t=Ms.uint32View[0],e=t>>23&511;return Ms.baseTable[e]+((t&8388607)>>Ms.shiftTable[e])}function Tg(i){let t=i>>10;return Ms.uint32View[0]=Ms.mantissaTable[Ms.offsetTable[t]+(i&1023)]+Ms.exponentTable[t],Ms.floatView[0]}var yr=class{static toHalfFloat(t){return Eg(t)}static fromHalfFloat(t){return Tg(t)}};function Lu(i,t,e,n){let s=Ag(n);switch(e){case _u:return i*t;case bu:return i*t/s.components*s.byteLength;case Jl:return i*t/s.components*s.byteLength;case jn:return i*t*2/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case jl:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case oo:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Sc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(i){switch(i){case ci:case gu:return{byteLength:1,components:1};case fa:case xu:case Pn:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case hi:case $l:case Mi:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cg(i){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let x=u[m],f=u[g];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++m,u[m]=f)}u.length=m+1;for(let g=0,x=u.length;g<x;g++){let f=u[g];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ANISOTROPY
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform float backgroundBlurriness;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Fg,alphatest_pars_fragment:Ng,aomap_fragment:zg,aomap_pars_fragment:Ug,batching_pars_vertex:kg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Yg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:Qg,common:jg,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:Mx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:yx,lights_pars_begin:_x,lights_toon_fragment:bx,lights_toon_pars_fragment:wx,lights_phong_fragment:Sx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Nx,map_fragment:zx,map_pars_fragment:Ux,map_particle_fragment:kx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:qx,morphtarget_vertex:Xx,normal_fragment_begin:$x,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:Jx,normal_vertex:Kx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:x1,skinnormal_vertex:v1,specularmap_fragment:y1,specularmap_pars_fragment:_1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:w1,transmission_pars_fragment:S1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:F1,depth_vert:N1,depth_frag:z1,distance_vert:U1,distance_frag:k1,equirect_vert:O1,equirect_frag:B1,linedashed_vert:H1,linedashed_frag:V1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:q1,meshlambert_frag:X1,meshmatcap_vert:$1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:Q1,meshphysical_vert:j1,meshphysical_frag:tv,meshtoon_vert:ev,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},po=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new aa(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:yi});r.uniforms.tEquirect.value=e;let a=new ne(s,r),l=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Pe),new la(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new la(1,10,null),this._boxMesh=new ne(new aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ss||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(i,t,e){return new po(i,{minFilter:Qn,generateMipmaps:t,type:Pn,colorSpace:gr,depthBuffer:e})}function pa(i,t,e){return new ye({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Jn,blending:yi,depthTest:!1,depthWrite:!1})}function fp(i){return pa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(i){return pa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cv=256,pp=256,hv=512,Nu=class{constructor(t){this._cubeMapGenerator=new Lc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cc(6/r),16),cv),l=Math.min(2*a,pp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dc(a,!1,!1),n.texture.minFilter=Pe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ss||t.mapping===Ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cc(s),pp),hv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uv(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ts={basic:{uniforms:Hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Hn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Hn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ve(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Hn([Pt.points,Pt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Hn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Hn([Pt.common,Pt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Hn([Pt.sprite,Pt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Hn([Pt.common,Pt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Hn([Pt.lights,Pt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ts.physical={uniforms:Hn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Pc={r:0,b:0,g:0},fv=new be,Fp=new Qt;Fp.set(-1,0,0,0,1,0,0,0,1);function dv(i,t,e,n,s,r){let a=new ve(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,m=new WeakMap,g=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ss||v===Ws||v===eo||v===no)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(E):S=t.get(S)}return S}function f(E){let S=E.background,v=m.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(E,v));let b=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Nu(i)),v.renderTarget=g.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function p(E){let S=!1,v=x(E);v===null?w(a,l):v&&v.isColor&&(w(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new ne(new aa(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:br(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Re,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ne(new qe(2,2),new ye({name:"BackgroundMaterial",uniforms:br(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=xe.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,S){E.getRGB(Pc,Cu(i)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(a,l)},render:p,addToRenderList:_,dispose:y}}function pv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(I,L,D,H,q){let Z=!1,J=d(I,H,D,L);r!==J&&(r=J,c(r.object)),Z=m(I,H,D,q),Z&&g(I,H,D,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(I,L,D,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function o(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,L,D,H){let q=H.wireframe===!0,Z=n[L.id];Z===void 0&&(Z={},n[L.id]=Z);let J=I.isInstancedMesh===!0?I.id:0,lt=Z[J];lt===void 0&&(lt={},Z[J]=lt);let U=lt[D.id];U===void 0&&(U={},lt[D.id]=U);let R=U[q];return R===void 0&&(R=u(o()),U[q]=R),R}function u(I){let L=[],D=[],H=[];for(let q=0;q<e;q++)L[q]=0,D[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:H,object:I,attributes:{},index:null}}function m(I,L,D,H){let q=r.attributes,Z=L.attributes,J=0,lt=D.getAttributes();for(let U in lt)if(lt[U].location>=0){let N=q[U],G=Z[U];if(G===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),N===void 0||N.attribute!==G||G&&N.data!==G.data)return!0;J++}return r.attributesNum!==J||r.index!==H}function g(I,L,D,H){let q={},Z=L.attributes,J=0,lt=D.getAttributes();for(let U in lt)if(lt[U].location>=0){let N=Z[U];N===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(N=I.instanceColor));let G={};G.attribute=N,N&&N.data&&(G.data=N.data),q[U]=G,J++}r.attributes=q,r.attributesNum=J,r.index=H}function x(){let I=r.newAttributes;for(let L=0,D=I.length;L<D;L++)I[L]=0}function f(I){p(I,0)}function p(I,L){let D=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;D[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),q[I]!==L&&(i.vertexAttribDivisor(I,L),q[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let D=0,H=L.length;D<H;D++)L[D]!==I[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function w(I,L,D,H,q,Z,J){J===!0?i.vertexAttribIPointer(I,L,D,q,Z):i.vertexAttribPointer(I,L,D,H,q,Z)}function y(I,L,D,H){x();let q=H.attributes,Z=D.getAttributes(),J=L.defaultAttributeValues;for(let lt in Z){let U=Z[lt];if(U.location>=0){let R=q[lt];if(R===void 0&&(lt==="instanceMatrix"&&I.instanceMatrix&&(R=I.instanceMatrix),lt==="instanceColor"&&I.instanceColor&&(R=I.instanceColor)),R!==void 0){let N=R.normalized,G=R.itemSize,nt=t.get(R);if(nt===void 0)continue;let M=nt.buffer,k=nt.type,z=nt.bytesPerElement,O=k===i.INT||k===i.UNSIGNED_INT||R.gpuType===$l;if(R.isInterleavedBufferAttribute){let V=R.data,Y=V.isInterleavedBuffer===!0?V.stride:V.itemSize,ct=R.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)p(U.location+st,V.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let st=0;st<U.locationSize;st++)f(U.location+st);i.bindBuffer(i.ARRAY_BUFFER,M);for(let st=0;st<U.locationSize;st++)w(U.location+st,G/U.locationSize,k,N,Y*z,(ct+G/U.locationSize*st)*z,O)}else{if(R.isInstancedBufferAttribute){for(let V=0;V<U.locationSize;V++)p(U.location+V,R.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let V=0;V<U.locationSize;V++)f(U.location+V);i.bindBuffer(i.ARRAY_BUFFER,M);for(let V=0;V<U.locationSize;V++)w(U.location+V,G/U.locationSize,k,N,G*z,G/U.locationSize*V*z,O)}}else if(J!==void 0){let N=J[lt];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(U.location,N);break;case 3:i.vertexAttrib3fv(U.location,N);break;case 4:i.vertexAttrib4fv(U.location,N);break;default:i.vertexAttrib1fv(U.location,N)}}}}_()}function E(){P();for(let I in n){let L=n[I];for(let D in L){let H=L[D];for(let q in H){let Z=H[q];for(let J in Z)h(Z[J].object),delete Z[J];delete H[q]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let D in L){let H=L[D];for(let q in H){let Z=H[q];for(let J in Z)h(Z[J].object),delete Z[J];delete H[q]}}delete n[I.id]}function v(I){for(let L in n){let D=n[L];for(let H in D){let q=D[H];if(q[I.id]===void 0)continue;let Z=q[I.id];for(let J in Z)h(Z[J].object),delete Z[J];delete q[I.id]}}}function b(I){for(let L in n){let D=n[L],H=I.isInstancedMesh===!0?I.id:0,q=D[H];if(q!==void 0){for(let Z in q){let J=q[Z];for(let lt in J)h(J[lt].object),delete J[lt];delete q[Z]}delete D[H],Object.keys(D).length===0&&delete n[L]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function mv(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==sn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let b=v===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ci&&v!==Mi&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:S}}function xv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ni,l=new Qt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:n,w=_*4,y=p.clippingState||null;o.value=y,y=h(g,u,w,m);for(let E=0;E!==w;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=o.value,g!==!0||f===null){let p=m+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,y=m;w!==x;++w,y+=4)a.copy(d[w]).applyMatrix4(_,l),a.normal.toArray(f,y),f[y+3]=a.constant}o.value=f,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var mp=256,vv=3,yv=20,Np=256,zp=16,_v=3,Mv=new j,bv=new ve,Fc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Mv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,m=o.autoClearDepth,g=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(bv));let f=new la(n,s,h);return f.position.copy(l),f.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=m,o.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mp,Cc(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ws?this._setSize(t.image.length===0?mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dc(t,!1,!1),n=Math.log2(t)-vv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wv(),this._integrationMaterial=Sv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-_v)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function wv(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function Sv(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function Ev(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===eo||m===no)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new po(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===eo||m===no,x=m===Ss||m===Ws;if(g||x){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Fc(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new Fc(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function l(u,m){return m===eo?u.mapping=Ss:m===no&&(u.mapping=Ws),u}function o(u){let m=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Av(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function Rv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function d(g){let x=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let _=x!==null?x.count:f.count-1,w=f.count>=65535?Wa:Ga,y=new w(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;p=x.version;for(let b=0,P=0;b<_;b+=3){let T=v[b+0],I=v[b+1],L=v[b+2];E[P++]=T,E[P++]=I,E[P++]=I,E[P++]=L,E[P++]=L,E[P++]=T}}else{p=f.version;for(let v=0,b=0;v<_;v+=3){let P=v+0,T=v+1,I=v+2;E[b++]=P,E[b++]=T,E[b++]=T,E[b++]=I,E[b++]=I,E[b++]=P}}y.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function u(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Cv(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let x=0;for(let f=0;f<m;f++)x+=u[f];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Pv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,t,e){let n=new WeakMap,s=new re;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let P=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=l.attributes.position.count*w,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*d),v=new Ha(S,y,E,d);v.type=Mi,v.needsUpdate=!0;let b=w*4;for(let T=0;T<d;T++){let I=f[T],L=p[T],D=_[T],H=y*E*4*T;for(let q=0;q<I.count;q++){let Z=q*b;m===!0&&(s.fromBufferAttribute(I,q),S[H+Z+0]=s.x,S[H+Z+1]=s.y,S[H+Z+2]=s.z,S[H+Z+3]=0),g===!0&&(s.fromBufferAttribute(L,q),S[H+Z+4]=s.x,S[H+Z+5]=s.y,S[H+Z+6]=s.z,S[H+Z+7]=0),x===!0&&(s.fromBufferAttribute(D,q),S[H+Z+8]=s.x,S[H+Z+9]=s.y,S[H+Z+10]=s.z,S[H+Z+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new qt(y,E)},n.set(l,u),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Lv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Dv={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Fv(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new je;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let d=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(h,d),m=new Gl(-1,1,1,-1,0,1),g=null,x=null,f=!1,p,_=null,w=[],y=!1,E=performance.now();this.setSize=function(S,v){a.setSize(S,v),l!==null&&l.setSize(S,v),o!==null&&o.setSize(S,v);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){w=S,y=w.length>0&&w[0].isRenderPass===!0;let v=a.width,b=a.height;w.length>0&&l===null&&(l=new en(v,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),o=new en(v,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new zi(v,b),r===!0&&(c.format=Qi,c.type=Mr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(v,b),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,v){if(f||S.toneMapping===_i&&w.length===0)return!1;if(_=v,v!==null){let b=v.width,P=v.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return y===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,f=!0;let v=performance.now(),b=(v-E)/1e3;E=v;let P=a,T=l;for(let I=0;I<w.length;I++){let L=w[I];L.enabled!==!1&&(L.render(S,T,P,b),L.needsSwap!==!1&&(P=T,T=T===l?o:l))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},xe.getTransfer(g)===Re&&(d.defines.SRGB_TRANSFER="");let I=Dv[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(u,m),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Up=new Cn,kp=new zi(1,1),Op=new Ya(1),Bp=new Ha,Hp=new Rl,Vp=new Xa,gp=[],xp=[],vp=new Float32Array(16),yp=new Float32Array(9),_p=new Float32Array(4);function ma(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function Ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),yn(e,n)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),yn(e,n)}}function Hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),yn(e,n)}}function Vv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function Xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Uc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uc(kp):r=Up,e.setTexture2D(t||r,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hp,s)}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uc(Op):r=Vp,e.setTextureCube(t||r,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bp,s)}function ty(i){switch(i){case 5126:return Nv;case 35664:return zv;case 35665:return Uv;case 35666:return kv;case 35674:return Ov;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return qv;case 5125:return Xv;case 36294:return $v;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return jv}}function ey(i,t){i.uniform1fv(this.addr,t)}function ny(i,t){let e=ma(t,this.size,2);i.uniform2fv(this.addr,e)}function iy(i,t){let e=ma(t,this.size,3);i.uniform3fv(this.addr,e)}function sy(i,t){let e=ma(t,this.size,4);i.uniform4fv(this.addr,e)}function ry(i,t){let e=ma(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ay(i,t){let e=ma(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=ma(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ly(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function hy(i,t){i.uniform3iv(this.addr,t)}function uy(i,t){i.uniform4iv(this.addr,t)}function fy(i,t){i.uniform1uiv(this.addr,t)}function dy(i,t){i.uniform2uiv(this.addr,t)}function py(i,t){i.uniform3uiv(this.addr,t)}function my(i,t){i.uniform4uiv(this.addr,t)}function gy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uc(kp):a=Up;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function xy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hp,r[a])}function vy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uc(Op):a=Vp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function yy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bp,r[a])}function _y(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ty(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_y(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Mp(i,t){i.seq.push(t),i.map[t.id]=t}function My(i,t,e){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),a=Du.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Mp(e,c===void 0?new zu(l,i,t):new Uu(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new ku(l),Mp(e,d)),e=d}}}var da=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);My(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var by=37297,wy=0;function Sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var wp=new Qt;function Ey(i){xe._getMatrix(wp,xe.workingColorSpace,i);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sy(i.getShaderSource(t),l)}else return r}function Ty(i,t){let e=Ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[fu]:"AgX",[du]:"Neutral",[uu]:"Custom"};function Ry(i,t){let e=Ay[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new j;function Cy(){xe.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function fo(i){return i!==""}function Ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(Dy,Fy)}function Fy(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(Ny,zy)}function zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Uy={[to]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function ky(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[Ws]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[au]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function Vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[i.combine]||"ENVMAP_BLENDING_NONE"}function Gy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=ky(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(e),d=Vy(e),u=Py(e),m=Iy(r),g=s.createProgram(),x,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),f.length>0&&(f+=`
`)):(x=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),f=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ce.tonemapping_pars_fragment:"",e.toneMapping!==_i?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Ty("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),a=Ou(a),a=Ep(a,e),a=Tp(a,e),l=Ou(l),l=Ep(l,e),l=Tp(l,e),a=Ap(a),l=Ap(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===co?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===co?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+x+a,w=p+f+l,y=bp(s,s.VERTEX_SHADER,_),E=bp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(E)||"",H=I.trim(),q=L.trim(),Z=D.trim(),J=!0,lt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let U=Sp(s,y,"vertex"),R=Sp(s,E,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+U+`
`+R)}else H!==""?Zt("WebGLProgram: Program Info Log:",H):(q===""||Z==="")&&(lt=!1);lt&&(T.diagnostics={runnable:J,programLog:H,vertexShader:{log:q,prefix:x},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(y),s.deleteShader(E),v=new da(s,g),b=Ly(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,by)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Wy=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hu(t),e.set(t,n)),n}},Hu=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function qy(i){return i===jn||i===oo||i===lo}function Xy(i,t,e,n,s,r){let a=new ia,l=new Bu,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return o.add(v),v===0?"uv":`uv${v}`}function g(v,b,P,T,I,L){let D=T.fog,H=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=t.get(v.envMap||q,Z),lt=u[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let R=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,N=R!==void 0?R.length:0,G=0;H.morphAttributes.position!==void 0&&(G=1),H.morphAttributes.normal!==void 0&&(G=2),H.morphAttributes.color!==void 0&&(G=3);let nt,M,k,z;if(lt){let Ct=ts[lt];nt=Ct.vertexShader,M=Ct.fragmentShader}else{nt=v.vertexShader,M=v.fragmentShader;let Ct=l.getVertexShaderStage(v),le=l.getFragmentShaderStage(v);l.update(v,Ct,le),k=Ct.id,z=le.id}let O=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),Y=I.isInstancedMesh===!0,ct=I.isBatchedMesh===!0,st=!!v.map,xt=!!v.matcap,Dt=!!J,Ft=Dt&&J.isPMREMTexture===!0,Wt=!!v.aoMap,Kt=!!v.lightMap,te=!!v.bumpMap&&v.wireframe===!1,Ot=!!v.normalMap,oe=!!v.displacementMap,he=!!v.emissiveMap,on=!!v.metalnessMap,Ne=!!v.roughnessMap,mn=v.anisotropy>0,X=v.clearcoat>0,gi=v.diffuseRoughness>0,Ge=v.dispersion>0,We=v.retroreflectivity>0,Mt=v.iridescence>0,gn=v.sheen>0,$t=v.transmission>0,jt=mn&&!!v.anisotropyMap,F=X&&!!v.clearcoatMap,A=X&&!!v.clearcoatNormalMap,K=X&&!!v.clearcoatRoughnessMap,dt=gi&&!!v.diffuseRoughnessMap,ht=Mt&&!!v.iridescenceMap,yt=Mt&&!!v.iridescenceThicknessMap,bt=gn&&!!v.sheenColorMap,at=gn&&!!v.sheenRoughnessMap,ot=!!v.specularMap,_t=!!v.specularColorMap,zt=!!v.specularIntensityMap,B=$t&&!!v.transmissionMap,it=$t&&!!v.thicknessMap,pt=!!v.gradientMap,vt=!!v.alphaMap,Tt=v.alphaTest>0,Rt=!!v.alphaHash,Yt=!!v.extensions,mt=_i;v.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(mt=i.toneMapping);let se=Ft?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ht={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:M,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:ct,batchingColor:ct&&I._colorsTexture!==null,instancing:Y,instancingColor:Y&&I.instanceColor!==null,instancingMorph:Y&&I.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:xt,envMap:Dt,envMapMode:Dt&&J.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?se.length-1:null,envMapSize:Ft?se[0].width:null,aoMap:Wt,lightMap:Kt,bumpMap:te,normalMap:Ot,displacementMap:oe,emissiveMap:he,normalMapObjectSpace:Ot&&v.normalMapType===Jd,normalMapTangentSpace:Ot&&v.normalMapType===wu,packedNormalMap:Ot&&v.normalMapType===wu&&qy(v.normalMap.format),metalnessMap:on,roughnessMap:Ne,anisotropy:mn,anisotropyMap:jt,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:gi,diffuseRoughnessMap:dt,dispersion:Ge,retroreflection:We,iridescence:Mt,iridescenceMap:ht,iridescenceThicknessMap:yt,sheen:gn,sheenColorMap:bt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:_t,specularIntensityMap:zt,transmission:$t,transmissionMap:B,thicknessMap:it,gradientMap:pt,opaque:v.transparent===!1&&v.blending===ha&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:Tt,alphaHash:Rt,combine:v.combine,mapUv:st&&m(v.map.channel),aoMapUv:Wt&&m(v.aoMap.channel),lightMapUv:Kt&&m(v.lightMap.channel),bumpMapUv:te&&m(v.bumpMap.channel),normalMapUv:Ot&&m(v.normalMap.channel),displacementMapUv:oe&&m(v.displacementMap.channel),emissiveMapUv:he&&m(v.emissiveMap.channel),metalnessMapUv:on&&m(v.metalnessMap.channel),roughnessMapUv:Ne&&m(v.roughnessMap.channel),anisotropyMapUv:jt&&m(v.anisotropyMap.channel),clearcoatMapUv:F&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(v.sheenRoughnessMap.channel),specularMapUv:ot&&m(v.specularMap.channel),specularColorMapUv:_t&&m(v.specularColorMap.channel),specularIntensityMapUv:zt&&m(v.specularIntensityMap.channel),transmissionMapUv:B&&m(v.transmissionMap.channel),thicknessMapUv:it&&m(v.thicknessMap.channel),alphaMapUv:vt&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ot||mn),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(st||vt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&Ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:he&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===Jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Yt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&v.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=o.has(1),Ht.vertexUv2s=o.has(2),Ht.vertexUv3s=o.has(3),o.clear(),Ht}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(b,v),p(b,v)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=u[v.type],P;if(b){let T=ts[b];P=cp.clone(T.uniforms)}else P=v.uniforms;return P}function w(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Gy(i,b,v,s),c.push(P),h.set(b,P)),P}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function $y(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,g,x,f,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=f,_.group=p),t++,_}function o(u,m,g,x,f,p,_){_.reversedDepth===!0&&(f=-f);let w=l(u,m,g,x,f,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,m,g,x,f,p){let _=l(u,m,g,x,f,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||Yy),n.length>1&&n.sort(m||Cp),s.length>1&&s.sort(m||Cp)}function d(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function Zy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pp,i.set(n,[a])):s>=r.length?(a=new Pp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new ve};break;case"SpotLight":e={position:new j,direction:new j,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qy=0;function jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t_(i){let t=new Jy,e=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new be,a=new be;function l(c){let h=0,d=0,u=0,m=0,g=0,x=0,f=0,p=0,_=0,w=0,y=0,E=0,S=0,v=0,b=0,P=0;c.sort(jy);for(let I=0,L=c.length;I<L;I++){let D=c[I],H=D.color,q=D.intensity,Z=D.distance,J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===jn?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*q,d+=H.g*q,u+=H.b*q;else if(D.isSunLight){let lt=t.get(D);if(lt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let U=D.shadow,R=e.get(D);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=R,n.sunShadowMap[g]=J;let N=U.getViewportCount();for(let G=0;G<N;G++)n.sunShadowMatrix[x+G]=U.getMatrix(G),n.sunShadowCascade[x+G]=U._cascadeData[G];x+=N,g++}n.sun[m]=lt,m++}else if(D.isDirectionalLight){let lt=t.get(D);if(lt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let U=D.shadow,R=e.get(D);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,n.directionalShadow[f]=R,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=lt,f++}else if(D.isSpotLight){let lt=t.get(D);lt.position.setFromMatrixPosition(D.matrixWorld),lt.color.copy(H).multiplyScalar(q),lt.distance=Z,lt.coneCos=Math.cos(D.angle),lt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),lt.decay=D.decay,n.spot[_]=lt;let U=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,U.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=U.matrix,D.castShadow){let R=e.get(D);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=J,v++}_++}else if(D.isRectAreaLight){let lt=t.get(D);lt.color.copy(H).multiplyScalar(q),lt.halfWidth.set(D.width*.5,0,0),lt.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=lt,w++}else if(D.isPointLight){let lt=t.get(D);if(lt.color.copy(D.color).multiplyScalar(D.intensity),lt.distance=D.distance,lt.decay=D.decay,D.castShadow){let U=D.shadow,R=e.get(D);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,R.shadowCameraNear=U.camera.near,R.shadowCameraFar=U.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=lt,p++}else if(D.isHemisphereLight){let lt=t.get(D);lt.skyColor.copy(D.color).multiplyScalar(q),lt.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[y]=lt,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==f||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=f,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,T.sunLength=m,T.directionalLength=f,T.pointLength=p,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=b,n.version=Qy++)}function o(c,h){let d=0,u=0,m=0,g=0,x=0,f=0,p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:l,setupView:o,state:n}}function Ip(i){let t=new t_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function e_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Ip(i),t.set(s,[l])):r>=a.length?(l=new Ip(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],r_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Lp=new be,uo=new j,Fu=new j;function a_(i,t,e){let n=new vr,s=new qt,r=new qt,a=new re,l=new Il,o=new Ll,c={},h=e.maxTextureSize,d={[Ki]:Jn,[Jn]:Ki,[un]:un},u=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let p=this.type;this.render=function(S,v,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Id&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=S.length;H<q;H++){let Z=S[H],J=Z.shadow;if(J===void 0){Zt("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let lt=J.getFrameExtents();s.multiply(lt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,J.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=U,J.map===null||D===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===ca){if(Z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new en(s.x,s.y,{format:jn,type:Pn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new zi(s.x,s.y,Mi),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=$i,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye}else Z.isPointLight?(J.map=new po(s.x),J.map.depthTexture=new Ya(s.x,hi)):(J.map=new en(s.x,s.y),J.map.depthTexture=new zi(s.x,s.y,hi)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=$i,this.type===to?(J.map.depthTexture.compareFunction=U?Eu:Su,J.map.depthTexture.minFilter=Pe,J.map.depthTexture.magFilter=Pe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let R=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,b);let N=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let G=0;G<R;G++){let nt=J.getCamera(G);if(Z.isPointLight){let M=J.camera,k=J.matrix,z=Z.distance||M.far;z!==M.far&&(M.far=z,M.updateProjectionMatrix()),uo.setFromMatrixPosition(Z.matrixWorld),M.position.copy(uo),Fu.copy(M.position),Fu.add(s_[G]),M.up.copy(r_[G]),M.lookAt(Fu),M.updateMatrixWorld(),k.makeTranslation(-uo.x,-uo.y,-uo.z),Lp.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Lp,M.coordinateSystem,M.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,G),i.clear();else{G===0&&(i.setRenderTarget(J.map),i.clear());let M=J.getViewport(G);a.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),L.viewport(a)}n=J.getFrustum(G),y(v,b,nt,Z,N,this.type)}J.isPointLightShadow!==!0&&this.type===ca&&_(J,b),J.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(P,T,I)};function _(S,v){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(s.x,s.y,{format:jn,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,u,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,m,x,null)}function w(S,v,b,P){let T=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?o:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=T.uuid,D=v.uuid,H=c[L];H===void 0&&(H={},c[L]=H);let q=H[D];q===void 0&&(q=T.clone(),H[D]=q,v.addEventListener("dispose",E)),T=q}if(T.visible=v.visible,T.wireframe=v.wireframe,P===ca?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:d[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=b}return T}function y(S,v,b,P,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ca)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=t.update(S),q=S.material;if(Array.isArray(q)){let Z=H.groups;for(let J=0,lt=Z.length;J<lt;J++){let U=Z[J],R=q[U.materialIndex];if(R&&R.visible){let N=w(S,R,P,I);S.onBeforeShadow(i,S,v,b,H,N,U),i.renderBufferDirect(b,null,H,N,S,U),S.onAfterShadow(i,S,v,b,H,N,U)}}}else if(q.visible){let Z=w(S,q,P,I);S.onBeforeShadow(i,S,v,b,H,Z,null),i.renderBufferDirect(b,null,H,Z,S,null),S.onAfterShadow(i,S,v,b,H,Z,null)}}let D=S.children;for(let H=0,q=D.length;H<q;H++)y(D[H],v,b,P,T,I)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function o_(i,t){function e(){let B=!1,it=new re,pt=null,vt=new re(0,0,0,0);return{setMask:function(Tt){pt!==Tt&&!B&&(i.colorMask(Tt,Tt,Tt,Tt),pt=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Rt,Yt,mt,se){se===!0&&(Tt*=mt,Rt*=mt,Yt*=mt),it.set(Tt,Rt,Yt,mt),vt.equals(it)===!1&&(i.clearColor(Tt,Rt,Yt,mt),vt.copy(it))},reset:function(){B=!1,pt=null,vt.set(-1,0,0,0)}}}function n(){let B=!1,it=!1,pt=null,vt=null,Tt=null;return{setReversed:function(Rt){if(it!==Rt){let Yt=t.get("EXT_clip_control");Rt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),it=Rt;let mt=Tt;Tt=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(Rt){Rt?V(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(Rt){pt!==Rt&&!B&&(i.depthMask(Rt),pt=Rt)},setFunc:function(Rt){if(it&&(Rt=op[Rt]),vt!==Rt){switch(Rt){case xl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case ta:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case mr:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,it&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){B=!1,pt=null,vt=null,Tt=null,it=!1}}}function s(){let B=!1,it=null,pt=null,vt=null,Tt=null,Rt=null,Yt=null,mt=null,se=null;return{setTest:function(Ht){B||(Ht?V(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!B&&(i.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Ct,le){(pt!==Ht||vt!==Ct||Tt!==le)&&(i.stencilFunc(Ht,Ct,le),pt=Ht,vt=Ct,Tt=le)},setOp:function(Ht,Ct,le){(Rt!==Ht||Yt!==Ct||mt!==le)&&(i.stencilOp(Ht,Ct,le),Rt=Ht,Yt=Ct,mt=le)},setLocked:function(Ht){B=Ht},setClear:function(Ht){se!==Ht&&(i.clearStencil(Ht),se=Ht)},reset:function(){B=!1,it=null,pt=null,vt=null,Tt=null,Rt=null,Yt=null,mt=null,se=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},d={},u={},m=new WeakMap,g=[],x=null,f=!1,p=null,_=null,w=null,y=null,E=null,S=null,v=null,b=new ve(0,0,0),P=0,T=!1,I=null,L=null,D=null,H=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,lt=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(U)[1]),J=lt>=1):U.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),J=lt>=2);let R=null,N={},G=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),M=new re().fromArray(G),k=new re().fromArray(nt);function z(B,it,pt,vt){let Tt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(B,Rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<pt;Yt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(it+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Rt}let O={};O[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),V(i.DEPTH_TEST),a.setFunc(ta),Ot(!1),oe(nu),V(i.CULL_FACE),Kt(yi);function V(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Y(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ct(B,it){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===it&&u[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),u[i.DRAW_FRAMEBUFFER]=it,u[i.READ_FRAMEBUFFER]=it,!0):u[B]===it?!1:(i.bindFramebuffer(B,it),u[B]=it,!0)}function st(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function xt(B,it){let pt=g,vt=!1;if(B){pt=m.get(it),pt===void 0&&(pt=[],m.set(it,pt));let Tt=B.textures;if(pt.length!==Tt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=Tt.length;Rt<Yt;Rt++)pt[Rt]=i.COLOR_ATTACHMENT0+Rt;pt.length=Tt.length,vt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(pt)}function Dt(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Ft={[_r]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};Ft[Fd]=i.MIN,Ft[ql]=i.MAX;let Wt={[Bn]:i.ZERO,[Ie]:i.ONE,[Nd]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Kn]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(B,it,pt,vt,Tt,Rt,Yt,mt,se,Ht){if(B===yi){f===!0&&(Y(i.BLEND),f=!1);return}if(f===!1&&(V(i.BLEND),f=!0),B!==nn){if(B!==p||Ht!==T){if((_!==_r||E!==_r)&&(i.blendEquation(i.FUNC_ADD),_=_r,E=_r),Ht)switch(B){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",B);break}else switch(B){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",B);break}w=null,y=null,S=null,v=null,b.set(0,0,0),P=0,p=B,T=Ht}return}Tt=Tt||it,Rt=Rt||pt,Yt=Yt||vt,(it!==_||Tt!==E)&&(i.blendEquationSeparate(Ft[it],Ft[Tt]),_=it,E=Tt),(pt!==w||vt!==y||Rt!==S||Yt!==v)&&(i.blendFuncSeparate(Wt[pt],Wt[vt],Wt[Rt],Wt[Yt]),w=pt,y=vt,S=Rt,v=Yt),(mt.equals(b)===!1||se!==P)&&(i.blendColor(mt.r,mt.g,mt.b,se),b.copy(mt),P=se),p=B,T=!1}function te(B,it){B.side===un?Y(i.CULL_FACE):V(i.CULL_FACE);let pt=B.side===Jn;it&&(pt=!pt),Ot(pt),B.blending===ha&&B.transparent===!1?Kt(yi):Kt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let vt=B.stencilWrite;l.setTest(vt),vt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),on(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function oe(B){B!==Cd?(V(i.CULL_FACE),B!==L&&(B===nu?i.cullFace(i.BACK):B===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),L=B}function he(B){B!==D&&(J&&i.lineWidth(B),D=B)}function on(B,it,pt){B?(V(i.POLYGON_OFFSET_FILL),(H!==it||q!==pt)&&(H=it,q=pt,a.getReversed()&&(it=-it,pt=-pt),i.polygonOffset(it,pt))):Y(i.POLYGON_OFFSET_FILL)}function Ne(B){B?V(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function mn(B){B===void 0&&(B=i.TEXTURE0+Z-1),R!==B&&(i.activeTexture(B),R=B)}function X(B,it,pt){pt===void 0&&(R===null?pt=i.TEXTURE0+Z-1:pt=R);let vt=N[pt];vt===void 0&&(vt={type:void 0,texture:void 0},N[pt]=vt),(vt.type!==B||vt.texture!==it)&&(R!==pt&&(i.activeTexture(pt),R=pt),i.bindTexture(B,it||O[B]),vt.type=B,vt.texture=it)}function gi(){let B=N[R];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function We(){try{i.compressedTexImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function gn(){try{i.texSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function F(){try{i.texStorage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function K(){try{i.texImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function dt(){try{i.texImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function ht(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function yt(B,it){d[B]!==it&&(i.pixelStorei(B,it),d[B]=it)}function bt(B){M.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),M.copy(B))}function at(B){k.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function ot(B,it){let pt=c.get(it);pt===void 0&&(pt=new WeakMap,c.set(it,pt));let vt=pt.get(B);vt===void 0&&(vt=i.getUniformBlockIndex(it,B.name),i.uniformBlockBinding(it,vt,vt),pt.set(B,vt))}function _t(B,it,pt){let Tt=c.get(it).get(B);o[Tt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,pt),o[Tt]=pt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},R=null,N={},u={},o={},m=new WeakMap,g=[],x=null,f=!1,p=null,_=null,w=null,y=null,E=null,S=null,v=null,b=new ve(0,0,0),P=0,T=!1,I=null,L=null,D=null,H=null,q=null,M.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:V,disable:Y,bindFramebuffer:ct,getBoundFramebuffer:st,drawBuffers:xt,useProgram:Dt,setBlending:Kt,setMaterial:te,setFlipSided:Ot,setCullFace:oe,setLineWidth:he,setPolygonOffset:on,setScissorTest:Ne,activeTexture:mn,bindTexture:X,unbindTexture:gi,compressedTexImage2D:Ge,compressedTexImage3D:We,texImage2D:K,texImage3D:dt,pixelStorei:yt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:_t,texStorage2D:F,texStorage3D:A,texSubImage2D:Mt,texSubImage3D:gn,compressedTexSubImage2D:$t,compressedTexSubImage3D:jt,scissor:bt,viewport:at,reset:zt}}function l_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,x=new FinalizationRegistry(F=>g.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return f?new OffscreenCanvas(F,A):Ba("canvas")}function _(F,A,K){let dt=1,ht=jt(F);if((ht.width>K||ht.height>K)&&(dt=K/Math.max(ht.width,ht.height)),dt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let yt=Math.floor(dt*ht.width),bt=Math.floor(dt*ht.height);u===void 0&&(u=p(yt,bt));let at=A?p(yt,bt):u;return at.width=yt,at.height=bt,at.getContext("2d").drawImage(F,0,0,yt,bt),Zt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+yt+"x"+bt+")."),at}else return"data"in F&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function w(F){return F.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){i.generateMipmap(F)}function E(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,A,K,dt,ht,yt=!1){if(F!==null){if(i[F]!==void 0)return i[F];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let bt;dt&&(bt=t.get("EXT_texture_norm16"),bt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=A;if(A===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8),K===i.UNSIGNED_SHORT&&bt&&(at=bt.R16_EXT),K===i.SHORT&&bt&&(at=bt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),A===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8),K===i.UNSIGNED_SHORT&&bt&&(at=bt.RG16_EXT),K===i.SHORT&&bt&&(at=bt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&bt&&(at=bt.RGB16_EXT),K===i.SHORT&&bt&&(at=bt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),A===i.RGBA){let ot=yt?ka:xe.getTransfer(ht);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=ot===Re?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&bt&&(at=bt.RGBA16_EXT),K===i.SHORT&&bt&&(at=bt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(F,A){let K;return F?A===null||A===hi||A===Mr?K=i.DEPTH24_STENCIL8:A===Mi?K=i.DEPTH32F_STENCIL8:A===fa&&(K=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===Mr?K=i.DEPTH_COMPONENT24:A===Mi?K=i.DEPTH_COMPONENT32F:A===fa&&(K=i.DEPTH_COMPONENT16),K}function b(F,A){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ye&&F.minFilter!==Pe?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function P(F){let A=new WeakRef(F);n.get(F).__ref=A,g.add(A),x.register(F,A,A)}function T(F){let A=n.get(F).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function I(F){D(F.target)}function L(F){H(F.target)}function D(F){F.removeEventListener("dispose",I),T(F),Z(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&d.delete(F)}function H(F){F.removeEventListener("dispose",L),T(F),lt(F)}function q(){for(let F of g){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):D(A))}g.clear(),d.clear()}function Z(F){let A=n.get(F);if(A.__webglInit===void 0)return;let K=F.source,dt=m.get(K);if(dt){let ht=dt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&J(F),Object.keys(dt).length===0&&m.delete(K)}n.remove(F)}function J(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let K=F.source,dt=m.get(K);delete dt[A.__cacheKey],a.memory.textures--}function lt(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let yt=0;yt<A.__webglFramebuffer[ht].length;yt++)i.deleteFramebuffer(A.__webglFramebuffer[ht][yt]);else i.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[ht]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let dt=F.textures;for(let ht=0,yt=dt.length;ht<yt;ht++){let bt=n.get(dt[ht]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(dt[ht])}n.remove(F)}let U=0;function R(){U=0}function N(){return U}function G(F){U=F}function nt(){let F=U;return F>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function M(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function k(F,A){let K=n.get(F);if(F.isVideoTexture&&gn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let dt=F.image;if(dt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(K,F,A);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function z(F,A){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Kt(K,F,A);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function O(F,A){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Kt(K,F,A);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function V(F,A){let K=n.get(F);if(F.version>0&&K.__version!==F.version){te(K,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}let Y={[Xi]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},ct={[Ye]:i.NEAREST,[Xl]:i.NEAREST_MIPMAP_NEAREST,[mu]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[Yd]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},st={[Qd]:i.NEVER,[Tu]:i.ALWAYS,[jd]:i.LESS,[Su]:i.LEQUAL,[tp]:i.EQUAL,[Eu]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function xt(F,A){let K=A.magFilter,dt=A.minFilter;if(A.type===Mi&&A.format!==$i&&A.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((K!==Ye||dt!==Ye&&dt!==Xl)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ye,dt=dt!==Ye&&dt!==Pe&&A.mipmaps.length>0?Xl:Ye),i.texParameteri(F,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Y[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ct[K]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ct[dt]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,st[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==mu&&A.minFilter!==Qn||A.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Dt(F,A){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",I),P(A));let dt=A.source,ht=m.get(dt);ht===void 0&&(ht={},m.set(dt,ht));let yt=M(A);if(yt!==F.__cacheKey){ht[yt]===void 0&&(ht[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ht[yt].usedTimes++;let bt=ht[F.__cacheKey];bt!==void 0&&(ht[F.__cacheKey].usedTimes--,bt.usedTimes===0&&J(A)),F.__cacheKey=yt,F.__webglTexture=ht[yt].texture}return K}function Ft(F,A,K){return Math.floor(Math.floor(F/K)/A)}function Wt(F,A,K,dt){let yt=F.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,dt,A.data);else{yt.sort((zt,B)=>zt.start-B.start);let bt=0;for(let zt=1;zt<yt.length;zt++){let B=yt[bt],it=yt[zt],pt=B.start+B.count,vt=Ft(it.start,A.width,4),Tt=Ft(B.start,A.width,4);it.start<=pt+1&&vt===Tt&&Ft(it.start+it.count-1,A.width,4)===vt?B.count=Math.max(B.count,it.start+it.count-B.start):(++bt,yt[bt]=it)}yt.length=bt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let zt=0,B=yt.length;zt<B;zt++){let it=yt[zt],pt=Math.floor(it.start/4),vt=Math.ceil(it.count/4),Tt=pt%A.width,Rt=Math.floor(pt/A.width),Yt=vt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Rt,Yt,mt,K,dt,A.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Kt(F,A,K){let dt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=i.TEXTURE_3D);let ht=Dt(F,A),yt=A.source;e.bindTexture(dt,F.__webglTexture,i.TEXTURE0+K);let bt=n.get(yt);if(yt.version!==bt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=xe.getPrimaries(xe.workingColorSpace),se=A.colorSpace===Es?null:xe.getPrimaries(A.colorSpace),Ht=A.colorSpace===Es||mt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ot=_(A.image,!1,s.maxTextureSize);ot=$t(A,ot);let _t=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),B=S(A.internalFormat,_t,zt,A.normalized,A.colorSpace,A.isVideoTexture);xt(dt,A);let it,pt=A.mipmaps,vt=A.isVideoTexture!==!0,Tt=bt.__version===void 0||ht===!0,Rt=yt.dataReady,Yt=b(A,ot);if(A.isDepthTexture)B=v(A.format===Qi,A.type),Tt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,B,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,B,ot.width,ot.height,0,_t,zt,null));else if(A.isDataTexture)if(pt.length>0){vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Yt,B,pt[0].width,pt[0].height);for(let mt=0,se=pt.length;mt<se;mt++)it=pt[mt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,_t,zt,it.data):e.texImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,_t,zt,it.data);A.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Yt,B,ot.width,ot.height),Rt&&Wt(A,ot,_t,zt)):e.texImage2D(i.TEXTURE_2D,0,B,ot.width,ot.height,0,_t,zt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,B,pt[0].width,pt[0].height,ot.depth);for(let mt=0,se=pt.length;mt<se;mt++)if(it=pt[mt],A.format!==sn)if(_t!==null)if(vt){if(Rt)if(A.layerUpdates.size>0){let Ht=Lu(it.width,it.height,A.format,A.type);for(let Ct of A.layerUpdates){let le=it.data.subarray(Ct*Ht/it.data.BYTES_PER_ELEMENT,(Ct+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,it.width,it.height,1,_t,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,_t,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,B,it.width,it.height,ot.depth,0,it.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,_t,zt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,B,it.width,it.height,ot.depth,0,_t,zt,it.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Yt,B,pt[0].width,pt[0].height);for(let mt=0,se=pt.length;mt<se;mt++)it=pt[mt],A.format!==sn?_t!==null?vt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,_t,it.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,it.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,_t,zt,it.data):e.texImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,_t,zt,it.data)}else if(A.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,B,ot.width,ot.height,ot.depth),Rt)if(A.layerUpdates.size>0){let mt=Lu(ot.width,ot.height,A.format,A.type);for(let se of A.layerUpdates){let Ht=ot.data.subarray(se*mt/ot.data.BYTES_PER_ELEMENT,(se+1)*mt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ot.width,ot.height,1,_t,zt,Ht)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,zt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ot.width,ot.height,ot.depth,0,_t,zt,ot.data);else if(A.isData3DTexture)vt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Yt,B,ot.width,ot.height,ot.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,zt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,B,ot.width,ot.height,ot.depth,0,_t,zt,ot.data);else if(A.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(i.TEXTURE_2D,Yt,B,ot.width,ot.height);else{let mt=ot.width,se=ot.height;for(let Ht=0;Ht<Yt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,B,mt,se,0,_t,zt,null),mt>>=1,se>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==mt){mt.appendChild(ot),d.add(A),mt.onpaint=le=>{let ln=le.changedElements;for(let Ci of d)ln.includes(Ci.image)&&(Ci.needsUpdate=!0)},mt.requestPaint();return}let se;try{se=mt.getElementImageDefaultSize(ot)}catch(le){if(le.name!=="InvalidStateError")throw le;mt.requestPaint();return}let Ht=Math.ceil(se.width),Ct=Math.ceil(se.height);if(Ht===0||Ct===0)return;(Tt||F.__width!==Ht||F.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Ht,F.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Ht,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&Tt){let mt=jt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,B,mt.width,mt.height)}for(let mt=0,se=pt.length;mt<se;mt++)it=pt[mt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,_t,zt,it):e.texImage2D(i.TEXTURE_2D,mt,B,_t,zt,it);A.generateMipmaps=!1}else if(vt){if(Tt){let mt=jt(ot);e.texStorage2D(i.TEXTURE_2D,Yt,B,mt.width,mt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,zt,ot)}else e.texImage2D(i.TEXTURE_2D,0,B,_t,zt,ot);w(A)&&A.mipmapsAutoUpdate===!0&&y(dt),bt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function te(F,A,K){if(A.image.length!==6)return;let dt=Dt(F,A),ht=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let yt=n.get(ht);if(ht.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+K);let bt=xe.getPrimaries(xe.workingColorSpace),at=A.colorSpace===Es?null:xe.getPrimaries(A.colorSpace),ot=A.colorSpace===Es||bt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,zt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ct=0;Ct<6;Ct++)!_t&&!zt?B[Ct]=_(A.image[Ct],!0,s.maxCubemapSize):B[Ct]=zt?A.image[Ct].image:A.image[Ct],B[Ct]=$t(A,B[Ct]);let it=B[0],pt=r.convert(A.format,A.colorSpace),vt=r.convert(A.type),Tt=S(A.internalFormat,pt,vt,A.normalized,A.colorSpace),Rt=A.isVideoTexture!==!0,Yt=yt.__version===void 0||dt===!0,mt=ht.dataReady,se=b(A,it);xt(i.TEXTURE_CUBE_MAP,A);let Ht;if(A.isDepthTexture){if(Tt=v(A.format===Qi,A.type),Yt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,it.width,it.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,it.width,it.height,0,pt,vt,null)}else if(_t){Rt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Tt,it.width,it.height);for(let Ct=0;Ct<6;Ct++){Ht=B[Ct].mipmaps;for(let le=0;le<Ht.length;le++){let ln=Ht[le];A.format!==sn?pt!==null?Rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,ln.width,ln.height,pt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,Tt,ln.width,ln.height,0,ln.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,ln.width,ln.height,pt,vt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,Tt,ln.width,ln.height,0,pt,vt,ln.data)}}}else{if(Ht=A.mipmaps,Rt&&Yt){Ht.length>0&&se++;let Ct=jt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Tt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(zt){Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,B[Ct].width,B[Ct].height,pt,vt,B[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,B[Ct].width,B[Ct].height,0,pt,vt,B[Ct].data);for(let le=0;le<Ht.length;le++){let Ci=Ht[le].image[Ct].image;Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,Ci.width,Ci.height,pt,vt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,Tt,Ci.width,Ci.height,0,pt,vt,Ci.data)}}else{Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,pt,vt,B[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,pt,vt,B[Ct]);for(let le=0;le<Ht.length;le++){let ln=Ht[le];Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,pt,vt,ln.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,Tt,pt,vt,ln.image[Ct])}}}w(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ot(F,A,K,dt,ht,yt){let bt=r.convert(K.format,K.colorSpace),at=r.convert(K.type),ot=S(K.internalFormat,bt,at,K.normalized,K.colorSpace),_t=n.get(A),zt=n.get(K);if(zt.__renderTarget=A,!_t.__hasExternalTextures){let B=Math.max(1,A.width>>yt),it=Math.max(1,A.height>>yt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,yt,ot,B,it,A.depth,0,bt,at,null):e.texImage2D(ht,yt,ot,B,it,0,bt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ht,zt.__webglTexture,0,We(A)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ht,zt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(F,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let dt=A.depthTexture,ht=dt&&dt.isDepthTexture?dt.type:null,yt=v(A.stencilBuffer,ht),bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(A),yt,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(A),yt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,yt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,F)}else{let dt=A.textures;for(let ht=0;ht<dt.length;ht++){let yt=dt[ht],bt=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),ot=S(yt.internalFormat,bt,at,yt.normalized,yt.colorSpace);Mt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(A),ot,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(A),ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(F,A,K){let dt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(A.depthTexture);ht.__renderTarget=A;let yt=dt?A.depthTexture.image[0]:A.depthTexture.image;(!ht.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),dt?V(A.depthTexture,0):k(A.depthTexture,0);let bt=ht.__webglTexture,at=We(A),ot=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,_t=A.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)Mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ot,bt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ot,bt,0);else if(A.depthTexture.format===Qi)Mt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ot,bt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ot,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(F){let A=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let dt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",ht)};dt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=dt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let dt=0;dt<6;dt++)he(A.__webglFramebuffer[dt],F,dt);else F.texture.mipmaps.length>0?he(A.__webglFramebuffer[0],F,0):he(A.__webglFramebuffer,F,0);else if(K){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=i.createRenderbuffer(),oe(A.__webglDepthbuffer[dt],F,!1);else{let ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,yt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),oe(A.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(F,A,K){let dt=n.get(F);A!==void 0&&Ot(dt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&on(F)}function mn(F){let A=F.texture,K=n.get(F),dt=n.get(A);F.addEventListener("dispose",L),P(F);let ht=F.textures,yt=F.isWebGLCubeRenderTarget===!0,bt=ht.length>1;if(bt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=A.version,a.memory.textures++),yt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ot=0;ot<A.mipmaps.length;ot++)K.__webglFramebuffer[at][ot]=i.createFramebuffer()}else K.__webglFramebuffer[at]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)K.__webglFramebuffer[at]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(bt)for(let at=0,ot=ht.length;at<ot;at++){let _t=n.get(ht[at]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Mt(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let ot=ht[at];K.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let _t=r.convert(ot.format,ot.colorSpace),zt=r.convert(ot.type),B=S(ot.internalFormat,_t,zt,ot.normalized,ot.colorSpace,F.isXRRenderTarget===!0),it=We(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,B,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)Ot(K.__webglFramebuffer[at][ot],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else Ot(K.__webglFramebuffer[at],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);w(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let at=0,ot=ht.length;at<ot;at++){let _t=ht[at],zt=n.get(_t),B=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,zt.__webglTexture),xt(B,_t),Ot(K.__webglFramebuffer,F,_t,i.COLOR_ATTACHMENT0+at,B,0),w(_t)&&y(B)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,dt.__webglTexture),xt(at,A),A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)Ot(K.__webglFramebuffer[ot],F,A,i.COLOR_ATTACHMENT0,at,ot);else Ot(K.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,at,0);w(A)?y(at):A.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&on(F)}function X(F){let A=F.textures;for(let K=0,dt=A.length;K<dt;K++){let ht=A[K];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let yt=E(F),bt=n.get(ht).__webglTexture;e.bindTexture(yt,bt),y(yt),e.unbindTexture()}}}let gi=[];function Ge(F){if(F.samples>0){if(Mt(F)===!1){let A=F.textures,K=F.width,dt=F.height,ht=i.COLOR_BUFFER_BIT,yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(F),at=A.length>1;if(at)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let zt=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,K,dt,0,0,K,dt,ht,i.NEAREST),o===!0&&(gi.length=0,gi.push(i.COLOR_ATTACHMENT0+_t),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gi.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let zt=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&o){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function We(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gn(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function $t(F,A){let K=F.colorSpace,dt=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==gr&&K!==Es&&(xe.getTransfer(K)===Re?(dt!==sn||ht!==ci)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",K)),A}function jt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=R,this.getTextureUnits=N,this.setTextureUnits=G,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=O,this.setTextureCube=V,this.rebindTextures=Ne,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Mt,this.dispose=q}function c_(i,t){function e(n,s=Es){let r,a=xe.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===Mu)return i.RGB;if(n===sn)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===bu)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===jn)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===oo||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Sc||n===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===lo||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",f=new Vu,p={},_=e.getContextAttributes(),w=null,y=null,E=[],S=[],v=new qt,b=null,P=null,T=new On;T.viewport=new re;let I=new On;I.viewport=new re;let L=[T,I],D=new Wl,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let k=E[M];return k===void 0&&(k=new sa,E[M]=k),k.getTargetRaySpace()},this.getControllerGrip=function(M){let k=E[M];return k===void 0&&(k=new sa,E[M]=k),k.getGripSpace()},this.getHand=function(M){let k=E[M];return k===void 0&&(k=new sa,E[M]=k),k.getHandSpace()};function Z(M){let k=S.indexOf(M.inputSource);if(k===-1)return;let z=E[k];z!==void 0&&(z.update(M.inputSource,M.frame,c||a),z.dispatchEvent({type:M.type,data:M.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",lt);for(let M=0;M<E.length;M++){let k=S[M];k!==null&&(S[M]=null,E[M].disconnect(k))}H=null,q=null,f.reset();for(let M in p)delete p[M];if(t.setRenderTarget(w),m=null,u=null,d=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let M=P.camera;M.fov=P.fov,M.zoom=P.zoom,M.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){l=M,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",lt),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,O=null,V=null;_.depth&&(V=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Qi:$i,O=_.stencil?Mr:hi);let Y={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Y),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new en(u.textureWidth,u.textureHeight,{format:sn,type:ci,depthTexture:new zi(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new en(m.framebufferWidth,m.framebufferHeight,{format:sn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function lt(M){for(let k=0;k<M.removed.length;k++){let z=M.removed[k],O=S.indexOf(z);O>=0&&(S[O]=null,E[O].disconnect(z))}for(let k=0;k<M.added.length;k++){let z=M.added[k],O=S.indexOf(z);if(O===-1){for(let Y=0;Y<E.length;Y++)if(Y>=S.length){S.push(z),O=Y;break}else if(S[Y]===null){S[Y]=z,O=Y;break}if(O===-1)break}let V=E[O];V&&V.connect(z)}}function U(M,k){k===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(k.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let k=M.near,z=M.far;f.texture!==null&&(f.depthNear>0&&(k=f.depthNear),f.depthFar>0&&(z=f.depthFar)),D.near=I.near=T.near=k,D.far=I.far=T.far=z,(H!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,q=D.far),D.layers.mask=M.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let O=M.parent,V=D.cameras;U(D,O);for(let Y=0;Y<V.length;Y++)U(V[Y],O);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&M.isPerspectiveCamera&&(P={camera:M,fov:M.fov,zoom:M.zoom}),R(M,D,O)};function R(M,k,z){z===null?M.matrix.copy(k.matrixWorld):(M.matrix.copy(z.matrixWorld),M.matrix.invert(),M.matrix.multiply(k.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=El*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return o},this.setFoveation=function(M){o=M,u!==null&&(u.fixedFoveation=M),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=M)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(M){return p[M]};let N=null;function G(M,k){if(h=k.getViewerPose(c||a),g=k,h!==null){let z=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let O=!1;z.length!==D.cameras.length&&(D.cameras.length=0,O=!0);for(let st=0;st<z.length;st++){let xt=z[st],Dt=null;if(m!==null)Dt=m.getViewport(xt);else{let Wt=d.getViewSubImage(u,xt);Dt=Wt.viewport,st===0&&(t.setRenderTargetTextures(y,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(y))}let Ft=L[st];Ft===void 0&&(Ft=new On,Ft.layers.enable(st),Ft.viewport=new re,L[st]=Ft),Ft.matrix.fromArray(xt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(xt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),st===0&&(D.matrix.copy(Ft.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),O===!0&&D.cameras.push(Ft)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let st=d.getDepthInformation(z[0]);st&&st.isValid&&st.texture&&f.init(st,s.renderState)}if(V&&V.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let st=0;st<z.length;st++){let xt=z[st].camera;if(xt){let Dt=p[xt];Dt||(Dt=new Za,p[xt]=Dt);let Ft=d.getCameraImage(xt);Dt.sourceTexture=Ft}}}}for(let z=0;z<E.length;z++){let O=S[z],V=E[z];O!==null&&V!==void 0&&V.update(O,k,c||a)}N&&N(M,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let nt=new Dp;nt.setAnimationLoop(G),this.setAnimationLoop=function(M){N=M},this.dispose=function(){}}},f_=new be,Gp=new Qt;Gp.set(-1,0,0,0,1,0,0,0,1);function d_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Cu(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,y)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&l(f,p)):p.isPointsMaterial?o(f,p,_,w):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Jn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Jn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,y=_.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Gp),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function l(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function o(f,p,_,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=w*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={};function a(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function l(_,w){let y=s[_.id];y===void 0&&(g(_),y=o(_),s[_.id]=y,_.addEventListener("dispose",f));let E=w.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function o(_){let w=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,v=y.length;S<v;S++){let b=y[S];if(Array.isArray(b))for(let P=0,T=b.length;P<T;P++)h(b[P],S,P,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,y,E){if(u(_,w,y,E)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let T=v[P],I=x(T,!0);d(T,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function u(_,w,y,E){let S=_.value,v=w+"_"+y;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let b=E[v],P=!1;for(let T=0;T<S.length;T++)m(S[T],b,T)===!0&&(P=!0);return P}return m(S,E,v)}function m(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let E=w[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,y=0,E=16;for(let v=0,b=w.length;v<b;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let T=0,I=P.length;T<I;T++){let L=P[T],D=Array.isArray(L.value)?L.value:[L.value],H=Array.isArray(w[v])||Array.isArray(L.value),q=y;for(let J=0,lt=D.length;J<lt;J++){let U=D[J],R=x(U,H),N=y%E,G=N%R.boundary,nt=N+G;y+=G,nt!==0&&E-nt<R.storage&&(y+=E-nt),J===0&&(q=y),y+=R.storage}let Z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Z((y-q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=q}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(_){let w=_.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:p}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function g_(){return ji===null&&(ji=new oi(m_,16,16,jn,Pn),ji.name="DFG_LUT",ji.minFilter=Pe,ji.magFilter=Pe,ji.wrapS=ei,ji.wrapT=ei,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Nc=class{constructor(t={}){let{canvas:e=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=ci}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=m,f=new Set([Ql,Kl,Jl]),p=new Set([ci,hi,fa,Mr,Yl,Zl]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,L=null,D=null,H=null,q=null;this._outputColorSpace=Yn;let Z=0,J=0,lt=null,U=-1,R=null,N=new re,G=new re,nt=null,M=new ve(0),k=0,z=e.width,O=e.height,V=1,Y=null,ct=null,st=new re(0,0,z,O),xt=new re(0,0,z,O),Dt=!1,Ft=new vr,Wt=new Pl,Kt=!1,te=!1,Ot=new be,oe=new j,he=new re,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function mn(){return lt===null?V:1}let X=n;function gi(C,W){return e.getContext(C,W)}let Ge,We,Mt,gn,$t,jt,F,A,K,dt,ht,yt,bt,at,ot,_t,zt,B,it,pt,vt,Tt,Rt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),X===null){let W="webgl2";if(X=gi(W,C),X===null)throw gi(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(C){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Xt("WebGLRenderer: "+C.message),C}function Yt(){Ge=new Av(X),Ge.init(),vt=new c_(X,Ge),We=new gv(X,Ge,t,vt),Mt=new o_(X,Ge),We.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),D=X.createFramebuffer(),H=X.createFramebuffer(),q=X.createFramebuffer(),gn=new Pv(X),$t=new $y,jt=new l_(X,Ge,Mt,$t,We,vt,gn),F=new Tv(T),A=new Cg(X),Tt=new pv(X,A),K=new Rv(X,A,gn,Tt),dt=new Lv(X,K,A,Tt,gn),B=new Iv(X,We,jt),ot=new xv($t),ht=new Xy(T,F,Ge,We,Tt,ot),yt=new d_(T,$t),bt=new Zy,at=new e_(Ge),zt=new dv(T,F,Mt,dt,g,o),_t=new a_(T,dt,We),Rt=new p_(X,gn,We,Mt),it=new mv(X,Ge,gn),pt=new Cv(X,Ge,gn),gn.programs=ht.programs,T.capabilities=We,T.extensions=Ge,T.properties=$t,T.renderLists=bt,T.shadowMap=_t,T.state=Mt,T.info=gn}x!==ci&&(P=new Fv(x,e.width,e.height,l,s,r));let mt=new Gu(T,X);this.xr=mt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=Ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C===void 0||C===V||(V=C,this.setSize(z,O,!1))},this.getSize=function(C){return C.set(z,O)},this.setSize=function(C,W,et=!0){if(mt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,O=W,e.width=Math.floor(C*V),e.height=Math.floor(W*V),et===!0&&(e.style.width=C+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(z*V,O*V).floor()},this.setDrawingBufferSize=function(C,W,et){z=C,O=W,V=et,e.width=Math.floor(C*et),e.height=Math.floor(W*et),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(x===ci){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,W,et,Q){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,W,et,Q),Mt.viewport(N.copy(st).multiplyScalar(mn()).round())},this.getScissor=function(C){return C.copy(xt)},this.setScissor=function(C,W,et,Q){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,W,et,Q),Mt.scissor(G.copy(xt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(C){Mt.setScissorTest(Dt=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,et=!0){let Q=0;if(C){let tt=!1;if(lt!==null){let wt=lt.texture.format;tt=f.has(wt)}if(tt){let wt=lt.texture.type,Ut=p.has(wt),St=zt.getClearColor(),It=zt.getClearAlpha(),Gt=St.r,Jt=St.g,ge=St.b;Ut?(_[0]=Gt,_[1]=Jt,_[2]=ge,_[3]=It,X.clearBufferuiv(X.COLOR,0,_)):(w[0]=Gt,w[1]=Jt,w[2]=ge,w[3]=It,X.clearBufferiv(X.COLOR,0,w))}else Q|=X.COLOR_BUFFER_BIT}W&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P!==null&&P.dispose(),zt.dispose(),bt.dispose(),at.dispose(),jt.dispose(),$t.dispose(),F.dispose(),dt.dispose(),K.dispose(),Tt.dispose(),Rt.dispose(),ht.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",$f),mt.removeEventListener("sessionend",Yf),ar.stop()};function se(C){C.preventDefault(),Au("WebGLRenderer: Context Lost."),I=!0}function Ht(){Au("WebGLRenderer: Context Restored."),I=!1;let C=gn.autoReset,W=_t.enabled,et=_t.autoUpdate,Q=_t.needsUpdate,tt=_t.type;Yt(),gn.autoReset=C,_t.enabled=W,_t.autoUpdate=et,_t.needsUpdate=Q,_t.type=tt}function Ct(C){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let W=C.target;W.removeEventListener("dispose",le),ln(W)}function ln(C){Ci(C),$t.remove(C)}function Ci(C){let W=$t.get(C).programs;W!==void 0&&(W.forEach(function(et){ht.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,et,Q,tt,wt){W===null&&(W=on);let Ut=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=Um(C,W,et,Q,tt);Mt.setMaterial(Q,Ut);let It=et.index,Gt=1;if(Q.wireframe===!0){if(It=K.getWireframeAttribute(et),It===void 0)return;Gt=2}let Jt=et.drawRange,ge=et.attributes.position,Bt=Jt.start*Gt,de=(Jt.start+Jt.count)*Gt;wt!==null&&(Bt=Math.max(Bt,wt.start*Gt),de=Math.min(de,(wt.start+wt.count)*Gt)),It!==null?(Bt=Math.max(Bt,0),de=Math.min(de,It.count)):ge!=null&&(Bt=Math.max(Bt,0),de=Math.min(de,ge.count));let Ke=de-Bt;if(Ke<0||Ke===1/0)return;Tt.setup(tt,Q,St,et,It);let ze,Ce=it;if(It!==null&&(ze=A.get(It),Ce=pt,Ce.setIndex(ze)),tt.isMesh)Q.wireframe===!0?(Mt.setLineWidth(Q.wireframeLinewidth*mn()),Ce.setMode(X.LINES)):Ce.setMode(X.TRIANGLES);else if(tt.isLine){let Nn=Q.linewidth;Nn===void 0&&(Nn=1),Mt.setLineWidth(Nn*mn()),tt.isLineSegments?Ce.setMode(X.LINES):tt.isLineLoop?Ce.setMode(X.LINE_LOOP):Ce.setMode(X.LINE_STRIP)}else tt.isPoints?Ce.setMode(X.POINTS):tt.isSprite&&Ce.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Ce.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Nn=tt._multiDrawStarts,kt=tt._multiDrawCounts,$n=tt._multiDrawCount,Ee=It?A.get(It).bytesPerElement:1,or=$t.get(Q).currentProgram.getUniforms();for(let zn=0;zn<$n;zn++)or.setValue(X,"_gl_DrawID",zn),Ce.render(Nn[zn]/Ee,kt[zn])}else if(tt.isInstancedMesh)Ce.renderInstances(Bt,Ke,tt.count);else if(et.isInstancedBufferGeometry){let Nn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,kt=Math.min(et.instanceCount,Nn);Ce.renderInstances(Bt,Ke,kt)}else Ce.render(Bt,Ke)};function Xf(C,W,et,Q){L!==null&&C.isNodeMaterial&&L.setObject(Q,C),Kt===!0&&ot.setState(C,et,!1),C.transparent===!0&&C.side===un&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,La(C,W,Q),C.side=Ki,C.needsUpdate=!0,La(C,W,Q),C.side=un):La(C,W,Q)}this.compile=function(C,W,et=null){et===null&&(et=C),L!==null&&L.renderStart(C,W,et),S=at.get(et),S.init(W),b.push(S),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),C!==et&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),te=this.localClippingEnabled,Kt=ot.init(this.clippingPlanes,te),Kt===!0&&ot.setGlobalState(this.clippingPlanes,W),L!==null&&_t.render(S.state.shadowsArray,et,W);let Q=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let wt=tt.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let St=wt[Ut];Xf(St,et,W,tt),Q.add(St)}else Xf(wt,et,W,tt),Q.add(wt)}),S=b.pop(),L!==null&&L.renderEnd(),Q},this.compileAsync=function(C,W,et=null){let Q=this.compile(C,W,et);return new Promise(tt=>{function wt(){if(Q.forEach(function(Ut){let It=$t.get(Ut).currentProgram;(It===void 0||It.isReady())&&Q.delete(Ut)}),Q.size===0){tt(C);return}setTimeout(wt,10)}Ge.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Sh=null;function Nm(C){Sh&&Sh(C)}function $f(){ar.stop()}function Yf(){ar.start()}let ar=new Dp;ar.setAnimationLoop(Nm),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(C){Sh=C,mt.setAnimationLoop(C),C===null?ar.stop():ar.start()},mt.addEventListener("sessionstart",$f),mt.addEventListener("sessionend",Yf),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,W);let et=mt.enabled===!0&&mt.isPresenting===!0,Q=P!==null&&(lt===null||et)&&P.begin(T,lt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,W,lt),S=at.get(C,b.length),S.init(W),S.state.textureUnits=jt.getTextureUnits(),b.push(S),Ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Wt.setFromArrayCamera(W):Ft.setFromProjectionMatrix(Ot,vi,W.reversedDepth),te=this.localClippingEnabled,Kt=ot.init(this.clippingPlanes,te),E=bt.get(C,v.length),E.init(),v.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&Eh(Ut,W,-1/0,T.sortObjects)}Eh(C,W,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Y,ct),Ne=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ne&&zt.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&ot.beginShadows();let tt=S.state.shadowsArray;if(_t.render(tt,C,W),Kt===!0&&ot.endShadows(),(Q&&P.hasRenderPass())===!1){let Ut=E.opaque,St=E.transmissive;if(S.setupLights(),W.isArrayCamera){let It=W.cameras;if(St.length>0)for(let Gt=0,Jt=It.length;Gt<Jt;Gt++){let ge=It[Gt];Jf(Ut,St,C,ge)}Ne&&zt.render(C);for(let Gt=0,Jt=It.length;Gt<Jt;Gt++){let ge=It[Gt];Zf(E,C,ge,ge.viewport)}}else St.length>0&&Jf(Ut,St,C,W),Ne&&zt.render(C),Zf(E,C,W)}lt!==null&&J===0&&(jt.updateMultisampleRenderTarget(lt),jt.updateRenderTargetMipmap(lt)),Q&&P.end(T),C.isScene===!0&&C.onAfterRender(T,C,W),Tt.resetDefaultState(),U=-1,R=null,b.pop(),b.length>0?(S=b[b.length-1],jt.setTextureUnits(S.state.textureUnits),Kt===!0&&ot.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function Eh(C,W,et,Q){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Ut=W.isArrayCamera?Wt:Ft;if(!C.frustumCulled||C.intersectsFrustum(Ut)){Q&&he.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);let St=dt.update(C),It=C.material;It.visible&&E.push(C,St,It,et,he.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let Ut=W.isArrayCamera?Wt:Ft;if(!C.frustumCulled||C.intersectsFrustum(Ut)){let St=dt.update(C),It=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),he.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),he.copy(St.boundingSphere.center)),he.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(It)){let Gt=St.groups;for(let Jt=0,ge=Gt.length;Jt<ge;Jt++){let Bt=Gt[Jt],de=It[Bt.materialIndex];de&&de.visible&&E.push(C,St,de,et,he.z,Bt,W)}}else It.visible&&E.push(C,St,It,et,he.z,null,W)}}}let wt=C.children;for(let Ut=0,St=wt.length;Ut<St;Ut++)Eh(wt[Ut],W,et,Q)}function Zf(C,W,et,Q){let{opaque:tt,transmissive:wt,transparent:Ut}=C;S.setupLightsView(et),Kt===!0&&ot.setGlobalState(T.clippingPlanes,et),Q&&Mt.viewport(N.copy(Q)),tt.length>0&&Vo(tt,W,et),wt.length>0&&Vo(wt,W,et),Ut.length>0&&Vo(Ut,W,et),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Jf(C,W,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new en(1,1,{generateMipmaps:!0,type:Bt?Pn:ci,minFilter:Qn,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let wt=S.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||N;wt.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let St=T.getRenderTarget(),It=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(wt),T.getClearColor(M),k=T.getClearAlpha(),k<1&&T.setClearColor(16777215,.5),T.clear(),Ne&&zt.render(et);let Jt=T.toneMapping;T.toneMapping=_i;let ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Kt===!0&&ot.setGlobalState(T.clippingPlanes,Q),Vo(C,et,Q),jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let de=0,Ke=W.length;de<Ke;de++){let ze=W[de],{object:Ce,geometry:Nn,material:kt,group:$n}=ze;if(kt.side===un&&Ce.layers.test(Q.layers)){let Ee=kt.side;kt.side=Jn,kt.needsUpdate=!0,Kf(Ce,et,Q,Nn,kt,$n),kt.side=Ee,kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt))}T.setRenderTarget(St,It,Gt),T.setClearColor(M,k),ge!==void 0&&(Q.viewport=ge),T.toneMapping=Jt}function Vo(C,W,et){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,wt=C.length;tt<wt;tt++){let Ut=C[tt],{object:St,geometry:It,group:Gt}=Ut,Jt=Ut.material;Jt.allowOverride===!0&&Q!==null&&(Jt=Q),St.layers.test(et.layers)&&Kf(St,W,et,It,Jt,Gt)}}function Kf(C,W,et,Q,tt,wt){L!==null&&tt.isNodeMaterial&&L.setObject(C,tt),C.onBeforeRender(T,W,et,Q,tt,wt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(T,W,et,Q,C,wt),tt.transparent===!0&&tt.side===un&&tt.forceSinglePass===!1?(tt.side=Jn,tt.needsUpdate=!0,T.renderBufferDirect(et,W,Q,tt,C,wt),tt.side=Ki,tt.needsUpdate=!0,T.renderBufferDirect(et,W,Q,tt,C,wt),tt.side=un):T.renderBufferDirect(et,W,Q,tt,C,wt),C.onAfterRender(T,W,et,Q,tt,wt)}function Qf(C){let W=0;for(let et of C)et.texture!==null&&W++;return W}function La(C,W,et){W.isScene!==!0&&(W=on);let Q=$t.get(C),tt=S.state.lights,wt=S.state.shadowsArray,Ut=tt.state.version,St=ht.getParameters(C,tt.state,wt,W,et,S.state.lightProbeGridArray),It=ht.getProgramCacheKey(St),Gt=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let Jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=F.get(C.envMap||Q.environment,Jt),Q.envMapRotation=Q.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",le),Gt=new Map,Q.programs=Gt,Q.programVariants=new Map);let ge=Gt.get(It);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===Ut)return td(C,St),ge}else St.uniforms=ht.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,et,St),C.onBeforeCompile(St,T),ge=ht.acquireProgram(St,It),Gt.set(It,ge),Q.uniforms=St.uniforms;let Bt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),td(C,St),Q.needsLights=Om(C),Q.lightsStateVersion=Ut,Q.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Qf(S.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function zm(C,W,et,Q,tt){let wt=$t.get(C),Ut=wt.currentProgram.id+","+Q+","+tt,St=wt.programVariants.get(Ut);return St===void 0?(St=La(C,W,et),wt.programVariants.set(Ut,St)):(wt.currentProgram=St,wt.uniformsList=null,wt.outputColorSpace=Q,wt.toneMapping=tt),St}function jf(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=da.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function td(C,W){let et=$t.get(C);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Um(C,W,et,Q,tt){W.isScene!==!0&&(W=on),jt.resetTextureUnits();let wt=W.fog,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,St=lt===null?T.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:xe.workingColorSpace,It=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Gt=F.get(Q.envMap||Ut,It),Jt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ge=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!et.morphAttributes.position,de=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color,ze=_i;Q.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ze=T.toneMapping);let Ce=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Nn=Ce!==void 0?Ce.length:0,kt=$t.get(Q),$n=S.state.lights;if(Kt===!0&&(te===!0||C!==R)){let Ue=C===R&&Q.id===U;ot.setState(Q,C,Ue)}let Ee=!1,or=!1;Q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==$n.state.version||tt.isBatchedMesh&&kt.batching===!1||!tt.isBatchedMesh&&kt.batching===!0||tt.isBatchedMesh&&kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&kt.instancing===!1||!tt.isInstancedMesh&&kt.instancing===!0||tt.isSkinnedMesh&&kt.skinning===!1||!tt.isSkinnedMesh&&kt.skinning===!0||tt.isInstancedMesh&&kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&kt.instancingMorph===!1&&tt.morphTexture!==null||kt.envMap!==Gt||Q.fog===!0&&kt.fog!==wt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==Jt||kt.vertexTangents!==ge||kt.morphTargets!==Bt||kt.morphNormals!==de||kt.morphColors!==Ke||kt.morphTargetsCount!==Nn||kt.numLightProbeGrids!==Qf(S.state.lightProbeGridArray)?Ee=!0:(kt.outputColorSpace!==St||kt.toneMapping!==ze)&&(or=!0):(Ee=!0,kt.__version=Q.version);let zn=kt.currentProgram;(Ee===!0||or===!0)&&(zn=or===!0?zm(Q,W,tt,St,ze):La(Q,W,tt),L&&Q.isNodeMaterial&&L.onUpdateProgram(Q,zn,kt));let Go=!1,Ns=!1,lr=!1,Me=zn.getUniforms(),Tn=kt.uniforms;if(Mt.useProgram(zn.program)&&(Go=!0,Ns=!0,lr=!0),Q.id!==U&&(U=Q.id,Ns=!0),Go||R!==C){Mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Me.setValue(X,"projectionMatrix",C.projectionMatrix),Me.setValue(X,"viewMatrix",C.matrixWorldInverse);let xn=Me.map.cameraPosition;xn!==void 0&&xn.setValue(X,oe.setFromMatrixPosition(C.matrixWorld)),We.logarithmicDepthBuffer&&Me.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Ns=!0,lr=!0)}if(kt.needsLights&&($n.state.sunShadowMap.length>0&&Me.setValue(X,"sunShadowMap",$n.state.sunShadowMap,jt),$n.state.directionalShadowMap.length>0&&Me.setValue(X,"directionalShadowMap",$n.state.directionalShadowMap,jt),$n.state.spotShadowMap.length>0&&Me.setValue(X,"spotShadowMap",$n.state.spotShadowMap,jt),$n.state.pointShadowMap.length>0&&Me.setValue(X,"pointShadowMap",$n.state.pointShadowMap,jt)),tt.isSkinnedMesh){Me.setOptional(X,tt,"bindMatrix"),Me.setOptional(X,tt,"bindMatrixInverse");let Ue=tt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Me.setValue(X,"boneTexture",Ue.boneTexture,jt))}tt.isBatchedMesh&&(Me.setOptional(X,tt,"batchingTexture"),Me.setValue(X,"batchingTexture",tt._matricesTexture,jt),Me.setOptional(X,tt,"batchingIdTexture"),Me.setValue(X,"batchingIdTexture",tt._indirectTexture,jt),Me.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Me.setValue(X,"batchingColorTexture",tt._colorsTexture,jt));let Pi=et.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&B.update(tt,et,zn),(Ns||kt.receiveShadow!==tt.receiveShadow)&&(kt.receiveShadow=tt.receiveShadow,Me.setValue(X,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Tn.envMapIntensity.value=W.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=g_()),Ns){if(Me.setValue(X,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&km(Tn,lr),wt&&Q.fog===!0&&yt.refreshFogUniforms(Tn,wt),yt.refreshMaterialUniforms(Tn,Q,V,O,S.state.transmissionRenderTarget[C.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ue=y,xn=0;for(let Vi of S.state.lightProbeGridArray)Vi.texture!==null&&(Ue.textures[xn]=Vi.texture,Ue.min[xn]=Vi.boundingBox.min,Ue.max[xn]=Vi.boundingBox.max,Ue.resolution[xn]=Vi.resolution,Ue.intensity[xn]=Vi.intensity,xn++);for(let Vi in Ue)Ue[Vi].length=xn;Tn.probesSH.value=Ue.textures,Tn.probesMin.value=Ue.min,Tn.probesMax.value=Ue.max,Tn.probesResolution.value=Ue.resolution,Tn.probesIntensity.value=Ue.intensity}da.upload(X,jf(kt),Tn,jt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(da.upload(X,jf(kt),Tn,jt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(X,"center",tt.center),Me.setValue(X,"modelViewMatrix",tt.modelViewMatrix),Me.setValue(X,"normalMatrix",tt.normalMatrix),Me.setValue(X,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ue=Q.uniformsGroups;for(let xn=0,Vi=Ue.length;xn<Vi;xn++){let nd=Ue[xn];Rt.update(nd,zn),Rt.bind(nd,zn)}}return zn}function km(C,W){C.ambientLightColor.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Om(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(C,W,et){let Q=$t.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),$t.get(C.texture).__webglTexture=W,$t.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let et=$t.get(C);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,et=0){lt=C,Z=W,J=et;let Q=null,tt=!1,wt=!1;if(C){let St=$t.get(C);if(St.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(X.FRAMEBUFFER,St.__webglFramebuffer),N.copy(C.viewport),G.copy(C.scissor),nt=C.scissorTest,Mt.viewport(N),Mt.scissor(G),Mt.setScissorTest(nt),U=-1;return}else if(St.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(St.__hasExternalTextures)jt.rebindTextures(C,$t.get(C.texture).__webglTexture,$t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Jt=C.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&$t.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let It=C.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let Gt=$t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?Q=Gt[W][et]:Q=Gt[W],tt=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?Q=$t.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?Q=Gt[et]:Q=Gt,N.copy(C.viewport),G.copy(C.scissor),nt=C.scissorTest}else N.copy(st).multiplyScalar(V).round(),G.copy(xt).multiplyScalar(V).round(),nt=Dt;if(et!==0&&(Q=D),Mt.bindFramebuffer(X.FRAMEBUFFER,Q)&&Mt.drawBuffers(C,Q),Mt.viewport(N),Mt.scissor(G),Mt.setScissorTest(nt),tt){let St=$t.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,St.__webglTexture,et)}else if(wt){let St=W;for(let It=0;It<C.textures.length;It++){let Gt=$t.get(C.textures[It]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+It,Gt.__webglTexture,et,St)}}else if(C!==null&&et!==0){let St=$t.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,et)}U=-1};function ed(C){let W=$t.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=We.textureFormatReadable(C.format),W.__typeReadable=We.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,et,Q,tt,wt,Ut,St=0){if(!(C&&C.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Gt=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,It);try{let Jt=C.textures[St],ge=Jt.format,Bt=Jt.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let de=ed(Jt);if(de.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Q&&et>=0&&et<=C.height-tt&&X.readPixels(W,et,Q,tt,vt.convert(ge),vt.convert(Bt),wt)}finally{Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,W,et,Q,tt,wt,Ut,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(W>=0&&W<=C.width-Q&&et>=0&&et<=C.height-tt){let Gt=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,It);let Jt=C.textures[St],ge=Jt.format,Bt=Jt.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let de=ed(Jt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ke),X.bufferData(X.PIXEL_PACK_BUFFER,wt.byteLength,X.STREAM_READ),X.readPixels(W,et,Q,tt,vt.convert(ge),vt.convert(Bt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Gt);let ze=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ap(X,ze,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ke),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,wt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ke),X.deleteSync(ze),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,et=0){let Q=Math.pow(2,-et),tt=Math.floor(C.image.width*Q),wt=Math.floor(C.image.height*Q),Ut=W!==null?W.x:0,St=W!==null?W.y:0;jt.setTexture2D(C,0),Mt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ut,St,tt,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(C,W,et=null,Q=null,tt=0,wt=0){let Ut,St,It,Gt,Jt,ge,Bt,de,Ke,ze=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(et!==null)Ut=et.max.x-et.min.x,St=et.max.y-et.min.y,It=et.isBox3?et.max.z-et.min.z:1,Gt=et.min.x,Jt=et.min.y,ge=et.isBox3?et.min.z:0;else{let Me=Math.pow(2,-tt);Ut=Math.floor(C.width*Me),St=Math.floor(C.height*Me),C.isDataArrayTexture?It=ze.depth:C.isData3DTexture?It=Math.floor(ze.depth*Me):It=1,Gt=0,Jt=0,ge=0}Q!==null?(Bt=Q.x,de=Q.y,Ke=Q.z):(Bt=0,de=0,Ke=0);let Ce=vt.convert(W.format),Nn=vt.convert(W.type),kt;W.isData3DTexture?(jt.setTexture3D(W,0),kt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(jt.setTexture2DArray(W,0),kt=X.TEXTURE_2D_ARRAY):(jt.setTexture2D(W,0),kt=X.TEXTURE_2D),Mt.activeTexture(X.TEXTURE0),Mt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Mt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Mt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let $n=Mt.getParameter(X.UNPACK_ROW_LENGTH),Ee=Mt.getParameter(X.UNPACK_IMAGE_HEIGHT),or=Mt.getParameter(X.UNPACK_SKIP_PIXELS),zn=Mt.getParameter(X.UNPACK_SKIP_ROWS),Go=Mt.getParameter(X.UNPACK_SKIP_IMAGES);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,ze.width),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ze.height),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,Gt),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,ge);let Ns=C.isDataArrayTexture||C.isData3DTexture,lr=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Me=$t.get(C),Tn=$t.get(W),Pi=$t.get(Me.__renderTarget),Ue=$t.get(Tn.__renderTarget);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let xn=0;xn<It;xn++)Ns&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.get(C).__webglTexture,tt,ge+xn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.get(W).__webglTexture,wt,Ke+xn)),X.blitFramebuffer(Gt,Jt,Gt+Ut,Jt+St,Bt,de,Bt+Ut,de+St,X.DEPTH_BUFFER_BIT,X.NEAREST);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||$t.has(C)){let Me=$t.get(C),Tn=$t.get(W);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,H),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,q);for(let Pi=0;Pi<It;Pi++)Ns?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.__webglTexture,tt,ge+Pi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Me.__webglTexture,tt),lr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Tn.__webglTexture,wt,Ke+Pi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Tn.__webglTexture,wt),tt!==0?X.blitFramebuffer(Gt,Jt,Gt+Ut,Jt+St,Bt,de,Bt+Ut,de+St,X.COLOR_BUFFER_BIT,X.NEAREST):lr?X.copyTexSubImage3D(kt,wt,Bt,de,Ke+Pi,Gt,Jt,Ut,St):X.copyTexSubImage2D(kt,wt,Bt,de,Gt,Jt,Ut,St);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else lr?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(kt,wt,Bt,de,Ke,Ut,St,It,Ce,Nn,ze.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(kt,wt,Bt,de,Ke,ze.width,ze.height,It,Ce,ze.data):X.texSubImage3D(kt,wt,Bt,de,Ke,Ut,St,It,Ce,Nn,ze):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,wt,Bt,de,Ut,St,Ce,Nn,ze.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,wt,Bt,de,ze.width,ze.height,Ce,ze.data):X.texSubImage2D(X.TEXTURE_2D,wt,Bt,de,Ut,St,Ce,Nn,ze);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,$n),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ee),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,or),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,zn),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,Go),wt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(kt),Mt.unbindTexture()},this.initRenderTarget=function(C){$t.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){Z=0,J=0,lt=null,Mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var fi=.011111111111111112,In=.7,Ui=90*In,x_=1.3,wi=1,qu=.9,Wp=.55,Xu=8,Vt=0,Lt=1.65;var v_=.25,Bc=5,Te=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"9\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"13\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"25\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0},{k:"net",tab:0,c:4,n:"\uD574\uCD08 \uADF8\uBB3C",w:"\uBAA8\uB798\uB97C \uAF49 \uBD99\uC7A1\uC544 \uC4F8\uB824 \uAC00\uC9C0 \uC54A\uAC8C \uD574\uC694",r:.3,up:1},{k:"reed",tab:0,c:3,n:"\uAC2F\uD480",w:"\uBFCC\uB9AC\uB85C \uBAA8\uB798\uB97C \uBD99\uC7A1\uACE0 \uC870\uAE08\uC529 \uB2E4\uC2DC \uC313\uC544\uC694",r:.18,up:1},{k:"sun",tab:4,c:7,n:"\uD587\uC0B4",w:"\uBAA8\uB4E0 \uBCBD\uC744 \uD55C \uBC88\uC5D0 \uB2E8\uB2E8\uD558\uAC8C \uAD73\uD600\uC694",r:0,free:!0},{k:"surf",tab:5,c:7,n:"\uD070 \uD30C\uB3C4",w:"\uC0C1\uB300 \uC131\uC5D0 \uD070 \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"trio",tab:5,c:7,n:"\uC5F0\uC18D \uD30C\uB3C4",w:"\uD30C\uB3C4 \uC138 \uAC1C\uB97C \uC787\uB2EC\uC544 \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"gang",tab:5,c:5,n:"\uAC8C \uB5BC",w:"\uAC8C \uB124 \uB9C8\uB9AC\uAC00 \uC0C1\uB300 \uC131\uC73C\uB85C \uBAB0\uB824\uAC00\uC694",r:0,free:!0},{k:"rain",tab:5,c:6,n:"\uC18C\uB098\uAE30",w:"\uBE44\uB97C \uB0B4\uB824\uC11C \uC0C1\uB300 \uBCBD\uC744 \uBB34\uB974\uAC8C \uD574\uC694",r:0,free:!0},{k:"ink",tab:5,c:4,n:"\uBA39\uBB3C",w:"\uC0C1\uB300 \uD654\uBA74\uC5D0 \uBA39\uBB3C\uC744 \uBFCC\uB824\uC694",r:0,free:!0},{k:"thief",tab:5,c:4,n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",w:"\uC0C1\uB300 \uC870\uAC1C\uB97C \uD6D4\uCCD0\uC11C \uAC00\uC838\uC640\uC694",r:0,free:!0},{k:"mirror",tab:5,c:5,n:"\uAC70\uC6B8\uC870\uAC1C",w:"\uB2E4\uC74C\uC5D0 \uC624\uB294 \uACF5\uACA9\uC744 \uADF8\uB300\uB85C \uB3CC\uB824\uC918\uC694",r:0,free:!0}],qp=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.sqrt((i[e+1][0]-i[e][0])*(i[e+1][0]-i[e][0])+(i[e+1][1]-i[e][1])*(i[e+1][1]-i[e][1]));return t},Er=i=>Math.max(1,Math.ceil(qp(i)/.5-.12)),Ts=i=>.5+.15*i,go=i=>Math.ceil(Te[i.i].c*(.7+.4*i.lv)),Xp={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694",more:"\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694"},ki=Object.fromEntries(Te.map((i,t)=>[i.k,t])),_n=(i,t,e)=>i<t?t:i>e?e:i,Vn=i=>(i- -4.5)/.0625+.5,Gn=i=>(i- -8)/.0625+.5,Be=(i,t)=>_n(Math.floor(Gn(t)+.5),1,192)*146+_n(Math.floor(Vn(i)+.5),1,144),xo=i=>{let t=()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?i:i=e,t},kc=(i,t,e)=>{let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},es=i=>i*i*(3-2*i),mo=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=es(i-n),a=es(t-s);return(kc(n,s,e)*(1-r)+kc(n+1,s,e)*r)*(1-a)+(kc(n,s+1,e)*(1-r)+kc(n+1,s+1,e)*r)*a},y_=(i,t,e)=>{let n=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=_n((t+3)/3,0,1);return n+=(mo(i*.42+9,t*.2,e)-.5)*.05*s+(mo(i*1.1,t*.8,e+1)-.5)*.022*s+(mo(i*.5,t*.5,e+3)-.5)*.05*(1-s),n},$u=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],ns=(i,t,e)=>{if(i.r)return Math.sqrt((t-i.x)*(t-i.x)+(e-i.z)*(e-i.z))-i.r;let n=i.x1!==void 0?Math.max(i.x1-t,t-i.x2):Math.abs(t-i.x)-i.t/2,s=i.z1!==void 0?Math.max(i.z1-e,e-i.z2):Math.abs(e-i.z)-i.t/2,r=Math.max(n,0),a=Math.max(s,0);return r||a?Math.sqrt(r*r+a*a):Math.max(n,s)},Wu=i=>(i=1+i*i,1/(i*i)),Yu={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4",more:"\uC5F0\uC7A5\uC804 \uD30C\uB3C4"};async function $p(i){let t=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,e=await WebAssembly.compile(t);return()=>{let n=new WebAssembly.Instance(e).exports,s=n.memory.buffer,r=a=>new Float32Array(s,n.field(a),28324);return{x:n,b0:r(0),b:r(1),o:r(2),h:r(3),u:r(4),v:r(5),s:r(6),m:r(7),k:r(8),r:r(9),f:r(10),hit:r(11),sp:r(12),Z:r(13),e:r(14),P:r(15),Q:r(16),dr:r(17),ar:r(18),in:new Float32Array(s,n.shore(),146),half:new Uint16Array(s,n.halves(),27648*8)}}}var __=[0,1,-1,146,-146],Oc=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr","ar"],M_=["peb","gaps","grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],qs=[{hp:2,v:.46,up:.11,dig:.005,pay:1,s:1},{hp:5,v:.3,up:.09,dig:.007,pay:2,s:1.12},{hp:26,v:.25,up:.24,dig:.02,pay:8,s:2.7}],b_=[.52,.55,1,.85],w_=.5,ga=1.56,wr=3,S_=45,E_=3.4,is=class{constructor({sea:t,seed:e=1,humans:n=1,bots:s=0,me:r=0,level:a=1,vs:l=!1}){let o=this.s=t(),c=this.r=xo(e);this.rs=c.at,Object.assign(this,{seed:e,humans:n,me:r,level:a,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],peb:[],gaps:[],spawn:[],ebb:0,dome:0,no:0,hp:1,vs:l,ver:0,rain:0,mirror:0,thief:null,foeT:0,people:l?1:n+s}),o.x.set(0,.94+.06*a);let h=e%9973;for(let d=0;d<194;d++)for(let u=0;u<146;u++){let m=-4.5+(u-.5)*.0625,g=-8+(d-.5)*.0625,x=d*146+u,f=y_(m,g,h),p=Math.sqrt((m-Vt)*(m-Vt)+(g-Lt)*(g-Lt)*1.1),_=es(_n((1.75-p)/.55,0,1));f+=.1*_,o.b0[x]=o.b[x]=f,o.o[x]=-9,o.h[x]=Math.max(0,this.tide-f);let w=es(_n((f-.02)/.16,0,1));o.k[x]=.86-.24*w,o.m[x]=1-.9*es(_n((f+.02)/.17,0,1)),o.r[x]=.08+.8*w}this.parts=$u.map((d,u)=>({...d,i:u,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let d of this.parts){let u=[];for(let g=1;g<=192;g++)for(let x=1;x<=144;x++){let f=-4.5+(x-.5)*.0625-Vt,p=-8+(g-.5)*.0625-Lt;if(Math.abs(f)>1.4||Math.abs(p)>1.4)continue;let _=ns(d,f,p);_<.02?d.in.push(g*146+x):_<.085&&u.push(g*146+x)}let m=0;for(let g of d.in)m+=o.b[g];d.base=m/d.in.length,d.ring=u}for(let d of this.parts)d.ring=d.ring.filter(u=>!this.parts.some(m=>m!==d&&m.in.includes(u)));this.stand(),this.p=Array.from({length:Xu},(d,u)=>({id:u,on:l?u===r:u<n+s,human:u<n,x:Vt+(u%4-1.5)*.9,z:Lt-1.9-.5*(u>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,ai:null})),this.plan(),this.lay();for(let d=0;d<6;d++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*fi}at(t,e){return Be(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],n=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level)*(this.vs?1.08:1),r=[1,2,2,3,4,4,5,6,6,5],a=1+.3*(this.people-1),l=22;if(this.W=e.map((o,c)=>{let h={k:o,H:n[c]*s,t:l,w:o==="swell"?1.7:o==="king"?1.45:.8+.04*c,a:o==="left"?1:o==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(r[c]*a*(.85+.15*this.level))};return h.hit=l+5.2,l+=(o==="three"?28:o==="twin"||o==="swell"?26.5:25)-.2*c,h}),this.end=this.W[9].hit+15,this.vs)for(let o=0;o<10;o++){let c=this.W[9].t+17+11.5*o;this.W.push({k:"more",H:(.27+.028*o)*s,t:c,w:1.15,a:0,s:t()*1e3|0,crabs:2,hit:c+5.2}),this.end=c+20}this.high=.085+.01*(this.people-1)+.018*(this.level-1)+(this.vs?.02:0),this.W.forEach((o,c)=>{for(let h=0;h<o.crabs;h++)this.spawn.push({t:o.hit+1.8+14*(h+t())/o.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:o.a,r:t()})}),this.spawn.push({t:this.W[9].t-14,k:2,a:0,r:.5}),this.spawn.sort((o,c)=>o.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let n=[];return e.k==="twin"?n.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?n.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):n.push([e.t,1]),n.map(([s,r])=>({t:s,H:e.H*r,w:e.w,a:e.a,s:e.s,k:e.k}))})}sea(t){let e=this.s,n=e.in,s=t+3;for(let l=0;l<146;l++){let o=-4.5+(l-.5)*.0625,c=s*.2+o*.03,h=s*.31+.3-o*.045,d=u=>(u-=Math.floor(u),u=u<.5?u*2:2-u*2,es(u)*2-1);n[l]=d(c)*.017+d(h)*.01}let r=(this.most??=new Float64Array(146)).fill(0),a=(this.sums??=new Float64Array(146)).fill(0);for(let l of this.K){if(t<l.t-7||t>l.t+9)continue;let o=l.k==="foe"?es(_n((t-l.t+3.2)/1.4,0,1)):1,c=l._n??=Float64Array.from({length:146},(d,u)=>mo((-4.5+(u-.5)*.0625)*.45+50,l.s*.37,l.s)),h=l._l??=Float64Array.from(c,(d,u)=>(d-.5)*1.15+(mo((-4.5+(u-.5)*.0625)*1.25+20,l.s*.73+3,l.s+7)-.5)*.55);for(let d=0;d<146;d++){let u=-4.5+(d-.5)*.0625,m=c[d],g=.8+.4*m,x=h[d],f;l.k==="cross"?f=.8*(Wu((t-l.t-(u+4.5)*.24-x)/l.w)+Wu((t-l.t-(4.5-u)*.24-x)/l.w)):f=Wu((t-l.t-(l.a*u+0)*.27-x)/l.w)*(l.a?1.1-.055*l.a*u:1);let p=l.H*g*f*o;a[d]+=p,p>r[d]&&(r[d]=p)}}for(let l=0;l<146;l++)n[l]+=r[l]+(a[l]-r[l])*w_;if(this.ebb>0){let l=1-.45*es(_n(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let o=0;o<146;o++)n[o]*=l}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let n=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],n)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,n=this.t;if(this.done&&!this.won&&n>this.fell+14)return!0;if(e%3===0){let s=n/this.W[9].t,r=this.vs&&s>1?1+(s-1)*5:_n(s,0,1),a=this.won?_n((n-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*fi)),this.tide=-.04+(this.high+.04)*r-a*.2-.13*es(_n(Math.min(this.ebb,18-this.ebb)/3.5,0,1)),t.x.setTide(this.tide),this.sea(n)}if(t.x.water(fi),e%3===0){let s=3*fi;t.x.sand(s);for(let r of this.p)r.on&&this.work(r,s);for(e%9===0&&this.harm(9*fi),this.life(s,n),this.crawl(s,n),this.guard(s,n),this.stem(s,n),this.vs&&this.evil(s);this.wave+1<this.W.length&&n>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&n>this.end){this.done=this.won=!0;for(let r of this.crabs)r.st<3&&this.beat(r,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let n=_n(t.x/100,-4.5+.2,-4.5+8.8),s=_n(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[n,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let r=e.cur.L.at(-1);if((n-r[0])*(n-r[0])+(s-r[1])*(s-r[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([n,s]),t.f===2){let l=e.cur;if(e.cur=null,l.t===3){if(l.c=Er(l.L),l.c>e.shells){this.say({k:"poor",p:e.id});return}e.shells-=l.c,e.score+=12*l.c}e.jobs.length>3&&this.back(e,e.jobs.pop()),e.jobs.push(l)}}}else if(t.k==="h")this.tap(e,n,s,t.i);else if(t.k==="g"){let r=this.p[t.i];r?.on&&r!==e&&e.shells>=wr&&!this.done&&(e.shells-=wr,r.shells=Math.min(60,r.shells+wr),e.score+=10,this.say({k:"gave",p:e.id,to:r.id,v:wr}))}else if(t.k==="i")this.place(e,t.i,n,s,t.a|0);else if(t.k==="c"){for(let r of e.jobs)this.back(e,r);e.jobs.length=0,e.cur=null}else t.k==="gone"&&(e.on=!1,e.act=!1)}back(t,e){if(e.c){let n=qp(e.L);t.shells=Math.min(60,t.shells+(e.on?n>0?Math.floor(e.c*Math.max(0,1-e.w/n)+.2):0:e.c))}}tap(t,e,n,s){if(s===1){let l=this.thief;l&&l.st<2&&(l.st=3,l.t=0,t.shells=Math.min(60,t.shells+l.got),this.say({k:"chased",p:t.id,x:l.x,z:l.z,v:l.got,from:l.from}));return}let r=.36,a=null;for(let l of this.crabs){if(l.st>3)continue;let o=(l.x-e)*(l.x-e)+(l.z-n)*(l.z-n),c=l.k===2?o*.4:o;c<r&&(r=c,a=l)}if(a){if(this.n-t.tapped<9)return;t.tapped=this.n,this.beat(a,1,t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let l=this.shells.length;l--;){let o=this.shells[l];(o.x-e)*(o.x-e)+(o.z-n)*(o.z-n)<.16&&this.pick(t,l)}}pick(t,e){let n=this.shells.splice(e,1)[0];this.pay(t,n.v),t.score+=6*n.v,this.say({k:"shell",p:t.id,x:n.x,z:n.z,v:n.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,n){if(!(t.st>3)&&(t.hp-=e,t.hurt=this.n,!(t.hp>0))){if(t.st=5,t.t=0,n){let s=qs[t.k].pay;if(t.k===2)for(let r of this.p)r.on&&this.pay(r,s);else this.pay(n,s);n.crabs++,n.score+=20*s}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:n?n.id:-1,v:n?qs[t.k].pay:0})}}work(t,e){let n=this.s.x;(t.pay+=e)>=Bc&&!this.done&&(t.pay-=Bc,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0,e*=x_;let s=t.jobs[0];if(!s||this.done&&!this.won){t.act=t.team=!1;return}if(this.people>1){let a=!1;if(t.act)for(let l of this.p)l!==t&&l.on&&l.act&&(l.x-t.x)*(l.x-t.x)+(l.z-t.z)*(l.z-t.z)<.72&&(a=!0);a&&!t.team&&this.say({k:"team",p:t.id,x:t.x,z:t.z}),t.team=a,a&&(e*=1.6)}if(!s.on){let[a,l]=s.L[0],o=a-t.x,c=l-t.z,h=Math.sqrt(o*o+c*c),d=(2.6+3*h)*e;if(t.t=s.t,h>d){t.x+=o/h*d,t.z+=c/h*d,t.act=!1;return}t.x=a,t.z=l,s.on=!0,s.w=0,s.y0=this.rise(a,l),this.say({k:"start",p:t.id,t:s.t})}if(t.act=!0,t.busy=1,s.L.length===1){s.s+=e;let a=Math.sqrt(t.x*t.x+(t.z-Lt)*(t.z-Lt))+1e-6;this.dab(t,s,e,-(t.z-Lt)/a,t.x/a,s.s<.05),s.s>.85&&this.next(t);return}let r=b_[s.t]*e;for(;r>0;){let a=s.L[s.i],l=s.L[s.i+1];if(!l){this.next(t);return}let o=l[0]-t.x,c=l[1]-t.z,h=Math.sqrt(o*o+c*c),d=l[0]-a[0],u=l[1]-a[1],m=Math.sqrt(d*d+u*u)+1e-9;s.dx=d/m,s.dz=u/m,h<=r?(t.x=l[0],t.z=l[1],s.i++,r-=h,s.w+=h):(t.x+=o/h*r,t.z+=c/h*r,s.w+=r,r=0)}this.dab(t,s,e,s.dx,s.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t,x:t.x,z:t.z,h:this.along(e.L,e.t)})}depth(t,e){return Math.min(qu,Math.max(.3,this.s.b0[Be(t,e)]+.86))}along(t,e){let n=this.s,s=0;for(let[r,a]of t){let l=Be(r,a),o=0;for(let c of __){let h=n.b[l+c]-n.b0[l+c];o=Math.max(o,e?-h:h)}s+=o}return s/t.length}rise(t,e){let n=Be(t,e),s=this.s.b,r=this.s.b0;return s[n]-r[n]}dab(t,e,n,s,r,a){let l=this.s.x,o=Vn(t.x),c=Gn(t.z),h=t.x-Vt,d=t.z-Lt;for(let u=this.shells.length;u--;){let m=this.shells[u];(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(f=>f.hp>0&&f.hp<1&&ns(f,h,d)<.13).sort((f,p)=>f.hp-p.hp)[0];if(u){let f=.03*n;u.hp=Math.min(1,u.hp+f*2.4/u.hard),t.score+=f*1400,t.built+=f;return}if(this.parts.some(f=>f.hp>0&&ns(f,h,d)<.05))return;let m=-r,g=s;m*h+g*d<0&&(m=-m,g=-g),l.dig(o+m*7.4,c+g*7.4,3,.017*n,.24);let x=l.pile(o,c,3.3,.034*n,e.L.length>1?wi+.05:Math.min(wi,Math.max(0,e.y0)+.3)+.05);l.pat(o-s*3,c-r*3,3.2,n*1.5),t.built+=x,t.score+=x*1e3,(a||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,r))}else if(e.t===1){let u=this.depth(t.x,t.z),m=e.L.length>1?u:Math.min(u,Math.max(0,-e.y0)+.38),g=_n((-this.rise(t.x,t.z)-.18)/.4,0,1),x=l.dig(o,c,3.4+1.9*g,(.052+.06*g)*n,m+.05);t.score+=x*250;for(let f=this.gems.length;f--;){let p=this.gems[f];if((p.x-t.x)*(p.x-t.x)+(p.z-t.z)*(p.z-t.z)<.14&&(p.dug+=x,p.deep?-this.rise(p.x,p.z)>.58:p.dug>.012)){let _=p.v,w=!p.deep&&this.r()<.5;w?(p.deep=1,p.v=_<10?8:12):this.gems.splice(f,1),this.pay(t,_),t.score+=15*_,this.say({k:"gem",p:t.id,x:p.x,z:p.z,v:_,more:w}),this.regem=this.n+1440}}}else if(e.t===2){let u=l.pat(o,c,3.7,n*3.4);t.score+=u*.22;for(let m of this.blocks)(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.06&&m.firm<2&&(m.firm=Math.min(2,m.firm+n*4.5),m.firm===2&&this.say({k:"firm",x:m.x,z:m.z,hard:!0}))}else l.pat(o,c,3.4,n*2),(a||e.w>=(e.nb??.05))&&(e.nb=(e.nb??.05)+.15,this.stud(t,t.x,t.z))}block(t,e,n,s,r){if(!this.parts.some(a=>a.hp>0&&ns(a,e-Vt,n-Lt)<.12)){for(let a of this.blocks)if((a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<.034){a.n=this.n,a.low=0,a.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:n,dx:s,dz:r,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:n}))}}stud(t,e,n){for(let s of this.peb)if((s.x-e)*(s.x-e)+(s.z-n)*(s.z-n)<.008){s.hp=1,s.n=this.n;return}this.peb.length>139&&this.peb.shift(),this.peb.push({id:this.no++,x:e,z:n,hp:1,n:this.n,p:t.id}),this.held=!0,this.say({k:"stud",p:t.id,x:e,z:n})}hold(){let t=this.s.ar;t.fill(0);let e=(n,s,r,a)=>{for(let l=Math.max(1,Math.floor(Gn(s-r)));l<=Math.min(192,Math.floor(Gn(s+r))+1);l++)for(let o=Math.max(1,Math.floor(Vn(n-r)));o<=Math.min(144,Math.floor(Vn(n+r))+1);o++){let c=-4.5+(o-.5)*.0625-n,h=-8+(l-.5)*.0625-s,d=1-(c*c+h*h)/(r*r);if(d>0){let u=l*146+o;t[u]=Math.max(t[u],a*Math.min(1,d*2.5))}}};for(let n of this.blocks)n.firm>1&&e(n.x,n.z,.23+.32*Math.max(0,Math.min(wi,n.top)-.35),.55*(n.firm-1));for(let n of this.peb)e(n.x,n.z,.21,.96*Math.min(1,n.hp*1.6));for(let n of this.items)n.gone||(n.k==="net"?e(n.x,n.z,Ts(n.lv),.92*Math.min(1,n.hp*2)):n.k==="reed"&&e(n.x,n.z,.28+.3*n.full+.08*n.lv,.25+.55*n.full));this.held=!1}gem(){let t=this.r;for(let e=0;e<20;e++){let n=-3.6+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(a=>ns(a,n-Vt,s-Lt)<.45)||this.gems.some(a=>(a.x-n)*(a.x-n)+(a.z-s)*(a.z-s)<.6))continue;let r=t();this.gems.push({id:this.no++,x:n,z:s,v:r<.6?4:r<.9?6:10,dug:0});return}}place(t,e,n,s,r){let a=Te[e];if(!a||this.done)return;let l=this.s,o=l.b[Be(n,s)],c=a.up&&this.over(e,n,s);if(c){let d=go(c);if(d>t.shells)return;if(t.shells-=d,t.score+=12*d,c.lv++,c.n2=this.n,a.k==="stone")for(let u of c.cells)u[1]*=1.28;else if(a.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let u of c.cells)u[1]*=1.12}else a.k==="net"&&(c.hp=1);this.held=!0,this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(a.c>t.shells)return;if(a.k==="bubble"){if(this.dome>0)return;this.dome=9,t.shells-=a.c,t.score+=90;for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-Vt,g=-8+(d-.5)*.0625-Lt;m*m+g*g<ga*ga&&(l.h[d*146+u]=0)}this.redo(),this.say({k:"dome",p:t.id});return}if(a.k==="ebb"){if(this.ebb>0)return;this.ebb=18,t.shells-=a.c,t.score+=100,this.say({k:"ebb",p:t.id});return}if(a.k==="mend"){let d=0;for(let u of this.parts)u.hp>0&&u.hp<1&&(u.hp=Math.min(1,u.hp+.22),d++);if(!d)return;t.shells-=a.c,t.score+=60,this.say({k:"heal",p:t.id}),this.redo();return}if(a.k==="sun"){if(!this.blocks.length)return;t.shells-=a.c,t.score+=80;for(let d of this.blocks)d.firm=2,l.x.cure(Vn(d.x),Gn(d.z),3.9,.9,1);this.hold(),this.say({k:"sun",p:t.id});return}if(a.tab===5){if(!this.vs||a.k==="mirror"&&this.mirror>0)return;t.shells-=a.c,t.score+=8*a.c,a.k==="mirror"?(this.mirror=S_,this.say({k:"shield",p:t.id})):this.say({k:"send",w:a.k,p:t.id});return}if(a.k==="gull"&&this.items.filter(d=>d.i===e).length>=3||this.items.length>59||!a.free&&!this.free(e,n,s))return;t.shells-=a.c,t.score+=12*a.c;let h={id:this.no++,i:e,k:a.k,x:n,z:s,a:(r%16+16)%16,y:o,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0};if(a.k==="tower"){for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,g=-8+(d-.5)*.0625-s,x=Math.sqrt(m*m+g*g);if(x>.3)continue;let f=d*146+u,p=es(_n((.265-x)/.09,0,1));p<=0||(l.b[f]=Math.max(l.b[f],o+.5*p),l.k[f]=Math.max(l.k[f],p),l.m[f]=.5,l.r[f]=.12)}t.built+=.07}else if(a.k==="stone")for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,g=-8+(d-.5)*.0625-s,x=(m*m+g*g)/.0484;x<1&&h.cells.push([d*146+u,.36*Math.sqrt(1-x*x)])}else if(a.k==="fence"){let d=Sr[h.a],u=Sr[(h.a+12)%16],m=.52;for(let g=-m;g<=m;g+=.02)for(let x of[-.022,.022]){let f=Be(n+d*g-u*x,s+u*g+d*x);h.cells.some(p=>p[0]===f)||h.cells.push([f,.46])}}else if(a.k==="tetra")for(let[d,u]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let m=1;m<=192;m++)for(let g=1;g<=144;g++){let x=-4.5+(g-.5)*.0625-n-d,f=-8+(m-.5)*.0625-s-u;(x*x+f*f)/.0064<1&&!h.cells.some(_=>_[0]===m*146+g)&&h.cells.push([m*146+g,d||u?.2:.34])}else if(a.k==="duck")for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,g=-8+(d-.5)*.0625-s;m*m+g*g<.066&&h.cells.push([d*146+u,.22])}else a.k==="gull"?(h.x=Vt,h.z=Lt,h.cd=2):a.k==="pearl"&&(h.cd=6);this.items.push(h),(a.k==="tetra"||a.k==="coral")&&this.slow(),(a.k==="net"||a.k==="reed")&&(this.held=!0),this.redo(),this.say({k:"place",it:h,p:t.id})}free(t,e,n){let s=Te[t];return(s.sea?n>-4.6&&n<-1.9:n>-4.4&&n<3.7)&&!this.parts.some(r=>r.hp>0&&ns(r,e-Vt,n-Lt)<s.r)&&!this.items.some(r=>{if(r.gone||Te[r.i].free||r.k==="net"!=(s.k==="net"))return!1;let a=r.k==="fence"||s.k==="fence"?.12:.55*(Te[r.i].r+s.r);return(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<a*a})}over(t,e,n){let s=Math.max(.22,Te[t].r*.9);return this.items.find(r=>r.i===t&&!r.gone&&r.lv<3&&(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[n,s]of e.cells)t[n]=Math.max(t[n],e.y+s);if(e.ice)for(let[n,s]of e.ice)t[n]=Math.max(t[n],s)}if(this.dome>0){let e=this.s.b;for(let n=60;n<=192;n++)for(let s=1;s<=144;s++){let r=-4.5+(s-.5)*.0625-Vt,a=-8+(n-.5)*.0625-Lt,l=Math.sqrt(r*r+a*a);if(l>ga-.07&&l<ga+.07){let o=n*146+s;t[o]=Math.max(t[o],e[o]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let n=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let r=Math.max(1,Math.floor(Gn(e.z-n)));r<=Math.min(192,Math.floor(Gn(e.z+n))+1);r++)for(let a=Math.max(1,Math.floor(Vn(e.x-n)));a<=Math.min(144,Math.floor(Vn(e.x+n))+1);a++){let l=-4.5+(a-.5)*.0625-e.x,o=-8+(r-.5)*.0625-e.z,c=1-(l*l+o*o)/(n*n);c>0&&(t[r*146+a]=Math.min(1.4,t[r*146+a]+s*Math.min(1,c*2)))}}}stem(t,e){let n=this.s,s=n.h,r=n.o,a=n.b,l=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(l=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let o=this.grown>1;o&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let d=h.lv,u=Be(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*d)),c=!0);else if(h.k==="reed")h.full=Math.min(1,h.full+t/32),s[u]<.02&&(this.n-1)%9===0&&n.x.pile(Vn(h.x),Gn(h.z),4.6+3.4*h.full+d,(4e-4+5e-4*h.full)*(.7+.3*d)*.1,.36);else if(h.k==="sponge"){let m=.055+.045*d;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<m){let g=n.x.suck(Vn(h.x),Gn(h.z),11+2.5*d,(.022+.014*d)*t,.35);h.full+=g,h.drink=g>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*m/7)}else if(h.k==="duck"){let m=-9;for(let[x]of h.cells){let f=Math.max(s[x+146]>.02?a[x+146]+s[x+146]:-9,s[x-146]>.02?a[x-146]+s[x-146]:-9,s[x+1]>.02?a[x+1]+s[x+1]:-9,s[x-1]>.02?a[x-1]+s[x-1]:-9);f>m&&(m=f)}let g=Math.max(a[u],m>-9?m-.05:-9);h.y+=(g-h.y)*Math.min(1,t*(g>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*d,r[x[0]]=Math.max(a[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let m=.62+.14*d,g=0;h.cd=.1;for(let x=0;x<12;x++){let f=Be(h.x+Sr[x*4%16]*m*(.5+.04*x),h.z+Sr[(x*4+12)%16]*m*(.5+.04*x));s[f]>.05&&g++}g>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let m=.62+.14*d;h.ice=[];for(let g=Math.floor(Gn(h.z-m));g<=Gn(h.z+m)+1;g++)for(let x=Math.floor(Vn(h.x-m));x<=Vn(h.x+m)+1;x++){if(x<1||g<12||x>144||g>192)continue;let f=-4.5+(x-.5)*.0625-h.x,p=-8+(g-.5)*.0625-h.z,_=f*f+p*p,w=g*146+x;_>m*m||_<.03||s[w]<.02||r[w]>a[w]||(h.ice.push([w,a[w]+s[w]+.05+.02*d,s[w]]),s[w]=0)}h.st=2,h.cd=3.6+1.2*d,l=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[m,,g]of h.ice)s[m]=Math.min(s[m]+g*.8,.8),n.m[m]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-d,l=!0}}else if(h.k==="whale"){h.cd-=t;let m=a[u]+s[u];h.st===0?h.cd<=0&&m>this.tide+.055&&(h.st=1,h.cd=1.9+.3*d,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=n.x.suck(Vn(h.x),Gn(h.z)+3,15+3*d,(.16+.09*d)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h,got:h.got}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&o&&this.slow(),l&&this.redo()}harm(t){let e=this.s,n=0,s=!1,r=!1;for(let l of this.parts){if(l.hp>0){let o=0,c=-9;for(let h of l.ring){let d=e.h[h];d>.012&&(o+=Math.min(d,.26)*(.12+2.7*Math.min(e.sp[h],1)),c=Math.max(c,e.e[h]))}if(o=o/l.ring.length,c>l.wet&&(l.wet=Math.min(c+.05,l.base+l.H)),o>0&&!(this.done&&this.won)&&(l.hp-=o*t*.88/l.hard,l.hurt=1),l.pinch&&(l.hp-=l.pinch/l.hard,l.pinch=0,l.hurt=1),l.hurt===1&&(s=!0),l.hp<=0){l.hp=0;let h=l.H*.16;for(let d of l.in)e.b[d]=Math.max(e.b[d],l.base+h),e.k[d]=.2,e.m[d]=.8,e.r[d]=1;this.say({k:"part",i:l.i,x:Vt+l.x,z:Lt+l.z}),l.k==="keep"&&(r=!0)}}l.hurt=Math.max(0,l.hurt-t),n+=l.w*l.hp}this.hp=n,(r||n<v_)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let l of this.items)if(l.k==="fence"&&!l.gone){let o=0;for(let[c]of l.cells){let h=Math.max(e.h[c+146],e.h[c-146],e.h[c+1],e.h[c-1]),d=Math.max(e.sp[c+146],e.sp[c-146],e.sp[c+1],e.sp[c-1]);o+=h*(.25+d)}l.hp-=o/l.cells.length*t*.42,l.hp<=0&&(l.gone=this.n,s=!0,this.say({k:"snap",it:l}))}s&&this.redo();for(let l=this.blocks.length;l--;){let o=this.blocks[l],c=Be(o.x,o.z),h=Math.max(e.b[c],e.b[c+1],e.b[c-1],e.b[c+146],e.b[c-146])-e.b0[c];o.top=Math.max(o.top*(this.n-o.n<60?1:.9995),h),this.n-o.n>70&&h<Math.max(.1,Math.min(o.top,.56)*.5)&&(this.blocks.splice(l,1),this.gaps.length>29&&this.gaps.shift(),this.gaps.push({x:o.x,z:o.z,dx:o.dx,dz:o.dz,top:o.top,n:this.n}),this.say({k:"crumble",x:o.x,z:o.z}))}let a=(l,o)=>{let c=Be(l,o),h=e.sp[c];return Math.min(e.h[c],.3)*(.15+h)};for(let l=this.peb.length;l--;){let o=this.peb[l];o.hp-=a(o.x,o.z)*t*.3,o.hp<=0&&(this.peb.splice(l,1),this.held=!0,this.say({k:"shed",x:o.x,z:o.z}))}for(let l of this.items)if(l.k==="net"&&!l.gone){let o=Ts(l.lv)*.6;l.hp-=(a(l.x,l.z)+a(l.x+o,l.z)+a(l.x-o,l.z)+a(l.x,l.z-o))*t*.055/(.7+.3*l.lv),l.hp<=0&&(l.gone=this.n,this.held=!0,this.say({k:"torn",it:l}))}(this.held||(this.n-1)%45===0)&&this.hold();for(let l of this.blocks)e.h[Be(l.x,l.z)]<.02&&l.firm<1&&(l.firm=Math.min(1,l.firm+t/20),l.firm===1&&this.say({k:"firm",x:l.x,z:l.z})),e.x.cure(Vn(l.x),Gn(l.z),3.7+5.5*Math.max(0,Math.min(wi,l.top)-.35),t*.5,.5+.45*Math.min(1,l.firm));this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(l=>!l.gone||this.n-l.gone<270)}life(t,e){let n=this.s,s=this.r;for(let r=0;r<this.W.length;r++){let a=this.W[r];if(a.h0===void 0&&e>a.t-1&&(a.h0=this.hp),!a.left&&e>a.hit+3.6){if(a.left=!0,this.hp>a.h0-(this.vs?.022:.003)&&!this.done){for(let o of this.p)o.on&&(this.pay(o,2),o.score+=40);this.say({k:"kept",i:r,w:a})}else this.done||this.say({k:"leak",i:r});let l=3+Math.round(this.people*1.2)+(r>4?1:0);for(let o=0;o<l;o++)for(let c=0;c<9;c++){let h=-3.3+s()*6.6,d=-1.9+s()*2.5,u=Be(h,d);if(n.h[u]>.05||n.b[u]-n.b0[u]>.12||Math.abs(h)<1.2&&d>.7)continue;let m=s();this.shells.push({id:this.no++,x:h,z:d,v:m<.72?1:m<.93?2:4,a:s(),t:e});break}}}for(let r=this.shells.length;r--;){let a=this.shells[r];e-a.t>1.5&&n.h[Be(a.x,a.z)]>.05&&(this.shells.splice(r,1),this.say({k:"lost",x:a.x,z:a.z}))}}crawl(t,e){let n=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let r=this.spawn.shift();if(this.done)continue;let a=qs[r.k],l=r.x!==void 0?r.x:r.a?-r.a*(1.2+2.6*r.r):(r.r-.5)*6.4;this.crabs.push({id:this.no++,k:r.k,x:l,z:-3.1,tx:l,tz:0,st:0,t:0,dug:0,c:0,d:1,foe:r.foe??-1,hp:r.hp?r.hp:r.k===2?a.hp*(.75+.25*this.people)*(.9+.1*this.level):a.hp,max:0,hurt:-999,by:0});let o=this.crabs.at(-1);o.max=o.hp,this.say({k:"crab",c:o})}for(let r=this.crabs.length;r--;){let a=this.crabs[r],l=qs[a.k],o=Be(a.x,a.z),c=n.h[o];if(a.t+=t,a.st>3){a.t>(a.st===6?1.7:1.1)&&this.crabs.splice(r,1);continue}if(a.st===3){a.by||(a.st=0);continue}if(c>.1&&a.k!==2&&(a.x=_n(a.x+.45*t*.5*(n.u[o]+n.u[o-1]),-4.5+.3,-4.5+8.7),a.z=_n(a.z+.45*t*.5*(n.v[o]+n.v[o-146]),-4.6,3.4),a.st===2&&(a.st=0)),a.st===0){let f=1e9,p=Vt,_=Lt-.95;for(let w of this.blocks){let y=(w.x-a.x)*(w.x-a.x)+(w.z-a.z)*(w.z-a.z)*.7+s()*.5;y<f&&(f=y,p=w.x,_=w.z)}if(f>9||s()<.22){let w=1e9;for(let y of this.parts){if(y.hp<=0)continue;let E=y.x1!==void 0?_n(a.x-Vt,y.x1,y.x2):y.x,S=y.z1!==void 0?_n(a.z-Lt,y.z1,y.z2):y.z,v=(E+Vt-a.x)*(E+Vt-a.x)+(S+Lt-a.z)*(S+Lt-a.z);v<w&&(w=v,p=Vt+E,_=Lt+S)}}if(a.k!==2){for(let w of this.items)if(w.k==="pit"&&w.st===0&&(w.x-a.x)*(w.x-a.x)+(w.z-a.z)*(w.z-a.z)<11&&s()<.34+.08*w.lv){p=w.x,_=w.z;break}}a.tx=p,a.tz=_,a.st=1,a.t=0}let h=a.tx-a.x,d=a.tz-a.z,u=Math.sqrt(h*h+d*d)+1e-9,m=l.v*t*(c>.05?.6:1);for(let f of this.items)f.k==="lamp"&&(f.x-a.x)*(f.x-a.x)+(f.z-a.z)*(f.z-a.z)<1.1+.4*f.lv&&(m*=.45);let g=c>.1;if(a.st===1&&!g){let f=-9;for(let p=1;p<9;p++){let _=.07*p;if(_>u+.07)break;f=Math.max(f,n.b[Be(a.x+h/u*_,a.z+d/u*_)]),p===1&&f>n.b[o]+.02&&(m=Math.min(m,l.up*t*.0625/(f-n.b[o])))}a.k!==2&&f-n.b[o]>Wp?(m=0,a.c=h/u,a.d=d/u,n.b[o]>n.b0[o]-.09?(a.st=2,a.at=-1,a.t=0,a.stuck=0):a.stuck||(a.stuck=this.n,this.say({k:"stuck",x:a.x,z:a.z,c:a}))):f-n.b[o]<Wp*.6&&(a.stuck=0)}this.done&&(m=0);let x=this.parts.find(f=>f.hp>0&&ns(f,a.x+h/u*.1*l.s-Vt,a.z+d/u*.1*l.s-Lt)<.03);if(a.st===1)x?(a.st=2,a.at=x.i,a.t=0):u<.05?(a.st=2,a.at=-1,a.t=0):(a.x+=h/u*Math.min(u,m),a.z+=d/u*Math.min(u,m),a.c=h/u,a.d=d/u,a.t>14&&(a.st=0));else if(a.st===2)if(a.at>=0){let f=this.parts[a.at];if(f.hp<=0){a.st=0;continue}f.pinch=(f.pinch??0)+l.dig*t*1.5,a.t>9&&(a.st=0)}else{let f=n.x.dig(Vn(a.x),Gn(a.z),2.6*(a.k===2?1.6:1),l.dig*t,.1);a.dug+=f,(a.t>6||f<=0)&&(a.st=0,a.dug=0)}}}evil(t){if(this.K.length>24&&(this.K=this.K.filter(s=>s.k!=="foe"||s.t>this.t-12)),this.mirror>0&&(this.mirror=Math.max(0,this.mirror-t)),this.rain>0){this.rain=Math.max(0,this.rain-t),this.s.x.rain(t,Math.min(1,this.rain*1.5));for(let s of this.blocks)s.firm>0&&(s.firm=Math.max(0,s.firm-t/6.5));this.rain===0&&this.say({k:"dry"})}let e=this.thief,n=this.p[this.me];e&&(e.t+=t,e.st===0?e.t>2.2&&(e.st=1,e.t=0,this.say({k:"sits",x:e.x,z:e.z,from:e.from})):e.st===1?e.t>.6&&(e.t-=.6,e.n++,n.shells>0&&e.got<e.max&&(n.shells--,e.got++,this.say({k:"took",x:e.x,z:e.z,p:n.id})),(e.n>7||e.got>=e.max)&&(e.st=2,e.t=0,this.say({k:"stolen",x:e.x,z:e.z,v:e.got,from:e.from}))):e.t>2.4&&(this.thief=null))}foe(t){if(this.done)return 0;if(this.mirror>0&&!t.back&&t.w!=="shells")return this.mirror=0,this.say({k:"mirror",a:t}),-1;let e=this.t,n=this.r;if(t.w==="wave"){let s=Math.max(e+E_,this.foeT+2.8),r=t.n??1,a=s;for(let l=0;l<r;l++,s+=2.7)this.K.push({t:s,H:t.v,w:.92,a:0,s:n()*1e3|0,k:"foe",from:t.from,x:(n()-.5)*1.8});return this.foeT=s-2.7,this.ver++,a+5.2-e}if(t.w==="crabs"){for(let s=0;s<t.v;s++)this.spawn.push({t:e+1.4+.45*s,k:0,a:0,r:n(),foe:t.from});return this.spawn.sort((s,r)=>s.t-r.t),1.6}return t.w==="king"?(this.spawn.push({t:e+1.6,k:2,a:0,r:n(),foe:t.from,hp:t.v}),this.spawn.sort((s,r)=>s.t-r.t),1.8):t.w==="rain"?(this.rain=Math.min(16,this.rain+9),.1):t.w==="thief"?this.thief?0:(this.thief={x:n()<.5?-1.25:1.25,z:Lt-1.05,st:0,t:0,n:0,got:0,max:6,from:t.from},2.2):(t.w==="shells"&&this.pay(this.p[this.me],t.v),0)}guard(t,e){if(this.done)return;let n=this.s,s=this.crabs,r=(a,l,o)=>{let c=l*l,h=null;for(let d of s){if(d.st>2||o&&!o(d))continue;let u=(d.x-a.x)*(d.x-a.x)+(d.z-a.z)*(d.z-a.z);u<c&&(c=u,h=d)}return h};for(let a of this.items){if(a.gone)continue;a.cd-=t;let l=this.p[a.p];if(a.k==="pit")if(a.st===0&&a.cd<=0){let o=r(a,.22+.05*a.lv);o&&(o.k===2?(this.beat(o,4+3*a.lv,l),a.st=2,a.cd=14):(a.st=1,a.c=o.id,a.cd=1.6,o.st=3,o.by=a.id,o.x=a.x,o.z=a.z),this.say({k:"trap",it:a}))}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c);o&&(o.by=0,o.st=1,this.beat(o,99,l)),a.st=2,a.cd=8.5-2*a.lv}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=0);else if(a.k==="clam"){if(a.cd<=0){let o=r(a,1.95+.25*a.lv);if(o&&n.h[Be(a.x,a.z)]<.14){a.cd=1.55-.3*a.lv,a.n1=this.n,a.tx=o.x,a.tz=o.z;let c=Math.sqrt((o.x-a.x)*(o.x-a.x)+(o.z-a.z)*(o.z-a.z))+1e-6,h=o.k===2?.02:.13;o.x+=(o.x-a.x)/c*h,o.z+=(o.z-a.z)/c*h,this.beat(o,1,l),this.say({k:"squirt",it:a,x:o.x,z:o.z})}else a.cd=.15}}else if(a.k==="gull")if(a.t+=t,a.st===0&&a.cd<=0){let o=r({x:Vt,z:Lt-.6},3.6);o?(a.st=1,a.t=0,a.c=o.id,a.cd=1):a.cd=.4}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c&&c.st<4);a.st=2,a.t=0,a.cd=1.7,o?(a.tx=o.x,a.tz=o.z,o.k===2?(this.beat(o,4,l),a.c=-1):(o.by=0,o.st=1,this.beat(o,99,l),o.st=6,o.t=0,o.by=a.id),this.say({k:"swoop",it:a,x:a.tx,z:a.tz})):(a.c=-1,a.tx=a.x,a.tz=a.z)}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=4.6,a.t=0);else if(a.k==="squid"){if(a.st===0&&a.cd<=0){let o=r(a,.95+.12*a.lv);o?(a.st=1,a.c=o.id,a.cd=1.5-.25*a.lv,a.t=0,a.tx=o.x,a.tz=o.z,o.k!==2&&(o.st=3,o.by=a.id),this.say({k:"grab",it:a})):a.cd=.2}else if(a.st===1){a.t+=t;let o=s.find(c=>c.id===a.c);o&&o.k===2&&(this.beat(o,(2+1.3*a.lv)*t,l),a.tx=o.x,a.tz=o.z),(a.cd<=0||!o||o.st>3)&&(o&&o.k!==2&&o.st===3&&(o.by=0,o.st=1,this.beat(o,99,l),this.say({k:"throw",it:a,x:o.x,z:o.z})),a.st=0,a.cd=1.9-.4*a.lv)}}else if(a.k==="turtle"){if(a.st===0){let o=.3,c=null;for(let h of this.blocks){let d=Be(h.x,h.z),u=Math.max(n.b[d],n.b[d+1],n.b[d-1])-n.b0[d],m=Math.sqrt((h.x-a.x)*(h.x-a.x)+(h.z-a.z)*(h.z-a.z)),g=u-Math.max(0,h.top*.75-.3)+.03*m;g<o&&(o=g,c=h)}for(let h of this.gaps){if(this.n-h.n>4500)continue;let d=this.rise(h.x,h.z)-.05+.03*Math.sqrt((h.x-a.x)*(h.x-a.x)+(h.z-a.z)*(h.z-a.z));d<o&&n.h[Be(h.x,h.z)]<.1&&(o=d,c=h)}c&&a.cd<=0?(a.st=1,a.tx=c.x,a.tz=c.z,a.t=0,a.up=Math.max(.46,Math.min(wi,c.top*.92))):a.cd<=-2&&(a.cd=0)}if(a.st===1){let o=a.tx-a.x,c=a.tz-a.z,h=Math.sqrt(o*o+c*c);if(a.t+=t,a.c1=o/(h+1e-9),a.c2=c/(h+1e-9),h>.27){let d=(.34+.09*a.lv)*t;a.x+=a.c1*d,a.z+=a.c2*d,a.t>12&&(a.st=0,a.cd=.5)}else a.st=2,a.t=0}else if(a.st===2){a.t+=t;let o=n.x.pile(Vn(a.tx),Gn(a.tz),3.3,(.011+.007*a.lv)*t,a.up??.46);n.x.pat(Vn(a.tx),Gn(a.tz),3.3,t*1.6),l.built+=o;for(let c of this.blocks)(c.x-a.tx)*(c.x-a.tx)+(c.z-a.tz)*(c.z-a.tz)<.03&&(c.top=Math.min(c.top,Math.max(.3,this.rise(c.x,c.z))));if(a.t>1.7){a.st=0,a.cd=.3;for(let c=this.gaps.length;c--;){let h=this.gaps[c];if((h.x-a.tx)*(h.x-a.tx)+(h.z-a.tz)*(h.z-a.tz)<.01&&this.rise(h.x,h.z)>.3){this.gaps.splice(c,1),this.block(l,h.x,h.z,h.dx,h.dz);for(let d of this.blocks)(d.x-h.x)*(d.x-h.x)+(d.z-h.z)*(d.z-h.z)<.001&&(d.top=Math.max(d.top,h.top*.9))}}}}}else a.k==="pearl"&&a.cd<=0&&(a.cd=6,a.n1=this.n,this.pay(l,a.lv),this.say({k:"pearl",it:a,p:a.p}))}}stop(t){if(!this.done){this.done=this.won=!0,this.first=!!t,this.end=this.t,this.rain=0;for(let e of this.crabs)e.st<3&&this.beat(e,99,null)}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(Oc.length*t.b.length),n={};Oc.forEach((s,r)=>e.set(t[s],r*t.b.length));for(let s of M_)n[s]=this[s];return{a:e.buffer,j:JSON.stringify({...n,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...r})=>r),parts:this.parts.map(({hp:s,wet:r,hurt:a,pinch:l=0})=>({hp:s,wet:r,hurt:a,pinch:l})),W:this.W,K:this.K},(s,r)=>s[0]==="_"?void 0:r)}}load({a:t,j:e}){let n=this.s,s=new Float32Array(t),r=JSON.parse(e),a=n.b.length;if(s.length!==Oc.length*a)return;Oc.forEach((d,u)=>n[d].set(s.subarray(u*a,(u+1)*a)));let{p:l,parts:o,r:c,...h}=r;Object.assign(this,h),this.rs(c),l.forEach((d,u)=>Object.assign(this.p[u],d)),o.forEach((d,u)=>Object.assign(this.parts[u],d)),this.q=this.q.filter(d=>d.n>=this.n),n.x.setTide(this.tide),this.held=!1}sum(){let t=this.s.x.sum()>>>0,e=n=>{t=Math.imul(t^Math.floor(n*4096),16777619)>>>0};for(let n of this.p)e(n.x),e(n.z),e(n.shells),e(n.jobs.length);for(let n of this.parts)e(n.hp);e(this.items.length),e(this.shells.length),e(this.blocks.length),e(this.peb.length);for(let n of this.crabs)e(n.x+n.z+n.hp);for(let n of this.items)e(n.x+n.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}},Sr=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867];var Xs=(i=0,t=0,e=0)=>new j(i,t,e),He=i=>({value:i}),vo=(i,t,e)=>i+(t-i)*e,Ve=(i,t,e)=>i<t?t:i>e?e:i,ss=(i,t,e)=>{let n=Ve((e-i)/(t-i),0,1);return n*n*(3-2*n)};var as=globalThis.location?.search.includes("test")?"":"?v=5",di=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],Tr=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],Et={eye:He(Xs()),sunDir:He(Xs(0,1,0)),sunC:He(Xs()),skyC:He(Xs()),gndC:He(Xs()),horC:He(Xs()),zenC:He(Xs()),glC:He(Xs()),time:He(0),tide:He(0),eve:He(0),star:He(0),warm:He(0),night:He(0),litK:He(0),fL:He(null),fG:He(null),fA:He(null),fB:He(null),fF:He(null),fW:He(null),fS:He(null),fI:He(null),inT:He(new re),gul:He([new re,new re])},we=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,Hc=[[0,34,57,[4.62,3.94,3.02],[.37,.49,.69],[.46,.35,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,28,71,[4.86,3.84,2.63],[.38,.45,.64],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],xa=(i,t,e,n)=>i.value.set(vo(t[0],e[0],n),vo(t[1],e[1],n),vo(t[2],e[2],n));function Ju(i){let t=0;for(;t<Hc.length-2&&Hc[t+1][0]<=i;)t++;let e=Hc[t],n=Hc[t+1],s=Ve((i-e[0])/(n[0]-e[0]),0,1),r=i>=.865,a=(r&&e[1]<10?n[1]-5*(1-s):vo(e[1],n[1],s))*Math.PI/180,l=(r&&e[1]<10?n[2]:vo(e[2],n[2],s))*Math.PI/180;Et.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),xa(Et.sunC,e[3],n[3],s),xa(Et.skyC,e[4],n[4],s),xa(Et.gndC,e[5],n[5],s),xa(Et.horC,e[6],n[6],s),xa(Et.zenC,e[7],n[7],s),xa(Et.glC,e[8],n[8],s),Et.eve.value=ss(.4,.78,i)*(1-.6*ss(.84,.93,i)),Et.night.value=Et.star.value=ss(.835,.93,i),Et.warm.value=ss(.74,.87,i)}var T_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",os=i=>({value:i}),Yp=Pn,va=64,Ys=256,yo={W:va,H:Ys,dt:1/14},$s=(i,t,e={})=>{let{mips:n=!1,...s}=e;return new en(i,t,{type:Yp,format:sn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:n,minFilter:n?Qn:Pe,magFilter:Pe,wrapS:ei,wrapT:ei,...s})},_o=class{constructor(t,e,n=null,s=4){this.r=t;let r=new je;r.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ne(r),this.quad.frustumCulled=!1,this.sc=new ni,this.sc.add(this.quad),this.cam=new ws;let a=(h,d,u={})=>new ye({uniforms:h,vertexShader:T_,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+d,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:yi,...u}),l=(h,d)=>{let u=new oi(new Uint16Array(h*d*4),h,d,sn,Yp);return u.minFilter=u.magFilter=Pe,u.wrapS=u.wrapT=ei,u.needsUpdate=!0,u};this.A=l(144,192),this.B=l(144,192),this.I=l(va,Ys),this.I.wrapT=Xi,this.line=new Float32Array(146);let o=144*s,c=192*s;this.F=$s(o,c,{count:2});for(let h of this.F.textures)h.minFilter=h.magFilter=Pe;if(this.H=[$s(o,c,{format:jn}),$s(o,c,{format:jn}),$s(o,c,{format:jn})],this.T=$s(o,c,{format:jn}),this.C=$s(144,192,{format:jn,mips:!0}),this.soft=a({...Et,tn:os(e.sandn),rub:os(e.rub),px:os(new qt)},`${we} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=a({t:os(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=a({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=a({t:os(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=a({t:os(null),d:os(new qt),k:os(0),l:os(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.other=n,this.L=$s(144,192,{mips:!0}),this.emit=a({...Et},`${we} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`),!n){let h=new qe(2,2),d=this.sg=new An;d.index=h.index,d.setAttribute("position",h.attributes.position),this.sa=new hn(new Float32Array(256),4).setUsage(bi),this.sc4=new hn(new Float32Array(256),4).setUsage(bi),d.setAttribute("a",this.sa),d.setAttribute("c",this.sc4),d.instanceCount=0;let u=new ne(d,new ye({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:un,blending:nn,blendSrc:Ie,blendDst:Ie,vertexShader:`${we} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));u.frustumCulled=!1,this.ss=new ni,this.ss.add(u)}this.nl=0,this.tops=n?.tops??new ni,this.still=$s(o,c,{format:jn}),this.old=!0,this.tick=0,this.fresh=!0,Et.fC??=os(null),this.sh=this.H[0].texture,this.bind(),this.max={blending:nn,blendEquation:ql,blendSrc:Ie,blendDst:Ie,depthTest:!1,depthWrite:!1,toneMapped:!1,side:un}}bind(){Et.fA.value=this.A,Et.fB.value=this.B,Et.fF.value=this.F.textures[0],Et.fW.value=this.F.textures[1],Et.fS.value=this.sh,Et.fI.value=this.I,Et.fC.value=this.C.texture,Et.fL.value=this.L.texture}light(t,e,n,s,r,a){if(this.nl>63)return;let l=this.nl++;this.sa.setXYZW(l,t,e,n,0),this.sc4.setXYZW(l,s,r,a,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let n=27648*4;this.A.image.data.set(e.half.subarray(0,n)),this.B.image.data.set(e.half.subarray(n,2*n)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,n=Math.floor((e+Ys*yo.dt*.92)/yo.dt),s=t._in??={row:-1,ver:0,d:new Uint16Array(va*Ys*4)};(s.row<0||s.ver!==t.ver||s.row>n+9)&&(s.ver=t.ver,s.row=Math.floor(e/yo.dt)-8);let r=this.I.image.data!==s.d;if(r&&(this.I.image.data=s.d),s.row<n){let a=this.line,l=t.s.in,o=s.d;a.set(l);let c=0;for(;s.row<n&&c++<300;){s.row++,t.sea(s.row*yo.dt);let h=(s.row%Ys+Ys)%Ys;for(let d=0;d<va;d++){let u=l[1+Math.round(d/(va-1)*143)];o[(h*va+d)*4]=yr.toHalfFloat(u)}}l.set(a),this.I.needsUpdate=!0}else r&&(this.I.needsUpdate=!0);Et.inT.value.set(e,1/(Ys*yo.dt),0,0)}update(){let t=this.r,e=this.other??this,n=this.other?this.other.quick:this.quick,s=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[r,a,l]=this.H;this.pass(this.copy,r),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,r),this.tone.blending=yi,n?.children.length&&(t.setRenderTarget(r),t.render(n,this.cam)),this.tone.uniforms.t.value=r.texture,this.pass(this.tone,this.C);let o=e.nl>0||Et.night.value>0;if(Et.litK.value=o?1:0,o&&(this.L.texture.generateMipmaps=!e.nl,this.pass(this.emit,this.L)),e.nl&&(e.sg.instanceCount=e.nl,e.sa.needsUpdate=e.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(e.ss,this.cam)),e.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=s;return}this.fresh=!1;let c=Et.sunDir.value,h=Math.hypot(c.x,c.z),d=c.y/h,u=this.jump.uniforms,m=144*.0625/r.width*1.15,g=r,x=a,f=m;for(let p=0;p<5;p++)u.t.value=g.texture,u.d.value.set(c.x/h*f/(144*.0625),c.z/h*f/(192*.0625)),u.k.value=d*f,u.l.value=f,this.pass(this.jump,x),g=x,x=x===a?l:a,f*=p===0?3.4:3.6;Et.fS.value=this.sh=g.texture,t.setRenderTarget(null),t.autoClear=s}setFine(t){let e=144*t,n=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,n);this.old=!0}}},Ku={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},Zs="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var Mo=async(i,t=!1,e=2)=>{let n=await createImageBitmap(await(await fetch(i+as)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new Cn(n);return s.flipY=!1,s.wrapS=s.wrapT=Xi,s.minFilter=Qn,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=Yn),s.needsUpdate=!0,s};function Zp(i=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(i*i);for(let c=10,h=1;c<200;c*=2,h*=.56){let d=new Float32Array(c*c);for(let x=0;x<c*c;x++){let f=e();d[x]=f*f*(.4+f)}let u=new Float32Array(i),m=new Int32Array(i),g=new Int32Array(i);for(let x=0;x<i;x++){let f=x*c/i,p=Math.floor(f),_=f-p;m[x]=p,g[x]=(p+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,f=0;x<i;x++){let p=m[x]*c,_=g[x]*c,w=u[x];for(let y=0;y<i;y++,f++){let E=u[y],S=m[y],v=g[y];n[f]+=h*((d[p+S]*(1-E)+d[p+v]*E)*(1-w)+(d[_+S]*(1-E)+d[_+v]*E)*w)}}}let s=new Uint8Array(i*i*4),r=i-1,a=(c,h)=>n[(h&r)*i+(c&r)],l=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<i;c++)for(let d=0;d<i;d++)s[h++]=l(127.5+(a(d+1,c)-a(d-1,c))*300),s[h++]=l(127.5+(a(d,c+1)-a(d,c-1))*300),s[h++]=l(a(d,c)*118),s[h++]=255*e();let o=new oi(s,i,i,sn);return o.wrapS=o.wrapT=Xi,o.magFilter=Pe,o.minFilter=Qn,o.generateMipmaps=!0,o.anisotropy=2,o.needsUpdate=!0,o}function Jp(i=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4),s=new Float32Array(i*i);for(let a=0;a<4;a++){s.fill(0);for(let l=8,o=.62;l<100;l*=2,o*=.45){let c=new Float32Array(l*l);for(let h=0;h<l*l;h++)c[h]=e();for(let h=0,d=0;h<i;h++){let u=h*l/i,m=Math.floor(u),g=u-m,x=g*g*(3-2*g),f=m*l,p=(m+1)%l*l;for(let _=0;_<i;_++,d++){let w=_*l/i,y=Math.floor(w),E=(y+1)%l,S=w-y,v=S*S*(3-2*S);s[d]+=o*((c[f+y]*(1-v)+c[f+E]*v)*(1-x)+(c[p+y]*(1-v)+c[p+E]*v)*x)}}}for(let l=0;l<i*i;l++)n[l*4+a]=Math.max(0,Math.min(255,(s[l]/1.08-.5)*1.35*255+127.5))}let r=new oi(n,i,i,sn);return r.wrapS=r.wrapT=Xi,r.magFilter=Pe,r.minFilter=Qn,r.generateMipmaps=!0,r.anisotropy=1,r.needsUpdate=!0,r}async function Vc(i,t){let e=await(await fetch(i+as)).blob(),n=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(n),r=s.getUint32(0,!0),a={},l=4,o=[];for(let h=0;h<r;h++)o.push([s.getUint32(l,!0),s.getUint32(l+4,!0),s.getFloat32(l+8,!0)]),l+=12;let c=()=>{l+=(4-l%4)%4};return o.forEach(([h,d,u],m)=>{let g=new je,x=new Int16Array(n,l,h*3);l+=h*6,c();let f=new Int8Array(n,l,h*4);l+=h*4;let p=new Uint8Array(n,l,h);l+=h,c();let _=new Uint16Array(n,l,d*3);l+=d*6,c();let w=new Int8Array(h*4),y=new Uint8Array(h*4),E=new Uint8Array(f.buffer,f.byteOffset,h*4);for(let S=0;S<h;S++)w[S*4]=f[S*4],w[S*4+1]=f[S*4+1],w[S*4+2]=f[S*4+2],y[S*4]=E[S*4+3],y[S*4+1]=p[S];g.setAttribute("position",new Oe(x,3,!0)),g.setAttribute("nor",new Oe(w,4,!0)),g.setAttribute("ak",new Oe(y,4,!1)),g.setIndex(new Oe(_,1)),g.userData.s=u,a[t[m]]=g}),a}var Gc=i=>{let t=a=>a-Math.floor(a),e=t(i[0]*.1031),n=t(i[1]*.1031),s=e,r=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=r,n+=r,s+=r,t((e+n)*s)},Wc=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=l=>l*l*(3-2*l),r=s(i-e),a=s(t-n);return(Gc([e,n])*(1-r)+Gc([e+1,n])*r)*(1-a)+(Gc([e,n+1])*(1-r)+Gc([e+1,n+1])*r)*a},bo=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},wo=(i,t)=>{let e=Math.hypot(Math.max(0,Math.abs(i)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(Wc(i*.33+5,t*.33+5)-.5)*.34*bo(0,.35,e)},Js=(i,t)=>{let e=wo(i,t),n=Math.max(0,t-4);return bo(0,.42,n/6.4)*(.16+.62*Wc(i*.42+3,t*.42+3)+.12*Wc(i*1.3,t*1.3))*(1-bo(.45,.92,e))+(Wc(i*.7,t*.7)-.5)*.1*bo(0,.3,e)-2.3*bo(.46,1.3,e)};var ls=i=>({value:i}),Kp=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function A_(){let e=new Uint16Array(229376),n=yr.toHalfFloat,s=.06;for(let a=0,l=0;a<224;a++)for(let o=0;o<256;o++){let c=-16+(o+.5)/256*32,h=-8+(a+.5)/224*28,d=Js(c,h);e[l++]=n(d),e[l++]=n((Js(c+s,h)-Js(c-s,h))/(2*s)),e[l++]=n((Js(c,h+s)-Js(c,h-s))/(2*s)),e[l++]=n(wo(c,h))}let r=new oi(e,256,224,sn,Pn);return r.magFilter=r.minFilter=Pe,r.needsUpdate=!0,r}function Qp(i,t){Et.fG.value=A_();let e=[],n=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])n.push(-u);for(let u=28;u>14;u-=.75)n.push(-u);for(let u=14;u>8.05;u-=.3)n.push(-u);for(let u=0;u<=192;u++)n.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)n.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])n.push(u);let r=e.length,a=n.length,l=new Float32Array(r*a*3),o=new Uint32Array((r-1)*(a-1)*6);for(let u=0,m=0;u<a;u++)for(let g=0;g<r;g++)l[m++]=Math.abs(n[u])>60?e[g]*(1+(Math.abs(n[u])-60)/40):e[g],l[m++]=n[u],l[m++]=0;for(let u=0,m=0;u<a-1;u++)for(let g=0;g<r-1;g++){let x=u*r+g,f=x+1,p=x+r,_=p+1;g+u&1?(o[m++]=x,o[m++]=p,o[m++]=f,o[m++]=f,o[m++]=p,o[m++]=_):(o[m++]=x,o[m++]=p,o[m++]=_,o[m++]=x,o[m++]=_,o[m++]=f)}let c=new je;c.setAttribute("position",new Oe(l,3)),c.setIndex(new Oe(o,1));let h=new ye({uniforms:{...Et,tn:ls(t.sandn),tc:ls(t.sandc),rub:ls(t.rub),lace:ls(t.foam),rip:ls(t.rip),noi:ls(t.noi),gui:ls(0),br:ls(new re(0,0,.22,0)),brc:ls(new j(1,1,1))},defines:{FINE:1},vertexShader:`${we} uniform sampler2D fF,fW; ${Kp} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} ${Zs} ${Kp} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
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
			float sh=sunny(vec3(p.x,H,p.y),px)*(1.-.62*max(wing(p,gul[0]),wing(p,gul[1]))), nl=dot(n,sunDir), lt=sh*smoothstep(-.03,.12,dot(ng,sunDir)); float df=max(nl,0.)*(.90+.25*pow(1.-max(dot(n,-v),0.),3.)); vec3 hv=normalize(sunDir-v); vec3 su=sunC*lt, am2=(skyC*(.48+.52*n.y)+gndC*(.26+.26*(1.-n.y)))*cav*mix(.77,1.,smoothstep(.25,1.,cav));
			vec3 T1=vec3(1.), ca=vec3(1.); if(under>.004){ float ps=under*(1./max(-refract(v,vec3(0.,1.,0.),.752).y,.3)+1.25); T1=exp(-vec3(3.95,1.18,.67)*ps*mix(1.,.70,smoothstep(-4.,-.6,P.z))); vec2 cu=p*.92+wn*.05; float c1=texture2D(lace,cu+vec2(time*.035,time*.021)).b, c2=texture2D(lace,cu.yx*1.17-vec2(time*.027,-time*.033)).b; float cs=min(c1,c2); cs=cs*cs*5.2+.40; ca=vec3(mix(1.,cs,smoothstep(.015,.12,under)*mix(.22,1.,smoothstep(.50,.10,under))*smoothstep(.15,.75,texture2D(noi,p*.047+vec2(time*.004,0.)).g+.12)*(1.-smoothstep(.5,1.1,fo)))); }
			vec3 lm=lamps(P.xz); vec3 c=alb*(su*df*ca+am2+bo+lm*(.55+.45*n.y)); float gl=smoothstep(.972,1.,fract(gr*7.3+dot(v,vec3(23.,41.,31.))))*smoothstep(14.,2.,L)*dry; c+=su*gl*pow(max(dot(n,hv),0.),6.)*.9*step(under,.001);
			// what the water holds: its own colour, sand carried along
			vec3 lw=sunC*.20*sh*(.4+sunDir.y)+skyC*.95+lm*.55; lw=mix(lw,vec3(dot(lw,vec3(.33)))*vec3(.94,1.,1.05),.55); if(under>0.){ float tu=1.-exp(-tb*95.-under*.25*smoothstep(2.,-4.,s)); vec3 bc=mix(vec3(.014,.275,.265),vec3(.006,.085,.165),smoothstep(.25,1.1,under+max(0.,s)*.06))*lw*1.55; c=c*T1*smoothstep(1.6,-1.4,s)*smoothstep(1.55,1.2,rr)+bc*(1.-T1); c=mix(c,vec3(.46,.37,.25)*lw*1.15,tu*.85); c=mix(c,vec3(.44,.56,.54)*lw*1.25,(1.-exp(-max(fo,0.)*1.1))*smoothstep(.0,.10,under)*.60); }
			// a film of water or the water's face: what it mirrors
			float gw=max(wc,film*(1.-.75*am)*.92); if(gw>.01){ vec3 nf=wc>.5?nw:normalize(vec3(-g.x-dt.x*.16,1.,-g.y-dt.y*.16)); nf=normalize(mix(nf,vec3(0.,1.,0.),smoothstep(8.,120.,L)*.55)); vec3 rf=reflect(v,nf); rf.y=abs(rf.y)+.012; rf=normalize(rf); float co=max(dot(nf,-v),0.), F=.02+.98*pow(1.-co,5.); F*=1.-smoothstep(.3,1.1,fo)*.7; // A wind-roughened surface reflects a broad sky lobe under the sun glint.
            float grazing=1.-clamp(co,0.,1.);
            float rough=mix(.24,.08,wc)+.12*min(1.,fo);
            vec3 rc=mix(sky(rf),horC,rough*grazing);
            float scatter=pow(max(dot(v,sunDir),0.),4.)*smoothstep(.04,.32,under)*(1.-smoothstep(.35,1.2,under));
            c+=vec3(.055,.36,.29)*sunC*sh*scatter*max(0.,1.-nf.y)*2.4;
             float oc=0.; if(P.z>-2.6&&abs(P.x)<3.5&&out1<0.&&F*gw>.03){ float y0=max(sf,H)+.02; for(int i=1;i<5;i++){ float t=.10*float(i*i)*.85+.05; vec3 q=vec3(P.x,y0,P.z)+rf*t; oc=max(oc,smoothstep(-.02,.06,textureLod(fC,fuv(q.xz),.5+float(i)*.3).r-q.y)); } } rc=mix(rc,vec3(.42,.33,.23)*(sunC*.10+skyC*.8),oc); float ro=wc>.5?mix(420.,110.,smoothstep(4.,60.,L)):70., sg=pow(max(dot(nf,hv),0.),ro)*(ro+8.)*.040; c=c*(1.-F*gw)+rc*F*gw+sunC*sh*sg*F*gw*(wc>.5?8.:2.2*smoothstep(1.1,.3,length(g)))*(1.-oc); float halo=pow(max(dot(nf,hv),0.),26.);
            c+=sunC*sh*gw*(1.-oc)*halo*(.024+.14*grazing);
            shin=F*gw; }
			// foam
			float ff=fo+.34*smoothstep(.030,.004,d)*smoothstep(-.001,.004,d)*smoothstep(.10,.5,sp)*step(s,0.); if(ff>.015){ vec2 fv=vel*min(1.,1.25/max(sp,.01)); float r1=fract(time*.70), r2=fract(r1+.5), rw=abs(r1*2.-1.); vec2 o=fv*(r1-.5)*1.35, o2=fv*(r2-.5)*1.35; const mat2 R=mat2(.891,-.454,.454,.891); vec2 wq=M3.rg*.17+(s>2.?texture2D(noi,P.xz*.043).rg*1.9:vec2(0.)); vec3 l1=texture2D(lace,R*(P.xz-o+wq)*1.02).rgb, l2=texture2D(lace,R*(P.xz-o2+wq)*1.02+.43).rgb, l3=texture2D(lace,R*(P.zx-o.yx+wq)*2.1).rgb, l4=texture2D(lace,R*(P.zx-o2.yx+wq)*2.1+.2).rgb; float f1=ff*mix(.70,1.28,M3.b*.65+M3.a*.35); float fa=f1*.85, k=mix(max(cover(l1.r,f1)*(.50+.50*cover(l3.r,f1*1.7)),cover(l3.r,fa)*.62),max(cover(l2.r,f1)*(.50+.50*cover(l4.r,f1*1.7)),cover(l4.r,fa)*.62),rw); float bu=mix(l3.g,l4.g,rw), lu=mix(l1.r,l2.r,rw), th=smoothstep(.2,1.1,ff); vec2 fg=ws*.8+((texture2D(rub,(P.xz-o)*1.3).xy-.5)*1.15*th+(texture2D(rip,(P.xz-o2)*1.4).xy-.5)*.75)*mix(1.,.6,eve); vec3 fn=normalize(vec3(-fg.x,1.,-fg.y)); float fs=sunny(vec3(P.x,max(P.y,H)+.012,P.z),px), fl=max(dot(fn,sunDir),0.)*.80+.20*max(sunDir.y,.12); vec3 fc=vec3(.86,.875,.87)*(sunC*fs*fl*(.80+.25*bu)+(skyC*(.72+.35*fn.y)+gndC*.25)*(.80+.25*bu)*mix(1.,cav,.5)+lm*.75)*(1.-.32*night); fc+=vec3(.045,.37,.58)*night*(.14+.95*min(sp,1.5))*(.35+.65*bu)*.95*step(-.02,d); k*=mix(.80,1.,th); k*=mix(.80+.20*bu,1.,th); if(d<.001) k*=.72*smoothstep(1.5,.6,length(g)); c=mix(c,fc,clamp(k,0.,.97)); }
			if(gui>.01){ vec2 q=abs(P.xz-vec2(0.,1.36))-vec2(1.55,1.22); float b=length(max(q,0.))+min(max(q.x,q.y),0.)-.25, w=.022+L*.0012, al=abs(P.x)*1.05-P.z; c=mix(c,vec3(1.,.97,.88)*(.9+sunC.g*.5),gui*step(P.z,2.0)*smoothstep(w,w*.5,abs(b))*smoothstep(-.25,.05,sin(al*13.+time*3.5))*.92); }
			if(br.w>0.){ float q=length(P.xz-br.xy)-br.z, w=.010+L*.0012, a=atan(P.z-br.y,P.x-br.x); c=mix(c,brc*(.8+sunC.g*.45),br.w*(smoothstep(w,w*.35,abs(q))*(.55+.45*step(.0,sin(a*12.+time*2.)))*.85+smoothstep(0.,-br.z,q)*.0+smoothstep(.0,-.02,q)*.07)); }
			gl_FragColor=vec4(airy(c,P),1.); }`}),d=new ne(c,h);return d.frustumCulled=!1,i.add(d),{me:d,mat:h}}function jp(i){let t=new ne(new qe(2,2),new ye({uniforms:{...Et,inv:ls(new be)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${we} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); lit+=sunC*.38*pow(s,9.)*(1.-dk)*smoothstep(.46,.57,a); c=mix(c,lit*(1.-.46*dk),cl*.84); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,i.add(t),t}var t0=[[.8,.76,.68],[.4,.41,.42],[.3,.36,.41],[.45,.31,.21],[.74,.5,.41],[.2,.2,.22],[.66,.6,.5]],e0={x:0,y:0,z:0,w:1},qc=i=>i-Math.floor(i),Ze=i=>({value:i}),Ar=(i=0,t=0,e=0)=>new j(i,t,e),So=`${Zs} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.+.42*sunDir.y*(1.-night)*lo))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(1.-max(dot(n,-v),0.),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(1.-max(dot(h,-v),0.),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Qu=`${we} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,Ks=i=>new oa({glslVersion:co,toneMapped:!1,...i,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+i.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+i.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function l0(i,t,e,n){let s={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},r="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",a=$u.map((d,u)=>{let m=n[d.k],g=d.k==="wall"&&d.z1!==void 0?d.x<0?-Math.PI/2:Math.PI/2:d.k==="gate"?Math.PI:d.k==="wall"?0:d.k==="tower"?u*1.3:.35,x=d.z1!==void 0?(d.z2-d.z1)/1.2:1,f={...Et,sc:Ze(m.userData.s),pos:Ze(new re(Vt+d.x,0,Lt+d.z,g)),st:Ze(new re(1,-9,0,u*3.7)),sz:Ze(new re(x,d.H,d.r??0,0)),win:Ze(new re(...s[d.k].slice(0,4))),wi2:Ze(new qt(...s[d.k].slice(4))),tc:Ze(e.sandc),rub:Ze(e.rub),noi:Ze(e.noi)},p=new ne(m,Ks({uniforms:f,vertexShader:`${Qu} ${r} varying vec3 Q,P,N; varying vec2 E; void main(){ float e; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} ${So} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; void main(){ vec3 n=normalize(N); float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er);
                // Compacted layers break up the cut faces. Keep exposed ridges pale.
                float seam=texture2D(noi,vec2((P.x+.6*P.z)*.21,P.y*4.6+.16*M.g)).r;
                float face=1.-abs(n.y);
                a*=1.+face*(.32*(seam-.5)+.18*(M.a-.5));
                ao*=mix(.75,1.,smoothstep(.0,.80,ao));
                vec3 c=lit(P,a,n,ao,wt*.72*smoothstep(-9.,-1.,st.y),mix(35.,94.,wt),.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));p.frustumCulled=!1,p.renderOrder=-2,i.add(p);let _=new ne(m,Ks({uniforms:f,...t.max,vertexShader:`${Qu} ${r} ${Ku.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return _.frustumCulled=!1,t.tops.add(_),{m:p,t:_,u:f,sink:0}}),l=new qe(1,1,14,5);l.translate(.5,0,0);let o=new ne(l,Ks({uniforms:{...Et,at:Ze(Ar()),tc:Ze(e.sandc),rub:Ze(e.rub),noi:Ze(e.noi)},side:un,vertexShader:`${we} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} ${So} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));o.frustumCulled=!1,i.add(o);let c=new Ja(.0085,.011,.62,7),h=new ne(c,Ks({uniforms:{...Et,at:Ze(Ar()),tc:Ze(e.sandc),rub:Ze(e.rub),noi:Ze(e.noi)},vertexShader:`${we} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} ${So} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return h.frustumCulled=!1,i.add(h),{P:a,pose(d,u){let m=!1,g=d._c??=a.map(()=>({sink:0})),x=g[0];d.parts.forEach((_,w)=>{let y=a[w],E=y.u.st.value,S=g[w];S.hp=S.hp===void 0||u===0&&!S.on?_.hp:S.hp+(_.hp-S.hp)*Math.min(1,u*5);let v=_.hp<=0;S.sink=v?Math.min(2,S.sink+u*1.4):0;let b=Math.max(v?0:.03,S.hp);(Math.abs(b-E.x)>.0015||y.u.pos.value.y!==_.base-.015||S.sink!==E.z)&&(m=!0,E.x=b),E.y=_.wet,E.z=S.sink,y.u.pos.value.y=_.base-.015,y.m.visible=y.t.visible=S.sink<1.4,S.on=!0}),m&&(t.old=!0);let f={u:a[0].u,sink:x.sink},p=d.parts[0].base+1.45*(1-(1-f.u.st.value.x)*.75)-f.sink;o.material.uniforms.at.value.set(Vt+0,p+.42,Lt+.02),h.material.uniforms.at.value.set(Vt,p+.24,Lt+.02),o.visible=h.visible=f.sink<1.2},fresh(){t.old=!0}}}function ti(i,t,e,n,{bend:s="",look:r,tex:a,shadow:l=!0,more:o={},wet:c=!1,two:h=!1,head:d="",cut:u="",seen:m=!1}){let g=new An;g.index=e.index;for(let E of["position","nor","ak"])g.setAttribute(E,e.attributes[E]);let x={};for(let[E,S]of[["a",4],["r",4],["c",4]])x[E]=new hn(new Float32Array(n*S),S).setUsage(bi),g.setAttribute(E,x[E]);g.instanceCount=0;let f={...Et,sc:Ze(e.userData.s),tc:Ze(a.sandc),rub:Ze(a.rub),noi:Ze(a.noi),...o},p=`${Qu} ${d} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,_=[],w=new ne(g,Ks({uniforms:f,vertexShader:`${p} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} ${So} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${r} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?un:Ki}));if(w.frustumCulled=!1,w.renderOrder=-1,i.add(w),c){let E=new ne(g,Ks({uniforms:f,vertexShader:w.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:mr,blending:nn,blendSrc:ua,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie,fragmentShader:`${we} ${So} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${r} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));E.frustumCulled=!1,E.renderOrder=2,i.add(E),_[0]=E}if(l){let E=new ne(g,Ks({uniforms:f,...t.max,vertexShader:`${p} ${Ku.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); ${u} }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));E.frustumCulled=!1,(t.quick??=new ni).add(E),_[1]=E}if(m){let E=new ne(g,Ks({uniforms:f,transparent:!0,depthWrite:!1,depthFunc:mr,blending:nn,blendSrc:ua,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie,vertexShader:`${p} varying vec3 P,N; void main(){ vec3 n=nor.xyz; P=form(position*sc,ak.y,n); N=turn(n); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); /* only what stands well before it counts, not its own legs */ vec4 g=projectionMatrix*viewMatrix*vec4(P+normalize(eye-P)*(.10+.055*abs(a.w)),1.); gl_Position.z=g.z/g.w*gl_Position.w; }`,fragmentShader:`${we} uniform sampler2D fW; varying vec3 P,N; void main(){ if(texture2D(fW,fuv(P.xz)).x>.12) discard; float r=pow(1.-abs(dot(normalize(N),normalize(P-eye))),1.6); gl_FragColor=vec4(mix(vec3(2.5,.30,.06),vec3(4.4,1.5,.5),r)*(1.-.55*night),.52+.40*r); }`}));E.frustumCulled=!1,E.renderOrder=12,i.add(E),_[2]=E}let y=0;return{m:w,begin(){y=0},add(E,S,v,b,P,T,I,L,D=0){if(y>=n)return;let H=y++*4;x.a.array.set([E,S,v,b],H),x.r.array.set([P.x,P.y,P.z,P.w],H),x.c.array.set([T,I,L,D],H)},end(){g.instanceCount=y;let E=y>0;if(w.visible=E,_[0]&&(_[0].visible=E),_[1]&&(_[1].visible=E),_[2]&&(_[2].visible=E),E)for(let S in x)x[S].clearUpdateRanges(),x[S].addUpdateRange(0,y*4),x[S].needsUpdate=!0}}}var c0=new Zi,ju=new Zn,R_=new Zn,n0=Ar(0,1,0),i0=Ar(),ue=(i,t,e,n="YXZ")=>ju.setFromEuler(c0.set(i,t,e,n)),h0=(i,t,e,n)=>{let s=i.s,r=i.at(t,e),a=(s.b[r+1]-s.b[r-1])/.125,l=(s.b[r+146]-s.b[r-146])/.125;return i0.set(-a,1,-l).normalize(),ju.setFromUnitVectors(n0,i0),ju.multiply(R_.setFromAxisAngle(n0,n))},Dn=i=>i<=0?0:i>1.6?1:1-Math.exp(-5.2*i)*Math.cos(10.5*i);function u0(i,t,e,n,s,r){let a={...F_(i,t,e,r),stone0:ti(i,t,n.stone0,16,{tex:e,look:r0}),stone1:ti(i,t,n.stone1,16,{tex:e,look:r0}),fence:ti(i,t,n.fence,24,{tex:e,look:I_,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:ti(i,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:ti(i,t,n.scallop,40,{tex:e,look:a0,shadow:!1}),snail:ti(i,t,n.snail,50,{tex:e,look:a0,shadow:!1}),star:ti(i,t,n.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:ti(i,t,r.ice,420,{tex:e,shadow:!1,look:"float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:ti(i,t,n.crab,40,{tex:e,seen:!0,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:ti(i,t,n.shovel,8,{tex:e,look:o0,head:"uniform sampler2D fF;",cut:"hy=min(hy,textureLod(fF,gl_Position.xy*.5+.5,0.).r+.14);"}),gull:ti(i,t,n.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:ti(i,t,n.bucket,48,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${o0}`})},l=[],o=y=>{let E=Math.random()<.5?-1:1;l.push({t:y,d:E,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],d=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),m=y=>{for(let E in a)u.has(E)||a[E][y]()},g=new Zn,x=P_(i),f=null,p=y=>{let E=5,S=()=>(E=E*16807%2147483647)/2147483647,v=y.s,b=(T,I)=>v.b0[y.at(Math.min(4.4,Math.max(-4.4,T)),Math.min(3.9,I))]+Js(T,I);a.palm.begin(),a.grass.begin();for(let[T,I,L,D]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])a.palm.add(T,b(T,I)-.06,I,L,ue(0,D,0),1,1,1,0);let P=0;for(let T=0;T<900&&P<88;T++){let I=(S()-.5)*15,L=4.6+6.5*S(),D=b(I,L),H=wo(I,L);D<.5||H>.85||S()>.25+(D-.5)*1.6||(a.grass.add(I,D-.02,L,.8+.9*S(),ue(0,S()*6.3,0),S(),S(),S(),0),P++)}a.palm.end(),a.grass.end()},_=(y,E,S,v,b)=>(y[E]=y[E]===void 0||v===0&&y[E]===void 0?S:y[E]+(S-y[E])*Math.min(1,v*b),y[E]),w=(y,E,S,v,b)=>{if(y[E]===void 0)return y[E]=S;let P=S-y[E];return P-=Math.PI*2*Math.round(P/(Math.PI*2)),y[E]+=P*Math.min(1,v*b)};return{f:a,plant:p,bird:o,dome:x,pose(y,E,S,v,b,P=!1){m("begin");let T=y.s,I=y.t,L=M=>(y.n-M)/90,D=(M,k)=>T.b[y.at(M,k)],H=146,q=(M,k)=>{let z=y.at(M,k),O=T.b;return O[z]*.44+.14*(O[z+1]+O[z-1]+O[z+H]+O[z-H])},Z=Et.night.value,J=.22+.78*Math.max(Z,.55*Et.eve.value),lt=M=>{let k=M.n2?L(M.n2):9,z=h[Math.max(0,M.lv-2)],O=h[M.lv-1];return z+(O-z)*Dn(k*1.7)};for(let M of y.blocks){let k=L(M.n),z=_(M,"_y",q(M.x,M.z),E,9),O=M.top>.05?Math.min(1,(z-T.b0[y.at(M.x,M.z)])/(M.top*.8)):1,V=M._p=Math.max(M._p??0,1),Y=M.id2?Dn(k*1.5+.3):Dn(k*1.5),ct=(1-O)*.9;a.block.add(M.x,z-.262-.24*(1-Y),M.z,.98*(.7+.3*Y),ue(.05*Math.sin(M.id*1.9)+ct*Math.sin(M.id),Math.atan2(-M.dz,M.dx),.05*Math.sin(M.id*2.7)+ct*Math.cos(M.id)),_(M,"_f",Math.min(1,M.firm),E,3),Math.max(0,M.firm-1),1,Math.max(1,(z-T.b0[y.at(M.x,M.z)]+.1)/.36))}for(let M of y.peb){let k=L(M.n),z=M.x-Vt,O=M.z-Lt,V=Math.hypot(z,O)||1,Y=z/V,ct=O/V;for(let st=0;st<8;st++){let xt=M.id*8+st,Dt=qc(xt*.7549),Ft=qc(xt*.5698),Wt=qc(xt*.8191),Kt=st<7?.065+.205*(st+Dt)/7:-.09-.09*Dt,te=(Ft-.5)*.19,Ot=M.x+Y*Kt-ct*te,oe=M.z+ct*Kt+Y*te,he=Math.min(1,Math.max(0,(k-st*.04)/.2));if(he<=0)continue;let on=t0[(xt*5+M.id)%t0.length];a.peb.add(Ot,q(Ot,oe)-.002+.45*(1-he*he),oe,(.72+.62*Wt)*Math.min(1,.45+M.hp)*(he<1?-1:1),ue(Dt*6,Ft*6,Wt*6),on[0],on[1],on[2],xt%13)}}let U=(M,k)=>M<.32?k*(1-(M/.32)**2):M<.52?k*.1*Math.sin((M-.32)/.2*Math.PI):0;for(let M of y.items){let k=L(M.n),z=lt(M),O=D(M.x,M.z),V=M.id;if(M.k==="stone")a[V%2?"stone1":"stone0"].add(M.x,M.y+.1*z+U(k,1.1),M.z,(.86+V*37%10*.012)*z*(k<.3?-1:1),ue(V*1.7,V*2.3,V),1,.9+V*13%7*.03,1,V%97);else if(M.k==="tetra")a.tetra.add(M.x,O-.03+U(k,1.3),M.z,z*(k<.3?-.98:.98),ue(.06*Math.sin(V),V*2.1,.05),1,1,1,V%97);else if(M.k==="fence"){let Y=M.gone?L(M.gone):0;if(Y>2.5)continue;a.fence.add(M.x,M.y+.02-Y*.3,M.z,1+.1*(M.lv-1),ue(Y*.6,-Math.acos(Sr[M.a])*(M.a>8?-1:1),(1-Math.min(1,M.hp))*.1*(V%2?1:-1)),Math.min(1,k/.9),1,1,M.gone?Math.min(1,Y):0)}else if(M.k==="tower"){let Y=Math.min(1,Math.max(0,(O-M.y)/.49));if(Y>.12&&k>.36&&a.pot.add(M.x,M.y-.01,M.z,1,ue(0,V*2.1,0),1,1,1,Y),k<1.5){let ct=di[M.p],st=k<.36?U(k,1.2):k<.72?-.02*Math.sin((k-.36)*17):(k-.72)**2*1.9,xt=k<1.1?1:1-(k-1.1)/.4;a.bucket.add(M.x,M.y+.53+st,M.z,2.45*xt*(k<.32||k>.8?-1:1),ue(Math.PI+(k>.72?(k-.72)*1.2:0),V,0),ct[0],ct[1],ct[2],0)}}else if(M.k==="coral"){let Y=d[V%3],ct=(.3+.75*M.full)*z*Dn(k*1.4);a.coral.add(M.x,O-.02,M.z,ct,ue(0,V*1.7,0),Y[0],Y[1],Y[2],0),Z>.02&&t.light(M.x,M.z,.22,Y[0]*.5*Z,Y[1]*.5*Z,Y[2]*.5*Z)}else if(M.k==="net"){let Y=M.gone?L(M.gone):0,ct=Math.min(1,k/.55);Y<2.6&&a.net.add(M.x,O,M.z,(Ts(M.lv)+(M.n2?(Ts(M.lv-1)-Ts(M.lv))*Math.exp(-6*L(M.n2)):0))*(.5+.5*ct)*1.06,e0,M.gone?Math.max(0,.35-Y*.3):Math.min(1,.35+M.hp),M.gone?Y*.25:(1-ct)*(1-ct),0,V%11)}else if(M.k==="reed"){let Y=Math.round(1+4.4*M.full+1.5*M.lv),ct=Dn(k*1.4)*(.55+.45*M.full)*(.92+.1*M.lv);for(let st=0;st<Y;st++){let xt=st*2.4+V,Dt=st?.06+.045*st*(.6+.4*M.full):0,Ft=M.x+Math.sin(xt)*Dt,Wt=M.z+Math.cos(xt)*Dt;a.reed.add(Ft,q(Ft,Wt)-.02,Wt,ct*(1-.05*st),ue(0,xt*3,0),qc(st*.618+V*.3),1,1,0)}}else if(M.k==="sponge"){let Y=.055+.045*M.lv,ct=L(M.drink??-999)<.2?1:0;a.sponge.add(M.x,O-.02,M.z,.92*z*Dn(k*1.4)*(1+.025*ct*Math.sin(v*17)),ue(0,V*1.3,.03*ct*Math.sin(v*11)),1,1,1,_(M,"_f",M.full/Y,E,5))}else if(M.k==="duck"){let Y=M.y>O+.03?1:0;a.duck.add(M.x,M.y-.02+.012*Y*Math.sin(v*3+V),M.z,(.94+.1*M.lv)*Dn(k*1.3),ue(Y*.1*Math.sin(v*2.3+V),Math.PI+.35*Math.sin(V*2.1)+Y*.2*Math.sin(v*.8),Y*.1*Math.sin(v*2.9+V)),1,1,1,0)}else if(M.k==="penguin"){let Y=M.st===1?1:0,ct=_(M,"_u",Y,E,12);if(a.penguin.add(M.x,O-.005+Math.abs(Math.sin(v*3.1+V))*.012*(1-ct),M.z,.98*z*Dn(k*1.3),ue(0,Math.PI+.5*Math.sin(v*.45+V),.055*Math.sin(v*3.1+V)*(1-ct)),ct,1,1,ct*(.6+.4*Math.sin(v*34))+.06+.05*Math.sin(v*1.7)),M.ice){let st=M.st===2?Math.max(0,Math.min(1,(3.6+1.2*M.lv-M.cd)*5)):0,xt=Math.min(1,M.cd*4),Dt=M.ice,Ft=Math.max(1,Math.round(Dt.length/130));for(let Wt=0;Wt<Dt.length;Wt+=Ft){let[Kt,te]=Dt[Wt],Ot=-4.5+(Kt%146-.5)*.0625,oe=-8+(Math.floor(Kt/146)-.5)*.0625,he=Wt*7919%97/97;a.ice.add(Ot+(he-.5)*.05,te-.15+.07*he,oe,(.85+.75*he)*st*(.4+.6*xt)*(Ft>1?1.15:.9),ue((he-.5)*.7,he*40,(Wt*31%89/89-.5)*.7),he,1,1,1-xt)}t.light(M.x,M.z,.5,.08,.22+.2*Z,.4+.5*Z)}}else if(M.k==="whale"){let Y=y.at(M.x,M.z),ct=_(M,"_y",T.b[Y]+T.h[Y],E,5),st=M.st===1?1:M.st===2?M.cd/2.6:0,xt=_(M,"_u",st,E,4),Dt=(.94+.12*M.lv)*(1+.16*xt);a.whale.add(M.x+.05*Math.sin(v*.5+V),ct-.015+.02*Math.sin(v*1.5+V)-.05*(M.st===1?1:0),M.z,Dt*Dn(k*1.1),ue(.1*Math.sin(v*1.2+V)+(M.st===1?.22:0),Math.PI+.45*Math.sin(v*.23+V),.06*Math.sin(v*.9)),1,1,1,v+V)}else if(M.k==="turtle"){let Y=M.st===1||M.st===2;M._w=(M._w??0)+E*(Y?M.st===2?11:7.5:.8),a.turtle.add(M.x,_(M,"_y",q(M.x,M.z),E,9)+(M.st===2?.012*Math.abs(Math.sin(M._w)):0),M.z,.92*z*Dn(k*1.3),s0(y,M.x,M.z,w(M,"_a",Math.atan2(M.c1??0,M.c2??-1),E,4)),1,1,1,M._w)}else if(M.k==="squid"){let Y=V*1.3,ct=(M.tx??M.x)-M.x,st=(M.tz??M.z)-M.z,xt=_(M,"_e",M.st===1?1:0,E,9);a.squid.add(M.x,O-.01,M.z,.96*z*Dn(k*1.3),ue(0,Y,0),(ct*Math.cos(Y)-st*Math.sin(Y))/z,(ct*Math.sin(Y)+st*Math.cos(Y))/z,xt,0)}else if(M.k==="pit"){let Y=M.st===1?1:M.st===2?Math.min(1,M.cd):0;a.pit.add(M.x,O+.004,M.z,(.92+.1*M.lv)*Dn(k*1.5),s0(y,M.x,M.z,V),V*7%10/10,1,1,_(M,"_o",Y,E,16))}else if(M.k==="clam"){let Y=L(M.n1??-999),ct=M.n1?Math.atan2(M.tx-M.x,M.tz-M.z):Math.PI;a.clam.add(M.x,O-.03,M.z,.98*z*Dn(k*1.3)*(1+.1*Math.exp(-Y*9)*Math.sin(Y*30)),ue(-.1,w(M,"_a",ct,E,9),0),1,1,1,.05*Math.sin(v*1.7+V)+(Y<.6?-.34*Math.exp(-Y*7):0)),Z>.02&&t.light(M.x,M.z,.24,.05*Z,.3*Z,.75*Z)}else if(M.k==="pearl"){let Y=Math.exp(-2.2*L(M.n1??-999));a.pearl.add(M.x,O-.02,M.z,.96*z*Dn(k*1.3),ue(-.08,Math.PI+.4*Math.sin(V),0),1,1,1,Y),t.light(M.x,M.z,.26,.9*(.12+.6*Z+Y),.7*(.12+.6*Z+Y),.62*(.12+.6*Z+Y))}else if(M.k==="lamp"){let Y=J*(.93+.07*Math.sin(v*9+V)*Math.sin(v*5.3+V*2))*Math.min(1,Math.max(0,k*2-.8)),ct=V*2.4,st=z*1;a.lamp.add(M.x,O-.03,M.z,st*Dn(k*1.4),ue(.03*Math.sin(V),ct,.03*Math.cos(V)),1,1,1,Y),t.light(M.x-.12*st*Math.cos(ct),M.z+.12*st*Math.sin(ct),.42*st,2.9*Y,1.42*Y,.42*Y)}else if(M.k==="gull"){let Y=v*.62+V*2.1,ct=Vt+2.1*Math.cos(Y),st=Lt-.2+1.7*Math.sin(Y),xt=2.45+.18*Math.sin(v*.9+V),Dt=ct,Ft=xt,Wt=st,Kt=2.6;if(M.st===1){let Ne=y.crabs.find(X=>X.id===M.c),mn=Math.min(1,M.t/1);Ne&&(Dt=Ne.x,Wt=Ne.z,Ft=D(Ne.x,Ne.z)+.28+(1-mn)*1.6,Kt=3+6*mn)}else if(M.st===2){let Ne=Math.min(1,M.t/1.7);Dt=M.tx*(1+.5*Ne),Wt=M.tz-Ne*6.5,Ft=.5+2.4*Ne,Kt=6}M._p??=[ct,xt+3,st];let te=M._p,Ot=te[0],oe=te[2],he=Math.min(1,E*Kt);if(te[0]+=(Dt-te[0])*he,te[1]+=(Ft-te[1])*he,te[2]+=(Wt-te[2])*he,E>0){let Ne=(te[0]-Ot)/E,mn=(te[2]-oe)/E;Ne*Ne+mn*mn>.02&&w(M,"_a",Math.atan2(Ne,mn),E,6)}let on=M.st?1:Math.sin(v*.7+V)>0?.9:.12;M._w=(M._w??0)+E*(6+6*on),a.gull.add(te[0],te[1],te[2],1.05,ue(M.st===1?.5:-.05,M._a??0,.25),on,1,1,M._w)}}if(b){let M=Math.max(D(b.x,b.z),T.b[y.at(b.x,b.z)]+T.h[y.at(b.x,b.z)])+.14+.02*Math.sin(v*5),k=b.x,z=b.z,O=b.k;if(O==="stone")a.stone0.add(k,M+.1,z,.9,ue(1,2,0),1,1,1,1);else if(O==="fence")a.fence.add(k,M,z,1,ue(0,-Math.acos(Sr[b.a])*(b.a>8?-1:1),0),1,1,1,0);else if(O==="tower")a.pot.add(k,M-.02,z,1,ue(0,1,0),1,1,1,1);else if(O==="net")a.net.add(k,D(k,z),z,Ts(1)*1.06,e0,1,.1,0,1);else if(O==="reed")for(let V=0;V<3;V++)a.reed.add(k+Math.sin(V*2.1)*.07,M-.12,z+Math.cos(V*2.1)*.07,.75,ue(0,V*2,0),V*.3,1,1,0);else O==="squid"?a.squid.add(k,M,z,.96,ue(0,0,0),0,0,0,0):O==="coral"?a.coral.add(k,M,z,.6,ue(0,1,0),1,.4,.42,0):O==="lamp"?a.lamp.add(k,M,z,1,ue(0,1,0),1,1,1,J):a[O]&&a[O].add(k,M,z,.96,ue(0,Math.PI,0),0,1,1,O==="whale"?v:0)}for(let M of y.shells){let k=D(M.x,M.z),z=M.v>2?"star":M.v>1?"snail":"scallop",O=Math.min(1,(I-M.t)*2),V=M.a*6.283,Y=M.a*7%1;a[z].add(M.x,k+.012,M.z,(z==="star"?2.3:2.5)*(.92+.18*Y)*O*(1+.05*Math.sin(v*3+M.id)),h0(y,M.x,M.z,V),Y,M.a*13%1,M.a*29%1,0)}for(let M of y.crabs){let k=y.at(M.x,M.z),z=M.st===1,O=2.9*qs[M.k].s,V=M.k===2,Y=M.x,ct=M.z,st=_(M,"_y",q(Y,ct)+Math.min(V?.02:.06,T.h[k]),E,10),xt=0,Dt=0,Ft=1;M.w=(M.w??0)+(z?E*(V?.8:1.1):0),w(M,"_a",Math.atan2(M.d,M.c),E,6);let Wt=0;M.st===2&&(Wt=Math.sin(v*(V?13:21))*.1,xt=.2+Wt*.5);let Kt=M.stuck&&z?T.b0[k]-T.b[k]:0;if(Kt>.25){let Ot=(v*.72+M.id*.37)%1,oe=Ot<.62?Math.sin(Ot/.62*Math.PI):0;st+=oe*(Kt*.85+.12),xt-=.5*oe,Dt+=Math.sin(v*19+M.id)*.16*(1-oe)}if(M.st===3){let Ot=y.items.find(oe=>oe.id===M.by);if(Ot?.k==="pit")st-=Math.min(.24,M.t*1.4)*.8,Ft=1-Math.min(.25,M.t*.5),Dt=Math.sin(v*24)*.2;else if(Ot){let oe=Ot._e??0;Y+=(Ot.x-Y)*.35*oe,ct+=(Ot.z-ct)*.35*oe,st+=.3*oe,Dt=Math.sin(v*20)*.3}}else if(M.st===5){let Ot=M.t;xt=Math.min(1,Ot*3.2)*Math.PI,st+=.9*Ot*(1.1-Ot)*1.4+.1,Y+=(M._vx??=(Math.random()-.5)*.9)*Ot,ct-=.9*Ot,Ft=Ot>.75?1-(Ot-.75)/.35:1}else if(M.st===6){let Ot=y.items.find(oe=>oe.id===M.by);Ot?._p&&(Y=Ot._p[0],st=Ot._p[1]-.3,ct=Ot._p[2]),xt=.6,Dt=Math.sin(v*22)*.35,Ft=M.t>1.3?Math.max(0,1-(M.t-1.3)/.4):1}let te=Math.max(0,1-L(M.hurt)*6);if(a.crab.add(Y,st+.004,ct,O*Ft*(1+.12*te),ue(xt,-M._a+Math.PI/2*0+Wt,Dt),M.k,te,1,z?M.w+.01:M.st===3||M.st===6?v*3:0),M.foe>=0&&M.st<7){let Ot=di[M.foe]??di[0],oe=M.k===2?2.5:1;a.bucket.add(Y,st+(.338*oe+.012*Math.sin((M.w??0)*9))*Ft,ct,.66*oe*Ft,ue(xt+Math.PI+.1,-M._a+Wt,Dt+.08),Ot[0],Ot[1],Ot[2],0)}M.k===1&&M.st<7&&a.snail.add(Y,st+.13*Ft,ct,6.2*Ft,ue(xt-.5,-M._a+1.6,Dt+.2),.3,.6,.9,0)}for(let M of S){let k=D(M.x,M.z),z=di[M.id],O=M.k,V=k,Y=0,ct=0;if(M.t===0){let st=.5+.5*Math.sin(O*9);V+=.13+.05*st,Y=.95+.42*st,ct=.12}else if(M.t===1){let st=.5+.5*Math.sin(O*10);V+=-.075+.085*st,Y=.42+.5*st}else{let st=Math.abs(Math.sin(O*9.5));V+=.035+.16*st,Y=1.36-.1*st}M.act||(V=k+.1+.02*Math.sin(v*2+M.id),Y=.55,ct=.15),_(M,"lift",V,E,26),_(M,"rx",Y,E,24),_(M,"rz",ct,E,12),g.setFromEuler(c0.set(M.rx,M.turn,M.rz,"YXZ")),a.shovel.add(M.x,M.lift,M.z,M.act?1.55:-1.55,g,z[0],z[1],z[2],0)}for(let M of y.K){if(M.k!=="foe"||I<M.t-3.4||I>M.t+14)continue;let k=di[M.from]??di[0],z=M.t-I,O=Math.min(1,(I-M.t+3.4)/.9),V=M.x,Y,ct,st=0,xt=O;if(z>0){let Wt=.4+y.tide,Kt=Math.sqrt(Wt)+z*.0861;ct=-8-(Kt*Kt-Wt)/.055,Y=y.tide+M.H*.95}else{if(M._z??=Math.min(-1.2,-8+1.4*-z),T.h[y.at(V,M._z)]>.035&&M._st===void 0){let te=-9,Ot=M._z;for(let oe=-.15;oe<.95;oe+=.0625){let he=y.at(V,M._z+oe);T.h[he]>.04&&T.b[he]+T.h[he]-oe*.05>te&&(te=T.b[he]+T.h[he]-oe*.05,Ot=M._z+oe)}Ot>M._z&&(M._z+=Math.min((Ot-M._z)*Math.min(1,E*7),E*2.6))}else-z>3&&E>0&&(M._st??=I);ct=M._z;let Kt=y.at(V,ct);Y=T.b[Kt]+T.h[Kt],M._st!==void 0&&(xt=Math.max(0,1-Math.max(0,I-M._st-2.2)*1.6),st=.3)}if(xt<=0)continue;let Dt=_(M,"_y",Y,E,9),Ft=-(_(M,"_v",Y,E,3)-Dt);a.boat.add(V+.05*Math.sin(v*1.1+M.s),Dt-.035+.015*Math.sin(v*3+M.s),ct,1.45*xt,ue(st+.1*Math.sin(v*2.2+M.s)-Math.min(.5,Math.max(-.5,Ft*2.4)),.35*Math.sin(M.s),.12*Math.sin(v*1.7+M.s)),k[0],k[1],k[2],M.s%7)}let R=y.thief;if(R){let M=Math.max(D(R.x,R.z),T.b[y.at(R.x,R.z)]+T.h[y.at(R.x,R.z)])+.92,k=R.x<0?-1:1,z=R.st===0?Math.min(1,R.t/2.2):R.st===1?1:1-Math.min(1,R.t/2.4),O=1-(1-z)*(1-z),V=R.x+k*3.6*(1-O),Y=R.z-6.5*(1-O),ct=M+2.6*(1-O)+.06*Math.sin(v*2.3),st=di[R.from]??di[0],xt=R.st===0?Math.atan2(-k*3.6,6.5):R.st===1?Math.PI:Math.atan2(k*3.6,-6.5);w(R,"_a",xt,E,5),R._w=(R._w??0)+E*(R.st===1?15:11),R.at=[V,ct,Y],a.gull.add(V,ct,Y,1.3,ue(R.st===1?-.42:-.05,R._a,.05*Math.sin(v*3)),1,1,1,R._w),a.bucket.add(V,ct-.4-(R.st===1?.05*Math.abs(Math.sin(v*5.2)):0),Y+(R.st===1?-.1:0),.95,ue(.12*Math.sin(v*4),v*.6,.12*Math.cos(v*3.3)),st[0],st[1],st[2],0),(R.st>1&&R.got!==0||R.st===1&&R.t<.3)&&a.scallop.add(V,ct-.24,Y,2.2,ue(.6,v*2,.4),.3,.4,.2,0)}if(y.mirror>0){let M=Math.min(1,(45-y.mirror)*2.5),k=D(Vt,Lt-1.35)+.52+.04*Math.sin(v*1.9),z=4.6*Dn(M)*(y.mirror<4?.85+.15*Math.sin(v*12):1);a.scallop.add(Vt,k,Lt-1.35,z,ue(-1.35,Math.PI+.7*Math.sin(v*.9),0),.05,.9,.95,0),t.light(Vt,Lt-1.35,.6,.55,.85,1)}if(y.p.filter(M=>M.on).forEach((M,k)=>{let z=k%2?-1:1,O=z*(2.15+.42*(k>>1)+.1*Math.sin(M.id*5)),V=2.35+.25*Math.sin(M.id*3+1),Y=y.at(O,V),ct=T.h[Y],st=Math.max(T.b[Y],T.b[Y]+ct-.05),xt=di[M.id],Dt=ct>.06?1:0;a.bucket.add(O,st-.012,V,1.25,ue(Dt*.13*Math.sin(v*1.9+k),M.id*2.2+Dt*.2*Math.sin(v*.7),Dt*.13*Math.sin(v*2.3+k*2)),xt[0],xt[1],xt[2],0)}),Et.warm.value>.01){for(let M of y.parts)if(M.r&&M.hp>.05){let k=Et.warm.value*(.5+.5*M.hp)*(.94+.06*Math.sin(v*7+M.i*3));t.light(Vt+M.x*1.18,Lt+M.z*1.18-.12,.42,1.9*k,.85*k,.22*k)}}x.pose(y.dome>0?Math.min(1,(9-y.dome)*2.2):0,y.dome,v,E,y._d??={left:0});let G=Et.gul.value;G[0].w=G[1].w=0;let nt=0;v>c&&E>0&&!P&&(c=v+14+16*Math.random(),o(v),Math.random()<.4&&(o(v+.7),l.at(-1).d=l.at(-2).d,l.at(-1).z=l.at(-2).z+.9));for(let M=l.length;M--;){let k=l[M],z=v-k.t;if(z<0)continue;if(z*k.v>24){l.splice(M,1);continue}let O=z*k.v-12,V=Math.sin(z*.8+k.ph)>-.15?1:.12,Y=k.z+k.b*O*O*.25+.4*Math.sin(z*.7),ct=(k.b*O*.5+.28*Math.cos(z*.7)/k.v)*k.d;_(k,"a",V,E,3),k.w=(k.w??0)+E*(5+5*k.a),a.gull.add(O*k.d,k.y+.12*Math.sin(z*1.1)-.05*Math.sin(k.w)*k.a,Y,1,ue(-.05,Math.PI/2*k.d-Math.atan(ct)*k.d,Math.atan(ct)*.8),k.a,1,1,k.w)}for(let M of y.items)if(M.k==="gull"&&M._p&&nt<2){let k=Et.sunDir.value,z=(M._p[1]-.1)/Math.max(.12,k.y);G[nt++].set(M._p[0]-k.x*z,M._p[2]-k.z*z,Math.tan((M._a??0)+1.57)||0,1)}m("end")}}}var C_=new Zn,s0=(i,t,e,n)=>C_.copy(h0(i,t,e,n));function P_(i){let t=new Ka(ga,48,28),e={...Et,k:Ze(0),pop_:Ze(0)},n=new ne(t,new ye({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:nn,blendSrc:Ie,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${we} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(1.-c,2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));return n.frustumCulled=!1,n.renderOrder=16,n.visible=!1,i.add(n),{m:n,pose(s,r,a,l,o){r>0?(o.left=.22,e.k.value=Dn(s*1)*(r<.4?1+.05*Math.sin(a*40):1),n.visible=!0):o.left>0?(o.left-=l,e.k.value=1+(.22-o.left)*.5,n.visible=o.left>.11):n.visible=!1}}}var r0="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",I_="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",a0="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",o0="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function L_(i=26){let t=new qe(2,2,i,i).rotateX(-Math.PI/2),e=t.attributes.position.count,n=new je,s=new Float32Array(e*4),r=new Float32Array(e*2);for(let a=0;a<e;a++)s.set([0,1,0,1],a*4),r.set([255,0],a*2);return n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("nor",new Oe(s,4)),n.setAttribute("ak",new Oe(r,2)),n.userData.s=1,n}function D_(){let i=[-.29,.15,0],t=[.29,.15,0],e=[0,.27,0],n=[-.13,0,0],s=[.13,0,0],r=[];for(let m of[1,-1]){let g=[0,.082,.098*m],x=[0,.03,.03*m];r.push([i,n,g,0,m],[n,s,g,0,m],[s,t,g,0,m],[i,g,x,0,-m],[g,t,x,0,-m],[[-.135,.05,.012*m],[.135,.05,.012*m],e,1,m])}let a=r.length*3,l=new Float32Array(a*3),o=new Float32Array(a*4),c=new Float32Array(a*2),h=Ar(),d=Ar();r.forEach(([m,g,x,f,p],_)=>{h.set(...g).sub(d.set(...m));let w=Ar(...x).sub(d);h.cross(w).normalize(),h.z*p<0&&(h.negate(),[g,x]=[x,g]),[m,g,x].forEach((y,E)=>{l.set(y,(_*3+E)*3),o.set([h.x,h.y,h.z,1],(_*3+E)*4),c.set([255*(y[1]<.06&&f===0?.72:1),f],(_*3+E)*2)})});let u=new je;return u.setAttribute("position",new Oe(l,3)),u.setAttribute("nor",new Oe(o,4)),u.setAttribute("ak",new Oe(c,2)),u.setIndex(Array.from({length:a},(m,g)=>g)),u.userData.s=1,u}function F_(i,t,e,n){let s=(c,h,d)=>ti(i,t,n[c],h,{tex:e,...d}),r="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",a=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{bend:"if(q.y<.12){ float kz=mix(1.,.55,clamp((c.w-1.)*1.1,0.,1.)); vec2 f=abs(q.xz), h=vec2(.157,.094); q.xz=sign(q.xz)*(min(f,h)+max(f-h,0.)*kz); q.y=.12-(.12-q.y)*c.w; n=normalize(vec3(n.x/kz,n.y/c.w,n.z/kz)); }",cut:"if(position.y*sc<.12) hy=-9.;",look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); a*=mix(vec3(1.),mix(vec3(.76,.73,.70),vec3(1.10,1.08,1.05),C.x),1.-sk); gl=.04+.16*C.y*(1.-sk); ro=18.; so=.02;"}),peb:s("peb",1e3,{look:"float s=texture2D(noi,Q.xz*5.+C.w).r; a*=.70+.55*s; a=mix(a,a*1.5+.05,smoothstep(.62,.68,texture2D(noi,Q.xy*3.3+C.w*1.7).g)*.5); float w=smoothstep(.03,.0,texture2D(fW,fuv(P.xz)).x-.004); gl=mix(.75,.12,w); a*=mix(.62,1.,w); ro=60.; so=.03;"}),net:ti(i,t,L_(),14,{tex:e,shadow:!1,two:!0,head:"uniform sampler2D fF;",bend:"vec2 w=q.xz*abs(a.w)+a.xz; vec4 F0_=textureLod(fF,fuv(w),0.), F1=textureLod(fF,fuv(w+vec2(.06,0.)),0.), F2=textureLod(fF,fuv(w+vec2(0.,.06)),0.); float y=max(F0_.r,F0_.a), dr=c.y*(.75+.25*sin(q.x*5.+q.z*4.+time*9.)); q.y=(y-a.y+dr*.8)/abs(a.w)+.030; n=normalize(vec3(y-max(F1.r,F1.a),.06,y-max(F2.r,F2.a)));",look:"float r=length(Q.xz)+.045*sin(atan(Q.x,Q.z)*5.+C.w*3.); vec2 p=vec2(Q.x+Q.z,Q.x-Q.z)*4.6+C.w*.31, g=abs(fract(p)-.5); float l=min(g.x,g.y), kn=length(g), t=texture2D(noi,Q.xz*1.35+C.w*.37).r+.10*texture2D(noi,Q.xz*6.).g, lf=smoothstep(.66,.69,t), rim=smoothstep(.050,.030,abs(r-.94)), hole=texture2D(noi,Q.xz*.9+C.w*.7).g-(1.-C.x)*.62; if(r>.985||hole<.0||(l>.090&&kn>.17&&lf<.5&&rim<.5)) discard; a=mix(vec3(.22,.225,.09),vec3(.10,.125,.04),smoothstep(.02,.095,l)); vec3 kelp=mix(vec3(.050,.135,.030),vec3(.20,.31,.055),texture2D(noi,Q.xz*5.+.3).g); a=mix(a,kelp,lf); a=mix(a,vec3(.44,.35,.20),rim*(1.-lf)); n=bump(P,n,5.,.35); em=kelp*sunC*.03*lf; gl=mix(.25,.9,lf); ro=34.; so=.03;"}),reed:s("grass",110,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.04)*q.y*q.y*3.;",look:"a=mix(vec3(.075,.17,.035),mix(vec3(.24,.44,.09),vec3(.56,.62,.20),C.x*.6),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.30,.44,.08)*sunC*th*.16*E.x; gl=.10;"}),boat:ti(i,t,D_(),8,{tex:e,two:!0,look:"float w=texture2D(noi,Q.xy*3.+C.w).r; a=mix(vec3(.88,.87,.83),vec3(.95,.95,.93),w); float rim=smoothstep(.030,.012,abs(Q.y-(.082+abs(Q.x)*.235))); if(E.y>.5) a=mix(C.rgb,C.rgb*.72,smoothstep(.02,.0,abs(Q.x)-.002)*.6); else a=mix(a,C.rgb,rim); float wl=smoothstep(.05,.0,Q.y); a*=mix(vec3(1.),vec3(.66,.74,.78),wl); gl=.10; ro=20.; so=.05; em=a*sunC*max(dot(-n,sunDir),0.)*.10;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${o("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${a("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${a("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${o("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${l("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${a("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${a("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float w=sin(time*1.1+a.x)*.5+sin(time*2.3+a.z)*.25; q.x+=w*.035*q.y*q.y*.3; if(k>.5&&k<1.5){ float r=length(q.xz-vec2(.34,.08)); q.y+=sin(time*2.1+q.x*3.+q.z*4.+a.x)*.045*r; q.x+=w*.05*r; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.05)*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var N_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Eo=class{constructor(t,e=6){this.r=t;let n=new je;n.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ne(n),this.quad.frustumCulled=!1,this.sc=new ni,this.sc.add(this.quad),this.cam=new ws;let s=o=>({value:o}),r=(o,c)=>new ye({uniforms:o,vertexShader:N_,fragmentShader:c,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:yi}),a=Pn;this.rt=new en(4,4,{type:a,samples:4,depthTexture:new zi(4,4,hi)}),this.b=Array.from({length:e},()=>new en(4,4,{type:a,depthBuffer:!1})),this.h=[0,1].map(()=>new en(4,4,{type:a,depthBuffer:!1})),this.prev=new be,this.inv=new be,this.vp=new be,this.first=!0,this.down=r({t:s(null),px:s(new qt),k:s(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=r({t:s(null),px:s(new qt),k:s(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=nn,this.up.blendSrc=this.up.blendDst=Ie,this.up.transparent=!0;let l="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w*.76):0.; }";this.foc={nf:s(new qt(.1,1e3)),fo:s(new re(6,12,2,2))},this.half=r({t:s(null),d:s(null),px:s(new qt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${l} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=r({t:s(null),px:s(new qt),R:s(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=r({t:s(null),px:s(new qt),R:s(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=r({hb:s(null),hk:s(0),t:s(null),d:s(null),b:s(null),re:s(new be),amt:s(0),seed:s(0),flash:s(new j),asp:s(1),ex:s(1),sun:s(new j),eve:s(0),dull:s(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.065; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.925,.995,1.085),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.985+mix(vec3(.009,.013,.019),vec3(.020,.014,.023),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){if(!(this.rt.width===t&&this.rt.height===e)){this.rt.setSize(t,e),this.b.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let n of this.h)n.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:n=0,flash:s,sun:r,seed:a=0,ex:l=1,eve:o=0,dull:c=0,focus:h=null,to:d=null}){let u=this.r,m=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),u.autoClear=!0,u.setRenderTarget(m),u.render(t,e),u.autoClear=!1,h){let[_,w]=this.h,y=this.half.uniforms,E=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),y.t.value=m.texture,y.d.value=m.depthTexture,y.px.value.set(1/m.width,1/m.height),this.pass(this.half,_),E.t.value=_.texture,E.px.value.set(1/_.width,1/_.height),E.R.value=Math.min(_.width,_.height)*.034,this.pass(this.disc,w),this.even.uniforms.t.value=w.texture,this.even.uniforms.R.value=E.R.value,this.even.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.even,_)}let g=m.texture,x=m.width,f=m.height;this.b.forEach((_,w)=>{this.down.uniforms.t.value=g,this.down.uniforms.px.value.set(1/x,1/f),this.down.uniforms.k.value=w?0:1,this.pass(this.down,_),g=_.texture,x=_.width,f=_.height});for(let _=this.b.length-1;_>0;_--){let w=this.b[_];this.up.uniforms.t.value=w.texture,this.up.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.up,this.b[_-1])}let p=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),p.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),p.hb.value=this.h[0].texture,p.hk.value=h?1:0,p.t.value=m.texture,p.d.value=m.depthTexture,p.b.value=this.b[0].texture,p.amt.value=n,s?p.flash.value.set(...s):p.flash.value.set(0,0,0),p.ex.value=l,p.seed.value=a,p.asp.value=m.width/m.height,p.eve.value=o,p.dull.value=c,r&&p.sun.value.copy(r),this.pass(this.last,d),u.autoClear=!0}};async function d0(i){let t=await createImageBitmap(await(await fetch(i+as)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0);let s=n.getImageData(0,0,2048,1024).data,r=a=>{let l=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let d=0;d<4;d++)l[(c*512+h)*4+d]=s[((a*512+c)*2048+d*512+h)*4];let o=new oi(l,512,512,sn);return o.magFilter=Pe,o.minFilter=Qn,o.generateMipmaps=!0,o.needsUpdate=!0,o};return[r(0),r(1)]}var To=0,tf=1,Xc=2,f0=3,ae=Math.random;function p0(i,[t,e],n=2200){let s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n),l=new Float32Array(n),o=new Float32Array(n),c=new Float32Array(n),h=new Uint8Array(n),d=new Float32Array(n),u=0,m=0,g=new qe(2,2),x=new An;x.index=g.index,x.setAttribute("position",g.attributes.position);let f=E=>new hn(new Float32Array(n*E),E).setUsage(bi),p=f(4),_=f(4);x.setAttribute("a",p),x.setAttribute("b",_),x.instanceCount=0;let w=new ne(x,new ye({uniforms:{...Et,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,side:un,blending:nn,blendSrc:Ie,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie,vertexShader:`${we} ${Zs} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${we} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));w.frustumCulled=!1,w.renderOrder=20,i.add(w);let y=(E,S,v,b,P,T,I,L,D,H)=>{let q=u;u=(u+1)%n;let Z=q*3;s[Z]=S,s[Z+1]=v,s[Z+2]=b,r[Z]=P,r[Z+1]=T,r[Z+2]=I,a[q]=l[q]=L,o[q]=D,c[q]=H,h[q]=E,d[q]=ae()};return{mesh:w,add:y,clear(){a.fill(0)},strike(E,S,v,b,P,T){let I=Math.ceil(3+9*T);for(let L=0;L<I;L++){let D=ae()*6.28,H=.25+.5*ae(),q=ae();y(To,E+(ae()-.5)*.1,S+.02,v+(ae()-.5)*.1,-b*.18+Math.sin(D)*H*T,(.9+2.3*q*q+.6*ae())*Math.sqrt(T),-P*.18+Math.cos(D)*H*T,.45+.45*ae(),.007+.02*ae()*ae(),.95)}ae()<.42*T&&y(tf,E,S+.05,v,-b*.1+(ae()-.5)*.35,.55+1.1*T*ae(),-P*.1+(ae()-.5)*.35,.5+.4*ae(),.09+.12*T*ae(),.16+.18*T)},crumbs(E,S,v,b,P,T){for(let I=0;I<b;I++){let L=ae()*6.28,D=T*ae();y(Xc,E+Math.sin(L)*.07*ae(),S,v+Math.cos(L)*.07*ae(),Math.sin(L)*D,P*(.4+.8*ae()),Math.cos(L)*D,.5+.4*ae(),.004+.012*ae()*ae(),1)}},dust(E,S,v,b,P,T,I){for(let L=0;L<b;L++){let D=ae()*6.28,H=P*Math.sqrt(ae());y(f0,E+Math.sin(D)*H,S+.05+.25*ae(),v+Math.cos(D)*H,Math.sin(D)*.35,.15+.4*ae(),Math.cos(D)*.35,.8+.8*ae(),T*(.6+.7*ae()),I*(.6+.4*ae()))}},burst(E,S,v,b,P,T){for(let I=0;I<b;I++){let L=ae()*6.28,D=P*Math.sqrt(ae()),H=.3+1.2*ae();y(I%3?Xc:To,E+Math.sin(L)*D,S+ae()*.4,v+Math.cos(L)*D,Math.sin(L)*H,T*(.3+ae()),Math.cos(L)*H,.6+.7*ae(),I%3?.006+.02*ae()*ae():.004+.009*ae(),1)}},sea(E,S,v){let b=E.s,P=b.hit;m^=1;let T=0;for(let I=14;I<=192;I++)for(let L=1+(I+m&1);L<=144;L+=2){let D=I*146+L,H=P[D];if(H<.1||ae()>H*S*26)continue;let q=-4.5+(L-.5)*.0625,Z=-8+(I-.5)*.0625;if(T++>26)return;this.strike(q,b.e[D],Z,b.u[D],b.v[D],Math.min(1.25,.35+H*.9))}},update(E,S){let v=0,b=E.s,P=p.array,T=_.array;for(let I=0;I<n;I++){if(a[I]<=0||(a[I]-=S,a[I]<=0))continue;let L=I*3,D=h[I];if(D===To||D===Xc)r[L+1]-=9.2*S*(D===To?.72:.9);else{let J=Math.exp(-S*1.6);r[L]*=J,r[L+2]*=J,r[L+1]=r[L+1]*J-(D===tf?.25:.1)*S}if(s[L]+=r[L]*S,s[L+1]+=r[L+1]*S,s[L+2]+=r[L+2]*S,D===To||D===Xc){let J=E.at(s[L],s[L+2]);if(r[L+1]<0&&s[L+1]<b.b[J]+b.h[J]){a[I]=0;continue}}let H=a[I]/l[I],q=v++*4,Z=D===tf||D===f0;P[q]=s[L],P[q+1]=s[L+1],P[q+2]=s[L+2],P[q+3]=Z?o[I]*(1+1.9*(1-H)):o[I],T[q]=c[I]*(Z?Math.min(1,(1-H)*7)*H:Math.min(1,H*4)),T[q+1]=Math.hypot(r[L],r[L+2])*Math.sign(r[L]||1),T[q+2]=r[L+1],T[q+3]=D+d[I]*.999}return x.instanceCount=v,p.needsUpdate=_.needsUpdate=!0,v}}}var wn=Math.random,m0=()=>{let i=new qe(2,2),t=new An;return t.index=i.index,t.setAttribute("position",i.attributes.position),t},g0={transparent:!0,depthWrite:!1,toneMapped:!1,blending:nn,blendSrc:Ie,blendDst:Ie,blendSrcAlpha:Bn,blendDstAlpha:Ie};function x0(i,t,e=1500){let s=m0(),r=new Float32Array(600);for(let w=0;w<150;w++)r.set([wn(),wn(),wn(),w/150],w*4);s.setAttribute("a",new hn(r,4)),s.instanceCount=150;let a=new ne(s,new ye({uniforms:{...Et},...g0,vertexShader:`${we} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));a.frustumCulled=!1,a.renderOrder=22,i.add(a);let l=m0(),o=()=>{let w=new hn(new Float32Array(e*4),4).setUsage(bi);return w.array.fill(-99),w},c=o(),h=o(),d=o();l.setAttribute("a",c),l.setAttribute("b",h),l.setAttribute("c",d),l.instanceCount=e;let u=0,m=!1,g=[],x=[],f=new ne(l,new ye({uniforms:{...Et},...g0,vertexShader:`${we} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));f.frustumCulled=!1,f.renderOrder=23,i.add(f);let p=(w,y,E,S,v,b,P,T,I,L,D,H)=>{let q=u*4;u=(u+1)%e,c.array.set([w,y,E,H],q),h.array.set([S,v,b,P],q),d.array.set([T,I,L,D],q),m=!0},_={sparks:f,spark(w,y,E,S,v,b,P=.028,T=.5,I=.9){let L=Et.time.value;for(let D=0;D<S;D++){let H=wn()*6.283,q=v*Math.sqrt(wn()),Z=.25+.5*wn();p(w+Math.sin(H)*q,y+.1*wn(),E+Math.cos(H)*q,Math.sin(H)*Z,T*(.4+wn()),Math.cos(H)*Z,I*(.6+.8*wn()),b[0],b[1],b[2],P*(.6+.8*wn()),L+.12*wn())}},glint(w,y,E,S=[2.2,1.8,1],v=.05){p(w,y,E,0,.05,0,.9,S[0],S[1],S[2],v,Et.time.value)},rocket(w,y,E,S=0,v=1){let b=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],P=b[wn()*b.length|0];x.push({x:w,y,z:E,t:Et.time.value+S,k:v,c:P,d:b[wn()*b.length|0],up:.9,at:y+2.6*v})},update(w){let y=Et.time.value;for(let E=x.length;E--;){let S=x[E],v=y-S.t;if(v<0)continue;if(v<S.up){let T=v/S.up,I=S.y+(1-(1-T)*(1-T))*2.6*S.k;w>0&&p(S.x+(wn()-.5)*.03,I,S.z,0,-.4,0,.45,2.2,1.3,.5,.02,y),S.at=I;continue}let b=95,P=wn()<.5;for(let T=0;T<b;T++){let I=wn()*2-1,L=wn()*6.283,D=Math.sqrt(1-I*I),H=(P&&T%3===0?1.1:2.3)*S.k*(.86+.2*wn()),q=P&&T%3===0?S.d:S.c;p(S.x,S.at,S.z,D*Math.cos(L)*H,I*H,D*Math.sin(L)*H,-(1.5+.8*wn()),q[0],q[1],q[2],.032*S.k,y)}g.push({x:S.x,z:S.z,y:S.at,c:S.c,t:y}),_.bang?.(S),x.splice(E,1)}for(let E=g.length;E--;){let S=g[E],v=(y-S.t)/1.1;if(v>1){g.splice(E,1);continue}let b=(1-v)*(1-v)*.62;t.light(S.x,S.z,1.9,S.c[0]*b,S.c[1]*b,S.c[2]*b)}m&&(c.needsUpdate=h.needsUpdate=d.needsUpdate=!0,m=!1)},clear(){c.array.fill(-99),x.length=g.length=0,m=!0}};return _}var v0={transparent:!0,depthWrite:!1,toneMapped:!1,blending:nn,blendSrc:Ie,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie},z_=.262,U_=.1;function ef(i,t=0){let e=[],n=0,s=U_;for(let r=0;r+1<i.length;r++){let[a,l]=i[r],[o,c]=i[r+1],h=Math.hypot(o-a,c-l);if(h<1e-5)continue;let d=(o-a)/h,u=(c-l)/h;for(;s<=n+h;){let m=s-n;s>t&&e.push([a+d*m,l+u*m,d,u,s]),s+=z_}n+=h}return e}function y0(i,t,e){if(e>1||!t.length)return t;let n=e?-1:1,s=(c,h)=>n*i.rise(c,h),r=c=>(c=Math.min(1,Math.max(0,(c-.09)/.1)),c*c*(3-2*c));if(t.length<2){let[c,h]=t[0],d=.12,u=c,m=h;for(let g=-3;g<=3;g++)for(let x=-3;x<=3;x++){let f=x*.07,p=g*.07,_=s(c+f,h+p)-Math.hypot(f,p)*.3;_>d&&(d=_,u=c+f,m=h+p)}return[[u,m]]}let a=t.length,l=t.map((c,h)=>{let d=t[Math.max(0,h-1)],u=t[Math.min(a-1,h+1)],m=u[0]-d[0],g=u[1]-d[1],x=Math.hypot(m,g)||1,f=-g/x,p=m/x,_=[],w=-9;for(let S=-6;S<=6;S++){let v=S*.047,b=s(c[0]+f*v,c[1]+p*v)-Math.abs(v)*.3;_.push(b),b>w&&(w=b)}let y=0,E=0;return _.forEach((S,v)=>{let b=Math.max(0,S-w+.06);y+=b*b*(v-6)*.047,E+=b*b}),{nx:f,nz:p,o:y/E*r(w)}}),o=l.map(c=>c.o);for(let c=0;c<2;c++)o=o.map((h,d)=>(o[Math.max(0,d-1)]+2*h+o[Math.min(a-1,d+1)])/4);return t.map(([c,h],d)=>[c+l[d].nx*o[d],h+l[d].nz*o[d]])}var nf=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.hypot(i[e+1][0]-i[e][0],i[e+1][1]-i[e][1]);return t};function _0(i,t,e=480,n=90){let s=new qe(2,2),r=new An;r.index=s.index,r.setAttribute("position",s.attributes.position);let a=p=>new hn(new Float32Array(p*4),4).setUsage(bi),l=a(e),o=a(e),c=a(e);r.setAttribute("a",l),r.setAttribute("b",o),r.setAttribute("c",c),r.instanceCount=0;let h=new ne(r,new ye({uniforms:{...Et},...v0,side:un,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${we} ${Zs} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float zz=p.y, old=zz<-1.5?-.02+(zz+1.5)*.062:zz<1.4?-.02+(zz+1.5)*.074:.1946+(zz-1.4)*.052, y=max(max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.),max(old-.02,mix(F.r,textureLod(fC,fuv(p),2.).r,.85)))+.035; /* over a ditch it lies where the beach was, over steep places it does not break off */ gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,i.add(h);let d=new An;d.index=t.index;for(let p of["position","nor"])d.setAttribute(p,t.attributes[p]);let u=a(n),m=a(n);d.setAttribute("a",u),d.setAttribute("c",m),d.instanceCount=0;let g=new ne(d,new ye({uniforms:{...Et,sc:{value:t.userData.s}},...v0,vertexShader:`${we} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; if(q.y<.12){ q.xz=sign(q.xz)*min(abs(q.xz),vec2(.137,.094)); q.y=max(q.y,.0); } /* only the block, not the sand that will be heaped against it */ q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${we} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(1.-abs(dot(normalize(N),v)),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));g.frustumCulled=!1,g.renderOrder=13,i.add(g);let x=0,f=0;return{meshes:[h,g],begin(){x=f=0},path(p,_,w=1,y=.02,E=0){let S=0;for(let v=0;v+1<p.length&&x<e;v++){let[b,P]=p[v],[T,I]=p[v+1],L=Math.hypot(T-b,I-P);if(L<1e-4)continue;let D=S;if(S+=L,S<=E)continue;if(D<E){let q=(E-D)/L;b+=(T-b)*q,P+=(I-P)*q,D=E}let H=x++*4;l.array.set([b,P,T,I],H),o.array.set([D,S,y,w],H),c.array.set([_[0],_[1],_[2],0],H)}},block(p,_,w,y,E,S,v){if(f>=n)return;let b=f++*4;u.array.set([p,_,w,Math.atan2(-E,y)],b),m.array.set([S[0],S[1],S[2],v],b)},end(){r.instanceCount=x,d.instanceCount=f,h.visible=x>0,g.visible=f>0,x&&(l.needsUpdate=o.needsUpdate=c.needsUpdate=!0),f&&(u.needsUpdate=m.needsUpdate=!0)}}}function M0(i,t=1150){let e=new qe(2,2),n=new An,s=new Float32Array(t*4);n.index=e.index,n.setAttribute("position",e.attributes.position);for(let l=0;l<t*4;l++)s[l]=Math.random();n.setAttribute("a",new hn(s,4)),n.instanceCount=t;let r={...Et,k:{value:0},wd:{value:.00105}},a=new ne(n,new ye({uniforms:r,transparent:!0,depthWrite:!1,toneMapped:!1,blending:nn,blendSrc:Ie,blendDst:Kn,blendSrcAlpha:Bn,blendDstAlpha:Ie,vertexShader:`${we} attribute vec4 a; uniform float k,wd; varying vec2 u; varying float al; void main(){ u=position.xy; float v=1.25+.45*a.w, f=fract(a.y+time*v), y=4.8*(1.-f)-.1; vec3 p=vec3(-6.+12.*fract(a.x+floor(a.y+time*v)*.37),y,-6.5+11.*fract(a.z+floor(a.y+time*v)*.61)); p.x+=.16*y; vec4 q=viewMatrix*vec4(p,1.); vec3 up=mat3(viewMatrix)*normalize(vec3(.16,1.,0.)); float L=.17+.14*a.w, w=max(.0052,-q.z*wd); vec2 d=normalize(up.xy+vec2(0.,1e-4)); q.xyz+=up*position.y*L; q.xy+=vec2(d.y,-d.x)*position.x*w; al=k*step(a.w*.98,k*1.05)*smoothstep(1.2,3.,-q.z)*(.30+.34*a.w); gl_Position=al>.001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:`${we} varying vec2 u; varying float al; void main(){ float a=al*max(0.,1.-u.x*u.x)*smoothstep(1.,.3,abs(u.y)); gl_FragColor=vec4((skyC*1.7+horC*.45+sunC*.04)*a,a*.8); }`}));return a.frustumCulled=!1,a.renderOrder=24,a.visible=!1,i.add(a),{mesh:a,set(l,o=!1){r.k.value=o?l*.85:l,r.wd.value=o?.0021:.00105,a.visible=l>.01}}}async function b0(i,t,e){let n=new Nc({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});n.toneMapping=_i,n.info.autoReset=!1,n.outputColorSpace=gr;let[s,r,a,l,o,c,h,d,u]=await Promise.all([d0(t+"puff.webp"),$p(t+"sea.wasm"+as),Mo(t+"sandn.webp",!1,4),Mo(t+"sandc.webp",!0,4),Mo(t+"foam.webp"),Mo(t+"rip.webp"),Vc(t+"castle.bin",["keep","tower","wall","gate"]),Vc(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),Vc(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","peb","ice"])]),m={sandn:a,sandc:l,foam:o,rip:c,rub:Zp(),noi:Jp()},g=new ni,x=new On(50,1,.15,6e3),f=new _o(n,m),p=l0(g,f,m,h),_=u0(g,f,m,d,h,u),w=Qp(g,m),y=jp(g),E=p0(g,s),S=x0(g,f),v=_0(g,u.block),b=M0(g),P=new Eo(n),T=new be,I=N=>{T.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse).invert(),y.material.uniforms.inv.value.copy(T)},L=new j,D=[0,0,0],H=[],q=0,Z=0,J=null,lt=new ni,U=new ne(new qe(1,1).translate(.5,.5,0),new ye({uniforms:{t:{value:null},cut:{value:new re(1,1,0,0)},box:{value:new re},s:{value:new j},a:{value:new qt(1,0)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"uniform vec4 box,cut; varying vec2 u,p; void main(){ u=uv; p=(uv-.5)*cut.xy+.5+cut.zw; gl_Position=vec4(box.xy+uv*box.zw,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform vec3 s; uniform vec2 a; varying vec2 u,p; void main(){ vec3 c=texture2D(t,p).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(clamp((l+(c-l)*1.22-.5)*1.14+.52,0.,1.),vec3(l)*.62,a.y); vec2 q=abs(u-.5)*s.xy-s.xy*.5+s.z; float r=length(max(q,0.))-s.z; gl_FragColor=vec4(c,a.x*smoothstep(.6,-.6,r)); }"}));U.frustumCulled=!1,lt.add(U);let R=N=>{let G=Math.min(1,(N??0)*.7)*.75;if(G<=0)return;let nt=M=>{let k=M.x*.3+M.y*.5+M.z*.2;M.x+=(k*.86-M.x)*G,M.y+=(k*.93-M.y)*G,M.z+=(k*1.04-M.z)*G};for(let M of["skyC","horC","zenC"])nt(Et[M].value);Et.horC.value.multiplyScalar(1-.38*G),Et.zenC.value.multiplyScalar(1-.1*G),Et.skyC.value.multiplyScalar(1-.1*G),Et.sunC.value.multiplyScalar(1-.8*G),Et.glC.value.multiplyScalar(1-.85*G)};return{renderer:n,scene:g,cam:x,sea:r,maps:f,spray:E,castle:p,things:_,ground:w,lens:P,flash:D,glow:S,lines:v,get clock(){return q},size(N,G){P.size(N,G)},get pics(){return H},fresh(N){p.fresh(),_.plant(N),E.clear(),S.clear(),N._in&&(N._in.row=-1),D.fill(0)},draw(N,G,nt={}){q+=G,Et.time.value=q,Ju(nt.day??0),R(N.rain),b.set(Math.min(1,N.rain*.7)),Et.tide.value=N.tide;let M=x.position;Et.eye.value.copy(M),x.updateMatrixWorld(),p.pose(N,G),_.pose(N,G,nt.hands??[],q,nt.carry,nt.guest),G>0&&E.sea(N,G,M),E.update(N,G),S.update(G),f.load(N),f.update(),I(x),L.copy(Et.sunDir.value).multiplyScalar(3e3).add(M).project(x);let k=Et.sunC.value,z=L.z<1&&Math.abs(L.x)<1.25&&Math.abs(L.y)<1.25?Ve(k.x/4,0,1):0;Z+=(z-Z)*Math.min(1,G*9+(G===0?1:0));for(let O=0;O<3;O++)D[O]*=Math.exp(-G*7);n.info.reset(),P.draw(g,x,{blur:nt.blur??0,flash:D,sun:L.set(L.x*.5+.5,L.y*.5+.5,Z),seed:(q*60|0)%97,ex:(nt.ex??1)*(.3+.05*Et.eve.value+.17*Et.night.value),eve:Et.eve.value,dull:nt.dull??0,focus:nt.focus??null})},mini(N,G,nt,M,k,z){J||(J={maps:new _o(n,m,f,2),lens:new Eo(n,3),cam:new On(42,4/3,.15,6e3)});let O=J.maps,V=J.cam,Y=w.mat.uniforms,ct=Y.br.value.w,st=Y.gui.value,xt=[E.mesh,S.sparks,...v.meshes,...k.hide??[]],Dt=xt.map(Wt=>Wt.visible),Ft=H[G]??=new en(4,4,{depthBuffer:!1});(Ft.width!==nt||Ft.height!==M)&&Ft.setSize(nt,M),V.aspect=nt/M,V.fov=z.fov,V.position.set(...z.p),V.lookAt(...z.t),V.updateProjectionMatrix(),V.updateMatrixWorld(),O.bind(),Ju(k.day??0),R(N.rain),b.set(Math.min(1,N.rain*.7),!0),Et.tide.value=N.tide,Et.eye.value.copy(V.position),Y.br.value.w=Y.gui.value=0,xt.forEach(Wt=>{Wt.visible=!1}),f.nl=0,p.pose(N,k.dt??.1),_.pose(N,k.dt??.1,k.hands??[],q,null,!0),O.load(N),O.old=O.fresh=!0,O.update(),I(V),J.lens.size(nt,M),J.lens.first=!0,J.lens.draw(g,V,{ex:.3+.05*Et.eve.value+.17*Et.night.value,eve:Et.eve.value,dull:k.dull??0,to:Ft}),f.bind(),Y.br.value.w=ct,Y.gui.value=st,xt.forEach((Wt,Kt)=>{Wt.visible=Dt[Kt]}),f.old=!0,f.nl=0},cards(N,G,nt){if(!N.length)return;let M=n.autoClear;n.autoClear=!1,n.setRenderTarget(null);for(let k of N){let z=H[k.i];if(!z)continue;let O=U.material.uniforms;O.t.value=z.texture;let V=k.w/k.h*z.height/z.width;V>1?O.cut.value.set(1,1/V,0,.06*(1-1/V)):O.cut.value.set(V,1,0,0),O.box.value.set(k.x/G*2-1,1-(k.y+k.h)/nt*2,k.w/G*2,k.h/nt*2),O.s.value.set(k.w,k.h,k.r??10),O.a.value.set(k.a??1,k.grey??0),n.render(lt,J.cam)}n.autoClear=M}}}var Rr=[];for(let i=0;i<=34;i++){let t=i/34*2-1,e=Math.abs(t),n=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?Lt-1.52+(e-.62)/.38*2.1:Lt-1.66+(n/1.8)**4*.14;Rr.push({x:Vt+n,z:s})}var ya=Rr.map(i=>{let t=i.x-Vt,e=i.z-Lt,n=1+.64/Math.sqrt(t*t+e*e);return{x:Vt+t*n,z:Lt+e*n}}),k_=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["net",0,-.05],["clam",-.8,.42],["reed",1.05,.12],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["net",-1.25,.12],["reed",-.72,.02],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]];function _a(i,t,e,n){let s=t.ai??={t:0};if(i.t<s.t||i.done)return null;s.t=i.t+(.35+.5*n())*(1.7-e);let r=i.s,a=(_,w)=>({x:Math.round(_*100),z:Math.round(w*100)}),l=_=>{let w=Be(_.x,_.z);return Math.max(r.b[w],r.b[w+146],r.b[w-146],r.b[w+1],r.b[w-1])-r.b0[w]};if(i.blocks.length>13&&t.shells>=13&&n()<.05*e&&i.blocks.filter(_=>_.firm<1.5).length>12)return[{k:"i",p:t.id,i:ki.sun,x:0,z:0,a:0}];let o=i.crabs.filter(_=>_.st<3&&_.z>-2.4);if(o.length&&n()<.15+.5*e){let _=o[Math.floor(n()*o.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(i.shells.length&&n()<.2+.4*e){let _=i.shells[Math.floor(n()*i.shells.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(i.hp<.72&&t.shells>=5&&n()<.5)return[{k:"i",p:t.id,i:ki.mend,x:0,z:0,a:0}];if(n()<.3+.5*e){let _={};for(let[w,y,E]of k_){let S=ki[w],v=_[w]=(_[w]??0)+1;if(!(i.items.filter(b=>b.k===w&&!b.gone).length>=v)){if(t.shells<Te[S].c)break;if(y===void 0)return[{k:"i",p:t.id,i:S,x:0,z:0,a:0}];for(let b=0;b<5;b++){let P=y+(n()-.5)*.16*b,T=E+(n()-.5)*.16*b;if(i.free(S,P,T))return[{k:"i",p:t.id,i:S,...a(P,T),a:0}]}}}}if(t.shells>15&&n()<.1+.25*e){let _=i.items.filter(w=>Te[w.i].up&&!w.gone&&w.lv<3&&go(w)<=t.shells);if(_.length){let w=_[Math.floor(n()*_.length)];return[{k:"i",p:t.id,i:w.i,...a(w.x,w.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let c=(_,w)=>w.map((y,E)=>({k:"l",p:t.id,t:_,f:E===0?0:E===w.length-1?2:1,...a(y.x+(n()-.5)*.08*(1.3-e),y.z+(n()-.5)*.08*(1.3-e))})),h=i.W[Math.min(i.W.length-1,i.wave+1)],d=Math.min(wi-.06,.24+(.62+.75*e)*(h?.H??.2)),u=i.p.filter(_=>_.on).length,m=9,g=0;for(let _=0;_+7<Rr.length;_++){let w=0;for(let y=0;y<8;y++)w+=l(Rr[_+y])/8;w+=Math.abs(_+3.5-17)*.004+(u>1?.1*Math.abs((_+3.5)/34-(t.id+.5)/u):0)+.02*Math.hypot(Rr[_+3].x-t.x,Rr[_+3].z-t.z),w<m&&(m=w,g=_)}let x=Rr.slice(g,g+8);n()<.5&&x.reverse();let f=i.parts.filter(_=>_.hp>0&&_.hp<.7).sort((_,w)=>_.hp/_.w-w.hp/w.w)[0];if(f&&n()<.25){let _=Vt+f.x,w=Lt+f.z-(f.r??.1)-.02;return c(0,[{x:_-.12,z:w},{x:_+.12,z:w}])}if(m<d)return c(0,x);let p=i.gems.filter(_=>_.dug<.012);if(p.length&&n()<.5*e){let _=p[Math.floor(n()*p.length)];return c(1,[{x:_.x,z:_.z},{x:_.x+.1,z:_.z}])}if(i.wave>1&&n()<.18+.3*e){let _=9,w=0;for(let y=4;y+11<ya.length;y++){let E=0;for(let S=0;S<8;S++){let v=Be(ya[y+S].x,ya[y+S].z);E+=Math.max(0,r.b0[v]-r.b[v])/8}E+=.02*Math.hypot(ya[y+3].x-t.x,ya[y+3].z-t.z),E<_&&(_=E,w=y)}if(_<.3+.35*e)return c(1,ya.slice(w,w+8))}return c(t.shells>10&&n()<.55&&!i.peb.some(_=>Math.hypot(_.x-x[4].x,_.z-x[4].z)<.35)?3:n()<.5?2:0,x)}var Se=i=>document.querySelector(i),O_=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Je={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function w0(i){let t={net:null,info:null,at:"off"},e=Se("#how"),n=e.textContent,s=!1,r=null,a=t.opt=w=>w.bots&&typeof w.bots=="object"?w.bots:{b:!!w.bots,m:0},l=w=>t.net?.host&&t.net.setBots({...a(t.info),...w}),o=t.note=w=>{Se("#mpe").textContent=w},c=t.show=w=>{t.at=w,Se("#solo").hidden=w!=="off",Se("#mp").hidden=w==="off",Se("#mpin").hidden=w!=="in",Se("#mprm").hidden=w!=="room",e.textContent=w==="off"?n:i.how,o(""),w==="room"?(d(),h()):(r?.release?.().catch(()=>{}),r=null)};async function h(){try{r??=await navigator.wakeLock?.request("screen"),r?.addEventListener("release",()=>{r=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&h()});function d(){let w=t.info;if(!w)return;let y=!!t.net?.host,{b:E,m:S}=a(w);Se("#rcode").textContent=w.code,Se("#seats").innerHTML=Array.from({length:8},(P,T)=>{let I=w.players[T],L=!I&&E&&T<Math.max(w.players.length+3,0);return`<li class="${I?"":"off"}"><i style="background:${I||L?i.color(T):"transparent"}"></i>${I?O_(I.name):L?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${T===w.you?"\uB098":I?.away?"\uC790\uB9AC \uBE44\uC6C0":T===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),Se("#botl").hidden=!y,Se("#bots").checked=E,Se("#botw").textContent=S===0?"\uCEF4\uD4E8\uD130 \uC0C1\uB300 3\uBA85 \uBD80\uB974\uAE30":"\uCEF4\uD4E8\uD130 \uB3C4\uC6B0\uBBF8 3\uBA85 \uBD80\uB974\uAE30",document.querySelectorAll("#modes button").forEach((P,T)=>{P.classList.toggle("on",T===S),P.setAttribute("aria-checked",T===S),P.disabled=!y});let v=Se("#mgo"),b=!E&&w.players.filter(P=>!P.away).length<2;v.disabled=!y||b,v.textContent=y?b?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":w.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let u={...i.on,room(w){t.info=w,d(),i.on.room?.(w)},joined(w){o(""),i.on.joined?.(w)},wait(){o("\uBC29\uC7A5\uC774 \uB2E4\uB978 \uD654\uBA74\uC744 \uBCF4\uACE0 \uC788\uB098 \uBD10\uC694. \uAC8C\uC784 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uC624\uBA74 \uBC14\uB85C \uC5F0\uACB0\uB3FC\uC694. \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026")},away(w,y){!i.racing()&&!t.net?.host&&o(y?"\uBC29\uC7A5\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026":""),i.on.away?.(w,y)},lost(w){t.net=null,i.on.lost(w)||(c("in"),o(w))}};async function m(w,y,E){if(s)return;s=!0;let S=E.textContent;E.textContent=y,o("");let v=Se("#nick").value.trim();Je.set("mp-name",v);try{let b=await import(i.net);t.net=await w(b,{name:v}),i.racing()||c("room"),t.net.host&&t.net.setBots({b:!1,m:+(Je.get("cs-mode")??0)||0})}catch(b){o(b.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,E.textContent=S}let g=w=>(String(w??"").match(/\d+/)??[""])[0],x=w=>{let y=i.others.find(E=>E.digits===w.length);return y?(Je.set("mp-name",Se("#nick").value.trim()||(Je.get("mp-name")??"")),location.href=`${y.page}?room=${w}&in=1`,!0):!1};Se("#nick").value=Je.get("mp-name")??"",Se("#mpo").onclick=()=>{t.net||c("in")},Se("#mpx").onclick=()=>c("off"),Se("#mk").onclick=()=>m((w,y)=>w.host(i.game,y,u),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",Se("#mk")),Se("#jn").onclick=()=>{let w=g(Se("#code").value);if(w.length!==i.game.digits){x(w)||o(`\uBC29 \uBC88\uD638 ${i.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}m((y,E)=>y.join(i.game,w,E,u),"\uC5F0\uACB0 \uC911\u2026",Se("#jn"))},Se("#code").onkeydown=w=>{w.key==="Enter"&&Se("#jn").click()};let f=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,c("in"),Se("#mk").hidden=!1};Se("#lv").onclick=f,Se("#mgo").onclick=()=>{t.net?.host&&i.start(t.net,t.info)},Se("#bots").onchange=w=>l({b:w.target.checked}),document.querySelectorAll("#modes button").forEach((w,y)=>{w.onclick=()=>{Je.set("cs-mode",y),l({m:y})}}),Se("#inv").onclick=async()=>{let w=`${location.origin}${location.pathname}?room=${t.info.code}`,y={title:i.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:w};try{navigator.share?await navigator.share(y):(await navigator.clipboard.writeText(`${y.text}
${w}`),o("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(E){E.name!=="AbortError"&&o(`\uB9C1\uD06C: ${w}`)}};let p=new URLSearchParams(location.search),_=g(p.get("room"));return c("off"),_&&!x(_)&&(c("in"),Se("#code").value=_,Se("#mk").hidden=!0,p.has("in")&&setTimeout(()=>Se("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var B_="./net.js?v=2",H_=33,V_=270,sf=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],T0=["l","h","i","c","gone","g"],S0=i=>i.p|T0.indexOf(i.k)<<3|(i.t??0)<<6|(i.f??0)<<8|(i.i??0)<<10|((i.a??0)&15)<<15,E0=(i,t,e,n)=>({n:i,k:T0[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:n});function A0(i){let t={on:!1,vs:null,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=xo(Math.random()*1e9|0),n=[],s=0,r=0,a=0,l=0,o=0,c=[],h=new Map,d=0,u=6,m=0,g=0,x=0,f=t.room=w0({net:B_,game:{id:"plankssd-r1-",digits:2,v:6},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:i.color,racing:()=>t.on,start:(b,P)=>S(b,P),how:"\uCE5C\uAD6C\uB4E4\uACFC \uC11C\uB85C \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uBA70 \uACA8\uB8E8\uAC70\uB098, \uC131 \uD558\uB098\uB97C \uD568\uAED8 \uC9C0\uCF1C\uC694.",modes:2,on:{start:E,joined(b){t.on&&i.say(`${b} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(b,P,T){if(!(!t.on||P!==t.id)){if(t.vs)return t.vs.places(b,T);f.net?.host?document.hidden&&t.pump():f.net&&b.length>=2&&y(b[0],b[1],b,2)}},word(b,P,T){if(!t.on||P!==t.id||!b||typeof b!="object")return;if(t.vs)return t.vs.word(b,T);let I=i.game();if(f.net){if(b.k==="e"){if(f.net.host){if(b.p!==T)return;f.net.word(t.id,b,T)}return i.emoji(b)}f.net.host?b.k==="o"?(w(T,b.s,b.d),document.hidden&&t.pump()):b.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(b.n)&&h.get(b.n)!==b.v&&(t.stat.whole++,f.net.word(t.id,{k:"whole",to:T,s:I.save(),i:n.length-I.q.length})):b.k==="r"&&Array.isArray(b.d)?y(b.a,b.u,b.d,0):b.k==="whole"&&b.to===t.me&&(t.stat.whole++,I.load(b.s),I.q.length=0,l=b.i,h.clear())}},keep:6e4,patience:()=>t.on&&!t.vs?25e3:6e4,away(b,P){if(!t.on||t.over())return;let T=f.net?.host;if(T||i.wait(P),t.vs)return t.vs.away(b,P);if(!T)return;let I=t.names[b];P?(t.bots.add(b),i.say(`${I} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uB3C4\uC640\uC694`)):(t.bots.delete(b),i.say(`${I} \uB3CC\uC544\uC654\uC5B4\uC694`))},left(b,P){if(t.on){if(t.vs)return t.vs.left(P);t.bots.add(P),i.say(`${b} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`)}},lobby(){v()},lost(b){if(i.wait(!1),!t.on)return!1;if(t.vs){let T=t.vs.over;return t.vs.lost(),T||i.say(`\uC5F0\uACB0\uC774 \uB04A\uACA8\uC11C
\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694`,2.4),!0}let P=i.game();P.upTo=1/0;for(let T of P.p)T.on&&T.id!==t.me&&t.bots.add(T.id);return i.say(t.over()?b:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>f.net});let p=()=>!f.net||f.net.host,_=b=>{let P=i.game();b.n=P.n,P.q.push(b),n.push([b.n,S0(b),b.x??0,b.z??0]),t.stat.orders++},w=(b,P,T)=>{if(!(!(P>(c[b]??-1))||!Array.isArray(T)||T.length>135)){c[b]=P;for(let I=0;I+2<T.length;I+=3){if(!Number.isFinite(T[I]+T[I+1]+T[I+2]))return;let L=E0(0,T[I],Math.round(T[I+1]),Math.round(T[I+2]));if(L.p!==b||!L.k||L.k==="gone")return;_(L)}}},y=(b,P,T,I)=>{let L=i.game(),D=(T.length-I)/4;if(t.stat.got++,b>l){t.stat.gaps++;return}for(let q=l-b;q<D;q++){let Z=I+q*4;L.q.push(E0(T[Z],T[Z+1],T[Z+2],T[Z+3])),l++}P>L.upTo&&(L.upTo=P);let H=P-d;Math.abs(H)>60?d=P:d+=H*.1,u=Math.max(u*.996,Math.min(60,d-P))};t.order=b=>{let P=[].concat(b);if(!t.on||!f.net){let T=i.game();for(let I of P)T.act(I)}else f.net.host?P.forEach(_):f.net.word(t.id,{k:"o",s:++o,d:P.flatMap(T=>[S0(T),T.x??0,T.z??0])})},t.time=b=>(f.net&&(t.off=f.net.host?0:f.net.off),((b??performance.now())+t.off-t.at)/1e3),t.emoji=b=>{let P={k:"e",p:t.me,i:b};f.net&&t.on&&f.net.word(t.id,P),i.emoji(P)};function E(b){if(i.wait(!1),t.on=!0,t.vs=null,t.me=b.me,t.names=b.names.map(String),t.id=b.id,t.at=b.at,t.level=b.level,n=[],s=l=o=0,c=[],h=new Map,d=0,u=6,g=0,m=performance.now(),t.bots=new Set(b.names.map((P,T)=>T).filter(P=>P>=b.humans)),f.show("room"),b.vs){t.vs=i.duel({id:b.id,seed:b.seed,level:b.level,me:b.me,names:t.names,humans:b.humans,net:f.net,time:t.time});return}i.enter({seed:b.seed,humans:b.humans,bots:b.names.length-b.humans,me:b.me,level:b.level}),p()||(i.game().upTo=0)}function S(b=f.net,P=f.info){let T=P.players,{b:I,m:L}=f.opt(P),D=I?Math.max(T.length,Math.min(8,T.length+3)):T.length,H={},q=Array.from({length:D},(J,lt)=>{let U=T[lt]?.name;return U?(H[U]=(H[U]??0)+1,H[U]>1?U.slice(0,5)+H[U]:U):sf[(lt-1)%7]}),Z={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:q,humans:T.length,vs:L===0?1:0,level:i.level(),at:b.now()+3600};b.start(Z),E({...Z,me:0})}t.steps=b=>{let P=i.game(),T=Math.min(1.5,Math.max(0,(b-m)/1e3));m=b;let I=t.time(b);if(p()){if(f.net===null&&t.on){d+=T*Ui;let q=Math.min(24,Math.floor(d-P.n));return d-P.n>24&&(d=P.n+24),Math.max(0,q)}if(I<0)return d=0,0;d+=T*Ui;let H=Math.floor(d-P.n);return H>90?(d=P.n+90,90):Math.max(0,H)}if(P.upTo<=0)return 0;d+=T*Ui;let L=Math.min(P.upTo,Math.floor(d-u-2)),D=Math.max(0,L-P.n);return t.stat.wait=P.upTo-P.n,t.stat.lag=d-P.n,Math.min(D,30+(D>200?60:0))},t.stepped=()=>{let b=i.game();if(b.n%V_)return;let P=b.sum();h.set(b.n,P),h.size>8&&h.delete(h.keys().next().value),f.net&&!f.net.host&&b.n>g&&(g=b.n,f.net.word(t.id,{k:"sum",n:b.n,v:P}))},t.help=()=>{if(!t.on||!p())return;let b=i.game();if(!b.done)for(let P of t.bots){let T=b.p[P];if(!T?.on)continue;let I=_a(b,T,.45,e);if(I)for(let L of I)f.net?_(L):b.act(L)}},t.pump=()=>{let b=performance.now(),P=f.net,T=i.game();if(!(!t.on||!P)&&(document.hidden&&i.run?.(),!!P.host)){if(b-a>=H_-4){a=b;let I=n.length;for(;I>0&&n[I-1][0]>T.n-42&&n.length-I<120;)I--;let L=new Float32Array(2+(n.length-I)*4);L[0]=I,L[1]=T.n;for(let D=I,H=2;D<n.length;D++)for(let q of n[D])L[H++]=q;P.cast(t.id,()=>L)}b-r>220&&(r=b,P.word(t.id,{k:"r",a:s,u:T.n,d:n.slice(s).flat()}),s=n.length)}},t.over=()=>t.vs?t.vs.over:i.game().done;function v(){i.wait(!1),t.on=!1,t.vs=null,t.me=-1,i.exit(),f.show(f.net?"room":"in")}return t.back=()=>{let b=f.net?.host;if(!t.over()&&f.net&&performance.now()-x>2500){x=performance.now(),i.say(b?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}b?(f.net.lobby(),v()):t.over()&&f.net?v():(v(),f.quit())},t.home=()=>{f.net?.host&&f.net.lobby(),v()},t.again=()=>{f.net?.host?S():f.net||v()},t.words=b=>{let P=f.net?.host;return f.net?P?["\uBC29\uC73C\uB85C",b?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}var ii={back:{n:"\uD295\uAE34 \uD30C\uB3C4",i:33},spit:{n:"\uACE0\uB798 \uD30C\uB3C4",i:11},rage:{n:"\uBCF5\uC218\uC758 \uD30C\uB3C4",i:33},surf:{n:"\uD070 \uD30C\uB3C4",i:33},trio:{n:"\uC5F0\uC18D \uD30C\uB3C4",i:34},gang:{n:"\uAC8C \uB5BC",i:35},king:{n:"\uB300\uC655\uAC8C",i:23},rain:{n:"\uC18C\uB098\uAE30",i:36},ink:{n:"\uBA39\uBB3C",i:37},thief:{n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",i:38},fairy:{n:"\uC694\uC815 \uD30C\uB3C4",i:33},loot:{n:"\uD6D4\uCE5C \uC870\uAC1C",i:22},gift:{n:"\uC751\uC6D0 \uC870\uAC1C",i:22}},Ao=new Set(["back","spit","rage","surf","trio","fairy"]),Yc=5,rf=i=>.195+.145*Math.min(1.3,Math.max(0,i-20)/225),$c=class{constructor(t,e){this.id=t.id,this.out=e,this.g=new is({sea:t.sea,seed:t.seed,me:t.id,humans:8,level:t.level,vs:!0}),this.combo=0,this.best=0,this.basket=0,this.falls=0,this.last=-1,this.lastT=-99,this.dead=!1,this.sent=this.got=this.held=0,this.no=0,this.spat=-99}get p(){return this.g.p[this.id]}send(t,e=-1,n=0){let s=this.g.t,r=rf(s),a={k:"a",f:this.id,t:e,w:t,v:n,n:1,id:this.id*1e3+this.no++%1e3};return t==="surf"?a.v=r*1.16:t==="trio"?(a.v=r*.74,a.n=3):t==="rage"?a.v=r*1.1:t==="fairy"?a.v=r*.62:t==="gang"?a.v||=4:t==="king"?a.v=14:t==="gift"&&(a.v=3),this.post(a),a}post(t){this.sent++,this.out(t)}read(t){let e=[];for(let n of t)switch(n.k){case"kept":{let s=++this.combo;this.best=Math.max(this.best,s),this.held++;let r={k:"a",f:this.id,t:-1,w:"back",v:Math.max(.175,n.w.H*(.86+.09*Math.min(4,s-1))),n:s>3?3:s>1?2:1,id:this.id*1e3+this.no++%1e3};r.n>1&&(r.v*=r.n>2?.88:.94),(n.w.k==="twin"||n.w.k==="three")&&(r.v*=1.1),this.post(r),e.push({k:"back",c:s,a:r});break}case"leak":this.combo=0;break;case"beaten":if(this.g.done||n.p<0)break;n.c.k===2?n.c.foe<0&&e.push({k:"king",a:this.send("king")}):n.c.foe<0&&++this.basket>=Yc&&(this.basket=0,e.push({k:"gang",a:this.send("gang",-1,3)}));break;case"spout":this.g.t-this.spat>18&&(this.spat=this.g.t,e.push({k:"spit",a:this.send("spit",-1,rf(this.g.t)*(.48+.1*n.it.lv))}));break;case"part":!this.g.done&&n.i>0&&this.falls++<3&&e.push({k:"rage",a:this.send("rage",this.last)});break;case"send":e.push({k:"sent",a:this.send(n.w)});break;case"mirror":{let s={...n.a.raw,f:this.id,t:n.a.from,back:1};this.post(s),e.push({k:"mirror",a:s});break}case"stolen":n.v>0&&this.out({k:"a",f:this.id,t:n.from,w:"loot",v:n.v,n:1,id:this.id*1e3+this.no++%1e3,back:1});break;case"over":!n.won&&!this.dead&&(this.dead=!0,this.out({k:"o",p:this.id,s:Math.round(this.g.t*10)/10}));break}return e}hit(t){let e=t.w,n=Ao.has(e)?"wave":e==="gang"?"crabs":e==="loot"||e==="gift"?"shells":e,s=this.g.foe({w:n,v:t.v,n:t.n,from:t.f,back:t.back,raw:t});return s>=0&&n!=="shells"&&(this.got++,this.last=t.f,this.lastT=this.g.t),s}};var As=(i,t,e)=>i<t?t:i>e?e:i,Ps=Math.round,lf=class{constructor(){this.low=0,this.range=4294967295,this.cache=0,this.size=1,this.o=[]}shift(){if(this.low<4278190080||this.low>4294967295){let t=this.low>4294967295?1:0,e=this.cache;do this.o.push(e+t&255),e=255;while(--this.size);this.cache=Math.floor(this.low/16777216)&255}this.size++,this.low=this.low%16777216*256}bit(t,e,n){let s=t[e],r=Math.floor(this.range/2048)*s;for(n?(this.low+=r,this.range-=r,t[e]=s-(s>>5)):(this.range=r,t[e]=s+(2048-s>>5));this.range<16777216;)this.range*=256,this.shift();return n}raw(t,e){for(let n=e-1;n>=0;n--)for(this.range=Math.floor(this.range/2),t>>n&1&&(this.low+=this.range);this.range<16777216;)this.range*=256,this.shift();return t}end(){for(let t=0;t<5;t++)this.shift();return this.o}},cf=class{constructor(t,e){this.b=t,this.i=e+1,this.range=4294967295,this.code=0;for(let n=0;n<4;n++)this.code=this.code*256+(t[this.i++]??0)}more(){for(;this.range<16777216;)this.range*=256,this.code=this.code*256+(this.b[this.i++]??0)}bit(t,e){let n=t[e],s=Math.floor(this.range/2048)*n,r=0;return this.code<s?(this.range=s,t[e]=n+(2048-n>>5)):(this.code-=s,this.range-=s,t[e]=n-(n>>5),r=1),this.more(),r}raw(t,e){let n=0;for(let s=0;s<e;s++){this.range=Math.floor(this.range/2);let r=this.code>=this.range?1:0;r&&(this.code-=this.range),n=n*2+r,this.more()}return n}},af=(i,t,e,n,s)=>{let r=Math.abs(s);if(!i.bit(t,e+n,r?1:0))return;i.bit(t,e+3,s<0?1:0);let a=1;for(;a<12;){let l=r>a?1:0;if(i.bit(t,e+3+a,l),!l)return;a++}i.raw(Math.min(255,r-12),8)},of=(i,t,e,n)=>{if(!i.bit(t,e+n))return 0;let s=i.bit(t,e+3),r=1;for(;r<12&&i.bit(t,e+3+r);)r++;return r===12&&(r+=i.raw(0,8)),s?-r:r},Cs=72,Ro=68,hf=57,Si=36,Ma=48,hs=72,uf=96,R0=.008,C0=.006,Oi=-999,Is=new Int16Array(Cs*Ro),Rs=new Int16Array(Si*Ma),Dr=new Uint8Array(Si*Ma),cs=new Uint8Array(hs*uf);function P0(i,t){let e=new Uint16Array(120).fill(1024),n=0,s=0;for(let r=0,a=0;r<Ro;r++)for(let l=0;l<Cs;l++,a++){let o=l?Is[a-1]:0,c=r?Is[a-Cs]:0,h=o+c>>1,d=o===0&&c===0?0:Math.abs(o-c)<3?1:2;t?af(i,e,d*16,0,Is[a]-h):Is[a]=h+of(i,e,d*16,0)}for(let r=0,a=0;r<uf;r++)for(let l=0;l<hs;l++,a++){let o=50+(l?cs[a-1]:1)+2*(r?cs[a-hs]:1)+4*(r&&l<hs-1?cs[a-hs+1]:1)+8*(r&&l?cs[a-hs-1]:1);cs[a]=t?i.bit(e,o,cs[a]):i.bit(e,o)}for(let r=0,a=0;r<Ma;r++)for(let l=0;l<Si;l++,a++){let o=0;for(let f=0;f<4;f++)o|=cs[(r*2+(f>>1))*hs+l*2+(f&1)];if(!o){t||(Rs[a]=Oi,Dr[a]=0);continue}let c=l?Rs[a-1]:Oi,h=r?Rs[a-Si]:Oi,d=l&&r?Rs[a-Si-1]:Oi,u=c>Oi&&h>Oi?d>Oi&&Math.abs(c-d)<6?c+h-d:c+h>>1:c>Oi?c:h>Oi?h:0;t?af(i,e,68,0,Rs[a]-u):Rs[a]=u+of(i,e,68,0);let m=l?Dr[a-1]:0,g=r?Dr[a-Si]:0,x=m+g>>1;t?af(i,e,88,m+g===0?0:m===g?1:2,Dr[a]-x):Dr[a]=x+of(i,e,88,m+g===0?0:m===g?1:2)}}var Cr=i=>As(Ps((i- -4.5)/9*1023),0,1023),Pr=i=>As(Ps((i+5)/9*1023),0,1023),Ir=i=>-4.5+i/1023*9,Lr=i=>i/1023*9-5,I0=Math.PI*2;function L0(i,t={}){let e=i.s,n=e.b,s=e.b0,r=e.h,a=e.f,l=new lf,o=(y,E)=>l.raw(As(Ps(y),0,2**E-1),E),c=i.me,h=i.p[c];o(c,3),o(i.done?i.won?2:1:0,2),o(i.n>>16,8),o(i.n&65535,16),o((i.tide+.4)*1e4,14),o(i.dome*28,8),o(i.ebb*14,8),o(i.rain*15,8),o(i.mirror*5,8),o(h.shells,6),o((t.aim??-1)+1,4),o(t.combo??0,4);for(let y of i.parts)o(y.hp*255,8),o((y.wet+.5)*200,8);o(Cr(h.x),10),o(Pr(h.z),10),o(h.t,2),o(h.act?1:0,1);let d=i.thief;o(d?1:0,1),d&&(o(Cr(d.x),10),o(Pr(d.z),10),o(d.st,2),o(d.t*20,7),o(d.from,3));let u=i.K.filter(y=>y.k==="foe"&&y.t>i.t-8).slice(-7);o(u.length,3);for(let y of u)o(y.t*20,14),o(y.H*120,6),o((y.x+1)*15,5),o(y.from,3);let m=i.blocks;o(m.length,7);for(let y of m)o(y.id&2047,11),o(Cr(y.x),10),o(Pr(y.z),10),o((Math.atan2(y.dz,y.dx)/I0+1)%1*64%64,6),o(y.firm*1.5,2),o(y.top*100,7);let g=i.items.filter(y=>!y.gone);o(g.length,6);for(let y of g)o(y.id&2047,11),o(y.i,5),o(Cr(y.x),10),o(Pr(y.z),10),o(y.lv,2),o(y.a,4),o(y.k==="sponge"?y.full/(.055+.045*y.lv)*7:y.full*7,3),o(y.st,2),o(y.hp*3.5,3);let x=i.peb;o(x.length,8);for(let y of x)o(y.id&63,6),o(Cr(y.x)>>1,9),o(Pr(y.z)>>1,9),o(y.hp*3,2);let f=i.crabs.slice(0,31);o(f.length,5);for(let y of f)o(y.id&2047,11),o(y.k,2),o(Cr(y.x),10),o(Pr(y.z),10),o(y.st,3),o(y.foe+1,4),o(y.hp/y.max*7,3);let p=i.shells.slice(-15);o(p.length,4);for(let y of p)o(y.id&63,6),o(Cr(y.x)>>2,8),o(Pr(y.z)>>2,8),o(y.v>2?2:y.v-1,2);for(let y=0,E=0;y<Ro;y++)for(let S=0;S<Cs;S++){let v=(hf+y*2)*146+1+S*2;Is[E++]=Ps((n[v]-s[v]+n[v+1]-s[v+1]+n[v+146]-s[v+146]+n[v+146+1]-s[v+146+1])/4/R0)}for(let y=0,E=0;y<uf;y++)for(let S=0;S<hs;S++){let v=(1+y*2)*146+1+S*2;cs[E++]=(r[v]>.004)+(r[v+1]>.004)+(r[v+146]>.004)+(r[v+146+1]>.004)>1?1:0}for(let y=0,E=0;y<Ma;y++)for(let S=0;S<Si;S++,E++){let v=0,b=0,P=0,T=(1+y*4)*146+1+S*4;for(let I=0;I<4;I++)for(let L=0;L<4;L++){let D=T+I*146+L;r[D]>.002&&(v+=n[D]+r[D],b++),P+=a[D]}if(Rs[E]=b?Ps(v/b/C0):Oi,Dr[E]=Math.min(9,Ps(P/16*7)),!b){let I=0;for(let L=0;L<4;L++)I|=cs[(y*2+(L>>1))*hs+S*2+(L&1)];I&&(Rs[E]=0)}}P0(l,!0);let _=l.end(),w=new Uint8Array(Math.ceil((_.length+1)/4)*4);return w[0]=c,w.set(_,1),w}var Zc=class{constructor(t,e,n,s){let r=this.g=new is({sea:t,seed:e,level:n,me:s,humans:8,vs:!0}),a=r.s.b.length;r.quiet=!0,this.id=s,this.h0=new Float32Array(a),this.h1=Float32Array.from(r.s.h),this.b0=Float32Array.from(r.s.b),this.b1=Float32Array.from(r.s.b),this.f0=new Float32Array(a),this.f1=new Float32Array(a),this.t0=this.t1=0,this.at0=this.at1=-1,this.heard=-99,this.aim=-1,this.combo=0,this.run=0,this.hand={id:s,x:0,z:0,t:0,act:!1,k:0,turn:Math.PI+.35},this.tx=0,this.tz=0,r.items=[],r.gems=[],r.spawn=[],this.news=!1}take(t,e){let n=new cf(t,1),s=this.g,r=g=>n.raw(0,g),a=r(3),l=r(2),o=r(8)*65536+r(16);if(a!==this.id||o<this.t1*90-200&&o)return!1;s.done=l>0,s.won=l===2,s.tide=r(14)/1e4-.4,s.dome=r(8)/28,s.ebb=r(8)/14,s.rain=r(8)/15,s.mirror=r(8)/5;let c=s.p[a];c.shells=r(6),this.aim=r(4)-1,this.combo=r(4);let h=0;for(let g of s.parts){let x=r(8)/255;g.hurt=x<g.hp-.002?1:0,g.hp=x,g.wet=r(8)/200-.5,h+=g.w*g.hp}if(s.hp=h,this.tx=Ir(r(10)),this.tz=Lr(r(10)),this.hand.t=r(2),this.hand.act=!!r(1),r(1)){let g=Ir(r(10)),x=Lr(r(10)),f=r(2),p=r(7)/20,_=r(3);s.thief=Object.assign(s.thief??{},{x:g,z:x,st:f,t:p,from:_})}else s.thief=null;let d=[];for(let g=r(3);g>0;g--){let x=r(14)/20,f=r(6)/120,p=r(5)/15-1;d.push({t:x,H:f,x:p,w:.92,a:0,s:7,k:"foe",from:r(3)})}(d.length!==this.foes||d.at(-1)?.t!==this.foeT)&&(this.foes=d.length,this.foeT=d.at(-1)?.t,s.K=s.K.filter(g=>g.k!=="foe").concat(d),s.ver++);let u=(g,x)=>{let f=new Map;for(let p of g)f.set(p[x],p);return f},m=u(s.blocks,"id");if(s.blocks=Array.from({length:r(7)},()=>{let g=r(11),x=Ir(r(10)),f=Lr(r(10)),p=r(6)/64*I0,_=r(2)/1.5,w=r(7)/100,y=m.get(g)??{id:g,n:this.heard<0?-900:o,p:a,low:0};return Object.assign(y,{x,z:f,dx:Math.cos(p),dz:Math.sin(p),firm:_,top:w})}),m=u(s.items,"id"),s.items=Array.from({length:r(6)},()=>{let g=r(11),x=r(5),f=Ir(r(10)),p=Lr(r(10)),_=r(2)||1,w=r(4),y=r(3)/7,E=r(2),S=r(3)/3.5,v=Te[x]??Te[0],b=m.get(g)??{id:g,n:this.heard<0?-900:o,p:a,lv:_,y:s.s.b[Be(f,p)],cells:[],cd:1,t:0};return b.lv!==_&&(b.n2=o),b.st!==E&&(b.n1=o,b.t=0,b.cd=v.k==="whale"?E===2?2.6:1.9:v.k==="penguin"?E===2?3.6+1.2*_:.45:1,b.fresh=!0),Object.assign(b,{i:x,k:v.k,x:f,z:p,lv:_,a:w,full:v.k==="sponge"?y*(.055+.045*_):y,st:E,hp:S})}),m=u(s.peb,"id"),s.peb=Array.from({length:r(8)},()=>{let g=r(6),x=Ir(r(9)*2),f=Lr(r(9)*2),p=Math.max(.2,r(2)/3),_=m.get(g);return _&&Math.abs(_.x-x)+Math.abs(_.z-f)<.05?Object.assign(_,{hp:p}):{id:g,x,z:f,hp:p,n:this.heard<0?-900:o,p:a}}),m=u(s.crabs,"id"),s.crabs=Array.from({length:r(5)},()=>{let g=r(11),x=Math.min(2,r(2)),f=Ir(r(10)),p=Lr(r(10)),_=r(3),w=r(4)-1,y=r(3)/7,E=m.get(g)??{id:g,x:f,z:p,c:0,d:1,hurt:-999,by:0,max:1};_!==E.st&&(E.t=0),y<E.hp-.05&&(E.hurt=o);let S=f-E.x,v=p-E.z,b=Math.hypot(S,v);return b>.03&&(E.c=S/b,E.d=v/b),Object.assign(E,{k:x,x1:f,z1:p,st:_,foe:w,hp:y})}),m=u(s.shells,"id"),s.shells=Array.from({length:r(4)},()=>{let g=r(6),x=Ir(r(8)*4),f=Lr(r(8)*4),p=[1,2,4][r(2)]??1;return m.get(g)??{id:g,x,z:f,v:p,a:g*.618%1,t:o*fi}}),P0(n,!1),this.fill(),this.t0=this.t1,this.t1=o*fi,this.at0=this.at1,this.at1=e,this.heard<0){this.t0=this.t1-.2,this.at0=e-.2,this.h0.set(this.h1),this.b0.set(this.b1),this.f0.set(this.f1),this.hand.x=this.tx,this.hand.z=this.tz;for(let g of s.crabs)g.x=g.x1,g.z=g.z1}return this.heard=e,this.news=!0,!0}fill(){let t=this.g.s,e=t.b0,n=this.b1,s=this.h1,r=this.f1;this.h0.set(t.h),this.b0.set(t.b),this.f0.set(t.f),n.set(e);for(let a=hf;a<=192;a++){let l=As((a-hf-.5)/2,0,Ro-1),o=Math.min(Ro-2,Math.floor(l)),c=l-o;for(let h=1;h<=144;h++){let d=As((h-1.5)/2,0,Cs-1),u=Math.min(Cs-2,Math.floor(d)),m=d-u,g=o*Cs+u,x=(Is[g]*(1-m)+Is[g+1]*m)*(1-c)+(Is[g+Cs]*(1-m)+Is[g+Cs+1]*m)*c;n[a*146+h]=e[a*146+h]+x*R0}}for(let a=1;a<=192;a++){let l=As((a-2.5)/4,0,Ma-1),o=Math.min(Ma-2,Math.floor(l)),c=l-o,h=a-1>>1;for(let d=1;d<=144;d++){let u=a*146+d,m=cs[h*hs+(d-1>>1)],g=As((d-2.5)/4,0,Si-1),x=Math.min(Si-2,Math.floor(g)),f=g-x,p=o*Si+x,_=[(1-f)*(1-c),f*(1-c),(1-f)*c,f*c],w=[p,p+1,p+Si,p+Si+1],y=0,E=0,S=0;for(let v=0;v<4;v++){let b=Rs[w[v]];b>Oi&&(y+=b*_[v],E+=_[v]),S+=Dr[w[v]]*_[v]}r[u]=S/7,s[u]=m&&E>.01?Math.max(.005,y/E*C0-n[u]):0}}}pose(t,e,n){if(this.heard<0)return;let s=this.g,r=s.s,a=r.b.length,l=As(this.at1-this.at0,.05,1.2),o=As((t-this.at1)/l,0,1),c=r.h,h=r.b,d=r.m,u=r.f;s.n=Ps((this.t1+Math.min(1.5,t-this.at1)*In)*90);let m=e*In;if(n&&e>0){let w=r.x;if(this.news){this.news=!1;for(let y=0;y<a;y++){let E=this.h1[y];c[y]=E===0?this.run>0&&c[y]>.004?c[y]*.35:0:c[y]+(E-c[y])*(this.run>0?.55:1),u[y]+=(this.f1[y]-u[y])*.6}}this.run<=0&&(r.u.fill(0),r.v.fill(0)),this.run=.5;for(let y=0;y<a;y++)h[y]+=(this.b1[y]-h[y])*Math.min(1,e*5);w.setTide(s.tide),s.sea(s.t);for(let y=Math.min(6,Ps(e*Ui+(this.rest??0)));y-- >0;)w.water(fi);this.rest=e*Ui-Ps(e*Ui),w.froth(e)}else{this.run=0,this.news=!1;for(let w=0;w<a;w++)c[w]=this.h0[w]+(this.h1[w]-this.h0[w])*o,h[w]=this.b0[w]+(this.b1[w]-this.b0[w])*o,u[w]=this.f0[w]+(this.f1[w]-this.f0[w])*o;r.u.fill(0),r.v.fill(0)}let g=1-Math.exp(-e*6),x=1-Math.exp(-e*.05),f=r.b0;for(let w=0;w<a;w++)c[w]>.003?d[w]+=(1-d[w])*g:d[w]+=(.55-d[w])*(d[w]>.55?g*.05:0),h[w]-f[w]>.02&&(r.k[w]=.72);if(s.rain>0)for(let w=0;w<a;w++)d[w]+=(.9-d[w])*Math.min(1,e*.5)*(d[w]<.9);let p=Math.min(1,e*8),_=this.hand;_.x+=(this.tx-_.x)*p,_.z+=(this.tz-_.z)*p,_.k+=_.act?e:0,s.p[this.id].x=_.x,s.p[this.id].z=_.z;for(let w of s.crabs)w.x+=(w.x1-w.x)*p,w.z+=(w.z1-w.z)*p,w.t+=m;s.thief&&(s.thief.t+=m),s.dome>0&&(s.dome=Math.max(0,s.dome-m)),s.rain>0&&(s.rain=Math.max(0,s.rain-m));for(let w of s.items){w.t+=m,w.cd=Math.max(0,w.cd-m);let y=Be(w.x,w.z);if(w.k==="duck"){let E=h[y];for(let S of[3,-3,438,-438])c[y+S]>.02&&(E=Math.max(E,h[y+S]+c[y+S]-.05));w.y+=(E-w.y)*p}else w.k!=="fence"&&w.k!=="stone"&&w.k!=="tower"?w.y=h[y]:w.fresh!==!1&&w.y0===void 0&&(w.y0=1,w.y=w.k==="tower"?h[y]-.48:f[y]+Math.max(0,h[y]-f[y])*.9);if(w.k==="penguin")if(w.st===2&&!w.ice){let E=.62+.14*w.lv;w.ice=[];for(let S=-E;S<E;S+=.0625)for(let v=-E;v<E;v+=.0625){let b=Be(w.x+v,w.z+S);v*v+S*S<E*E&&v*v+S*S>.03&&c[b]>.015&&w.ice.push([b,h[b]+c[b]+.05+.02*w.lv,c[b]])}}else w.st!==2&&(w.ice=null);w.fresh=!1}}};var G_=[.34,.34,.34,.34,.42,.55,.7,.85,1],W_=8;function D0(i){let{me:t,names:e,humans:n,net:s,on:r}=i,a=e.length,l=!s||s.host,o=G_[a],c=e.map((R,N)=>({id:N,name:R,bot:N>=n,alive:!0,left:!1,away:!1,place:0,hp:1,secs:0,sent:0,got:0,ghost:null,aim:-1,foes:0})),h=()=>performance.now()/1e3,d=null,u=0,m=performance.now(),g=0,x=-1,f=-1,p=0,_=!1,w=0,y=0,E=new $c({sea:i.sea,seed:i.seed,id:t,level:i.level},R=>H(R)),S={seat:E,F:c,me:t,host:l,get over(){return _},get alive(){return c.filter(R=>R.alive).length},get lock(){return x},get aim(){return f},get fairy(){return w},stat:{snaps:0,bytes:0,late:0}},v=E.g.end+.6,b=R=>R>=0&&R!==t&&c[R]?.alive&&!c[R].away,P=()=>{if(b(x))return x;if(b(E.last)&&E.g.t-E.lastT<25)return E.last;let R=-1,N=-1;for(let G of c)if(b(G.id)){let nt=G.hp+(G.id===f?.04:0)+(G.id-t+a)%a*-.001;nt>N&&(N=nt,R=G.id)}return R};S.target=R=>(x=x===R?-1:b(R)?R:x,f=P(),x);let T=[],I=c.map(()=>[]),L=R=>{let N=h();return I[R]=I[R].filter(G=>N-G<10),I[R].length},D=R=>{let N=c.filter(nt=>nt.alive&&!nt.away&&nt.id!==R);if(!N.length)return-1;let G=Math.random();return G<.28&&c[T[R]]?.alive&&!c[T[R]].away&&L(T[R])<2?T[R]:G<.5?N.map(nt=>[nt.hp+.08*Math.random()-.15*L(nt.id),nt.id]).sort((nt,M)=>M[0]-nt[0])[0][1]:N.map(nt=>[Math.random()/(1+1.5*L(nt.id)),nt.id]).sort((nt,M)=>M[0]-nt[0])[0][1]};function H(R){_&&R.k!=="e"||R.k==="a"&&!(R.t>=0&&c[R.t].alive&&!c[R.t].away)&&(R.back||(R.t=R.f===t?P():D(R.f),R.t<0))||(l?q(R,-1):(s.word(i.id,R),R.k!=="o"&&Z(R)))}function q(R,N){if(R.k==="o"){if(!c[R.p]?.alive||_)return;R={...R,place:S.alive},N=-1}s&&s.word(i.id,R,N),Z(R)}function Z(R){if(R.k==="a"){let N=c[R.f],G=c[R.t];if(!N||!G||!ii[R.w])return;if(R.w!=="loot"&&R.w!=="gift"&&(N.sent++,G.got++,T[R.t]=R.f,I[R.t].push(h())),r("fly",R),R.t===t){if(E.dead)return;let nt=E.hit(R);nt>=0&&R.w!=="loot"&&R.w!=="gift"&&(r("warn",{m:R,s:nt/In}),H({k:"h",f:t,t:R.f,id:R.id,w:R.w,s:Math.round(nt/In*10)/10}))}else d&&G.bot&&(d.postMessage({k:"a",m:R}),Math.random()<.13&&setTimeout(()=>{!_&&G.alive&&H({k:"e",p:G.id,i:[1,2,3,4][Math.floor(Math.random()*4)]})},900+1500*Math.random()))}else if(R.k==="h")R.t===t&&r("eta",R);else if(R.k==="e")r("emoji",R);else if(R.k==="w"){let N=c[R.p];N&&N.id!==t&&N.away!==!!R.v&&(N.away=!!R.v,f=P(),N.alive&&r("away",N))}else if(R.k==="o"){let N=c[R.p];if(!N||!N.alive)return;N.alive=!1,N.place=R.place,N.secs=R.s,N.hp=0,N.left=!!R.left,R.p===t&&(w=0),f=P(),r("out",N),l&&S.alive<=1&&(y=h()+(a>2?.8:1.2))}else R.k==="end"&&(R.S?.forEach?.(([N,G],nt)=>{c[nt]&&(c[nt].sent=N,c[nt].got=G)}),lt(R.L))}function J(){c[t].alive&&(c[t].hp=E.g.hp);let N={k:"end",L:c.filter(G=>G.alive).sort((G,nt)=>nt.hp-G.hp).map((G,nt)=>[G.id,nt+1,Math.round(G.hp*100)]),S:c.map(G=>[G.sent,G.got])};s&&s.word(i.id,N),lt(N.L)}function lt(R){if(_)return;for(let[G,nt,M]of R){let k=c[G];k&&(k.place=nt,k.hp=M/100,k.secs=Math.round(E.g.t))}_=!0;let N=c.find(G=>G.place===1)??c[t];S.winner=N.id,E.dead||E.g.stop(N.id===t),d?.postMessage({k:"win",p:N.id}),r("end",N)}S.word=(R,N)=>{if(!(!R||typeof R!="object")){if(!l)return Z(R);(R.k==="a"?R.f!==N||!c[N].alive&&R.w!=="fairy"&&R.w!=="gift":R.k==="h"?R.f!==N:(R.p??-1)!==N)||R.k==="a"&&(!ii[R.w]||!(R.v<60))||R.k==="a"&&!c[R.t]?.alive||q(R,N)}},S.places=(R,N)=>{if(!R.length)return;let G=new Uint8Array(R.buffer,R.byteOffset,R.byteLength),nt=G[0];l&&nt!==N||(l&&s&&s.cast(i.id,M=>M===nt?null:R),U(G))};let U=R=>{let N=c[R[0]];!N||N.id===t||!N.ghost||(S.stat.snaps++,S.stat.bytes+=R.length,N.ghost.take(R,h())&&(N.alive&&!_&&(N.hp=N.ghost.g.hp),N.aim=N.ghost.aim))};if(S.left=R=>{l&&c[R]?.alive&&!_&&q({k:"o",p:R,s:Math.round(E.g.t),left:1},-1)},S.away=(R,N)=>{let G={k:"w",p:R,v:N?1:0};l?q(G,-1):Z(G)},S.lost=()=>{if(_)return;S.cut=!0;let R=c.filter(N=>N.alive).sort((N,G)=>G.hp-N.hp||(G.id===t)-(N.id===t));lt(R.map((N,G)=>[N.id,G+1,Math.round(N.hp*100)]))},S.emoji=R=>H({k:"e",p:t,i:R}),S.magic=(R,N)=>w<1||_||!b(N)?!1:(w=0,E.send(R,N),!0),S.steps=R=>{let N=E.g,G=Math.min(1.5,Math.max(0,(R-m)/1e3)),nt=i.time(R);if(m=R,E.dead&&!_&&(w=Math.min(1,w+G/W_)),nt<0)return u=0,0;let M=nt*Ui-u;Math.abs(M)>45&&Math.abs(M)<260&&(u+=M*Math.min(1,G)),u+=G*Ui;let k=Math.floor(u-N.n);return k>90?(u=N.n+90,90):Math.max(0,k)},S.read=R=>{let N=E.read(R);for(let G of R)G.k==="over"&&G.won&&l&&!_&&(y=h());return N},S.pump=()=>{let R=h();if(!_&&c[t].alive&&(c[t].hp=E.g.hp),R>p){p=R+.4,f=P();for(let M of c)M.foes=0;for(let M of c)M.alive&&b(M.aim)&&c[M.aim].foes++}l&&!y&&!_&&i.time()*In>v&&(y=R),y&&R>=y&&!_&&J();let N=c.findIndex(M=>M.id!==t&&!M.ghost);if(N>=0&&R>(S.made??0)&&(S.made=R+.12,c[N].ghost=new Zc(i.sea,i.seed,i.level,N)),!s||R<g||E.g.n===0||(g=Math.max(R,g+o),E.dead&&E.g.t>E.g.fell+9))return;let G=L0(E.g,{aim:f,combo:E.combo}),nt=new Float32Array(G.buffer);l?s.cast(i.id,()=>nt):s.places(i.id,nt)},S.stop=()=>{_=!0,d?.postMessage({k:"stop"}),d?.terminate(),d=null},l&&n<a){d=new Worker(new URL("./castle/bots.js?v=6",location.href)),d.onmessage=({data:N})=>{if(N.k==="s"){if(U(N.b),s){let G=new Float32Array(N.b.buffer);s.cast(i.id,()=>G)}}else N.k==="m"&&(N.m.k==="a"||N.m.k==="h"||N.m.k==="o")&&H(N.m)},d.onerror=N=>{console.warn("bots",N.message)};let R=i.skills??[.34,.44,.28,.48,.38,.42,.32];d.postMessage({k:"start",sea:new URL(`./castle/sea.wasm${as}`,location.href).href,seats:c.filter(N=>N.bot).map((N,G)=>({id:N.id,skill:Math.min(.9,R[G%7]+.07*(i.level-1))})),seed:i.seed,dice:Math.random()*1e9|0,level:i.level,gap:o,in:-i.time()})}return f=P(),S}var us=i=>document.querySelector(i),q_=(i,t,e)=>i<t?t:i>e?e:i,ff=i=>i*i*(3-2*i),Qs=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Wn=Math.random,df=5,X_=new Set(["surf","trio","gang","king","rain","ink","thief"]),Jc=["\u{1F44F}","\u{1F606}","\u{1F631}","\u{1F62D}","\u{1F624}","\u2764\uFE0F"],$_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.500"/><path d="M12 1.500v6M12 16.500v6M1.500 12h6M16.500 12h6"/></svg>',js=(i,t,e)=>{let n=i.charCodeAt(i.length-1)-44032,s=n>=0&&n<11172?n%28:/[013678lmnr]$/i.test(i)?1:0;return i+(s&&!(t==="\uC73C\uB85C"&&s===8)?t:e)};function F0(i){let t=us("#foes"),e=us("#warn"),n=us("#fly"),s=us("#ink"),r=s.getContext("2d"),a={on:!1,get peek(){return p}},l=null,o=[],c=1,h=1,d=!0,u=136,m=90,g=160,x=240,f=160,p=null,_=0,w=0,y=[],E=0,S=2,v=0,b=[],P=0,T=0;a.open=U=>{l=U,a.on=!0,o=[],y=[],p=null,b=[],E=0,t.textContent=e.textContent=n.textContent="",r.clearRect(0,0,s.width,s.height),s.style.opacity=0;let R=U.F.length;for(let N=1;N<R;N++){let G=U.F[(U.me+N)%R],nt=document.createElement("button");nt.className="foe",nt.style.setProperty("--c",i.css[G.id]),nt.innerHTML=`<span class="tt"></span><em class="aim">${$_}</em><span class="nm"></span><b></b><i><u></u></i><strong></strong><div class="bl">${i.icon(37).repeat(3)}</div>`,Qs(nt.children[2],G.name),nt.setAttribute("aria-label",`${G.name} \uB178\uB9AC\uAE30`),nt.onclick=()=>H(G),t.append(nt),o.push({f:G,e:nt,g:0,x:0,y:0,w:1,h:1,due:.2*N,last:0,hp:1,flash:0,shown:-1,face:0})}a.size()},a.close=()=>{a.on=!1,l=null,o=[],y=[],p=null,t.textContent=e.textContent=n.textContent="",s.style.opacity=0,E=0,us("#duo").hidden=!0},a.size=()=>{({W:c,H:h}=i.page()),s.width=Math.ceil(c/S),s.height=Math.ceil(h/S),I()};function I(){let U=o.length;if(!U)return;d=c<h;let R=Math.max(0,us("#back").getBoundingClientRect().top-12),N,G;if(d){let nt=R+(c<375?88:96),M=c-66-11,k=U>4?2:1,z=Math.ceil(U/k);N=Math.floor(Math.min([0,96,90,84,72][z],(M-8*(z-1))/z)),G=Math.round(N*(k>1?.52:.64)),o.forEach((O,V)=>{let Y=Math.floor(V/z),ct=Math.min(z,U-Y*z);O.X=c-11-N-(ct-1-V%z)*(N+8),O.Y=nt+Y*(G+9),O.w0=N,O.h0=G}),g=nt+k*(G+9)+2,u=Math.min(136,M*.45)}else{let nt=c-212,M=nt-232,k=U>4?2:1,z=Math.ceil(U/k);N=Math.floor(Math.min(h<460?84:112,M/z-8)),G=Math.round(N*(k>1?.52:.64)),g=R+106,u=Math.min(h<460?130:190,M*.6),o.forEach((O,V)=>{let Y=Math.floor(V/z),ct=Math.min(z,U-Y*z);O.X=nt-(ct-V%z)*(N+8),O.Y=R+11+Y*(G+9),O.w0=N,O.h0=G})}m=Math.round(u*.66),x=Math.max(64,Math.round(u*Math.min(devicePixelRatio,2)*.9/8)*8),f=Math.round(x*.66/8)*8,e.style.top=g+"px"}let L=U=>o.find(R=>R.f.id===U),D=U=>{let R=L(U);return R?[R.x+R.w/2,R.y+R.h/2]:i.castle()};function H(U){if(!l)return;if(i.sound.start(),l.seat.dead||l.over){(U.alive||l.over)&&(i.sound.tap(),i.watch(U.id));return}if(!U.alive)return;i.sound.tap(),i.buzz(10);let R=l.target(U.id);p={i:U.id,t:2.6,w:""},i.say(R===U.id?`\uC774\uC81C ${U.name}\uB9CC \uB178\uB824\uC694
\uB2E4\uC2DC \uB204\uB974\uBA74 \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694`:"\uC0C1\uB300\uB97C \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694",1.5),Je.set("cs-aim",1)}a.fly=U=>{if(document.hidden)return;let R=U.f===l.me,N=U.t===l.me,G=R||N,nt=R?[i.castle()[0],d?h*.31:h*.24]:D(U.f),M=N?[c-34,g+16]:D(U.t),k=document.createElement("div");k.className="fl",k.innerHTML=i.icon(ii[U.w].i);let z=G?42:24;k.style.width=z+"px",n.append(k);let O=M[0]-nt[0],V=M[1]-nt[1],Y=-Math.min(110,40+Math.hypot(O,V)*.22),ct=[];for(let xt=0;xt<=8;xt++){let Dt=xt/8;ct.push({transform:`translate(${(nt[0]+O*Dt-z/2).toFixed(1)}px,${(nt[1]+V*Dt+Y*4*Dt*(1-Dt)-z/2).toFixed(1)}px) rotate(${((R?1:-1)*40*(Dt-.5)).toFixed(0)}deg) scale(${(.6+.6*Math.sin(Dt*Math.PI)+(N?.3*Dt:0)).toFixed(2)})`,opacity:Dt<.1?.2:Dt>.95?.3:G?1:.6})}let st=k.animate(ct,{duration:G?760:900,easing:"cubic-bezier(.4,.05,.55,1)"});st.onfinish=()=>{k.remove();let xt=L(U.t);xt&&(xt.flash=1)},setTimeout(()=>k.remove(),1400)},a.warn=({m:U,s:R})=>{let N=U.w,G=document.createElement("div"),nt=N==="rain"?9/In:N==="ink"?df:N==="thief"?7.5/In:N==="gang"||N==="king"?3.5/In:R;G.className="wc",G.style.setProperty("--c",i.css[U.f]),G.innerHTML=`${i.icon(ii[N].i)}<span><b></b><small></small></span><u></u>`,Qs(G.querySelector("b"),l.F[U.f].name),(N==="thief"||N==="ink")&&G.classList.add("no"),Qs(G.querySelector("small"),N==="thief"?"\uB3C4\uB451 \uAC08\uB9E4\uAE30!":U.back&&N!=="loot"?`\uB418\uB3CC\uC544\uC628 ${ii[N].n}`:ii[N].n+(U.n>1&&N!=="trio"?` ${U.n}\uAC1C`:""));let M=performance.now();for(M>w?w=M+2600:G.classList.add("sm"),e.prepend(G),y.unshift({e:G,t:nt,w:N,m:U,n:"",wide:1.5});y.length>3;)y.pop().e.remove();N==="ink"&&lt()},a.eta=U=>{if(!(U.w==="loot"||U.w==="gift")){if(U.w==="ink"){let R=L(U.f);R&&(R.ink=df+.3)}X_.has(U.w)&&(U.w==="gang"||U.w==="king"?b.push({i:U.f,t:U.s+1,d:2.6,w:U.w}):U.w==="rain"?b.push({i:U.f,t:.4,d:2,w:U.w}):U.w==="thief"?b.push({i:U.f,t:1.4,d:2.6,w:U.w}):U.w==="ink"?b.push({i:U.f,t:.3,d:1.5,w:U.w}):b.push({i:U.f,t:Math.max(0,U.s-.4),d:2.8,w:U.w}))}},a.emoji=U=>{let R=L(U.p),[N,G]=R?[R.x+R.w*.36,R.y+R.h*.42]:i.face(U.p);q(N,G,Jc[U.i]??Jc[0],!!R)};let q=a.face=(U,R,N,G)=>{let nt=document.createElement("div");nt.className="fc",nt.textContent=N,nt.style.left=U+"px",nt.style.top=R+"px",G||(nt.style.fontSize="34px"),n.append(nt),setTimeout(()=>nt.remove(),2100)};a.calm=()=>{E=Math.min(E,.7),b=[],p=null;for(let U of y)U.t=0},a.lost=U=>{let R=L(U.id);R&&(R.flash=1,p={i:U.id,t:3.4,w:"\uBB34\uB108\uC84C\uC5B4\uC694"}),b=b.filter(N=>N.i!==U.id)};let Z=(U,R,N)=>{r.beginPath(),r.arc(U,R,N,0,6.3),r.fill()},J=(U,R,N)=>{Z(U,R,N*.8);let G=9+(Wn()*3|0),nt=Wn()*6;for(let M=0;M<G;M++){let k=nt+M/G*6.283+.3*Wn(),z=N*(.2+.17*Wn()),O=N*(.7+.2*Wn());if(Z(U+Math.cos(k)*O,R+Math.sin(k)*O,z),M%2)continue;let V=N*(1.15+.55*Wn()),Y=N*(.05+.04*Wn()),ct=Math.cos(k),st=Math.sin(k);r.beginPath(),r.moveTo(U+ct*O-st*z*.8,R+st*O+ct*z*.8),r.quadraticCurveTo(U+ct*N*1.05,R+st*N*1.05,U+ct*V-st*Y*.6,R+st*V+ct*Y*.6),r.lineTo(U+ct*V+st*Y*.6,R+st*V-ct*Y*.6),r.quadraticCurveTo(U+ct*N*1.05,R+st*N*1.05,U+ct*O+st*z*.8,R+st*O-ct*z*.8),r.fill(),Z(U+ct*V,R+st*V,Y*1.7)}for(let M=0;M<8;M++){let k=Wn()*6.283,z=N*(1.2+.7*Wn());Z(U+Math.cos(k)*z,R+Math.sin(k)*z,N*(.03+.07*Wn()))}for(let M=0;M<3;M++){let k=U+(M-1+.5*(Wn()-.5))*N*.5,z=N*(.9+.8*Wn()),O=N*(.045+.03*Wn());r.beginPath(),r.moveTo(k-O*3.2,R+N*.55),r.quadraticCurveTo(k-O,R+N*.85,k-O,R+z),r.lineTo(k+O,R+z),r.quadraticCurveTo(k+O,R+N*.85,k+O*3.2,R+N*.55),r.fill(),Z(k,R+z,O*1.6)}};function lt(){E=df+.4;let U=d?h-250:h-30,R=90;r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.clearRect(0,0,s.width,s.height),r.scale(1/S,1/S),r.fillStyle="#17102e";let N=[[.24,.34],[.74,.42],[.42,.72],[.8,.84]],G=Math.min(c,U-R);for(let[nt,M]of N){let k=c*(nt+(Wn()-.5)*.1),z=R+(U-R)*(M+(Wn()-.5)*.1),O=G*(.09+.026*Wn());J(k,z,O),r.save(),r.globalCompositeOperation="source-atop";let V=r.createRadialGradient(k-O*.3,z-O*.35,O*.05,k,z,O*1.1);V.addColorStop(0,"rgba(150,130,255,.55)"),V.addColorStop(.22,"rgba(80,62,170,.30)"),V.addColorStop(.7,"rgba(20,14,46,0)"),r.fillStyle=V,r.fillRect(k-O*1.5,z-O*1.5,O*3,O*3),r.fillStyle="rgba(255,255,255,.78)",r.beginPath(),r.ellipse(k-O*.36,z-O*.4,O*.17,O*.08,-.7,0,6.3),r.fill(),r.restore(),r.fillStyle="#17102e"}s.classList.remove("go"),s.offsetWidth,s.classList.add("go"),s.style.opacity=.86}return a.wipe=(U,R,N=U,G=R)=>{E<=0||(r.save(),r.globalCompositeOperation="destination-out",r.lineCap="round",r.lineWidth=58,r.beginPath(),r.moveTo(N,G),r.lineTo(U,R+.1),r.stroke(),r.restore())},Object.defineProperty(a,"inked",{get:()=>E>0}),a.frame=U=>{if(!a.on)return[];let R=l.seat,N=R.g,G=R.dead,nt=[];E>0&&(E-=U,E<1.6&&(s.style.opacity=Math.max(0,E/1.6*.86).toFixed(2)));for(let z=b.length;z--;){let O=b[z];O.t-=U,O.t<=0&&(b.splice(z,1),l.F[O.i].alive&&!G&&_<=0&&(p={i:O.i,t:O.d,w:`${ii[O.w].n} \uB3C4\uCC29!`,hp:l.F[O.i].hp}))}if(_-=U,p&&(p.t-=U)<=0){let z=l.F[p.i],O=Math.round(((p.hp??z.hp)-z.hp)*100),V=L(p.i);if(O>0&&V&&z.alive){let Y=document.createElement("b");Y.className="pop dmg",Y.textContent=`\u2212${O}%`,Y.style.left=V.x+V.w-40+"px",Y.style.top=V.y+V.h/2+"px",n.append(Y),setTimeout(()=>Y.remove(),1e3)}p=null,_=2.5}let M=o.reduce((z,O)=>O.g>(z?.g??.02)?O:z,null);for(let z of o){let O=z.f,V=p?.i===O.id&&!G?1:0;z.g+=(V-z.g)*Math.min(1,U*9),Math.abs(V-z.g)<.004&&(z.g=V);let Y=ff(z.g),ct=z.w0+(u-z.w0)*Y,st=z.h0+(m-z.h0)*Y;z.w=ct,z.h=st,z.x=q_(z.X+(z.w0-ct)/2,d?63:226,(d?c-11:c-212)-ct),z.y=z.Y+(o[0].Y-z.Y)*Y,z.flash=Math.max(0,z.flash-U*2.2);let xt=z.e.style;O.alive&&O.hp<(z.seen??1)-.012?(z.flash=Math.max(z.flash,.8),z.seen=O.hp):O.hp>(z.seen??1)&&(z.seen=O.hp),z.hp+=(O.hp-z.hp)*Math.min(1,U*5);let Ft=`${z.x.toFixed(1)},${z.y.toFixed(1)},${ct.toFixed(1)}`;Ft!==z.key&&(z.key=Ft,xt.transform=`translate(${z.x.toFixed(1)}px,${z.y.toFixed(1)}px)`,xt.width=ct.toFixed(1)+"px",xt.height=st.toFixed(1)+"px",xt.zIndex=z===M?3:1);let Wt=M&&z!==M&&z.x<M.x+M.w&&z.x+z.w>M.x&&z.y<M.y+M.h+6&&z.y+z.h>M.y?1-ff(M.g):1;Wt!==z.cov&&(z.cov=Wt,xt.opacity=Wt.toFixed(2));let Kt="foe"+(!O.alive||O.away?" out":"")+(O.alive&&!l.over&&!G&&l.aim===O.id?l.lock===O.id?" lock":" next":"")+(O.alive&&!G&&O.aim===l.me?" at":"")+(z.flash>.02?" hit":"")+(Y>.5?" big":"")+(ct<100?ct<82?" tiny mini":" tiny":"")+((z.ink=Math.max(0,(z.ink??0)-U))>0&&z.ink<7&&O.alive?" inky":"")+(G&&i.watched()===O.id?" see":"");Kt!==z.cn&&(z.e.className=z.cn=Kt);let te=Math.round(z.hp*100);te!==z.v&&(z.v=te,Qs(z.e.children[3],O.alive?z.w0<100?String(te):te+"%":""),z.e.children[4].firstChild.style.transform=`scaleX(${z.hp.toFixed(3)})`,z.e.children[4].className=te<40?"bad":te<65?"mid":""),Qs(z.e.children[0],Y>.5&&p?.w?p.w:""),Qs(z.e.children[5],O.alive?O.away?"\uC790\uB9AC \uBE44\uC6C0":"":O.left?"\uB098\uAC14\uC5B4\uC694":`${O.place}\uB4F1`),nt.push({i:O.id,x:z.x,y:z.y,w:ct,h:st,r:10+4*Y,a:O.ghost?.heard>=0&&z.shot?Wt:0,grey:O.alive&&!O.away||l.over&&O.place===1?0:.85})}nt.sort((z,O)=>z.w-O.w);for(let z=y.length;z--;){let O=y[z];if(O.t-=U,O.wide>0&&(O.wide-=U)<=0&&O.e.classList.add("sm"),O.w==="thief"&&!(N.thief&&N.thief.st<2)&&O.t<7.5/In-1&&(O.t=0),O.t<=-.3||G){O.e.remove(),y.splice(z,1);continue}let V=String(Math.max(0,Math.ceil(O.t)));V!==O.n&&(O.n=V,Qs(O.e.lastChild,V),O.e.classList.toggle("soon",O.t<3.2))}let k=us("#duo");if(k.hidden=G||l.over,!k.hidden){Qs(us("#cmb"),R.combo>0?`\uC5F0\uC18D \uBC29\uC5B4 ${R.combo}`:""),us("#cmb").hidden=R.combo<1;let z=R.basket;z!==a.bk&&(a.bk=z,us("#bsk").innerHTML=i.icon(23)+Array.from({length:Yc},(O,V)=>`<i class="${V<z?"on":""}"></i>`).join(""))}return T-=U,nt},a.shoot=(U,R,N)=>{if(!a.on)return;let G=null,nt=0;for(let V of o){let Y=V.f,ct=Y.ghost;if(!ct||ct.heard<0||l.seat.dead&&i.watched()===Y.id||!Y.alive&&U-(V.end??=U)>9&&V.shot)continue;let st=V.g>.3?N?.2:.1:(N?.36:.2)*Math.max(1,o.length),xt=(U-V.last)/st;xt>1&&xt>nt&&(nt=xt,G=V)}if(!G)return;let M=G.f.ghost,k=Math.min(.5,U-G.last),z=G.g>.3;G.last=U,M.pose(U,k,z);let O=1-.5*ff(G.g);i.S.mini(M.g,G.f.id,x,f,{day:i.day(),dt:k,hands:G.f.alive?[M.hand]:[],hide:i.hide},{p:[0,3.05+.5*(1-O),-6.2-1.2*(1-O)],t:[0,.44,.5-.4*(1-O)],fov:33+5*(1-O)}),G.shot=!0,v++},a.tell=(U,R=1.7)=>{let N=performance.now();if(N>=P)P=N+R*800,i.say(U,R,!0);else{let G=P-N;if(G>2600)return;P+=R*800,setTimeout(()=>a.on&&i.say(U,R,!0),G)}},a}function N0(i,t,e,n){let s=i.t;if(i.done||s<(t.next??=34+20*n()))return null;t.next=s+(5+9*n())*(1.6-e);let r=t.p,a=r.id,l=h=>r.shells>=Te[ki[h]].c?[{k:"i",p:a,i:ki[h],x:0,z:0,a:0}]:null;if(i.thief&&i.thief.st<2&&n()<.3+.5*e)return[{k:"h",p:a,i:1,x:0,z:0}];if(i.hp<.5&&n()<.55)return null;if(i.mirror<=0&&s-t.lastT<12&&n()<.18*e)return l("mirror");let o=n(),c=o<.3?"surf":o<.48?"trio":o<.66?"gang":o<.8?"rain":o<.9?"thief":"ink";return l(c)}function z0(i,t,e){let n=document.createElement("canvas"),s=512,r=64;n.width=s,n.height=r*8;let a=n.getContext("2d");a.textAlign="center",a.textBaseline="middle";let l=new $a(n),o=new qe(1,1),c=new An;l.anisotropy=4,c.index=o.index,c.setAttribute("position",o.attributes.position),c.setAttribute("uv",o.attributes.uv);let h=new hn(new Float32Array(32),4),d=new hn(new Float32Array(32),4);for(let g=0;g<8;g++){let x=new ve(t[g]);d.setXYZW(g,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",d),c.instanceCount=8;let u=g=>{a.clearRect(0,0,s,r*8),a.fillStyle="#fff",a.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let f=String(g[x]??"");a.fillText(f,s/2,x*r+33),d.setW(x,Math.min(7.6,Math.max(1.7,a.measureText(f).width/r+.7)))}d.needsUpdate=l.needsUpdate=!0};u(e);let m=new ne(c,new ye({uniforms:{map:{value:l},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:Bn,blendDstAlpha:Kn,blending:nn,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return m.frustumCulled=!1,m.renderOrder=30,i.add(m),{mesh:m,names:u,set(g,x,f,p,_,w){h.setXYZW(g,x,f,p,_>.01&&w?_+10:_)},end(g){h.needsUpdate=!0,m.material.uniforms.k.value=g}}}function U0(){let i=null,t,e={},n=!0,s=0,r=0,a=0,l=(x,f)=>{let p=i.createBuffer(1,i.sampleRate*x,i.sampleRate);return f(p.getChannelData(0)),p},o=(x,f,p,_,w=0)=>{let y=i.createBufferSource();y.buffer=x,y.loop=!0;let E=i.createBiquadFilter();E.type=f,E.frequency.value=p,E.Q.value=_;let S=i.createGain(),v=i.createStereoPanner?.();return S.gain.value=0,y.connect(E).connect(S),v?(v.pan.value=w,S.connect(v).connect(t)):S.connect(t),y.start(0,Math.random()*2),{l:E,g:S,p:v}},c=(x,f,p=.08)=>x.setTargetAtTime(f,i.currentTime,p),h=Math.random;function d(){if(i){i.state!=="running"&&i.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{i=new x}catch{return}t=i.createGain(),t.gain.value=n?.8:0;let f=i.createDynamicsCompressor();f.threshold.value=-15,f.ratio.value=4;let p=i.createBiquadFilter();p.type="highpass",p.frequency.value=45,t.connect(p).connect(f).connect(i.destination),e.white=l(3,_=>{for(let w=0;w<_.length;w++)_[w]=h()*2-1}),e.pink=l(5,_=>{let w=0,y=0,E=0,S=0;for(let b=0;b<_.length;b++){let P=h()*2-1;w=.997*w+P*.03,y=.963*y+P*.093,E=.57*E+P*.3,_[b]=w+y+E+P*.12,S+=_[b]*_[b]}S=.28/Math.sqrt(S/_.length);let v=5e3;for(let b=0;b<_.length;b++)_[b]*=S;for(let b=0;b<v;b++)_[b]=_[b]*b/v+_[_.length-v+b]*(1-b/v)}),e.brown=l(4,_=>{let w=0;for(let S=0;S<_.length;S++)w=(w+(h()*2-1)*.06)*.996,_[S]=w;let y=0;for(let S of _)y+=S*S;y=.25/Math.sqrt(y/_.length);for(let S=0;S<_.length;S++)_[S]*=y;let E=4e3;for(let S=0;S<E;S++)_[S]=_[S]*S/E+_[_.length-E+S]*(1-S/E)}),e.retreat=o(e.pink,"bandpass",1750,.65,-.55),e.skim=o(e.white,"bandpass",2600,.45,.58),e.far=o(e.pink,"lowpass",520,.3),e.wash=o(e.pink,"bandpass",900,.4,.2),e.hiss=o(e.white,"bandpass",4200,.5,-.2),e.deep=o(e.brown,"lowpass",140,.6),e.dig=o(e.white,"bandpass",1500,.8),e.rain=o(e.white,"bandpass",3e3,.35),e.drum=o(e.pink,"lowpass",900,.4)}let u=(x,{t:f=0,len:p=.4,f0:_=800,f1:w=300,q:y=1,g:E=.5,pan:S=0,type:v="bandpass",att:b=.02})=>{if(!i)return;let P=i.currentTime+f,T=i.createBufferSource(),I=i.createBiquadFilter(),L=i.createGain(),D=i.createStereoPanner?.();T.buffer=x,I.type=v,I.Q.value=y,I.frequency.setValueAtTime(_,P),I.frequency.exponentialRampToValueAtTime(w,P+p),L.gain.setValueAtTime(1e-4,P),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),P+b),L.gain.exponentialRampToValueAtTime(1e-4,P+p),T.connect(I).connect(L),D?(D.pan.value=S,L.connect(D).connect(t)):L.connect(t),T.start(P,h()*1.4,p+.05)},m=(x,{t:f=0,len:p=.3,g:_=.2,f1:w=x,type:y="sine",att:E=.005})=>{if(!i)return;x=Math.min(x,17e3),w=Math.min(w,17e3);let S=i.currentTime+f,v=i.createOscillator(),b=i.createGain();v.type=y,v.frequency.setValueAtTime(x,S),v.frequency.exponentialRampToValueAtTime(w,S+p),b.gain.setValueAtTime(1e-4,S),b.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),S+E),b.gain.exponentialRampToValueAtTime(1e-4,S+p),v.connect(b).connect(t),v.start(S),v.stop(S+p+.05)},g=(x,f=0,p=.2,_=.5)=>{m(x,{t:f,len:_,g:p,type:"sine",att:.003}),m(x*3.93,{t:f,len:_*.28,g:p*.28,att:.002}),m(x*9.2,{t:f,len:_*.1,g:p*.08,att:.001})};return{start:d,get on(){return n},toggle(){return n=!n,i&&c(t.gain,n?.8:0,.05),n},quiet(){if(i)for(let x of["far","wash","hiss","deep","dig","rain","drum"])c(e[x].g.gain,0,.4)},sea(x,f,p,_){if(!i)return;let w=.8+.2*Math.sin(i.currentTime*.53)+.12*Math.sin(i.currentTime*1.3);c(e.far.g.gain,.3*w+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.085*w+.72*x+.5*f,.12),c(e.wash.l.frequency,780+900*f+300*x,.12),c(e.hiss.g.gain,.012+.14*f+.07*p+.04*x,.15),c(e.hiss.l.frequency,3400+2600*p,.2),c(e.deep.g.gain,.06+.8*x,.1);let y=Math.sin(i.currentTime*.79);c(e.retreat.g.gain,(.31+.07*y)*p+.045*f,.34),c(e.retreat.l.frequency,1080+830*p+160*y,.26),c(e.skim.g.gain,(.095-.025*y)*f+.056*p,.19),e.wash.p&&(c(e.wash.p.pan,_*.6,.2),c(e.retreat.p.pan,-.48+.28*_+.13*y,.28),c(e.skim.p.pan,.52+.26*_-.12*y,.19))},rain(x){!i||x<=0&&!e.wet||(e.wet=x>0,c(e.rain.g.gain,.15*x,.3),c(e.drum.g.gain,.42*x,.3))},work(x,f,p){if(i){if(a+=p,!f){c(e.dig.g.gain,0,.05);return}if(x>1)c(e.dig.g.gain,0,.03),a>.33&&(a=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,w=Math.max(0,Math.sin(i.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*w*w*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*w,.03)}}},shell(x){let f=performance.now();s=f-r<1200?Math.min(7,s+1):0,r=f;let p=[659,740,831,988,1109,1319,1480,1661][s];g(p,0,.26,.6),g(p*1.5,.07,.2,.7),x>1&&g(p*2,.14,.16,.8)},block(x=0,f=0,p=1){let _=[392,440,494,587,659,784,880,988],w=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*p,type:"lowpass",att:.003,pan:f}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*p,att:.002,pan:f}),g(w,.01,.17*p,.3)},crumble(x){for(let f=0;f<5;f++)u(e.white,{t:f*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},stud(x){for(let f=0;f<3;f++){let p=f*.045+.02*h();g(1050+900*h(),p,.11,.06),u(e.white,{t:p,len:.03,f0:3200,f1:1500,q:1.6,g:.36,att:.001,pan:x})}u(e.brown,{t:.05,len:.08,f0:420,f1:150,q:.8,g:.9,type:"lowpass",att:.003,pan:x})},sun(){[523,659,784,988,1175,1568].forEach((x,f)=>{m(x,{t:f*.1,len:1.3-f*.12,g:.09,att:.1}),g(x*2,.05+f*.1,.07,.9)}),u(e.white,{len:1.5,f0:1800,f1:5200,q:.7,g:.16,att:.7})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),g(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((f,p)=>{g(f,p*.075,.24,.9),m(f*2,{t:p*.075,len:.6,g:.05})})},place(x){let f=(p=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:p,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((p,_)=>{g(p,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let p of[.34,.5,.66])u(e.brown,{t:p,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),g(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((p,_)=>m(p,{t:_*.06,len:.16,g:.16,f1:p*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")m(720,{len:.12,g:.2,f1:1150,type:"triangle"}),m(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),f();else if(x==="penguin"){for(let[p,_]of[[0,520],[.16,590]])m(_,{t:p,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),m(_*1.5,{t:p,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});f()}else if(x==="whale")m(210,{len:1.1,g:.3,f1:330,att:.18}),m(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),m(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")g(294,0,.3,.3),g(262,.14,.3,.35),f();else if(x==="squid")[300,380,330].forEach((p,_)=>m(p,{t:_*.09,len:.12,g:.2,f1:p*1.6,att:.02}));else if(x==="pit"){for(let p=0;p<6;p++)u(e.white,{t:p*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});f(1.8)}else if(x==="net")u(e.pink,{len:.34,f0:900,f1:300,q:.9,g:1.5,att:.1}),u(e.brown,{t:.3,len:.2,f0:380,f1:120,q:.7,g:2,type:"lowpass",att:.006});else if(x==="reed"){for(let p=0;p<7;p++)u(e.white,{t:p*.05,len:.09,f0:3200+1500*h(),f1:1800,q:1.4,g:.26,att:.012});g(659,.08,.16,.4),f(1)}else x==="lamp"?(g(1047,.05,.16,.9),g(1568,.16,.13,1.1),f(1)):(g(622,0,.24,.3),g(932,.08,.2,.6),f(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((p,_)=>{g(p,_*.07,.24,.7),m(p,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,f)=>g(x,f*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,f)=>m(x,{t:f*.05,len:1.5-f*.1,g:.1,f1:x*1.02,att:.12})),m(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),m(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)g(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,f)=>m(x,{t:.1+f*.16,len:.9,g:.08,att:.03}))},trap(x){for(let f=0;f<5;f++)u(e.white,{t:f*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});m(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),m(420,{len:.1,g:.1,f1:900})},grab(x){m(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),m(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){g(1319,0,.13,.7),g(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let f=0;f<9;f++)g(1568+1400*h(),f*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let f=0;f<7;f++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});g(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){m(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),m(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,f=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*f,type:"lowpass",att:.004,pan:x});for(let p=0;p<14;p++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},send(x){if(x==="rain"){u(e.white,{len:.7,f0:1200,f1:4200,q:.8,g:.34,att:.25}),[784,659,523].forEach((f,p)=>g(f,p*.07,.16,.4));return}if(x==="ink"){u(e.pink,{len:.22,f0:300,f1:900,q:1.4,g:2.1,att:.03}),m(300,{len:.22,g:.26,f1:760,type:"triangle"}),[523,440].forEach((f,p)=>g(f,.1+p*.07,.16,.4));return}u(e.white,{len:.55,f0:500,f1:2600,q:.8,g:.66,att:.22}),u(e.brown,{len:.5,f0:120,f1:320,q:.6,g:1.5,type:"lowpass",att:.2}),[392,523,784].forEach((f,p)=>g(f,.06+p*.07,.2,.5))},warn(x){if([[659,494],[587,440],[523,392],[698,523]][x].forEach((f,p)=>{m(f,{t:p*.15,len:.24,g:.3,type:"triangle",att:.01}),m(f,{t:.34+p*.15,len:.24,g:.26,type:"triangle",att:.01})}),x===1)for(let f=0;f<26;f++)u(e.white,{t:.3+2.4*h(),len:.05,f0:2600+2200*h(),f1:1500,q:1.4,g:.2,att:.002,pan:h()*1.6-.8});x===2&&(u(e.pink,{t:.1,len:.28,f0:900,f1:180,q:.9,g:2.6,att:.004}),m(420,{t:.1,len:.25,g:.2,f1:120})),x===0&&u(e.brown,{len:1.6,f0:60,f1:170,q:.6,g:1.7,type:"lowpass",att:.9})},shield(){[784,988,1319,1568].forEach((x,f)=>{m(x,{t:f*.06,len:1,g:.08,att:.02}),g(x,f*.06,.12,.8)})},mirror(){u(e.white,{len:.14,f0:5200,f1:3e3,q:1.2,g:.6,att:.001}),[1568,2093,2637].forEach((x,f)=>m(x,{t:f*.03,len:1.2,g:.09,att:.003})),u(e.white,{t:.1,len:.6,f0:700,f1:3200,q:.8,g:.6,att:.2})},took(){g(523,0,.26,.16),g(415,.05,.26,.2)},pop(){m(620,{len:.13,g:.24,f1:1100,att:.004})},team(){[659,831,988].forEach((x,f)=>g(x,f*.05,.18,.5))},kept(){[784,988,1175].forEach((x,f)=>g(x,f*.08,.26,.7))},no(){g(233,0,.3,.2),g(208,.09,.3,.2)},tap(){g(880,0,.12,.12)},crab(x=0){for(let f=0;f<7;f++)u(e.white,{t:f*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((f,p)=>g(f,.12+p*.08,.26,.9));return}for(let f=0;f<9;f++)u(e.white,{t:f*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});g(784,.05,.22),g(1175,.13,.22)},wave(x){x?([147,147,196].forEach((f,p)=>{m(f,{t:p*.34,len:.9,g:.34,type:"triangle",att:.03}),m(f*2.01,{t:p*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(g(392,0,.26,.9),g(523,.16,.26,1))},splash(x,f=0){if(i&&x>.25&&i.currentTime>=(e.nextDrops||0)){e.nextDrops=i.currentTime+.14;for(let p=0;p<5;p++){let _=750+h()*1900;u(e.pink,{t:.06+h()*.36,len:.055+h()*.11,f0:_,f1:_*1.65,q:3,g:.34*x,pan:Math.max(-1,Math.min(1,f+.5*h()-.25)),att:.005})}}u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.66*x,pan:f,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:f})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let f=0;f<22;f++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),g(150+60*h(),x,.4,.14)},gull(x=1,f=0){if(!i)return;let p=i.currentTime,_=2+(h()*3|0),w=1150+250*h();for(let y=0;y<_;y++){let E=p+y*(.3+.05*h()),S=i.createOscillator(),v=i.createOscillator(),b=i.createGain(),P=i.createBiquadFilter(),T=i.createGain(),I=i.createStereoPanner?.(),L=.2+.07*h(),D=w*(1-.03*y);S.type="sawtooth",S.frequency.setValueAtTime(D*.78,E),S.frequency.exponentialRampToValueAtTime(D*1.12,E+.05),S.frequency.exponentialRampToValueAtTime(D*.7,E+L),v.frequency.value=62,b.gain.value=60,v.connect(b).connect(S.frequency),P.type="bandpass",P.frequency.value=D*2.1,P.Q.value=1.7,T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(.23*x,E+.03),T.gain.exponentialRampToValueAtTime(1e-4,E+L+.03),S.connect(P).connect(T),I?(I.pan.value=f,T.connect(I).connect(t)):T.connect(t),S.start(E),v.start(E),S.stop(E+L+.08),v.stop(E+L+.08)}},beep(x){g(x?1047:523,0,.34,x?.9:.25)},tick(){g(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,f)=>{g(x,f*.13,.34,1.1),m(x/2,{t:f*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>m(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,f)=>g(x,f*.26,.34,1)),m(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var k0="cs-box",O0={E:"\uC624\uB958",G:"\uD654\uBA74 \uAEBC\uC9D0",L:"\uBA48\uCDA4",N:"\uC5F0\uACB0 \uB04A\uAE40"};function B0(i){let t=[],e=0,n=()=>Je.set(k0,JSON.stringify(t));return{note(s,r=""){if(++e>200)return;let a=Math.round(i());t.length&&t.at(-1)[0]===s&&t.at(-1)[1]===String(r)||(t.push([s,String(r).slice(0,90),a]),t.length>14&&t.splice(1,1),n())},fresh(){t=[],e=0,n()},last(){let s;try{s=JSON.parse(Je.get(k0)??"[]")}catch{s=[]}if(!Array.isArray(s))return"";let r=s.filter(a=>O0[a[0]]);return r.length?`\uC9C0\uB09C \uD310 ${[...new Set(r.map(a=>O0[a[0]]))].join(", ")} \uAE30\uB85D: ${s.slice(-4).map(a=>`${a[0]}${a[1]?" "+a[1]:""} @${a[2]}`).join(" / ")}`:""}}}var ut=i=>document.querySelector(i),Ri=/[?&]test/.test(location.search),Y_=Ri||location.hostname==="localhost",ms=(i=0,t=0,e=0)=>new j(i,t,e),Nt=Math.random,En=await b0(ut("#c"),"./castle/",Ri),{cam:tn,renderer:ah,lens:oh,maps:ds,spray:pe,ground:Z_,glow:Le,lines:Kc}=En,gt=U0(),zo=Math.min(devicePixelRatio,2),pn=1,Fn=1,mi=zo,Ta=4;function Ca(i){i&&oh.rt.setSize(4,4),pn=innerWidth,Fn=innerHeight,ah.setPixelRatio(mi),ah.setSize(pn,Fn,!1),En.size(Math.round(pn*mi),Math.round(Fn*mi)),tn.aspect=pn/Fn,tn.updateProjectionMatrix(),ft.first=!0}var yh=["\uB098",...sf],Hi=yh,rt=null,ie="lobby",Lo=0,Mf=0,Xn=1,Ls=Math.max(1,+(Je.get("cs-best")??1)||1),lh=z0(En.scene,Tr,Hi),Ds=i=>i===rt.me,Rn=()=>rt.p[rt.me],_e=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Fe=i=>{Ri||navigator.vibrate?.(i)},ps=ut("#c"),an=new Map,$={tab:0,tool:0,item:-1,id:null,x:Vt,z:0,L:null,ghost:!1,sent:null,seen:!1},pf=new ja,H0=new qt,_h=ms(),mf=ms(),Ei=null,ir=1,At=null,$e=-1,Mh=()=>{let i=$e>=0?At?.F[$e]?.ghost:null;return i&&i.heard>=0?i:null},Fs=()=>Mh()?.g??rt;function am(i,t,e=_h,n=!1){H0.set(i/pn*2-1,1-t/Fn*2),pf.setFromCamera(H0,tn);let s=pf.ray.origin,r=pf.ray.direction,a=rt.s;if(r.y>-.03)return null;let l=n?rt.parts.filter(x=>x.hp>0&&x.hp<.995):[],o=(x,f)=>{let p=rt.at(x,f),_=a.b0[p]<.02?Math.max(a.b[p],0):a.b[p];if(e.part=null,l.length&&Math.abs(x-Vt)<1.3&&Math.abs(f-Lt)<1.3)for(let w of l)ns(w,x-Vt,f-Lt)<.03&&w.base+w.H*(.3+.7*w.hp)>_&&(_=w.base+w.H*(.3+.7*w.hp),e.part=w);return _},c=Math.max(0,((n?1.9:1.4)-s.y)/r.y),h=c,d=(-1.05-s.y)/r.y,u=Math.max(.05,(d-c)/260);for(;h<d&&s.y+r.y*h>o(s.x+r.x*h,s.z+r.z*h);)c=h,h+=u;for(let x=0;x<6;x++){let f=(c+h)/2;s.y+r.y*f>o(s.x+r.x*f,s.z+r.z*f)?c=f:h=f}let m=s.x+r.x*h,g=s.z+r.z*h;return e.set(m,o(m,g),g)}var J_=58,ch=(i,t)=>am(i.clientX,i.clientY-(t&&i.pointerType==="touch"?J_:0),_h,$.mend),sr=(i,t,e)=>(mf.set(i,t,e).project(tn),[(mf.x*.5+.5)*pn,(.5-mf.y*.5)*Fn]),V0=(i,t,e,n,s=.08)=>{let r=n*n,a=null;for(let l of i){let[o,c]=sr(l.x,rt.s.b[rt.at(l.x,l.z)]+s+(l.stuck?Math.max(0,-rt.rise(l.x,l.z))*.5:0),l.z),h=l.k===2?.35:1,d=((o-t)**2+(c-e)**2)*h;d<r&&(r=d,a=l)}return a},Ti=i=>{if(!At)return fe.order(i);if(!rt.done)for(let t of[].concat(i))rt.act(t)},Ai=i=>Math.round(i*100),hh=i=>{$.x=Ve(i.x,-4.5+.25,-4.5+8.75),$.z=Ve(i.z,$.item>=0&&Te[$.item].sea?-4.55:-4.2,3.7)},Pa=()=>$.item>=0?Te[$.item]:null,bh=()=>$.item>=0&&Te[$.item].up?rt.over($.item,$.x,$.z):null,Fo=()=>{let i=bh();return i?go(i):Pa()?.c??0},uh=()=>{let i=Pa();return!!i&&!i.free&&Rn().shells>=Fo()&&(!!bh()||rt.free($.item,$.x,$.z))},om=()=>{let i=Math.atan2($.z-Lt,$.x-Vt)+Math.PI/2;return(Math.round(i/(Math.PI/8))%16+16)%16},Nr=new Map,Co=i=>{i.lies=!0,Nr.set(i.id,i),an.delete(i.id),$.id===i.id&&($.L=null,$.ghost=$.wait=!1,$.id=null)},lm=()=>{cm(!1);let[i,t]=[...an.values()];Ei={d:Math.hypot(i.x-t.x,i.y-t.y),x:(i.x+t.x)/2,y:(i.y+t.y)/2,far:ir,vx:ft.x,vz:ft.z}};ps.addEventListener("pointerdown",i=>{if(gt.start(),ie!=="play"||ft.end||$e>=0)return;ut("#faces").hidden=!0;let t=performance.now(),e={id:i.pointerId,type:i.pointerType,x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t,far:0};try{ps.setPointerCapture(i.pointerId)}catch{}if(i.isPrimary)for(let l of[...an.values(),...Nr.values()])l.type===e.type&&(Co(l),Nr.delete(l.id));if(e.type==="pen")for(let l of[...an.values()])Co(l);else if([...an.values()].some(l=>l.type==="pen")){Co(e);return}if($.id!==null&&an.has($.id)&&Math.min(i.clientX,pn-i.clientX)<18&&($.way>.25||$.ghost)){Co(e);return}for(let l of[...an.values()])t-l.t>450&&l.far<12&&Co(l);if(an.size||(Ei=null),an.set(i.pointerId,e),De.wipe(i.clientX,i.clientY),an.size===2){lm();return}if(an.size>2||$.id!==null)return;$.id=i.pointerId,$.x0=i.clientX,$.y0=i.clientY,$.wait=!1;let n=i.pointerType==="touch"?40:28,s=rt.thief;if(s&&s.st<2){let[l,o]=sr(...s.at??[s.x,Bi(s.x,s.z)+.92,s.z]);if(Math.hypot(l-i.clientX,o+8-i.clientY)<n+26){Ti({k:"h",p:rt.me,i:1,x:0,z:0}),$.wait=!0,Fe([10,30,20]);return}}let r=V0(rt.crabs.filter(l=>l.st<4),i.clientX,i.clientY,n),a=r?null:V0(rt.shells,i.clientX,i.clientY,n*.8,.03);if(r||a){let l=r??a;Ti({k:"h",p:rt.me,x:Ai(l.x),z:Ai(l.z)}),$.wait=!0,Fe(8);return}bf(i)});function bf(i){if($.item>=0){if(Pa().free)return;let e=ch(i,!0);if(!e)return;hh(e),$.ghost=!0;return}$.mend=$.tool===0&&!!am(i.clientX,i.clientY,_h,!0)?.part;let t=ch(i);t&&(hh(t),$.L=[[$.x,$.z]],$.way=0,Fe(6))}var Pf=(i,t=$.tool)=>t>1||$.mend?i:y0(rt,i,t);ps.addEventListener("pointermove",i=>{let t=Nr.get(i.pointerId);if(t){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<(Math.min(t.x0,pn-t.x0)<44?90:20)||[...an.values()].some(s=>s.type==="pen"))return;Nr.delete(t.id),t.far=99,t.x=i.clientX,t.y=i.clientY,an.set(t.id,t),an.size===2?lm():an.size===1&&$.id===null&&($.id=t.id,$.wait=!1,bf({clientX:t.x0,clientY:t.y0,pointerType:i.pointerType}));return}let e=an.get(i.pointerId);if(!e){if(i.pointerType==="mouse"&&ie==="play"&&!ft.end){$.mouse=!0;let s=ch(i);s&&hh(s)}return}if(De.wipe(i.clientX,i.clientY,e.x,e.y),e.x=i.clientX,e.y=i.clientY,e.far=Math.max(e.far,Math.hypot(e.x-e.x0,e.y-e.y0)),Ei&&an.size>=2){let[s,r]=[...an.values()],a=Math.hypot(s.x-r.x,s.y-r.y),l=2*Math.tan(ft.fov*Math.PI/360)*ft.d/Fn,o=ft.mode===2?1:-1;ir=Ve(Ei.far*Ei.d/Math.max(40,a),.36,1.25),ft.x=Ve(Ei.vx-o*((s.x+r.x)/2-Ei.x)*l,-3.2,3.2),ft.z=Ve(Ei.vz-o*((s.y+r.y)/2-Ei.y)*l*1.3,-3.2,3.2);return}if(i.pointerId!==$.id)return;if($.wait){if(Math.hypot(i.clientX-$.x0,i.clientY-$.y0)<20)return;$.wait=!1,bf({clientX:$.x0,clientY:$.y0,pointerType:i.pointerType})}let n=ch(i,$.item>=0);if(n&&(hh(n),$.L)){let s=$.L.at(-1),r=Math.hypot($.x-s[0],$.z-s[1]);r>.05&&$.way<5&&($.L.push([$.x,$.z]),$.way+=r)}});function fh(i){let t=i;for(let l=0;l<2&&t.length>3;l++)t=t.map((o,c)=>c&&c<t.length-1?[(t[c-1][0]+2*o[0]+t[c+1][0])/4,(t[c-1][1]+2*o[1]+t[c+1][1])/4]:o);let e=nf(t),n=Math.round(Ve(e/.14,1,38)),s=[t[0]],r=0,a=0;for(let l=1;l<=n;l++){let o=e*l/n;for(;r+2<t.length&&a+Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])<o;)a+=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]),r++;let c=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])||1,h=Ve((o-a)/c,0,1);s.push([t[r][0]+(t[r+1][0]-t[r][0])*h,t[r][1]+(t[r+1][1]-t[r][1])*h])}return s}function cm(i){try{K_(i)}finally{$.L=null,$.ghost=$.mend=!1,$.id=null}}function K_(i){let t=$.L;$.L=null;let e=t&&i&&$.tool===3?Er(t.length>1?fh(t):t)-Rn().shells:0;if(e>0)gt.no(),Fe([12,40,12]),ee(`\uC870\uAC1C\uAC00 ${e}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);else if(t&&i){let n=nf(t),s=Pf(n<.12?[t[0]]:fh(t)),r=$.tool,a=s.map(([l,o],c)=>({k:"l",p:rt.me,t:r,f:c===0?0:c===s.length-1?2:1,x:Ai(l),z:Ai(o)}));s.length===1&&a.push({...a[0],f:2}),Ti(a),$.sent={P:s,t:r,at:performance.now(),n:Rn().jobs.length},$.seen=!0,gt.tap(),Fe(12),Ef=0}if($.ghost&&i){let n=Pa(),s=Fo(),r=Rn();uh()?(Ti({k:"i",p:rt.me,i:$.item,x:Ai($.x),z:Ai($.z),a:n.k==="fence"?om():0}),$.put=($.put??0)+1,r.shells-(fe.on&&!fe.net?.host?s:0)<n.c&&setTimeout(()=>{$.item>=0&&ie==="play"&&Rn().shells<Te[$.item].c&&Aa(0)},700)):(gt.no(),Fe([12,40,12]),r.shells<s?ee(`\uC870\uAC1C\uAC00 ${s-r.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):n.sea?ee("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):ee("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}$.ghost=!1,$.id=null}var hm=i=>{if(!(Nr.delete(i.pointerId)||!an.delete(i.pointerId))){if(Ei){an.size||(Ei=null);return}i.pointerId===$.id&&($.wait?($.wait=!1,$.id=null):cm(i.type==="pointerup"))}};ps.addEventListener("pointerup",hm);ps.addEventListener("pointercancel",hm);ps.addEventListener("contextmenu",i=>i.preventDefault());ps.addEventListener("wheel",i=>{ie==="play"&&(i.preventDefault(),ir=Ve(ir*Math.exp(i.deltaY*.0012),.36,1.25))},{passive:!1});var dh=!1,gf=0,um=()=>{if(!(dh||Ri))try{history.pushState({cs:1},""),dh=!0}catch{}};addEventListener("popstate",()=>{if(!dh)return;if(dh=!1,ie!=="play"){history.back();return}um();let i=performance.now();i-gf<2600?(gf=0,fe.on?fe.home():kr()):(gf=i,rr(),ee(`\uD55C \uBC88 \uB354 \uB4A4\uB85C \uAC00\uBA74
\uAC8C\uC784\uC5D0\uC11C \uB098\uAC00\uC694`,2.2,!0))});var rr=()=>{an.clear(),Nr.clear(),Ei=null,$.ghost=$.mend=!1,$.L=null,$.wait=!1,$.id=null};addEventListener("blur",rr);var fm=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95","\uACF5\uACA9"],G0=()=>At?6:5,nh=[["\uC313\uAE30","\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 1m\uAE4C\uC9C0 \uB192\uC544\uC838\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uAC19\uC740 \uACF3\uC744 \uB610 \uD30C\uBA74 90cm\uAE4C\uC9C0 \uAE4A\uC5B4\uC838\uC694","\uAE4A\uC740 \uB3C4\uB791\uC5D4 \uAC8C\uAC00 \uBE60\uC838\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uC544\uC8FC \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uADF8\uB0E5 \uB46C\uB3C4 \uBCBD\uC740 30\uCD08\uCBE4 \uC9C0\uB098\uBA74 \uAD73\uC5B4\uC694"],["\uC870\uC57D\uB3CC","\uBCBD\uC5D0 \uBD99\uC774\uBA74 \uD30C\uB3C4\uB97C \uB300\uC2E0 \uB9DE\uC544 \uC918\uC694","\uBCBD\uC744 \uB530\uB77C \uADF8\uC5B4\uC694 \xB7 50cm\uC5D0 \uC870\uAC1C 1\uAC1C",29]],Q_={net:30,reed:31,sun:32,surf:33,trio:34,gang:35,rain:36,ink:37,thief:38,mirror:39},Bo=i=>`<i class="ic" style="--x:${(i%8*100/7).toFixed(2)}%;--y:${((i>>3)*100/5).toFixed(2)}%"></i>`,wf=ut("#info"),xf=ut("#ops"),Uo=[];ut("#tabs").innerHTML=fm.map((i,t)=>`<button class="tab" aria-label="${i}">${Bo(t>4?40:24+t)}<span>${i}</span></button>`).join("");ut("#purse").insertAdjacentHTML("afterbegin",Bo(22));var dm=[...document.querySelectorAll(".tab")];document.querySelectorAll("[data-ic]").forEach(i=>{i.outerHTML=Bo(+i.dataset.ic)});function Aa(i,t){$.tab=i;let e=Te.map((n,s)=>({...n,i:s,ic:Q_[n.k]??s+3})).filter(n=>n.tab===i);i||e.unshift(...nh.map(([n,,,s],r)=>({n,i:r,sand:!0,ic:s??r,c:s?1:0}))),xf.innerHTML=e.map(n=>`<button class="op" aria-label="${n.n}${n.c?`, \uC870\uAC1C ${n.c}\uAC1C`:""}">${Bo(n.ic)}${n.c?`<u>${n.c}</u>`:`<em>${n.n}</em>`}</button>`).join(""),Uo=[...xf.children].map((n,s)=>{let r=e[s];return n.onclick=()=>ie==="play"&&(r.sand?Sf(r.i):pm(r.i)),{e:n,q:r}}),xf.style.setProperty("--n",e.length),dm.forEach((n,s)=>n.classList.toggle("on",s===i)),t||(gt.start(),gt.tap()),i===0?Sf($.tool,!0):($.item=-1,If())}dm.forEach((i,t)=>{i.onclick=()=>ie==="play"&&Aa(t)});function Sf(i,t){t||(gt.start(),gt.tap()),$.tool=i,$.item=-1,If()}var W0=0;function pm(i){gt.start();let t=Te[i],e=Rn();if(t.free&&$.item===i){if(e.shells<t.c){gt.no(),ee(`\uC870\uAC1C\uAC00 ${t.c-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!rt.parts.some(n=>n.hp>0&&n.hp<1)){ee("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),gt.no();return}if(t.k==="gull"&&rt.items.filter(n=>n.i===i).length>2){ee("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),gt.no();return}if(t.k==="sun"&&!rt.blocks.length){ee("\uBA3C\uC800 \uBCBD\uC744 \uC313\uC544 \uC8FC\uC138\uC694",1.2),gt.no();return}if(t.k==="mirror"&&rt.mirror>0){ee("\uAC70\uC6B8\uC774 \uC774\uBBF8 \uC11C \uC788\uC5B4\uC694",1.2),gt.no();return}if(t.k==="ebb"&&rt.ebb>0||t.k==="bubble"&&rt.dome>0){ee("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),gt.no();return}Ti({k:"i",p:rt.me,i,x:0,z:0,a:0}),$.put=($.put??0)+1,Fe(18);return}gt.tap(),$.item=i,If()}function If(){let i=-1;Uo.forEach(({e:r,q:a},l)=>{let o=a.sand?$.item<0&&$.tab===0&&$.tool===a.i:$.item===a.i;r.classList.toggle("on",o),r.setAttribute("aria-pressed",o),o&&(i=l)});let t=Uo[i]?.q,[e,n,s]=wf.children;t?t.sand?(_e(e,nh[t.i][0]),_e(n,nh[t.i][1]),_e(s,nh[t.i][2])):(_e(e,t.n),_e(n,t.w),_e(s,t.tab===5&&t.k!=="mirror"?mm():t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(_e(e,fm[$.tab]),_e(n,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),_e(s,"")),W0=0}var mm=()=>{let i=At?.F[At.aim];return i?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 ${i.name}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`:""};addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||ie!=="play"||i.repeat)return;let t=i.code;/^(Digit|Numpad)[1-9]$/.test(t)?Uo[+t.at(-1)-1]?.e.click():t==="Tab"?(i.preventDefault(),Aa(($.tab+(i.shiftKey?G0()-1:1))%G0())):t==="KeyV"?zf(ft.mode+1):t==="KeyZ"||t==="Backspace"?gm():t==="Escape"&&($.L||$.ghost?rr():Aa(0))});var gm=()=>{!Rn().jobs.length&&!$.sent||(Ti({k:"c",p:rt.me,x:0,z:0}),$.sent=null,gt.tap())};ut("#undo").onclick=gm;ut("#play").addEventListener("pointerup",i=>{if(i.pointerType!=="touch")return;let t=i.target.closest?.("button");if(!t||t.disabled)return;let e=t.getBoundingClientRect();i.clientX<e.left-8||i.clientX>e.right+8||i.clientY<e.top-8||i.clientY>e.bottom+8||(t.up=performance.now(),t.click())});document.addEventListener("click",i=>{let t=i.target.closest?.("button");t?.up&&i.isTrusted&&(performance.now()-t.up<700&&(i.stopImmediatePropagation(),i.preventDefault()),t.up=0)},!0);var ft={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0,up:0,to:0,wall:0},dn=ms(),fn=ms(),Lf=ms(),Df=ms(),Ff=ms(),Nf=ms(),xm=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Qc=i=>Math.sin(i*13.1)*.5+Math.sin(i*23.7+1)*.3+Math.sin(i*41.3+2)*.2,j_=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],qn={x:0,y:0},vm=ms(),Po=[6,14,2,1.4],ph=null,Ia=()=>{ft.ease=1,Lf.copy(Ff),Df.copy(Nf)},ym=()=>{ir=1,ft.x=0,ft.z=0},tM=(i,t,e)=>_h.set(i,t,e).sub(dn).dot(vm),eM=i=>{let t=0,e=0,n=0;for(let s of i.blocks)s.z<Lt-.6&&Math.abs(s.x-Vt)<1.7&&(t+=ss(.36,.9,i.rise(s.x,s.z)),e++);for(let s=-1.4;s<1.5;s+=.28){let r=0;for(let a=-1.7;a<.7;a+=.0625)r=Math.max(r,-i.rise(Vt+s,a));n+=ss(.34,.8,r)/11}return Math.max(t/Math.max(e,9),Math.min(1,n*1.5))};function zf(i,t){t||(Ia(),ee(j_[(i+3)%3],1)),ft.mode=(i+3)%3,ym()}var nM=(i,t,e,n)=>{Po[0]=Math.max(.4,i),Po[1]=t,Po[2]=e,Po[3]=n,ph=Po};function Uf(i){if(Ri&&window.EYE){let a=window.EYE;tn.position.set(...a.p),tn.lookAt(...a.t),tn.fov=a.f??60,ph=a.fo??null,tn.view?.enabled&&tn.clearViewOffset(),tn.updateProjectionMatrix(),tn.updateMatrixWorld();return}let t=pn<Fn,e,n=0;if(qn.x=qn.y=0,ie==="play"&&($.id===null||ft.first)&&(((ft.wall-=i)<0||ft.first)&&(ft.wall=.4,ft.to=eM(Fs())),ft.up+=(ft.to-ft.up)*(ft.first?1:1-Math.exp(-i/2.4))),ie==="lobby"){let a=Mf,l=Math.floor(a/13)%3,o=a%13/13;if(l!==ft.shot&&(ft.shot=l,ft.first=!0),l===0){let c=-.5+.34*o;dn.set(Math.sin(c)*6.4,2+.5*o,Lt-Math.cos(c)*6.6),fn.set(0,.55,Lt-.5),e=t?60:44,n=[1.9,1.5]}else if(l===1){let c=.16-.3*o;dn.set(Math.sin(c)*10.4,4.9-.4*o,Lt-Math.cos(c)*11.6),fn.set(0,.8,Lt-.6),e=t?58:40,n=[3,2.2]}else{let c=.62-.3*o;dn.set(Math.sin(c)*4.3,1.05+.2*o,Lt-Math.cos(c)*4.4),fn.set(.05,.42,Lt-.9),e=t?58:42,n=[1.2,1.5]}t?qn.y=.21:qn.x=-.22}else if(ft.end>0){ft.end+=i;let a=ft.end;if(At?At.over:rt.won){let l=-.42+a*.02,o=6.9-.7*ss(0,20,a);dn.set(Math.sin(l)*o,1.75+.01*a,Lt-Math.cos(l)*o),fn.set(0,1.12,Lt),e=t?60:46,n=[2.4,3.4,2.4,.12]}else{let l=-.3+a*.018;dn.set(Math.sin(l)*8.4,4.4+.05*a,Lt-Math.cos(l)*8.4),fn.set(0,.35,Lt-.4),e=t?58:44,n=[2.6,2.4]}t?qn.y=.17:qn.x=.16}else if(ft.mode===2){let a=1.2*(.45+.55*ir);dn.set(ft.x*.9+1.2*a,1.35+1.55*a,Lt+4.3*a+ft.z*.4),fn.set(ft.x,.25,Lt-2+ft.z*.5),e=t?66:50,n=[2.6,5],t?qn.y=.09:qn.x=.1}else if(ft.mode===1){let a=78*Math.PI/180,l=ft.z-.15;ft.d=(t?11.4:9.6)*ir,e=t?60:46,dn.set(ft.x,ft.d*Math.sin(a),l-ft.d*Math.cos(a)),fn.set(ft.x,.05,l),t?qn.y=.085:qn.x=.1}else{let a=ft.z,l=ir,o=(t?.4266:.4176)+.215*ft.up,c=(t?10.27:8.75)*l;e=t?58:42,fn.set(ft.x,.62-.35*(1-Math.min(1,l)),(t?.3:.2)+a),dn.set(ft.x*.96,fn.y+Math.sin(o)*c,fn.z-Math.cos(o)*c),n=[2.75*Math.max(.55,l),2.3],t?qn.y=.075:qn.x=.115}if(ft.d=dn.distanceTo(fn),ie!=="lobby"){let a=Fs(),l=a.at(dn.x,dn.z);dn.y=Math.max(dn.y,a.s.b[l]+a.s.h[l]+.4)}if(ft.first&&(ft.ease=0),ft.ease>0){ft.ease=Math.max(0,ft.ease-i/(ft.end?2.6:.9));let a=ft.ease*ft.ease*(3-2*ft.ease);dn.lerp(Lf,a),fn.lerp(Df,a)}if(Ff.copy(dn),Nf.copy(fn),vm.copy(fn).sub(dn).normalize(),n){let a=tM(fn.x,fn.y,fn.z);nM(a-n[0],a+n[1],n[2]??2.9,n[3]??1.35)}else ph=null;ft.shake=Math.max(0,ft.shake-i*1.8);let s=ft.shake*ft.shake*xm*.045,r=Mf*1.3;dn.x+=Qc(r)*s,dn.y+=Qc(r+9)*s,fn.x+=Qc(r+31)*s*1.3,fn.y+=Qc(r+47)*s*1.3,tn.position.copy(dn),tn.lookAt(fn),ft.fov+=(e-ft.fov)*(ft.first?1:1-Math.exp(-i*4)),tn.fov=ft.fov,qn.x||qn.y?tn.setViewOffset(pn,Fn,pn*qn.x,Fn*qn.y,pn,Fn):tn.view?.enabled&&tn.clearViewOffset(),tn.updateProjectionMatrix(),tn.updateMatrixWorld(),ft.first&&(oh.first=!0),ft.first=!1}var _m=[[1,.9,.62],[.6,.88,1],[.76,1,.7],[1,.72,.52]],iM=[.62,1,.62],sM=[1,.34,.24],Ho=Array.from({length:Xu},(i,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function Mm(i){let t=Mh();if(t)return[t.hand];let e=[],n=ie==="play",s=rt.s;for(let r of rt.p){if(!r.on||n&&ft.end>2)continue;let a=Ho[r.id];if(a.x+=(r.x-a.x)*Math.min(1,i*18||1),a.z+=(r.z-a.z)*Math.min(1,i*18||1),a.t=r.t,a.act=r.act,a.k+=r.act?i:0,r.team&&i>0&&Nt()<i*7&&Le.spark(a.x,s.b[rt.at(a.x,a.z)]+.25,a.z,2,.12,[1.4,2.8,1.6],.045,.9,.7),a.turn=Math.PI+.35+r.id%4*.12,e.push(a),!r.act||i<=0)continue;let l=rt.at(a.x,a.z),o=s.b[l]+s.h[l];(a.t<2||a.t===3)&&Nt()<i*(a.t?20:30)&&pe.crumbs(a.x,o+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&s.h[l]<.02&&s.m[l]<.3&&Nt()<i*5&&pe.dust(a.x,o,a.z,1,.1,.1,.22),a.t>1&&Math.abs(Math.sin(a.k*9.5))<.1&&Nt()<.6&&pe.crumbs(a.x,o+.03,a.z,4,.7,.6)}return e}function rM(){let i=rt.s,t=ie==="play",e=(n,s,r,a,l)=>{let o=di[r],c=[o[0]*.55+.45,o[1]*.55+.45,o[2]*.55+.45],h=Ds(r)||l,d=h?_m[s]:c,u=l?1:h?.72:.42;if(s===0)for(let[m,g,x,f]of ef(n,a)){if(rt.parts.some(y=>y.hp>0&&ns(y,m-Vt,g-Lt)<.12))continue;let p=rt.at(m,g),_=Math.max(0,i.b[p]-i.b0[p]),w=Math.min(.29,Math.max(.03,wi+.02-_));Kc.block(m,i.b[p]+Math.max(w-.27,_>.15?w-.262:-.02),g,x,f,d,u)}Kc.path(n,d,u,l?.021:.015,a)};if(Kc.begin(),t&&!ft.end&&$e<0){for(let n of rt.p)n.on&&n.jobs.forEach((s,r)=>{s.L.length>1&&e(s.L,s.t,n.id,r?0:s.w??0,!1)});$.sent&&(performance.now()-$.sent.at>900||Rn().jobs.length>$.sent.n||Rn().act&&$.sent.n===0?$.sent=null:$.sent.P.length>1&&e($.sent.P,$.sent.t,rt.me,0,!1)),$.L&&$.L.length>1&&e(Pf(fh([...$.L,[$.x,$.z]])),$.tool,rt.me,0,!0)}Kc.end()}var q0=0;function aM(i){let t=Fs(),e=t.s;if(!(i<=0)){if(t.rain>0){for(let n=0;n<7;n++)if(Nt()<Math.min(1,t.rain)*i*55){let s=(Nt()-.5)*7.5,r=-3.2+6.6*Nt(),a=t.at(s,r);for(let l=0;l<3;l++)pe.add(0,s,Math.max(e.b[a],t.s.o[a])+e.h[a]+.02,r,(Nt()-.5)*.7,.5+.7*Nt(),(Nt()-.5)*.7,.28,.006+.006*Nt(),.8)}}if(t.mirror>0&&Nt()<i*9&&Le.glint(Vt+(Nt()-.5)*.7,Bi(Vt,Lt-1.35)+.4+.5*Nt(),Lt-1.45,[1.2,2.2,2.9],.06),sh>0){sh-=i;let n=1-sh/1.7,s=Math.sin(Math.min(1,n)*Math.PI)*5.5;if(s>0)for(let r of[-1.2,0,1.2])ds.light(-3.2+6.4*n+r,.2,1.4,1.5*s,1.1*s,.55*s)}for(let n of t.items)if(!n.gone){if(n.k==="whale"&&n.st===2){let s=e.b[rt.at(n.x,n.z)]+e.h[rt.at(n.x,n.z)]+.2*(.94+.12*n.lv),r=.7+.25*n.lv;for(let a=0;a<5;a++)Nt()<i*48&&pe.add(0,n.x+(Nt()-.5)*.04,s,n.z-.1,(Nt()-.5)*.9*r,(3+.8*Nt())*r,(Nt()-.5)*.9*r,.9+.3*Nt(),.01+.015*Nt(),.95);Nt()<i*16&&pe.add(1,n.x,s+.75*r,n.z-.1,(Nt()-.5)*.4,.4,(Nt()-.5)*.4,.7,.1,.2)}else if(n.k==="whale"&&n.st===1&&Nt()<i*26)pe.add(0,n.x+(Nt()-.5)*.7,e.b[rt.at(n.x,n.z)]+e.h[rt.at(n.x,n.z)]+.03,n.z+.2+(Nt()-.5)*.5,0,.6+.6*Nt(),-.6,.4,.008,.9);else if(n.k==="penguin"&&n.st===1){for(let s=0;s<3;s++)if(Nt()<i*50){let r=Nt()*6.28;pe.add(1,n.x+Math.sin(r)*.1,e.b[rt.at(n.x,n.z)]+.36,n.z+Math.cos(r)*.1,Math.sin(r)*1.7,-.15,Math.cos(r)*1.7,.45,.07,.3)}}else if(n.k==="penguin"&&n.st===2&&Nt()<i*5){let s=n.ice?.[Nt()*n.ice.length|0];s&&Le.glint(-4.5+(s[0]%146-.5)*.0625,s[1]+.04,-8+(Math.floor(s[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((q0-=i)<0){q0=.28;for(let n of t.gems)n.deep?Nt()<.5&&Le.glint(n.x+(Nt()-.5)*.2,e.b[rt.at(n.x,n.z)]+.03+.4*Nt()*Nt(),n.z+(Nt()-.5)*.2,[.9,2.3,2.9],.06):Nt()<.16&&e.h[rt.at(n.x,n.z)]<.02&&Le.glint(n.x+(Nt()-.5)*.12,e.b[rt.at(n.x,n.z)]+.03,n.z+(Nt()-.5)*.12,n.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}(At?At.over:rt.won)&&ft.end>.5&&ft.end<24&&Nt()<i*1.5&&Le.rocket((Nt()-.5)*6.5,.6,3.2+3.5*Nt(),0,.85+.4*Nt())}}function Ra(i){let t=rt.W[9].hit,e=Math.max(0,rt.t),n=At?At.over:rt.won,s=Math.min(1,ih/t),r=Fs(),a=Mh();if(mh=n?s+(1.235-s)*ss(0,13,e-ih):ie==="lobby"?Ve(.4+.62*e/80,0,1.05):Ve(e/t,0,1),n||(ih=e),Uf(i),a&&a.pose(performance.now()/1e3,i,!0),At&&performance.now()>X0)try{De.shoot(performance.now()/1e3,i,mi<zo*.8)}catch(g){X0=performance.now()+4e3,Ea(g,"small")}let l=ie==="play",o=Mm(i),c=Z_.mat.uniforms,h=Pa(),d=h?bh():null,u=$.mouse&&$.id===null&&!$.wait,m=l&&!ft.end&&$e<0&&!window.EYE&&!h?.free&&($.L||$.ghost||u);c.br.value.set(d?d.x:$.x,d?d.z:$.z,h?h.k==="fence"?.52:h.k==="whale"?.5:h.k==="net"?Ts(d?d.lv+1:1):h.r+.06:.17,m?1:0),c.brc.value.set(...h?uh()?iM:sM:_m[$.tool]),c.gui.value+=((l&&si===0&&!kf&&!ft.end?1:0)-c.gui.value)*Math.min(1,i*3),En.carry=$.ghost&&h&&!d?{k:h.k,x:$.x,z:$.z,a:om()}:null;for(let g of rt.p){let x=Ho[g.id],f=rt.at(x.x,x.z),p=rt.s.b[f],_=!g.on||!l||Ds(g.id)||ft.end>0||$e>=0;lh.set(g.id,x.x,p+.86,x.z,_?0:1,fe.on&&g.human&&!fe.bots.has(g.id))}lh.end(pn<Fn?.03:.022),rM(),aM(i),En.draw(r,i,{guest:r!==rt,day:mh,hands:o,carry:En.carry,focus:ph,blur:i>0&&ft.ease>0?.7*xm:0,dull:l&&$e<0&&rt.done&&!rt.won?ss(0,3,e-rt.fell)*.38:0}),zr.length&&En.cards(zr,pn,Fn)}var mh=0,ih=0,zr=[],X0=0,Ur=0,gh=0,bm=0,ko=0,Ef=0,sh=0,$0=0,xh=!1,oM=(i,t,e)=>{let n=performance.now();if(!e&&n<ko)return;ko=e?n+t*750:0;let s=ut("#news"),[r,a]=String(i).split(`
`);s.innerHTML="<b></b><i></i>",s.firstChild.textContent=r,s.lastChild.textContent=a??"",s.classList.add("on"),document.body.classList.add("told"),clearTimeout($0),$0=setTimeout(wm,t*1e3+250)},wm=()=>{ut("#news").classList.remove("on"),document.body.classList.remove("told")},ee=(i,t=1.6,e=!1)=>ie==="play"&&!ft.end?oM(i,t,e):Sm(i,t,e),Sm=(i,t=1.6,e=!1)=>{let n=performance.now();if(!e&&n<ko)return;ko=e?n+t*750:0;let s=ut("#say");s.innerHTML="";for(let[r,a]of String(i).split(`
`).entries()){let l=document.createElement(r?"small":"b");l.textContent=a,s.append(l)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},Xe=i=>{let t=ut("#hint"),e=xh&&ie==="play";e&&(i="\uC5F0\uACB0\uC744 \uB2E4\uC2DC \uC787\uB294 \uC911\uC774\uC5D0\uC694\u2026"),i&&_e(t,i),t.classList.toggle("off",!i),t.classList.toggle("wait",e)},lM=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],Em=i=>Ve((tn.position.x-i)/5*(ft.mode===2?-1:1),-.8,.8),cM=i=>{let t=i.charCodeAt(i.length-1)-44032;return i+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},Bi=(i,t)=>{let e=Fs();return e.s.b[e.at(i,t)]},Y0=Bi,fs=[2.8,2,.8],vf=[.9,1.9,2.8],Z0=[.4,1.5,2.6],J0=[2.6,1.2,1.9];function Tm(){let i=ie==="play";if($e>=0){rt.events.length=0;return}for(let t of rt.events){let e=i&&t.p===rt.me,n=t.it,s=t.x??n?.x,r=t.z??n?.z,a=s!==void 0?Bi(s,r):0,l=s!==void 0?Em(s):0;switch(t.k){case"wave":if(i){let o=t.w.k==="king";if(gt.wave(o),At&&!o){t.i===10&&De.tell(`\uC5F0\uC7A5\uC804\uC774\uC5D0\uC694!
\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694`,2);break}o?Sm("\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!",1.9,!0):ee(`${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4
${Yu[t.w.k]}`,1.7,!0),o&&Fe([60,60,60,60,140])}break;case"part":pe.dust(s,a+.2,r,22,.35,.26,.5),pe.burst(s,a+.2,r,90,.3,2),i&&(gt.fall(1),ft.shake=1.5,Fe([70,40,90]),(!At||t.i===0)&&ee(`${cM(lM[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":i&&(gt.kept(),At||ee(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +2`,1.7,!0),Fe([15,40,15]));for(let o of rt.parts)o.r&&Le.spark(Vt+o.x,o.base+o.H,Lt+o.z,7,.2,fs,.05,.7);break;case"block":Ef++,pe.crumbs(s,a+.06,r,10,.7,.7),pe.dust(s,a,r,1,.1,.1,.2),i&&gt.block(e?Ef:0,l,e?1:.35);break;case"stud":i&&gt.stud(l);break;case"shed":for(let o=0;o<3;o++)pe.crumbs(s,a+.05,r,4,.9,.7);break;case"torn":pe.burst(s,a+.05,r,26,.5,.9),i&&(gt.snap(),ee("\uD574\uCD08 \uADF8\uBB3C\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694",1.3));break;case"poor":e&&(gt.no(),ee("\uC870\uAC1C\uAC00 \uBAA8\uC790\uB77C\uC694",1.2));break;case"firm":Le.spark(s,a+.1,r,t.hard?5:2,.1,fs,.034,.35,.8);break;case"sun":{let o=[...rt.blocks].sort((h,d)=>h.x-d.x),c=rt;o.forEach((h,d)=>setTimeout(()=>{rt===c&&Le.spark(h.x,Bi(h.x,h.z)+.1,h.z,7,.1,d%3?fs:[3,2.6,1.6],.055,.8,1.1)},26*d)),sh=1.7,i&&(gt.sun(),ee(`\uBCBD\uC774 \uB2E8\uB2E8\uD574\uC84C\uC5B4\uC694!
\uB530\uB73B\uD55C \uD587\uC0B4 \uB355\uBD84\uC774\uC5D0\uC694`,1.8,!0));break}case"ready":e&&t.t<2&&t.h>.12&&(t.t?gh=Math.max(gh,t.h):Ur=Math.max(Ur,t.h),tr(s,a+(t.t?.12:.3),r,`${Math.round(Math.min(t.h,t.t?qu:wi)*20)*5} cm`,"up"));break;case"stuck":i&&(gt.trap(l),bm++||ee(`\uAC8C\uAC00 \uAE4A\uC740 \uB3C4\uB791\uC5D0 \uBE60\uC84C\uC5B4\uC694!
\uBB3C\uC774 \uCC28\uAE30 \uC804\uC5D0 \uB20C\uB7EC \uCAD3\uC544\uC694`,2)),pe.crumbs(s,a+.05,r,8,.8,.8);break;case"crumble":pe.crumbs(s,a+.12,r,18,.8,.8),i&&gt.crumble(l);break;case"gift":e&&(ut("#purse").classList.remove("hop"),ut("#purse").offsetWidth,ut("#purse").classList.add("hop"));break;case"shell":e&&(gt.shell(t.v),Fe(10),tr(s,a+.2,r,"+"+t.v,"sh")),pe.crumbs(s,a+.02,r,7,.9,.5),Le.spark(s,a+.05,r,5,.05,fs,.03);break;case"gem":Le.spark(s,a+.08,r,26,.1,t.v>9?J0:fs,.055,1.1,1.1),pe.crumbs(s,a+.03,r,22,1.3,.8),e&&(gt.gem(t.v),Fe([15,30,25]),tr(s,a+.3,r,"+"+t.v,"sh big"),ee(t.more?`\uC870\uAC1C +${t.v}!
\uB354 \uAE4A\uC740 \uACF3\uC774 \uB610 \uBC18\uC9DD\uC5EC\uC694`:`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,t.more?2:1.4));break;case"tap":pe.crumbs(s,a+.06,r,9,1,.8),Le.spark(s,a+.1,r,4,.05,[2.6,1.8,1],.035,.4,.4),i&&gt.hit(l);break;case"beaten":Le.spark(s,a+.12,r,t.c.k===2?50:10,t.c.k===2?.4:.08,fs,t.c.k===2?.08:.04,.9),i&&(gt.shoo(t.c.k===2),t.c.k===2&&((!At||t.c.foe>=0)&&ee(At?`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC870\uAC1C +8`:`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),ft.shake=.8),(e||t.c.k===2)&&t.v&&tr(s,a+.3,r,"+"+t.v,"sh"));break;case"crab":i&&(gt.crab(l),t.c.k===2&&(ee(At&&t.c.foe>=0?`${At.F[t.c.foe].name}\uC758 \uB300\uC655\uAC8C!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`:`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),Fe([90,60,90]),ft.shake=1)),pe.burst(s,a+.1,r,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let o=n.k;o==="stone"||o==="tetra"?setTimeout(()=>{pe.burst(s,a,r,34,.22,1.2),pe.dust(s,a,r,6,.25,.18,.35),i&&(ft.shake=Math.max(ft.shake,.45))},300):o==="tower"?setTimeout(()=>{pe.dust(s,a+.1,r,8,.28,.18,.34),pe.crumbs(s,a+.4,r,24,.6,.8)},700):(pe.crumbs(s,a+.08,r,20,.9,1),Le.spark(s,a+.15,r,12,.15,fs,.042,.7)),i&&(gt.place(o),e&&(tr(s,a+.5,r,"\u2212"+Te[n.i].c,"pay"),Fe(20)));break}case"grow":Le.spark(s,a+.2,r,30,.22,fs,.055,1.1,1.2),pe.dust(s,a,r,5,.25,.15,.25),i&&(gt.grow(n.lv),e&&(ee(`${Te[n.i].n} ${"\u2605".repeat(n.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),Fe([12,25,12,25,30])));break;case"heal":for(let o of rt.parts)o.hp>0&&(Le.spark(Vt+o.x,o.base+o.H*.35,Lt+o.z,12,o.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),pe.dust(Vt+o.x,o.base+o.H*.5,Lt+o.z,3,.3,.2,.25));i&&(gt.heal(),ee("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let o=0;o<40;o++){let c=Nt()*6.28,h=Nt();Le.spark(Vt+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,Lt+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,o%2?J0:vf,.05,.4,1.3)}i&&(gt.dome(),ee(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
13\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let o=0;o<46;o++){let c=Nt()*6.28,h=Nt(),d=Math.sqrt(1-h*h);pe.add(0,Vt+Math.sin(c)*1.5*d,.25+1.45*h,Lt+Math.cos(c)*1.5*d,Math.sin(c)*d*.7,.3,Math.cos(c)*d*.7,.7,.012,.8)}i&&gt.burst();break;case"ebb":for(let o=0;o<30;o++)Le.spark((Nt()-.5)*7,.08,-3.4+1.6*Nt(),1,.1,Z0,.07,.6,1.5);i&&(gt.ebb(),ee(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
25\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":pe.burst(s,a,r,18,.2,1.1),i&&gt.trap(l);break;case"squirt":{let o=Math.hypot(t.x-n.x,t.z-n.z),c=Bi(n.x,n.z)+.2,h=.22+o*.1;for(let d=0;d<26;d++){let u=.9+.18*Nt();pe.add(0,n.x,c,n.z,(t.x-n.x)/h*u+(Nt()-.5)*.25,3.3*h+(a+.05-c)/h+.2*Nt(),(t.z-n.z)/h*u+(Nt()-.5)*.25,.7,.008+.012*Nt(),.95)}setTimeout(()=>{pe.burst(t.x,a+.05,t.z,14,.06,.9)},h*1e3),i&&gt.squirt(l);break}case"swoop":pe.crumbs(s,a+.05,r,20,1.2,.9),i&&gt.gull(.8,l);break;case"grab":i&&gt.grab(l);break;case"throw":pe.burst(s,a+.1,r,16,.1,1.2),i&&gt.throw_(l);break;case"pearl":Le.spark(s,a+.14,r,7,.04,[2.4,2,2.2],.045,.9,1),e&&(gt.pearl(l),tr(s,a+.35,r,"+"+n.lv,"sh"));break;case"breath":i&&gt.breath(l);break;case"ice":Le.spark(s,a+.2,r,34,.6,vf,.055,.6,1.2),i&&gt.ice(l);break;case"thaw":for(let o=0;o<24;o++){let c=Nt()*6.28,h=.6*Math.sqrt(Nt());pe.add(0,s+Math.sin(c)*h,a+.2,r+Math.cos(c)*h,(Nt()-.5)*.7,.5+.7*Nt(),(Nt()-.5)*.7,.6,.012,.9)}i&&gt.crack(l);break;case"gulp":i&&gt.gulp(l);break;case"spout":Le.spark(s,a+.5,r,10,.1,Z0,.05,1.8,1),i&&gt.spout(l);break;case"snap":pe.burst(s,n.y+.3,r,30,.4,1.4),i&&(gt.snap(),ee("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":i&&!(At&&t.won)&&Pm();break;case"shield":i&&(gt.shield(),ee(`\uAC70\uC6B8\uC870\uAC1C\uAC00 \uC9C0\uCF1C \uC918\uC694
\uB2E4\uC74C \uACF5\uACA9\uC744 \uB3CC\uB824\uBCF4\uB0B4\uC694`,1.7,!0)),Le.spark(Vt,Y0(Vt,Lt-1.35)+.5,Lt-1.4,26,.3,vf,.06,.9,1.1);break;case"mirror":i&&(gt.mirror(),ft.shake=Math.max(ft.shake,.5),Fe([20,40,60])),Le.spark(Vt,Y0(Vt,Lt-1.35)+.55,Lt-1.5,60,.35,[1.6,2.6,3],.075,1.2,1.1);break;case"sits":i&&gt.gull(1,l);break;case"took":if(i){gt.took(),ut("#purse").classList.remove("hop"),ut("#purse").offsetWidth,ut("#purse").classList.add("hop");let o=ut("#purse").getBoundingClientRect();Am(o.left+33,o.top-6,"\u22121","pay")}break;case"chased":i&&(gt.gull(1,l),gt.hit(l),ee(t.v?`\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uB418\uCC3E\uC558\uC5B4\uC694`:"\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!",1.5)),pe.crumbs(s,a+1.1,r,14,.8,.8),Le.spark(s,a+1.1,r,14,.2,fs,.05,.6);break;case"stolen":i&&t.v&&ee(`${At?.F[t.from]?.name??""}\uC5D0\uAC8C
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uBE7C\uC557\uACBC\uC5B4\uC694`,1.6);break;case"dry":i&&ee(`\uBE44\uAC00 \uADF8\uCCE4\uC5B4\uC694
\uBCBD\uC740 \uB2E4\uC2DC \uAD73\uC5B4\uC694`,1.4);break;case"gave":if(i){let o=t.to===rt.me,c=Ho[t.to];Le.spark(c.x,Bi(c.x,c.z)+.3,c.z,14,.12,fs,.05,.9),tr(c.x,Bi(c.x,c.z)+.5,c.z,"+"+t.v,"sh"),o?(gt.shell(2),Fe([10,30,10]),ee(`${js(Hi[t.p],"\uC774","\uAC00")} \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${t.v}`,1.5,!0)):e&&(gt.shell(1),ee(`${Hi[t.to]}\uC5D0\uAC8C \uC870\uAC1C ${t.v}\uAC1C\uB97C \uC92C\uC5B4\uC694`,1.3))}break;case"team":Le.spark(s,a+.25,r,18,.2,[1.4,2.8,1.6],.05,1,.9),i&&(e||rt.p.some(o=>Ds(o.id)&&o.team))&&(gt.team(),tr(s,a+.5,r,"\uD798 \uD569\uCE58\uAE30!","team"));break}}rt.events.length=0}Le.bang=i=>{ie==="play"&&gt.bang(Em(i.x),i.k)};var tr=(i,t,e,n,s="")=>{let[r,a]=sr(i,t,e);Am(r,a,n,s)},Am=(i,t,e,n="")=>{let s=document.createElement("b");s.className="pop "+n,s.textContent=e,s.style.left=i+"px",s.style.top=t+"px",ut("#pops").append(s),setTimeout(()=>s.remove(),1e3)},vh=xo(77);function K0(){if(ie==="lobby"){for(let i of rt.p)if(i.on){let t=_a(rt,i,.8,vh);if(t)for(let e of t)rt.act(e)}}return rt.step()}function wh(i,t){if(At){let n=At.steps(t);for(let s=0;s<n&&rt.step();s++);wM(At.read(rt.events));return}if(fe.on){fe.help();let n=fe.steps(t);for(let s=0;s<n&&K0();s++)fe.stepped();return}Lo+=i*In;let e=0;for(;Lo>=fi&&e++<14;)Lo-=fi,K0();e>=14&&(Lo=0)}var Ae={pc:ut("#pc"),bar:ut("#hpb"),nx:ut("#nx"),nk:ut("#nk"),nh:ut("#nh"),ns:ut("#ns"),dir:ut("#dir"),sh:ut("#shn"),list:ut("#ranks"),ring:ut("#pay"),sun:ut("#sun"),dial:ut("#dial"),next:ut("#next"),undo:ut("#undo"),len:ut("#len"),king:ut("#king")},hM=Array.from({length:9},()=>{let i=document.createElement("i");return i.className="hp",i.style.display="none",i.innerHTML="<u></u>",ut("#hps").append(i),i}),nr=document.createElement("i");nr.className="hp kb";nr.style.display="none";nr.innerHTML="<u></u>";ut("#hps").append(nr);var Q0=0,j0=0,Do=99,Fr=1,si=0,Sn=0,kf=!1,jc=0,yf=0,Tf=0;ut("#dots").innerHTML=Array.from({length:10},(i,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var uM=[...ut("#dots").children],_f=[];function fM(){let i=rt.order,t=rt.people>1;if(Ae.list.hidden=!t,!!t){for(;_f.length<i.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",e.onclick=()=>dM(e.who),Ae.list.append(e),_f.push(e)}_f.forEach((e,n)=>{let s=i[n];e.hidden=!s,s&&(e.who=s.id,e.className=Ds(s.id)?"me":"",e.firstChild.style.background=Tr[s.id],_e(e.children[1],Hi[s.id]),_e(e.children[2],String(Math.round(s.score))))})}}function dM(i){if(!(i===void 0||Ds(i)||!fe.on||rt.done)){if(gt.start(),Rn().shells<wr){gt.no(),ee(`\uC870\uAC1C\uAC00 ${wr-Rn().shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}rt.p[i]?.on&&(Ti({k:"g",p:rt.me,i,x:0,z:0}),Fe(14),Je.set("cs-gift",1))}}var pM={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},tm="M12 21V5M5 12l7-7 7 7";function mM(i){let t=rt,e=Rn(),n=t.t,s=t.W;if(Fr+=(t.hp-Fr)*Math.min(1,i*6),(Q0-=i)<0){Q0=.1;let a=Math.round(Fr*100);_e(Ae.pc,String(a)),Ae.bar.style.transform=`scaleX(${Fr.toFixed(3)})`,Ae.pc.parentNode.className="st"+(Fr<.4?" bad":Fr<.62?" mid":"");let l=s.findIndex(o=>o.hit>n);if(uM.forEach((o,c)=>o.setAttribute("class",l<0||c<l?"did":c===l?"now":"")),fM(),Ae.sun.style.transform=`rotate(${(Ve(n/s[9].hit,0,1)*324).toFixed(1)}deg)`,Ae.dial.classList.toggle("night",n>s[9].hit*.86),At&&(_e(ut("#lvn"),`${At.alive}\uBA85 \uB0A8\uC74C`),$.item>=0&&Te[$.item].tab===5&&Te[$.item].k!=="mirror"&&_e(wf.children[2],mm())),l<0)_e(Ae.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),_e(Ae.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),_e(Ae.nh,""),_e(Ae.ns,""),Ae.dir.setAttribute("d",tm);else{let o=s[l],c=Math.max(0,Math.ceil((o.hit-n)/In));_e(Ae.nx,l>9?"\uC5F0\uC7A5\uC804":`${l+1}\uBC88\uC9F8 \uD30C\uB3C4`),_e(Ae.nk,Yu[o.k]),_e(Ae.nh,Xp[o.k]),_e(Ae.ns,String(c)),Ae.dir.setAttribute("d",pM[o.k]??tm),Ae.next.classList.toggle("soon",c<=5),Ae.next.classList.toggle("king",o.k==="king")}_e(Ae.sh,String(e.shells)),Uo.forEach(({e:o,q:c})=>{c.c&&o.classList.toggle("no",e.shells<c.c)}),Ae.undo.hidden=!e.jobs.length,$.item>=0&&wf.classList.toggle("poor",e.shells<Te[$.item].c),xM(.1)}Ae.ring.style.strokeDasharray=`${(Ve(e.pay/Bc,0,1)*100).toFixed(1)} 100`,t.parts.forEach((a,l)=>{let o=hM[l],c=a.hp>0&&a.hp<.9&&a.hurt>0;if(a.show=Math.max(0,Math.min(1.6,(a.show??0)+(c?i*8:-i))),a.show<=0){o.style.display="none";return}let[h,d]=sr(Vt+a.x,a.base+a.H*(.35+.65*a.hp)+.12,Lt+a.z);o.style.display="",o.style.opacity=Math.min(1,a.show),o.style.transform=`translate(${h.toFixed(1)}px,${d.toFixed(1)}px)`,o.firstChild.style.transform=`scaleX(${a.hp.toFixed(2)})`,o.className="hp"+(a.hp<.4?" bad":"")});let r=t.crabs.find(a=>a.k===2&&a.st<5);if(r){let[a,l]=sr(r.x,Bi(r.x,r.z)+.62,r.z);nr.style.display="",nr.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,nr.firstChild.style.transform=`scaleX(${Ve(r.hp/r.max,0,1).toFixed(3)})`}else nr.style.display="none";if($.L&&$.way>.08||$.ghost){let[a,l]=sr($.x,Bi($.x,$.z)+.1,$.z),o=$.ghost?bh():null;Ae.len.hidden=!1,Ae.len.style.transform=`translate(${Ve(a,84,pn-84).toFixed(0)}px,${Math.max(110,l-($.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`;let c=$.L&&$.tool<2&&!$.mend?gM():null,h=c?.[0]??($.L?`${$.way.toFixed(1)} m`:o?`${Te[$.item].n} ${"\u2605".repeat(o.lv+1)}`:Te[$.item].n),d=c?.[1]??($.L?$.tool===3?e.shells<Er($.L)?`\uC870\uAC1C ${Er($.L)-e.shells}\uAC1C \uBD80\uC871`:`\uC190\uC744 \uB5BC\uBA74 \uBD99\uC5EC\uC694 \xB7 \uC870\uAC1C ${Er($.L)}`:[$.mend?"\uC190\uC744 \uB5BC\uBA74 \uACE0\uCCD0\uC694":"\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][$.tool]:e.shells<Fo()?`\uC870\uAC1C ${Fo()-e.shells}\uAC1C \uBD80\uC871`:uh()?o?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${Fo()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":Te[$.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694");_e(Ae.len.firstChild,h),_e(Ae.len.lastChild,d),Ae.len.classList.toggle("no",$.ghost?!uh():$.tool===3&&e.shells<Er($.L))}else Ae.len.hidden=!0;if(n<0||(fe.on||At)&&t.n===0){let a=Math.ceil(-(At?At.time():fe.on?fe.time():n));a!==Do&&a>0&&a<4&&(Do=a,ut("#cd").hidden=!1,_e(ut("#cd"),String(a)),gt.beep(!1))}else Do<99&&(Do=99,ut("#cd").hidden=!0,gt.beep(!0))}var gM=()=>{let i=$.tool,t=Pf($.L.length>1?fh([...$.L,[$.x,$.z]]):$.L),e=rt.along(t,i);if(e<.17)return null;let n=i?t.reduce((a,[l,o])=>a+rt.depth(l,o),0)/t.length:wi,s=Math.min(n,e+(i?.4:.28)),r=a=>Math.round(a*20)*5;return e>n-.07?[i?"\uAC00\uC7A5 \uAE4A\uC5B4\uC694":"\uAC00\uC7A5 \uB192\uC544\uC694",`${r(Math.min(e,n))} cm`]:[`${i?"\uAE4A\uC774":"\uB192\uC774"} ${r(s)} cm`,i?"\uC190\uC744 \uB5BC\uBA74 \uB354 \uAE4A\uAC8C \uD30C\uC694":"\uC190\uC744 \uB5BC\uBA74 \uB354 \uB192\uC5EC\uC694"]},ba=+(Je.get("cs-high")??0),th=0,Rm=(i,t)=>{if(ba>1||!t||$.id!==null)return"";let e=rt,n=ba?gh>.5:Ur>.45;return!ba&&!n&&!e.blocks.some(s=>Ds(s.p)||e.vs)?"":(th+=i,n||th>11?(ba++,th=0,Je.set("cs-high",ba),""):th<1.5?"":ba?"\u2018\uD30C\uAE30\u2019\uB85C \uAC19\uC740 \uACF3\uC744 \uB610 \uD30C\uBA74 \uB354 \uAE4A\uC5B4\uC838\uC694":"\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 \uB354 \uB192\uC544\uC838\uC694")};function xM(i){if(At)return AM(i);let t=rt,e=Rn(),n=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(Sn+=i,t.crabs.some(a=>a.st===2)&&e.crabs<3){Xe("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(fe.on&&!Je.get("cs-gift")&&t.t>37&&t.t<58){Xe(t.t<47?"\uCE5C\uAD6C\uC640 \uBD99\uC5B4\uC11C \uC313\uC73C\uBA74 \uB354 \uBE68\uB77C\uC694":"\uC21C\uC704\uC5D0\uC11C \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC870\uAC1C\uB97C \uC120\uBB3C\uD574\uC694");return}if(kf){Xe(Rm(i,n&&t.t>4));return}let r=()=>{si++,Sn=0,Tf=$.put??0};if(si===0)Xe($.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||Sn>24)&&r();else if(si===1&&Sn<6)Xe(e.jobs.length||Ur>.45?"":Sn>1?"\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 \uB354 \uB192\uC544\uC838\uC694":"");else if(si===1)Xe(Sn>6.4?$.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":$.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":Pa().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),(($.put??0)>Tf||Sn>32)&&r();else if(si===2)Xe(n&&Sn>1.5?t.shells.length&&Sn>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),Sn>11&&r();else if(si===3)Xe(n&&Sn>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),Sn>12&&r();else if(si===4)Xe(n&&Sn>5?"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),Sn>13&&r();else if(si===5){let a=t.parts.some(l=>l.hp>0&&l.hp<.8);Xe(a?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),a?Sn>7&&(r(),Je.set("cs-ok2",1)):Sn=0}else Xe("")}function vM(i){let t=Fs(),e=t.s,n=ie==="play";if((j0-=i)>0)return;j0=.07;let s=0,r=0,a=0,l=0,o=0;for(let h=60;h<176;h+=5)for(let d=4;d<142;d+=6){let u=h*146+d,m=e.h[u];if(m<.004)continue;let g=.5*(e.v[u]+e.v[u-146]),x=Math.min(m,.2)*Math.abs(g);g>.25?(r+=x,l-=x*(d-72)/72,o+=x):g<-.2&&(a+=x),s+=e.hit[u]}r=Ve(r/9,0,1),a=Ve(a/9,0,1);let c=0;for(let h of t.K){let d=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-d*d))}if(jc+=(Ve(c,0,1)-jc)*.3,ie==="play"&&(gt.sea(jc*.85,r,a,o>0?l/o:0),gt.rain(Math.min(1,t.rain))),yf-=.07,n&&s>.9&&yf<0){yf=.5+.4*Nt();let h=Ve(s/7,.15,1);gt.splash(h,o>0?l/o:0),ft.shake=Math.max(ft.shake,.3+.62*h*(.5+jc))}}function Of(i){gt.start(),Or.fresh(),Wf(!0),um(),!Rf&&!er&&mi<zo&&Cf(Math.min(zo,mi*1.25),Ta),$e=-1,zr=[],rt=At?At.seat.g:new is({sea:En.sea,...i}),ie="play",document.body.className="play"+(At?" vs":fe.on?" team":""),ut("#faces").hidden=!0,kf=!Ri&&!!Je.get("cs-ok2"),Cm(),yM(),Ca(),ft.first=!1}var yM=()=>{ft.first=!0,Uf(0);let i=Ff.clone(),t=Nf.clone();Lf.set(i.x+1.8,i.y*.55,i.z+3.4),Df.set(t.x,t.y+.2,t.z+.8),ft.ease=1};function Cm(){Ur=gh=bm=0,En.fresh(rt),lh.names(Hi),Lo=0,ft.first=!0,ft.end=ft.shake=0,ym(),$.tool=0,$.ghost=!1,$.L=$.sent=null,$.put=Tf=0,$.x=.4,$.z=.1,Aa(0,!0),Do=99,si=Sn=0,Fr=rt.hp,ut("#cd").hidden=!0,ut("#end").hidden=!0,ut("#say").classList.remove("on"),ko=0,wm(),ut("#pops").textContent="";for(let i of Ho){i.lift=void 0;let t=rt.p[i.id];i.x=t.x,i.z=t.z}ut("#lvn").textContent=At?`${At.alive}\uBA85 \uB0A8\uC74C`:`${rt.level}\uB2E8\uACC4`,ih=0,rr()}function Bf(){Hi=yh,Of({seed:Ri?window.SEED??5:Nt()*1e9|0,me:0,humans:1,level:Xn})}function kr(){At?.stop(),At=null,$e=-1,zr=[],De.close(),Hi=yh,rt=new is({sea:En.sea,seed:Ri?3:Nt()*1e9|0,me:-1,humans:3,level:1}),_M(rt),rt.n=Math.round(16.8/fi),ie="lobby",document.body.className="lobby",Cm(),gt.quiet(),ft.shot=-1,Gf(),!fe?.on&&!fe?.net&&Wf(!1);let i=Or.last();ut("#diary").hidden=!i,_e(ut("#diary"),i)}function _M(i){let t=i.s.x,e=(r,a)=>[(r- -4.5)*16+.5,(a+8)*16+.5],n=[];for(let r=0;r<=64;r++){let a=r/64*2-1,l=Math.abs(a);n.push([l>.62?Math.sign(a)*(1.72+.1*Math.sin((l-.62)*6)):a/.62*1.72,l>.62?Lt-1.66+(l-.62)/.38*1.6:Lt-1.86+(a/.62)**4*.2])}for(let r=0;r<3;r++)for(let[a,l]of n){let[o,c]=e(a,l);t.pile(o,c,3.3,.0062,.4),r===2&&t.pat(o,c,3.6,.35)}for(let[r,a,l,o]of ef(n)){let c=i.at(r,a);i.blocks.push({id:i.no++,x:r,z:a,dx:l,dz:o,n:-900,p:0,firm:1,low:0,top:i.s.b[c]-i.s.b0[c]})}i.n=5400;let s=i.p[0];for(let[r,a,l]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95],["net",.62,-.32],["reed",-1.02,-.22]])s.shells=60,i.act({k:"i",p:0,i:ki[r],x:Ai(a),z:Ai(l),a:0});for(let r of i.items)r.n=-900,(r.k==="coral"||r.k==="reed")&&(r.full=.95);n.forEach(([r,a],l)=>{l>4&&l<20&&l%2===0&&i.peb.push({id:i.no++,x:r,z:a,hp:1,n:-900,p:0})});for(let r of i.blocks)r.firm=1;i.held=!0,i.slow();for(let r of i.p)r.on&&(r.shells=9);i.events.length=0}function Pm(){if(At)return EM();let i=rt;rr(),Ia(),ft.end=.001,Xe(""),Ae.len.hidden=!0,document.body.classList.add("over"),i.won?(gt.win(),ee("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),Fe([40,60,40,60,120]),i.level+1>Ls&&i.level<=30&&(Ls=i.level+1,Je.set("cs-best",Ls)),Xn=Math.min(Ls,i.level+1)):(gt.lose(),gt.fall(1),ft.shake=1.4,ee("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),Fe([140,60,200]),Xn=i.level),setTimeout(()=>{rt!==i||ie!=="play"||(ut("#end").hidden=!1,Hf())},3200)}function Hf(){if(At)return RM();let i=rt,t=Rn(),e=i.order,n=i.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;ut("#et").textContent=i.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${i.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,ut("#stars").hidden=!i.won,[...ut("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<i.stars)),ut("#es").textContent=i.won?`${i.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(i.hp*100)}% \uB0A8\uC74C`:`${i.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-i.wave-1||"\uD55C \uAC78\uC74C"}${10-i.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,ut("#list").hidden=!n,ut("#facts").hidden=n,ut("#facts").innerHTML=[Ur>.12?["\uAC00\uC7A5 \uB192\uC740 \uBCBD",`${Math.round(Math.min(Ur,wi)*20)*5} cm`]:["\uC313\uC740 \uBCBD",`${(t.built*13).toFixed(1)} m`],["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`],["\uBB3C\uB9AC\uCE5C \uAC8C",`${t.crabs}\uB9C8\uB9AC`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),n&&ut("#list").replaceChildren(...e.map((c,h)=>{let d=document.createElement("li");Ds(c.id)&&(d.className="me");let u=document.createElement("b"),m=document.createElement("i"),g=document.createElement("span"),x=document.createElement("small"),f=document.createElement("u");return u.textContent=h+1,m.style.background=Tr[c.id],g.textContent=Hi[c.id]+(Ds(c.id)&&fe.on?" (\uB098)":""),x.textContent=s(c),f.textContent=Math.round(c.score)+"\uC810",d.append(u,m,g,x,f),d}));let[r,a,l]=fe.on?fe.words(i.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",i.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],o=ut("#again");_e(ut("#home"),r),_e(o,a),o.disabled=!l}function Im(i){return At?.stop(),Hi=i.names,Xn=i.level,$e=-1,At=D0({sea:En.sea,...i,on:(t,e)=>SM[t]?.(e)}),At.time=i.time,Of({}),De.open(At),De.size(),bM=Lm=0,No=!1,At}function Vf(){gt.start();let i=performance.now()+3600;Im({id:0,seed:Ri?window.SEED??5:Nt()*1e9|0,level:Xn,me:0,names:yh.slice(0,Ri?window.FOES??4:4),humans:1,net:null,time:t=>((t??performance.now())-i)/1e3})}var pi=i=>At.F[i]?.name??"",MM={back:i=>i.a.n>1?`\uC5F0\uC18D \uBC29\uC5B4 ${i.c}\uBC88!
\uD30C\uB3C4 ${i.a.n}\uAC1C\uAC00 ${pi(i.a.t)}\uC5D0\uAC8C`:i.c>1?`\uC5F0\uC18D \uBC29\uC5B4 ${i.c}\uBC88!
\uC13C \uD30C\uB3C4\uAC00 ${pi(i.a.t)}\uC5D0\uAC8C`:`\uC644\uBCBD \uBC29\uC5B4!
\uD30C\uB3C4\uAC00 ${pi(i.a.t)}\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694`,gang:i=>`\uAC8C 5\uB9C8\uB9AC!
\uAC8C \uB5BC\uB97C ${pi(i.a.t)}\uC5D0\uAC8C \uB358\uC838\uC694`,king:i=>`\uB300\uC655\uAC8C\uB97C \uC774\uACBC\uC5B4\uC694!
${pi(i.a.t)}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`,spit:i=>`\uACE0\uB798\uAC00 \uBFDC\uC740 \uD30C\uB3C4\uAC00
${pi(i.a.t)}\uC5D0\uAC8C \uAC00\uC694`,rage:i=>`\uBCF5\uC218\uC758 \uD30C\uB3C4\uAC00
${pi(i.a.t)}\uC5D0\uAC8C \uAC00\uC694`,sent:i=>`${pi(i.a.t)}\uC5D0\uAC8C
${ii[i.a.w].n}!`,mirror:i=>`\uAC70\uC6B8\uC774 \uD295\uACA8 \uB0C8\uC5B4\uC694!
${ii[i.a.w].n}, ${pi(i.a.t)}\uC5D0\uAC8C`},No=!1,bM=0,Lm=0;function wM(i){if(!(ie!=="play"||!At))for(let t of i)t.a.t<0||t.a.t===rt.me||(t.k==="sent"&&(No=!0),De.tell(MM[t.k](t),t.k==="sent"?1.1:1.8),t.k==="back"&&t.c>2&&Fe([15,30,15,30,50]))}var SM={fly(i){De.fly(i);let t=i.f===rt.me,e=i.t===rt.me;t&&i.w!=="loot"&&gt.send(i.w),e&&i.w==="loot"?setTimeout(()=>{gt.shell(3),ee(`\uAC08\uB9E4\uAE30\uAC00 \uD6D4\uCCD0 \uC654\uC5B4\uC694!
\uC870\uAC1C +${i.v}`,1.5,!0)},700):e&&i.w==="gift"&&setTimeout(()=>{gt.shell(3),ee(`${js(pi(i.f),"\uC774","\uAC00")} \uC751\uC6D0 \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${i.v}`,1.6,!0)},700)},warn(i){let t=i.m.w;ie!=="play"||rt.done||(De.warn(i),gt.warn(Ao.has(t)?0:t==="rain"?1:t==="ink"?2:3),Fe(t==="ink"?[40,30,40]:[30,40,30]),t==="ink"?De.tell(`${pi(i.m.f)}\uC758 \uBA39\uBB3C!
\uBB38\uC9C0\uB974\uBA74 \uC9C0\uC6CC\uC838\uC694`,1.6):t==="rain"?De.tell(`${pi(i.m.f)}\uC758 \uC18C\uB098\uAE30!
\uBCBD\uC774 \uBB3C\uB7EC\uC838\uC694`,1.5):t==="thief"?De.tell(`${pi(i.m.f)}\uC758 \uB3C4\uB451 \uAC08\uB9E4\uAE30!
\uB204\uB974\uBA74 \uCAD3\uC544\uC694`,1.7):i.m.back&&De.tell(`\uAC70\uC6B8\uC5D0 \uD295\uACA8
${js(ii[t].n,"\uC774","\uAC00")} \uB418\uB3CC\uC544\uC640\uC694`,1.5))},eta(i){De.eta(i)},emoji(i){ie==="play"&&(De.emoji(i),gt.pop())},away(i){ie==="play"&&!At.over&&!xh&&De.tell(i.away?`${js(i.name,"\uC774","\uAC00")} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694`:`${js(i.name,"\uC774","\uAC00")} \uB3CC\uC544\uC654\uC5B4\uC694`,1.4)},out(i){i.id===rt.me||ie!=="play"||(De.lost(i),gt.fall(.5),At.over||De.tell(i.left?`${js(i.name,"\uC774","\uAC00")} \uB098\uAC14\uC5B4\uC694
${At.alive}\uBA85 \uB0A8\uC558\uC5B4\uC694`:`${i.name}\uC758 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694!
${At.alive}\uBA85 \uB0A8\uC74C`,1.8),$e===i.id&&setTimeout(()=>{At&&$e===i.id&&!At.over&&Dm()},3200))},end(i){if(ie!=="play")return;let t=At,e=i.id===rt.me,n=()=>{At!==t||ie!=="play"||(rr(),De.calm(),Xe(""),Ae.len.hidden=!0,document.body.classList.remove("elf"),ut("#fairy").hidden=!0,document.body.classList.add("over"),$e=e?-1:i.id,Mh()||($e=-1),En.fresh(Fs()),Ia(),ft.end=.001,t.cut?gt.lose():e?(gt.win(),ee("\uC6B0\uC2B9\uD588\uC5B4\uC694!",2.6,!0),Fe([40,60,40,60,120])):(gt.lose(),ee(`${js(i.name,"\uC774","\uAC00")} \uC774\uACBC\uC5B4\uC694!`,2.6,!0)),setTimeout(()=>{At!==t||ie!=="play"||(ut("#end").hidden=!1,Hf())},3e3))};e||t.F.length>2&&rt.t>rt.fell+3?n():setTimeout(n,1900)}};function EM(){let i=At;rr(),De.calm(),Ia(),ft.end=.001,Xe(""),Ae.len.hidden=!0,document.body.classList.add("over"),gt.lose(),gt.fall(1),ft.shake=1.4,Fe([140,60,200]),ee("\uB0B4 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694",2.4,!0),i.F.length>2&&setTimeout(()=>{At!==i||ie!=="play"||i.over||(ft.end=0,document.body.classList.remove("over"),document.body.classList.add("elf"),ut("#fairy").hidden=!1,Dm(),De.tell(`\uD30C\uB3C4 \uC694\uC815\uC774 \uB410\uC5B4\uC694!
\uB2E4\uB978 \uC131\uC744 \uAD6C\uACBD\uD574\uC694`,2.2))},3600)}var Dm=()=>{let i=-1,t=-1;for(let e of At.F)e.alive&&e.hp>t&&e.ghost?.heard>=0&&(t=e.hp,i=e.id);i>=0&&($e=i,En.fresh(Fs()),Ia())};function TM(i){if(ut("#fairy").hidden)return;let e=At.F[$e],n=At.fairy,s=n>=1&&e?.alive;ut("#fb").firstChild.style.transform=`scaleX(${n.toFixed(3)})`,_e(ut("#fyt"),e?`${e.name}\uC758 \uC131`:"\uD30C\uB3C4 \uC694\uC815"),_e(ut("#fys"),n<1?"\uC694\uC815\uC758 \uD798\uC744 \uBAA8\uC73C\uB294 \uC911\uC774\uC5D0\uC694":"\uBC29\uD574\uD560\uAE4C\uC694, \uB3C4\uC640\uC904\uAE4C\uC694?"),ut("#fw").disabled=ut("#fg").disabled=!s}ut("#fw").onclick=()=>{At?.magic("fairy",$e)&&(gt.send("fairy"),Fe(18))};ut("#fg").onclick=()=>{At?.magic("gift",$e)&&(gt.shell(2),Fe(18))};function AM(i){let t=rt,e=Rn(),n=t.t;if(Sn+=i,si===0&&(e.built>.05||e.jobs.length||n>20)&&(si=1),t.thief&&t.thief.st<2)return Xe("\uAC08\uB9E4\uAE30\uB97C \uB20C\uB7EC\uC11C \uCAD3\uC73C\uC138\uC694!");if(t.crabs.some(s=>s.st===2)&&e.crabs<3)return Xe("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");if(Je.get("cs-vs"))return Xe(Rm(i,n>4&&!t.K.some(s=>n>s.t+2&&n<s.t+9)));n<14?Xe(e.built>.05||e.jobs.length?"":"\uC810\uC120\uC744 \uB530\uB77C \uADF8\uC5B4\uC11C \uBCBD\uC744 \uC313\uC73C\uC138\uC694"):n<21?Xe("\uD30C\uB3C4\uB97C \uC644\uBCBD\uD558\uAC8C \uB9C9\uC73C\uBA74 \uC0C1\uB300\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694"):n>33&&!No&&n<95?Xe($.tab===5?$.item<0?"\uBCF4\uB0BC \uACF5\uACA9\uC744 \uACE0\uB974\uC138\uC694":"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBCF4\uB0B4\uC694":e.shells>6?"\u2018\uACF5\uACA9\u2019\uC744 \uB20C\uB7EC \uC0C1\uB300\uB97C \uACF5\uACA9\uD574 \uBCF4\uC138\uC694":""):n>40&&No&&!Je.get("cs-aim")&&(Lm+=i)<9?Xe("\uC0C1\uB300 \uC131\uC744 \uB204\uB974\uBA74 \uADF8 \uC0AC\uB78C\uB9CC \uB178\uB824\uC694"):(Xe(""),n>60&&No&&Je.set("cs-vs",1))}function RM(){let i=At,t=[...i.F].sort((o,c)=>(o.place||99)-(c.place||99)),e=i.F[i.me],n=o=>o>=60?`${Math.floor(o/60)}\uBD84 ${o%60|0}\uCD08`:`${o|0}\uCD08`;ut("#et").textContent=i.cut?"\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694":e.place===1?"\uC6B0\uC2B9\uD588\uC5B4\uC694!":`${e.place}\uB4F1\uC774\uC5D0\uC694`,ut("#stars").hidden=!0,ut("#es").textContent=i.cut?"\uBC29\uC7A5\uACFC \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694. \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uC21C\uC704\uC608\uC694.":`\uB0B4 \uACF5\uACA9 ${e.sent}\uBC88 \xB7 \uBC1B\uC740 \uACF5\uACA9 ${e.got}\uBC88 \xB7 \uAC00\uC7A5 \uAE34 \uC5F0\uC18D \uBC29\uC5B4 ${i.seat.best}\uBC88`,ut("#facts").hidden=!0,ut("#list").hidden=!1,ut("#list").replaceChildren(...t.map(o=>{let c=document.createElement("li");o.id===i.me&&(c.className="me");let h=document.createElement("b"),d=document.createElement("i"),u=document.createElement("span"),m=document.createElement("small"),g=document.createElement("u");return h.textContent=o.place===1?"\u{1F451}":o.place||"-",d.style.background=Tr[o.id],u.textContent=o.name+(o.id===i.me&&fe.on?" (\uB098)":""),m.textContent=`\uACF5\uACA9 ${o.sent}\uBC88`,g.textContent=o.left?"\uB098\uAC10":o.place===1||o.alive?`\uC131 ${Math.round(o.hp*100)}%`:n(o.secs/In),c.append(h,d,u,m,g),c}));let[s,r,a]=fe.on?fe.words(!1):["\uAC8C\uC784 \uACE0\uB974\uAE30","\uD55C \uD310 \uB354",!0],l=ut("#again");_e(ut("#home"),s),_e(l,r),l.disabled=!a}ut("#faces").innerHTML=Jc.map((i,t)=>`<button aria-label="\uD45C\uC815 ${t+1}">${i}</button>`).join("");var em=0;[...ut("#faces").children].forEach((i,t)=>{i.onclick=()=>{let e=performance.now();e<em||(em=e+900,ut("#faces").hidden=!0,At?At.emoji(t):fe.emoji(t))}});ut("#smile").onclick=()=>{gt.start(),gt.tap(),ut("#faces").hidden=!ut("#faces").hidden};var Gf=()=>{Xn=Ve(Xn,1,Ls),ut("#lvt").textContent=`${Xn}\uB2E8\uACC4`,ut("#lvd").disabled=Xn<=1,ut("#lvu").disabled=Xn>=Ls,ut("#lvl").hidden=Ls<2};ut("#lvd").onclick=()=>{Xn--,Gf(),gt.start(),gt.tap()};ut("#lvu").onclick=()=>{Xn++,Gf(),gt.start(),gt.tap()};ut("#go").onclick=Bf;ut("#again").onclick=()=>fe.on?fe.again():At?Vf():Bf();ut("#vs").onclick=Vf;ut("#back").onclick=()=>fe.on?fe.back():kr();ut("#home").onclick=()=>fe.on?fe.home():kr();ut("#eye").onclick=()=>{gt.start(),gt.tap(),zf(ft.mode+1)};ut("#snd").onclick=()=>{gt.start();let i=gt.toggle();ut("#snd").classList.toggle("mute",!i),ut("#snd").setAttribute("aria-label",i?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};ut("#photo").onclick=async()=>{Ra(0);let i=await new Promise(n=>ps.toBlob(n,"image/jpeg",.93));if(!i)return;let t=new File([i],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var fe=A0({game:()=>rt,say:(i,t=2)=>ee(i,t,!0),color:i=>Tr[i],level:()=>Xn,exit:kr,run:()=>{wh(0,performance.now())},enter(i){At?.stop(),At=null,De.close(),Hi=fe.names,Xn=i.level,Of(i)},duel:i=>Im(i),emoji:i=>De.emoji(i),wait(i){xh!==i&&(xh=i,Xe(""))}}),Sa=0,nm=0,im=6,Af=0,sm=[0,0],Or=B0(()=>ie==="play"?rt.t:-1),Io=null,Wf=async i=>{try{if(i)Io??=await navigator.wakeLock?.request("screen"),Io?.addEventListener("release",()=>{Io=null});else{let t=Io;Io=null,await t?.release()}}catch{}};document.addEventListener("visibilitychange",()=>{document.hidden?(Af=performance.now(),gt.quiet(),rr()):(ie==="play"&&(Or.note("H",((performance.now()-Af)/1e3).toFixed(0)+"s"),Wf(!0)),Sa=performance.now())});setInterval(()=>{if(document.hidden&&(fe.on||At))try{wh(0,performance.now()),rt.events=rt.events.filter(i=>i.k==="over"||i.k==="part"),Tm(),At?At.pump():fe.pump()}catch(i){Ea(i,"hidden")}},250);function Ea(i,t){Or.note("E",`${t} ${i?.message??i} ${String(i?.stack??"").match(/game\.js[^:]*:(\d+:\d+)/)?.[1]??""}`),console.warn(t,i),rt&&(rt.events.length=0)}var Oo=0;ps.addEventListener("webglcontextlost",i=>{i.preventDefault(),Oo=performance.now(),Or.note("G"),ut("#dark").hidden=!1,ut("#anew").hidden=!0,setTimeout(()=>{Oo&&(ut("#anew").hidden=!1)},7e3)});ps.addEventListener("webglcontextrestored",()=>{Or.note("g",((performance.now()-Oo)/1e3).toFixed(1)+"s"),setTimeout(()=>{Oo=0,ut("#dark").hidden=!0;try{Ca(!0),Fm(),ds.old=!0}catch(i){Ea(i,"again")}},60)});ut("#anew").onclick=()=>location.reload();var rh=(i,t)=>{if(Mf+=i,wh(i,t),Tm(),At&&(At.pump(),zr=De.frame(i),ft.end>0&&(zr=[]),TM(i)),ie==="play")if(vM(i),ft.end)gt.work(0,!1,i),!ut("#end").hidden&&fe.on&&(nm-=i)<0&&(nm=.6,Hf());else{mM(i);let e=Rn();gt.work(e.t,e.act,i),(im-=i)<0&&(im=14+18*Nt(),gt.gull(.4+.4*Nt(),Nt()*1.6-.8))}else(rt.done&&rt.t>(rt.won?rt.end+6:rt.fell+5)||ie==="lobby"&&rt.t>190)&&kr()},CM=10.5;function qf(i){if(requestAnimationFrame(qf),i>Sa&&i-Sa<CM)return;let t=(i-Sa)/1e3;Sa=i;let e=t>0&&t<.5?Math.min(t,.05):.016,n=performance.now();ie==="play"&&t>1.2&&n-Af>t*1e3+1500&&Or.note("L",`${t.toFixed(1)}s ${sm.join("+")} q${mi.toFixed(1)}`);try{rh(e,i)}catch(r){Ea(r,"flow")}let s=performance.now();if(!Oo)try{Ra(e)}catch(r){Ea(r,"draw")}if(!At)try{fe.pump()}catch(r){Ea(r,"pump")}sm=[Math.round(s-n),Math.round(performance.now()-s)],PM(t)}var wa=0,eh=.016,er=null,Rf=!1,Cf=(i,t)=>{mi=i,t!==Ta&&ds.setFine(Ta=t),Ca(),wa=0};function PM(i){if(!(Rf||i>1)){if(eh+=(i-eh)*.05,er){if(++er.n<60)return;eh>er.pace*.94&&(Cf(er.pr,er.fine),Rf=!0),er=null,wa=0;return}if(wa=i>.0225?wa+1:Math.max(0,wa-.6),wa>45&&mi>.7){er={pr:mi,fine:Ta,pace:eh,n:0};let t=Math.max(.7,mi*.78);Cf(t,Math.min(Ta,t<.95?2:t<zo*.8?3:4))}}}function Fm(){let i=[];for(let t of[En.scene,ds.quick,ds.tops])t?.traverse(e=>{let n=e.geometry;if(!n)return;let s=e.visible,r=e.frustumCulled,a=n.isInstancedBufferGeometry?n.instanceCount:-1;i.push(()=>{e.visible=s,e.frustumCulled=r,a>=0&&(n.instanceCount=a)}),e.visible=!0,e.frustumCulled=!1,a===0&&(n.instanceCount=1)});ds.old=!0,ds.update(),oh.draw(En.scene,tn,{sun:ms(),focus:[1,9,1,1]}),i.forEach(t=>t()),ds.old=!0,oh.first=!0}var De=F0({S:En,css:Tr,icon:Bo,say:ee,sound:gt,buzz:Fe,castle:()=>[pn/2+pn*(pn<Fn?0:-.1),Fn*.46],face:i=>{if(At||ft.end){let e=ut("#smile").getBoundingClientRect();return[e.left+76,e.top+21]}let t=Ho[i];return sr(t.x,Bi(t.x,t.z)+1.15,t.z)},day:()=>mh,page:()=>({W:pn,H:Fn}),hide:[lh.mesh],watch:i=>{$e!==i&&($e=i===rt.me?-1:i,En.fresh(Fs()),Ia())},watched:()=>$e});kr();Ca();var rm=0;addEventListener("resize",()=>{clearTimeout(rm),rm=setTimeout(()=>{innerWidth===pn&&innerHeight===Fn||(Ca(),De.size())},160)});!Ri&&ah.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([En.scene,ds.quick,ds.tops].map(i=>ah.compileAsync(i,tn))),new Promise(i=>setTimeout(i,12e3))]).catch(()=>{});Ra(0);Fm();Ra(0);ut("#load").classList.add("off");var IM=(i=.7)=>{let t=Rn();if(ie!=="play"||!t?.on||ft.end)return;let e=_a(rt,t,i,vh)??(At?N0(rt,At.seat,i,vh):null);e&&Ti(e)};Y_&&(window.T={auto:IM,alone:Vf,arena:De,get duel(){return At},get watch(){return $e},set watch(i){$e=i},get cards(){return zr},get day(){return mh},S:En,U:Et,MP:fe,Game:is,SHOP:Te,KIND_OF:ki,hand:$,view:ft,look:zf,sound:gt,tab:Aa,tool:Sf,take:pm,order:Ti,HUES:di,say:ee,tip:Xe,get game(){return rt},get page(){return ie},get names(){return Hi},get fine(){return Ta},get pr(){return mi},set pr(i){mi=i,Ca()},get level(){return Xn},set level(i){Xn=i,Ls=Math.max(Ls,i)},get lesson(){return si},set lesson(i){si=i,Sn=0},start:Bf,lobby:kr,step:wh,flow:rh,draw:Ra,finish:Pm,buy(i,t=0,e=0,n=0){Rn().shells=60,Ti({k:"i",p:rt.me,i:ki[i],x:Ai(t),z:Ai(e),a:n})},line(i,t){Ti(t.map(([e,n],s)=>({k:"l",p:rt.me,t:i,f:s===0?0:s===t.length-1?2:1,x:Ai(e),z:Ai(n)})))},spot:sr,run(i,t=1/60,e=0){for(let n=0;n<i;n+=t){if(e&&ie==="play"){for(let s of rt.p)if(s.on&&(!fe.on||Ds(s.id))){let r=_a(rt,s,e,vh);r&&Ti(r)}}rh(t,performance.now()),Uf(t),Mm(t),pe.sea(rt,t),pe.update(rt,t)}},shot(i=1/60){rh(i,performance.now()),Ra(i)},frame:qf});Ri||requestAnimationFrame(i=>{Sa=i,requestAnimationFrame(qf)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
