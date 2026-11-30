(()=>{var qh=0,jl=1,Yh=2;var wr=1,Jh=2,Ms=3,hi=0,Bt=1,nn=2,Li=0,Ss=1,ui=2,Ql=3,ec=4,$h=5;var Ni=100,Zh=101,Kh=102,jh=103,Qh=104,eu=200,tu=201,nu=202,iu=203,tc=204,nc=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,Ta=0,wa=1,Aa=2,is=3,Ra=4,Ca=5,Pa=6,Ia=7,ic=0,fu=1,pu=2,Rn=0,sc=1,rc=2,ac=3,Ar=4,oc=5,lc=6,cc=7;var hc=300,Di=301,bs=302,ho=303,uo=304,La=1e3,Mn=1001,Na=1002,Nt=1003,mu=1004;var Rr=1005;var $t=1006,fo=1007;var qn=1008;var Zt=1009,uc=1010,dc=1011,Es=1012,po=1013,gn=1014,ln=1015,_n=1016,mo=1017,go=1018,Fi=1020,fc=35902,pc=35899,mc=1021,gc=1022,xn=1023,Gn=1026,Yn=1027,_o=1028,xo=1029,di=1030,vo=1031;var yo=1033,Cr=33776,Pr=33777,Ir=33778,Lr=33779,Mo=35840,So=35841,bo=35842,Eo=35843,To=36196,wo=37492,Ao=37496,Ro=37488,Co=37489,Nr=37490,Po=37491,Io=37808,Lo=37809,No=37810,Do=37811,Fo=37812,Uo=37813,Oo=37814,Bo=37815,zo=37816,Ho=37817,Go=37818,ko=37819,Vo=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,Jo=36283,$o=36284,Dr=36285,Zo=36286;var Vs=2300,Da=2301,Ma=2302,Hl=2303,Gl=2400,kl=2401,Vl=2402;var gu=3200;var Ko=0,_u=1,Jn="",Lt="srgb",Ws="srgb-linear",Xs="linear",dt="srgb";var Sa=7680;var xu=519,vu=512,yu=513,Mu=514,_c=515,Su=516,bu=517,xc=518,vc=519,yc=35044;var Mc="300 es",rn=2e3,ss=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=rs("canvas");return i.style.display="block",i}var ih={},as=null;function qs(...i){let e="THREE."+i.shift();as?as("log",e,...i):console.log(e,...i)}function Tu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Tu(i);let e="THREE."+i.shift();if(as)as("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Tu(i);let e="THREE."+i.shift();if(as)as("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hs(...i){let e=i.join(" ");e in ih||(ih[e]=!0,Ye(...i))}function wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Au={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[is]:Ca,[wa]:wa,[Pa]:Aa,[Ia]:Ia,[Ca]:is},bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ba=Math.PI/180,Fa=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Nd(i,e){return(i%e+e)%e}function fl(i,e,t){return(1-t)*i+t*e}function Ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,e){if(e.constructor===Float32Array)return i;let t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pu(i,e){if(e.constructor===Float32Array)return i;let t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ac=class Ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;var ge=Ac,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*M;p<0&&(h=-h,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+M*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+M*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rc=class Rc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;var L=Rc,pl=new L,sh=new an,Cc=class Cc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],E=s[4],y=s[7],A=s[2],T=s[5],_=s[8];return r[0]=a*M+o*v+c*A,r[3]=a*p+o*E+c*T,r[6]=a*m+o*y+c*_,r[1]=l*M+u*v+d*A,r[4]=l*p+u*E+d*T,r[7]=l*m+u*y+d*_,r[2]=h*M+f*v+g*A,r[5]=h*p+f*E+g*T,r[8]=h*m+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=d*M,e[1]=(s*l-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;var Ze=Cc,ml=new Ze,rh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:e,whitePoint:n,transfer:Xs,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ot=Dd();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oi===void 0&&(Oi=rs("canvas")),Oi.width=e.width,Oi.height=e.height;let s=Oi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fd=0,os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Ud=0,_l=new L,Vt=class i extends bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=$t,a=qn,o=xn,c=Zt,l=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=fi(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=hc;Vt.DEFAULT_ANISOTROPY=1;var Pc=class Pc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],M=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(f+1)/2,A=(m+1)/2,T=(u+h)/4,_=(d+M)/4,b=(g+p)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-M)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;var vt=Pc,Oa=class extends bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var co=class co{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,M,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,M=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-M*l,t[9]=-o*c,t[2]=M-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,M=l*d;t[0]=h+M*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,M=l*d;t[0]=h-M*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,M=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+M,t[1]=c*d,t[5]=M*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*u,t[4]=M-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-M*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+M,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),jn.crossVectors(n,Kt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),jn.crossVectors(n,Kt)),jn.normalize(),kr.crossVectors(Kt,jn),s[0]=jn.x,s[4]=kr.x,s[8]=Kt.x,s[1]=jn.y,s[5]=kr.y,s[9]=Kt.y,s[2]=jn.z,s[6]=kr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],E=n[7],y=n[11],A=n[15],T=s[0],_=s[4],b=s[8],D=s[12],P=s[1],O=s[5],H=s[9],Y=s[13],N=s[2],q=s[6],ee=s[10],J=s[14],me=s[3],Z=s[7],le=s[11],fe=s[15];return r[0]=a*T+o*P+c*N+l*me,r[4]=a*_+o*O+c*q+l*Z,r[8]=a*b+o*H+c*ee+l*le,r[12]=a*D+o*Y+c*J+l*fe,r[1]=u*T+d*P+h*N+f*me,r[5]=u*_+d*O+h*q+f*Z,r[9]=u*b+d*H+h*ee+f*le,r[13]=u*D+d*Y+h*J+f*fe,r[2]=g*T+M*P+p*N+m*me,r[6]=g*_+M*O+p*q+m*Z,r[10]=g*b+M*H+p*ee+m*le,r[14]=g*D+M*Y+p*J+m*fe,r[3]=v*T+E*P+y*N+A*me,r[7]=v*_+E*O+y*q+A*Z,r[11]=v*b+E*H+y*ee+A*le,r[15]=v*D+E*Y+y*J+A*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],M=e[7],p=e[11],m=e[15],v=c*f-l*h,E=o*f-l*d,y=o*h-c*d,A=a*f-l*u,T=a*h-c*u,_=a*d-o*u;return t*(M*v-p*E+m*y)-n*(g*v-p*A+m*T)+s*(g*E-M*A+m*_)-r*(g*y-M*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],M=e[13],p=e[14],m=e[15],v=t*o-n*a,E=t*c-s*a,y=t*l-r*a,A=n*c-s*o,T=n*l-r*o,_=s*l-r*c,b=u*M-d*g,D=u*p-h*g,P=u*m-f*g,O=d*p-h*M,H=d*m-f*M,Y=h*m-f*p,N=v*Y-E*H+y*O+A*P-T*D+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return e[0]=(o*Y-c*H+l*O)*q,e[1]=(s*H-n*Y-r*O)*q,e[2]=(M*_-p*T+m*A)*q,e[3]=(h*T-d*_-f*A)*q,e[4]=(c*P-a*Y-l*D)*q,e[5]=(t*Y-s*P+r*D)*q,e[6]=(p*y-g*_-m*E)*q,e[7]=(u*_-h*y+f*E)*q,e[8]=(a*H-o*P+l*b)*q,e[9]=(n*P-t*H-r*b)*q,e[10]=(g*T-M*y+m*v)*q,e[11]=(d*y-u*T-f*v)*q,e[12]=(o*D-a*O-c*b)*q,e[13]=(t*O-n*D+s*b)*q,e[14]=(M*E-g*A-p*v)*q,e[15]=(u*A-d*E+h*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,M=a*u,p=a*d,m=o*d,v=c*l,E=c*u,y=c*d,A=n.x,T=n.y,_=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+y)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(h+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+E)*_,s[9]=(p-v)*_,s[10]=(1-(h+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),c=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let l=1/a,u=1/o,d=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=rn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ss)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=rn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===rn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===ss)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};co.prototype.isMatrix4=!0;var lt=co,Bi=new L,hn=new lt,Od=new L(0,0,0),Bd=new L(1,1,1),jn=new L,kr=new L,Kt=new L,oh=new lt,lh=new an,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zd=0,ch=new L,zi=new an,Fn=new lt,Vr=new L,Cs=new L,Hd=new L,Gd=new an,hh=new L(1,0,0),uh=new L(0,1,0),dh=new L(0,0,1),fh={type:"added"},kd={type:"removed"},Hi={type:"childadded",child:null},xl={type:"childremoved",child:null},wt=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new pn,n=new an,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ze}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Cs,Vr,this.up):Fn.lookAt(Vr,Cs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new L(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),m=this._getHandJoint(l,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Nd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vl(a,r,e+1/3),this.g=vl(a,r,e),this.b=vl(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ot.workingToColorSpace(kt.copy(this),e),Math.round(st(kt.r*255,0,255))*65536+Math.round(st(kt.g*255,0,255))*256+Math.round(st(kt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Lt){ot.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Wr);let n=fl(Qn.h,Wr.h,t),s=fl(Qn.s,Wr.s,t),r=fl(Qn.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Je;Je.NAMES=Iu;var Js=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $s=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new L,Un=new L,yl=new L,On=new L,Gi=new L,ki=new L,ph=new L,Ml=new L,Sl=new L,bl=new L,El=new vt,Tl=new vt,wl=new vt,yn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Un.subVectors(n,t),yl.subVectors(e,t);let a=un.dot(un),o=un.dot(Un),c=un.dot(yl),l=Un.dot(Un),u=Un.dot(yl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(a,On.y),c.addScaledVector(o,On.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return El.setScalar(0),Tl.setScalar(0),wl.setScalar(0),El.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(wl,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Un.subVectors(e,t),un.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),un.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),ki.subVectors(r,n),Ml.subVectors(e,n);let c=Gi.dot(Ml),l=ki.dot(Ml);if(c<=0&&l<=0)return t.copy(n);Sl.subVectors(e,s);let u=Gi.dot(Sl),d=ki.dot(Sl);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Gi,a);bl.subVectors(e,r);let f=Gi.dot(bl),g=ki.dot(bl);if(g>=0&&f<=g)return t.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ki,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return ph.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(ph,o);let m=1/(p+M+h);return a=M*m,o=h*m,t.copy(n).addScaledVector(Gi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),qr.subVectors(this.max,Ps),Vi.subVectors(e.a,Ps),Wi.subVectors(e.b,Ps),Xi.subVectors(e.c,Ps),ei.subVectors(Wi,Vi),ti.subVectors(Xi,Wi),yi.subVectors(Vi,Xi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-yi.z,yi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,yi.z,0,-yi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-yi.y,yi.x,0];return!Al(t,Vi,Wi,Xi,qr)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Vi,Wi,Xi,qr))?!1:(Yr.crossVectors(ei,ti),t=[Yr.x,Yr.y,Yr.z],Al(t,Vi,Wi,Xi,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,Xr=new En,Vi=new L,Wi=new L,Xi=new L,ei=new L,ti=new L,yi=new L,Ps=new L,qr=new L,Yr=new L,Mi=new L;function Al(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Tt=new L,Jr=new ge,Wd=0,Jt=class extends bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}};var Zs=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xd=new En,Is=new L,Rl=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Rl)),this.expandByPoint(Is.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qd=0,sn=new lt,Cl=new wt,qi=new L,jt=new En,Ls=new En,It=new L,yt=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Ks:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(jt.min,Ls.min),jt.expandByPoint(It),It.addVectors(jt.max,Ls.max),jt.expandByPoint(It)):(jt.expandByPoint(Ls.min),jt.expandByPoint(Ls.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)It.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(e,l),It.add(qi)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,c[D]=new L;let u=new L,d=new L,h=new L,f=new ge,g=new ge,M=new ge,p=new L,m=new L;function v(D,P,O){l[D]=l[P]=l[O]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,O),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,P),M.fromBufferAttribute(r,O),d.sub(u),h.sub(u),g.sub(f),M.sub(f);let H=1/(g.x*M.y-M.x*g.y);isFinite(H)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(H),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(H),o[D].add(p),o[P].add(p),o[O].add(p),c[D].add(m),c[P].add(m),c[O].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,P=E.length;D<P;++D){let O=E[D],H=O.start,Y=O.count;for(let N=H,q=H+Y;N<q;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new L,A=new L,T=new L,_=new L;function b(D){T.fromBufferAttribute(s,D),_.copy(T);let P=o[D];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(_,P);let H=A.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,H)}for(let D=0,P=n.count;D<P;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),M=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new Jt(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qt=new L,js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.data.array)}},Pl=new L,Yd=new L,Jd=new Ze,fn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pl.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$d=0,mn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Ss,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yi,Ns=new L,Ji=new L,$i=new L,Zi=new ge,Ds=new ge,Lu=new lt,$r=new L,Fs=new L,Zr=new L,gh=new ge,Il=new ge,_h=new ge,hs=class extends wt{constructor(e=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(t,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new js(n,3,0,!1)),Yi.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Yi,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-$i.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Kr($r.set(-.5,-.5,0),$i,a,Ji,s,r),Kr(Fs.set(.5,-.5,0),$i,a,Ji,s,r),Kr(Zr.set(.5,.5,0),$i,a,Ji,s,r),gh.set(0,0),Il.set(1,0),_h.set(1,1);let o=e.ray.intersectTriangle($r,Fs,Zr,!1,Ns);if(o===null&&(Kr(Fs.set(-.5,.5,0),$i,a,Ji,s,r),Il.set(0,1),o=e.ray.intersectTriangle($r,Zr,Fs,!1,Ns),o===null))return;let c=e.ray.origin.distanceTo(Ns);c<e.near||c>e.far||t.push({distance:c,point:Ns.clone(),uv:yn.getInterpolation(Ns,$r,Fs,Zr,gh,Il,_h,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Kr(i,e,t,n,s,r){Zi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*Zi.x-s*Zi.y,Ds.y=s*Zi.x+r*Zi.y):Ds.copy(Zi),i.copy(e),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(Lu)}var zn=new L,Ll=new L,jr=new L,Qr=new L,Ti=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Qr.dot(this.direction),c=-Qr.dot(jr),l=Qr.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let M=1/u;d*=M,h*=M,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ll).addScaledVector(jr,h),f}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(c),A=Math.abs(l),T=Math.abs(u),_,b,D,P,O,H,Y,N,q,ee,J,me;if(y>=A&&y>=T?(D=c,H=d,q=g,me=m,c>=0?(_=l,b=u,P=h,O=f,Y=M,N=p,ee=v,J=E):(_=u,b=l,P=f,O=h,Y=p,N=M,ee=E,J=v)):A>=T?(D=l,H=h,q=M,me=v,l>=0?(_=u,b=c,P=f,O=d,Y=p,N=g,ee=E,J=m):(_=c,b=u,P=d,O=f,Y=g,N=p,ee=m,J=E)):(D=u,H=f,q=p,me=E,u>=0?(_=c,b=l,P=d,O=h,Y=g,N=M,ee=m,J=v):(_=l,b=c,P=h,O=d,Y=M,N=g,ee=v,J=m)),D===0)return null;let Z=_/D,le=b/D,fe=1/D,De=P-Z*H,Ve=O-le*H,te=Y-Z*q,Ae=N-le*q,Fe=ee-Z*me,Be=J-le*me,Re=Fe*Ae-Be*te,We=De*Be-Ve*Fe,ht=te*Ve-Ae*De;if(s){if(Re<0||We<0||ht<0)return null}else if((Re<0||We<0||ht<0)&&(Re>0||We>0||ht>0))return null;let Xe=Re+We+ht;if(Xe===0)return null;let je=fe*(Re*H+We*q+ht*me);return(Xe>0?je<0:je>0)?null:this.at(je/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xh=new lt,Si=new Ti,ea=new Tn,vh=new L,ta=new L,na=new L,ia=new L,Nl=new L,sa=new L,yh=new L,ra=new L,Ue=class extends wt{constructor(e=new yt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Nl.fromBufferAttribute(d,e),a?sa.addScaledVector(Nl,u):sa.addScaledVector(Nl.sub(t),u))}t.add(sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(ea.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ea,vh)===null||Si.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Si.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let T=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=aa(this,m,e,n,l,u,d,T,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);s=aa(this,a,e,n,l,u,d,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let T=y,_=y+1,b=y+2;s=aa(this,m,e,n,l,u,d,T,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=p,E=p+1,y=p+2;s=aa(this,a,e,n,l,u,d,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Zd(i,e,t,n,s,r,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===hi,o),c===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ra);return l<t.near||l>t.far?null:{distance:l,point:ra.clone(),object:i}}function aa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ta),i.getVertexPosition(c,na),i.getVertexPosition(l,ia);let u=Zd(i,e,t,n,ta,na,ia,yh);if(u){let d=new L;yn.getBarycoord(yh,ta,na,ia,d),s&&(u.uv=yn.getInterpolatedAttribute(s,o,c,l,d,new ge)),r&&(u.uv1=yn.getInterpolatedAttribute(r,o,c,l,d,new ge)),a&&(u.normal=yn.getInterpolatedAttribute(a,o,c,l,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new L,materialIndex:0};yn.getNormal(ta,na,ia,h.normal),u.face=h,u.barycoord=d}return u}var Qs=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Nt,u=Nt,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new lt,Mh=new lt,oa=[],Sh=new En,Kd=new lt,Us=new Ue,Os=new Tn,tr=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Sh.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Os.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Mh.multiplyMatrices(n,Ki),Us.matrixWorld=Mh,Us.raycast(e,oa);for(let a=0,o=oa.length;a<o;a++){let c=oa[a];c.instanceId=r,c.object=this,t.push(c)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,_o,ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bi=new Tn,jd=new ge(.5,.5),la=new L,ii=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],M=r[9],p=r[10],m=r[11],v=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,m-g,A-v).normalize(),s[1].setComponents(l+a,f+u,m+g,A+v).normalize(),s[2].setComponents(l+o,f+d,m+M,A+E).normalize(),s[3].setComponents(l-o,f-d,m-M,A-E).normalize(),n)s[4].setComponents(c,h,p,y).normalize(),s[5].setComponents(l-c,f-h,m-p,A-y).normalize();else if(s[4].setComponents(l-c,f-h,m-p,A-y).normalize(),t===rn)s[5].setComponents(l+c,f+h,m+p,A+y).normalize();else if(t===ss)s[5].setComponents(c,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=jd.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bh=new lt,Ha=class i{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wi=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new L,ka=new L,Eh=new lt,Bs=new Ti,ca=new Tn,Dl=new L,Th=new L,Va=class extends wt{constructor(e=new yt,t=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(ka);e.setAttribute("lineDistance",new tt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Eh.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(Eh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=f,p=g-1;M<p;M+=l){let m=u.getX(M),v=u.getX(M+1),E=ha(this,e,Bs,c,m,v,M);E&&t.push(E)}if(this.isLineLoop){let M=u.getX(g-1),p=u.getX(f),m=ha(this,e,Bs,c,M,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,p=g-1;M<p;M+=l){let m=ha(this,e,Bs,c,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=ha(this,e,Bs,c,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ha(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),ka.fromBufferAttribute(o,r),t.distanceSqToSegment(Ga,ka,Dl,Th)>n)return;Dl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:Th.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wh=new L,Ah=new L,us=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wh.fromBufferAttribute(t,s),Ah.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wh.distanceTo(Ah);e.setAttribute("lineDistance",new tt(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ai=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rh=new lt,Wl=new Ti,ua=new Tn,da=new L,ds=class extends wt{constructor(e=new yt,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Rh.copy(s).invert(),Wl.copy(e.ray).applyMatrix4(Rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,M=f;g<M;g++){let p=l.getX(g);da.fromBufferAttribute(d,p),Ch(da,p,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,M=f;g<M;g++)da.fromBufferAttribute(d,g),Ch(da,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(i,e,t,n,s,r,a){let o=Wl.distanceSqToPoint(i);if(o<t){let c=new L;Wl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var nr=class extends Vt{constructor(e=[],t=Di,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends Vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Vt{constructor(e,t,n=gn,s,r,a,o=Nt,c=Nt,l,u=Gn,d=1){if(u!==Gn&&u!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends kn{constructor(e,t=gn,n=Di,s,r,a=Nt,o=Nt,c,l=Gn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function g(M,p,m,v,E,y,A,T,_,b,D){let P=y/_,O=A/b,H=y/2,Y=A/2,N=T/2,q=_+1,ee=b+1,J=0,me=0,Z=new L;for(let le=0;le<ee;le++){let fe=le*O-Y;for(let De=0;De<q;De++){let Ve=De*P-H;Z[M]=Ve*v,Z[p]=fe*E,Z[m]=N,l.push(Z.x,Z.y,Z.z),Z[M]=0,Z[p]=0,Z[m]=T>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(De/_),d.push(1-le/b),J+=1}}for(let le=0;le<b;le++)for(let fe=0;fe<_;fe++){let De=h+fe+q*le,Ve=h+fe+q*(le+1),te=h+(fe+1)+q*(le+1),Ae=h+(fe+1)+q*le;c.push(De,Ve,Ae),c.push(Ve,te,Ae),me+=6}o.addGroup(f,me,D),f+=me,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rr=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,M=[],p=n/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function v(){let y=new L,A=new L,T=0,_=(t-e)/n;for(let b=0;b<=r;b++){let D=[],P=b/r,O=P*(t-e)+e;for(let H=0;H<=s;H++){let Y=H/s,N=Y*c+o,q=Math.sin(N),ee=Math.cos(N);A.x=O*q,A.y=-P*n+p,A.z=O*ee,d.push(A.x,A.y,A.z),y.set(q,_,ee).normalize(),h.push(y.x,y.y,y.z),f.push(Y,1-P),D.push(g++)}M.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let P=M[D][b],O=M[D+1][b],H=M[D+1][b+1],Y=M[D][b+1];(e>0||D!==0)&&(u.push(P,O,Y),T+=3),(t>0||D!==r-1)&&(u.push(O,H,Y),T+=3)}l.addGroup(m,T,0),m+=T}function E(y){let A=g,T=new ge,_=new L,b=0,D=y===!0?e:t,P=y===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),g++;let O=g;for(let H=0;H<=s;H++){let N=H/s*c+o,q=Math.cos(N),ee=Math.sin(N);_.x=D*ee,_.y=p*P,_.z=D*q,d.push(_.x,_.y,_.z),h.push(0,P,0),T.x=q*.5+.5,T.y=ee*.5*P+.5,f.push(T.x,T.y),g++}for(let H=0;H<s;H++){let Y=A+H,N=O+H;y===!0?u.push(N,N+1,Y):u.push(N+1,N,Y),b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vn=class i extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ar=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new L,y=new L,A=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],y),f(t[T+2],A),c(E,y,A,v)}function c(v,E,y,A){let T=A+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let D=v.clone().lerp(y,b/T),P=E.clone().lerp(y,b/T),O=T-b;for(let H=0;H<=O;H++)H===0&&b===T?_[b][H]=D:_[b][H]=D.clone().lerp(P,H/O)}for(let b=0;b<T;b++)for(let D=0;D<2*(T-b)-1;D++){let P=Math.floor(D/2);D%2===0?(h(_[b][P+1]),h(_[b+1][P]),h(_[b][P])):(h(_[b][P+1]),h(_[b+1][P+1]),h(_[b+1][P]))}}function l(v){let E=new L;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){let v=new L;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(y,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let E=a[v+0],y=a[v+2],A=a[v+4],T=Math.max(E,y,A),_=Math.min(E,y,A);T>.9&&_<.1&&(E<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){let v=new L,E=new L,y=new L,A=new L,T=new ge,_=new ge,b=new ge;for(let D=0,P=0;D<r.length;D+=9,P+=6){v.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),T.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),A.copy(v).add(E).add(y).divideScalar(3);let O=p(A);M(T,P+0,v,O),M(_,P+2,E,O),M(b,P+4,y,O)}}function M(v,E,y,A){A<0&&v.x===1&&(a[E]=v.x-1),y.x===0&&y.z===0&&(a[E]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},fs=class i extends ar{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fa=new L,pa=new L,Fl=new L,ma=new yn,or=class extends yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ba*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:M,b:p,c:m}=ma;if(M.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),ma.getNormal(Fl),d[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let E=(v+1)%3,y=d[v],A=d[E],T=ma[u[v]],_=ma[u[E]],b=`${y}_${A}`,D=`${A}_${y}`,P=h.get(D);P?(Fl.dot(P.normal)<=r&&(f.push(T.x,T.y,T.z),f.push(_.x,_.y,_.z)),h.set(D,null)):h.has(b)||h.set(b,{index0:l[v],index1:l[E],normal:Fl.clone()})}}for(let g of h.values())if(g){let{index0:M,index1:p}=g;fa.fromBufferAttribute(o,M),pa.fromBufferAttribute(o,p),f.push(fa.x,fa.y,fa.z),f.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new tt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ge:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ps=class extends en{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends ps{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ph=new L,Ih=new L,Ul=new Sc,Ol=new Sc,Bl=new Sc,Ci=class extends en{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),l=Ih);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Ul.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,M,p),Ol.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,M,p),Bl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,M,p)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Ol.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Bl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ul.calc(c),Ol.calc(c),Bl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Qd(i,e){let t=1-i;return t*t*e}function ef(i,e){return 2*(1-i)*i*e}function tf(i,e){return i*i*e}function Gs(i,e,t,n){return Qd(i,e)+ef(i,t)+tf(i,n)}function nf(i,e){let t=1-i;return t*t*t*e}function sf(i,e){let t=1-i;return 3*t*t*i*e}function rf(i,e){return 3*(1-i)*i*i*e}function af(i,e){return i*i*i*e}function ks(i,e,t,n,s){return nf(i,e)+sf(i,t)+rf(i,n)+af(i,s)}var lr=class extends en{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ms=class extends en{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y),ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cr=class extends en{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends en{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends en{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},si=class extends en{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y),Gs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Lh(o,c.x,l.x,u.x,d.x),Lh(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Ci,CubicBezierCurve:lr,CubicBezierCurve3:ms,EllipseCurve:ps,LineCurve:cr,LineCurve3:Xa,QuadraticBezierCurve:hr,QuadraticBezierCurve3:si,SplineCurve:ur}),Ya=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dr=class extends Ya{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cr(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new hr(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lr(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ps(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ri=class extends dr{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dr().fromJSON(s))}return this}};function of(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=df(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return fr(r,a,t,o,c,l,0),a}function Nu(i,e,t,n,s){let r;if(s===bf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nh(a/n|0,i[a],i[a+1],r);return r&&gs(r,r.next)&&(mr(r),r=r.next),r}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gs(t,t.next)||St(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_f(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?cf(i,n,s,r):lf(i)){e.push(c.i,i.i,l.i),mr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=hf(Pi(i),e),fr(i,e,t,n,s,r,2)):a===2&&uf(i,e,t,n,s,r):fr(Pi(i),e,t,n,s,r,1);break}}}function lf(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&zs(s,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),M=Math.max(o,c,l),p=Math.max(u,d,h),m=Xl(f,g,e,t,n),v=Xl(M,p,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=v;){if(E.x>=f&&E.x<=M&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&zs(o,u,c,d,l,h,E.x,E.y)&&St(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=M&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&zs(o,u,c,d,l,h,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=M&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&zs(o,u,c,d,l,h,E.x,E.y)&&St(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=M&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&zs(o,u,c,d,l,h,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gs(n,s)&&Fu(n,t,t.next,s)&&pr(n,s)&&pr(s,n)&&(e.push(n.i,t.i,s.i),mr(t),mr(t.next),t=i=s),t=t.next}while(t!==i);return Pi(t)}function uf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yf(a,o)){let c=Uu(a,o);a=Pi(a,a.next),c=Pi(c,c.next),fr(a,e,t,n,s,r,0),fr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function df(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Nu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(vf(l))}s.sort(ff);for(let r=0;r<s.length;r++)t=pf(s[r],t);return t}function ff(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function pf(i,e){let t=mf(i,e);if(!t)return e;let n=Uu(t,i);return Pi(n,n.next),Pi(t,t.next)}function mf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(gs(i,t))return t;do{if(gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Du(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);pr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&gf(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function gf(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function _f(i,e,t,n){let s=i;do s.z===0&&(s.z=Xl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xf(s)}function xf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Xl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function zs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Du(i,e,t,n,s,r,a,o)}function yf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mf(i,e)&&(pr(i,e)&&pr(e,i)&&Sf(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||gs(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gs(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let s=_a(St(i,e,t)),r=_a(St(i,e,n)),a=_a(St(t,n,i)),o=_a(St(t,n,e));return!!(s!==r&&a!==o||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||a===0&&ga(t,i,n)||o===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function Mf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Sf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uu(i,e){let t=ql(i.i,i.x,i.y),n=ql(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=ql(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yl=class{static triangulate(e,t,n=2){return of(e,t,n)}},Sn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dh(e),Fh(n,e);let a=e.length;t.forEach(Dh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Fh(n,t[c]);let o=Yl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Dh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gr=class i extends yt{constructor(e=new ri([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ef,E,y=!1,A,T,_,b;if(m){E=m.getSpacedPoints(u),y=!0,h=!1;let he=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,he),T=new L,_=new L,b=new L}h||(p=0,f=0,g=0,M=0);let D=o.extractPoints(l),P=D.shape,O=D.holes;if(!Sn.isClockWise(P)){P=P.reverse();for(let he=0,I=O.length;he<I;he++){let F=O[he];Sn.isClockWise(F)&&(O[he]=F.reverse())}}function Y(he){let F=10000000000000001e-36,W=he[0];for(let G=1;G<=he.length;G++){let ae=G%he.length,$=he[ae],k=$.x-W.x,re=$.y-W.y,_e=k*k+re*re,R=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(W.x),Math.abs(W.y)),ve=F*R*R;if(_e<=ve){he.splice(ae,1),G--;continue}W=$}}Y(P),O.forEach(Y);let N=O.length,q=P;for(let he=0;he<N;he++){let I=O[he];P=P.concat(I)}function ee(he,I,F){return I||$e("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(I,F)}let J=P.length;function me(he,I,F){let W,G,ae,$=he.x-I.x,k=he.y-I.y,re=F.x-he.x,_e=F.y-he.y,R=$*$+k*k,ve=$*_e-k*re;if(Math.abs(ve)>Number.EPSILON){let ne=Math.sqrt(R),oe=Math.sqrt(re*re+_e*_e),B=I.x-k/ne,ye=I.y+$/ne,pe=F.x-_e/oe,Se=F.y+re/oe,w=((pe-B)*_e-(Se-ye)*re)/($*_e-k*re);W=B+$*w-he.x,G=ye+k*w-he.y;let x=W*W+G*G;if(x<=2)return new ge(W,G);ae=Math.sqrt(x/2)}else{let ne=!1;$>Number.EPSILON?re>Number.EPSILON&&(ne=!0):$<-Number.EPSILON?re<-Number.EPSILON&&(ne=!0):Math.sign(k)===Math.sign(_e)&&(ne=!0),ne?(W=-k,G=$,ae=Math.sqrt(R)):(W=$,G=k,ae=Math.sqrt(R/2))}return new ge(W/ae,G/ae)}let Z=[];for(let he=0,I=q.length,F=I-1,W=he+1;he<I;he++,F++,W++)F===I&&(F=0),W===I&&(W=0),Z[he]=me(q[he],q[F],q[W]);let le=[],fe,De=Z.concat();for(let he=0,I=N;he<I;he++){let F=O[he];fe=[];for(let W=0,G=F.length,ae=G-1,$=W+1;W<G;W++,ae++,$++)ae===G&&(ae=0),$===G&&($=0),fe[W]=me(F[W],F[ae],F[$]);le.push(fe),De=De.concat(fe)}let Ve;if(p===0)Ve=Sn.triangulateShape(q,O);else{let he=[],I=[];for(let F=0;F<p;F++){let W=F/p,G=f*Math.cos(W*Math.PI/2),ae=g*Math.sin(W*Math.PI/2)+M;for(let $=0,k=q.length;$<k;$++){let re=ee(q[$],Z[$],ae);We(re.x,re.y,-G),W===0&&he.push(re)}for(let $=0,k=N;$<k;$++){let re=O[$];fe=le[$];let _e=[];for(let R=0,ve=re.length;R<ve;R++){let ne=ee(re[R],fe[R],ae);We(ne.x,ne.y,-G),W===0&&_e.push(ne)}W===0&&I.push(_e)}}Ve=Sn.triangulateShape(he,I)}let te=Ve.length,Ae=g+M;for(let he=0;he<J;he++){let I=h?ee(P[he],De[he],Ae):P[he];y?(_.copy(A.normals[0]).multiplyScalar(I.x),T.copy(A.binormals[0]).multiplyScalar(I.y),b.copy(E[0]).add(_).add(T),We(b.x,b.y,b.z)):We(I.x,I.y,0)}for(let he=1;he<=u;he++)for(let I=0;I<J;I++){let F=h?ee(P[I],De[I],Ae):P[I];y?(_.copy(A.normals[he]).multiplyScalar(F.x),T.copy(A.binormals[he]).multiplyScalar(F.y),b.copy(E[he]).add(_).add(T),We(b.x,b.y,b.z)):We(F.x,F.y,d/u*he)}for(let he=p-1;he>=0;he--){let I=he/p,F=f*Math.cos(I*Math.PI/2),W=g*Math.sin(I*Math.PI/2)+M;for(let G=0,ae=q.length;G<ae;G++){let $=ee(q[G],Z[G],W);We($.x,$.y,d+F)}for(let G=0,ae=O.length;G<ae;G++){let $=O[G];fe=le[G];for(let k=0,re=$.length;k<re;k++){let _e=ee($[k],fe[k],W);y?We(_e.x,_e.y+E[u-1].y,E[u-1].x+F):We(_e.x,_e.y,d+F)}}}Fe(),Be();function Fe(){let he=s.length/3;if(h){let I=0,F=J*I;for(let W=0;W<te;W++){let G=Ve[W];ht(G[2]+F,G[1]+F,G[0]+F)}I=u+p*2,F=J*I;for(let W=0;W<te;W++){let G=Ve[W];ht(G[0]+F,G[1]+F,G[2]+F)}}else{for(let I=0;I<te;I++){let F=Ve[I];ht(F[2],F[1],F[0])}for(let I=0;I<te;I++){let F=Ve[I];ht(F[0]+J*u,F[1]+J*u,F[2]+J*u)}}n.addGroup(he,s.length/3-he,0)}function Be(){let he=s.length/3,I=0;Re(q,I),I+=q.length;for(let F=0,W=O.length;F<W;F++){let G=O[F];Re(G,I),I+=G.length}n.addGroup(he,s.length/3-he,1)}function Re(he,I){let F=he.length;for(;--F>=0;){let W=F,G=F-1;G<0&&(G=he.length-1);for(let ae=0,$=u+p*2;ae<$;ae++){let k=J*ae,re=J*(ae+1),_e=I+W+k,R=I+G+k,ve=I+G+re,ne=I+W+re;Xe(_e,R,ve,ne)}}}function We(he,I,F){c.push(he),c.push(I),c.push(F)}function ht(he,I,F){je(he),je(I),je(F);let W=s.length/3,G=v.generateTopUV(n,s,W-3,W-2,W-1);it(G[0]),it(G[1]),it(G[2])}function Xe(he,I,F,W){je(he),je(I),je(W),je(I),je(F),je(W);let G=s.length/3,ae=v.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);it(ae[0]),it(ae[1]),it(ae[3]),it(ae[1]),it(ae[2]),it(ae[3])}function je(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function it(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qa[s.type]().fromJSON(s)),new i(n,e.options)}},Ef={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ge(r,a),new ge(o,c),new ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],M=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ge(a,1-c),new ge(l,1-d),new ge(h,1-g),new ge(M,1-m)]:[new ge(o,1-c),new ge(u,1-d),new ge(f,1-g),new ge(p,1-m)]}};function Tf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends ar{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var An=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],M=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let E=0;E<l;E++){let y=E*d-r;g.push(y,-v,0),M.push(0,0,1),p.push(E/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let E=v+l*m,y=v+l*(m+1),A=v+1+l*(m+1),T=v+1+l*m;f.push(E,y,T),f.push(y,A,T)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class i extends yt{constructor(e=new ri([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Sn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Sn.isClockWise(v)===!0&&(g[p]=v.reverse())}let M=Sn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=M.length;p<m;p++){let v=M[p],E=v[0]+d,y=v[1]+d,A=v[2]+d;n.push(E,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function wf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Wn=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new L,h=new L,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,y=a+E*o,A=e*Math.cos(y),T=Math.sqrt(e*e-A*A),_=0;m===0&&a===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let D=b/t,P=s+D*r;d.x=-T*Math.cos(P),d.y=A,d.z=T*Math.sin(P),g.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),p.push(D+_,1-E),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=u[m][v+1],y=u[m][v],A=u[m+1][v],T=u[m+1][v+1];(m!==0||a>0)&&f.push(E,y,T),(m!==n-1||c<Math.PI)&&f.push(y,A,T)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xn=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new L,f=new L,g=new L;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let m=(s+1)*M+p-1,v=(s+1)*(M-1)+p-1,E=(s+1)*(M-1)+p,y=(s+1)*M+p;c.push(m,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ii=class i extends yt{constructor(e=new si(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new ge,u=new L,d=[],h=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function M(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),m()}function p(E){u=e.getPointAt(E/t,u);let y=a.normals[E],A=a.binormals[E];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,b=Math.sin(_),D=-Math.cos(_);c.x=D*y.x+b*A.x,c.y=D*y.y+b*A.y,c.z=D*y.z+b*A.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let A=(s+1)*(E-1)+(y-1),T=(s+1)*E+(y-1),_=(s+1)*E+y,b=(s+1)*(E-1)+y;g.push(A,T,b),g.push(T,_,b)}}function v(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)l.x=E/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function Uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Ou={clone:Ui,merge:Wt},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ja=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=e,o=2*t-n;break;case Vl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case Vl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),M=g*g,p=M*g,m=-h*p+2*h*M-h*g,v=(1+h)*p+(-1.5-2*h)*M+(-.5+h)*g+1,E=(-1-f)*p+(1.5+f)*M+.5*g,y=f*p-f*M;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+v*a[l+A]+E*a[c+A]+y*a[d+A];return r}},ja=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Qa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eo=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),M=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*M+a[c+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let M=a[l+g],p=a[c+g],m=f*h+g*2,v=d[m],E=d[m+1],y=e*h+g*2,A=u[y],T=u[y+1],_=If(n,t,v,A,s);r[g]=Bu(_,M,E,T,p)}return r}};function Bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function If(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Bu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Pf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Hl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ld(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let M=t[d+g];if(M!==t[h+g]||M!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Da;var li=class extends tn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Vs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="color";var no=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="number";var io=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},xr=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends tn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Vs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="vector";var Ea={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ro=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new ro,xs=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=new WeakMap,ao=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ea.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Qi.get(a);d===void 0&&(d=[],Qi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=rs("img");function c(){u(),t&&t(this);let d=Qi.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Ea.remove(`image:${e}`);let h=Qi.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ea.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vr=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new ao(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new lt,Hh=new L,Gh=new L,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},va=new L,ya=new an,vn=new L,Sr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,ya,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(va,ya,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ni=new L,kh=new ge,Vh=new ge,Yt=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Vh),t.subVectors(Vh,kh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var br=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jl=class extends oo{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Jl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var es=-90,ts=1,ys=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Yt(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Yt(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Yt(es,ts,e,t);o.layers=this.layers,this.add(o);let c=new Yt(es,ts,e,t);c.layers=this.layers,this.add(c);let l=new Yt(es,ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",Lf=new RegExp("["+Ec+"]","g"),Tc="[^"+Ec+"]",Nf="[^"+Ec.replace("\\.","")+"]",Df=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Bf=new RegExp("^"+Df+Ff+Uf+Of+"$"),zf=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(e){let t=Bf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=$l;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var Wh=new lt,Er=class{constructor(e,t,n=0,s=1/0){this.ray=new Ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(Xh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zl(e[s],this,n,t);return n.sort(Xh),n}};function Xh(i,e){return i.distance-e.distance}function Zl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zl(r[a],e,t,!0)}}var Ic=class Ic{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ic.prototype.isMatrix2=!0;var Kl=Ic;var Tr=class extends us{constructor(e=10,t=10,n=4473924,s=8947848){n=new Je(n),s=new Je(s);let r=t/2,a=e/t,o=e/2,c=[],l=[];for(let h=0,f=0,g=-o;h<=t;h++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);let M=h===r?n:s;M.toArray(l,f),f+=3,M.toArray(l,f),f+=3,M.toArray(l,f),f+=3,M.toArray(l,f),f+=3}let u=new yt;u.setAttribute("position",new tt(c,3)),u.setAttribute("color",new tt(l,3));let d=new wi({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function wc(i,e,t,n){let s=Hf(n);switch(t){case mc:return i*e;case _o:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case di:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case gc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case yo:return i*e*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case To:case wo:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Nr:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dr:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case Zt:case uc:return{byteLength:1,components:1};case Es:case dc:case _n:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case gn:case po:case ln:return{byteLength:4,components:1};case fc:case pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function od(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kf(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,d[h]=M)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let M=d[f];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:Jf,aomap_fragment:$f,aomap_pars_fragment:Zf,batching_pars_vertex:Kf,batching_vertex:jf,begin_vertex:Qf,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Dp,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:wp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Up,lights_phong_fragment:Op,lights_phong_pars_fragment:Bp,lights_physical_fragment:zp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:kp,lights_fragment_end:Vp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Jp,map_fragment:$p,map_pars_fragment:Zp,map_particle_fragment:Kp,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:_m,premultiplied_alpha_fragment:xm,project_vertex:vm,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:wm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Lm,specularmap_pars_fragment:Nm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Fm,transmission_fragment:Um,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:km,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Jm,depth_frag:$m,distance_vert:Zm,distance_frag:Km,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:_g,shadow_vert:xg,shadow_frag:vg,sprite_vert:yg,sprite_frag:Mg},Le={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Pn={basic:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Wt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Wt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Wt([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Wt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Wt([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Wt([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Wt([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Wt([Le.lights,Le.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pn.physical={uniforms:Wt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Qo={r:0,b:0,g:0},Sg=new lt,ld=new Ze;ld.set(-1,0,0,0,1,0,0,0,1);function bg(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let y=v.backgroundBlurriness>0;E=e.get(E,y)}return E}function g(v){let E=!1,y=f(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,E){let y=f(E);y&&y.isCubeTexture?(l===void 0&&(l=new Ue(new bt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ui(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ld),l.material.toneMapped=ot.getTransfer(y.colorSpace)!==dt,(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ue(new An(2,2),new on({name:"BackgroundMaterial",uniforms:Ui(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ot.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,E){v.getRGB(Qo,bc(i)),t.buffers.color.setClear(Qo.r,Qo.g,Qo.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:M,dispose:m}}function Eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,H,Y,N,q){let ee=!1,J=d(O,N,Y,H);r!==J&&(r=J,l(r.object)),ee=f(O,N,Y,q),ee&&g(O,N,Y,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,y(O,H,Y,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function d(O,H,Y,N){let q=N.wireframe===!0,ee=n[H.id];ee===void 0&&(ee={},n[H.id]=ee);let J=O.isInstancedMesh===!0?O.id:0,me=ee[J];me===void 0&&(me={},ee[J]=me);let Z=me[Y.id];Z===void 0&&(Z={},me[Y.id]=Z);let le=Z[q];return le===void 0&&(le=h(c()),Z[q]=le),le}function h(O){let H=[],Y=[],N=[];for(let q=0;q<t;q++)H[q]=0,Y[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:N,object:O,attributes:{},index:null}}function f(O,H,Y,N){let q=r.attributes,ee=H.attributes,J=0,me=Y.getAttributes();for(let Z in me)if(me[Z].location>=0){let fe=q[Z],De=ee[Z];if(De===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(De=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(De=O.instanceColor)),fe===void 0||fe.attribute!==De||De&&fe.data!==De.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function g(O,H,Y,N){let q={},ee=H.attributes,J=0,me=Y.getAttributes();for(let Z in me)if(me[Z].location>=0){let fe=ee[Z];fe===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor));let De={};De.attribute=fe,fe&&fe.data&&(De.data=fe.data),q[Z]=De,J++}r.attributes=q,r.attributesNum=J,r.index=N}function M(){let O=r.newAttributes;for(let H=0,Y=O.length;H<Y;H++)O[H]=0}function p(O){m(O,0)}function m(O,H){let Y=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;Y[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),q[O]!==H&&(i.vertexAttribDivisor(O,H),q[O]=H)}function v(){let O=r.newAttributes,H=r.enabledAttributes;for(let Y=0,N=H.length;Y<N;Y++)H[Y]!==O[Y]&&(i.disableVertexAttribArray(Y),H[Y]=0)}function E(O,H,Y,N,q,ee,J){J===!0?i.vertexAttribIPointer(O,H,Y,q,ee):i.vertexAttribPointer(O,H,Y,N,q,ee)}function y(O,H,Y,N){M();let q=N.attributes,ee=Y.getAttributes(),J=H.defaultAttributeValues;for(let me in ee){let Z=ee[me];if(Z.location>=0){let le=q[me];if(le===void 0&&(me==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),me==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),le!==void 0){let fe=le.normalized,De=le.itemSize,Ve=e.get(le);if(Ve===void 0)continue;let te=Ve.buffer,Ae=Ve.type,Fe=Ve.bytesPerElement,Be=Ae===i.INT||Ae===i.UNSIGNED_INT||le.gpuType===po;if(le.isInterleavedBufferAttribute){let Re=le.data,We=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,ht=le.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Xe=0;Xe<Z.locationSize;Xe++)m(Z.location+Xe,Re.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Xe=0;Xe<Z.locationSize;Xe++)p(Z.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Xe=0;Xe<Z.locationSize;Xe++)E(Z.location+Xe,De/Z.locationSize,Ae,fe,We*Fe,(ht+De/Z.locationSize*Xe)*Fe,Be)}else{if(le.isInstancedBufferAttribute){for(let Re=0;Re<Z.locationSize;Re++)m(Z.location+Re,le.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<Z.locationSize;Re++)p(Z.location+Re);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Re=0;Re<Z.locationSize;Re++)E(Z.location+Re,De/Z.locationSize,Ae,fe,De*Fe,De/Z.locationSize*Re*Fe,Be)}}else if(J!==void 0){let fe=J[me];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(Z.location,fe);break;case 3:i.vertexAttrib3fv(Z.location,fe);break;case 4:i.vertexAttrib4fv(Z.location,fe);break;default:i.vertexAttrib1fv(Z.location,fe)}}}}v()}function A(){D();for(let O in n){let H=n[O];for(let Y in H){let N=H[Y];for(let q in N){let ee=N[q];for(let J in ee)u(ee[J].object),delete ee[J];delete N[q]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let Y in H){let N=H[Y];for(let q in N){let ee=N[q];for(let J in ee)u(ee[J].object),delete ee[J];delete N[q]}}delete n[O.id]}function _(O){for(let H in n){let Y=n[H];for(let N in Y){let q=Y[N];if(q[O.id]===void 0)continue;let ee=q[O.id];for(let J in ee)u(ee[J].object),delete ee[J];delete q[O.id]}}}function b(O){for(let H in n){let Y=n[H],N=O.isInstancedMesh===!0?O.id:0,q=Y[N];if(q!==void 0){for(let ee in q){let J=q[ee];for(let me in J)u(J[me].object),delete J[me];delete q[ee]}delete Y[N],Object.keys(Y).length===0&&delete n[H]}}}function D(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Tg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zt&&_!==ln&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:T}}function Ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:n,E=v*4,y=m.clippingState||null;c.value=y,y=u(g,h,E,f);for(let A=0;A!==E;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=c.value,g!==!0||p===null){let m=f+M*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,y=f;E!==M;++E,y+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var Or=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Li});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=$t),new ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hu=256,Rg=3,Cg=20,cd=256,hd=16,Pg=3,Ig=new L,Lg=new Je,tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Ue(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ig}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Lg));let p=new ys(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Ru(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===bs?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gu(e,!1,!1),n=Math.log2(e)-Rg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Pg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Gu(i,e,t){return new Or(i,{minFilter:qn,generateMipmaps:e,type:_n,colorSpace:Ws,depthBuffer:t})}function Br(i,e,t){return new on({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Bt,blending:Li,depthTest:!1,depthWrite:!1})}function Ng(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function Dg(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function Fg(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function ku(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ho||f===uo)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let M=new Or(g.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===ho||f===uo,M=f===Di||f===bs;if(g||M){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new tl(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||M&&v&&c(v)?(n===null&&(n=new tl(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===ho?h.mapping=Di:f===uo&&(h.mapping=bs),h}function c(h){let f=0,g=6;for(let M=0;M<g;M++)h[M]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){let M=g.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function d(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=M!==null?M.array.length:p.array.length/3-1,E=p.count>=65535?Ks:Zs,y=new E(Math.ceil(v/3)*6,1),A=y.array;if(M!==null){let _=M.array;m=M.version;for(let b=0,D=0;b<v;b+=3){let P=_[b+0],O=_[b+1],H=_[b+2];A[D++]=P,A[D++]=O,A[D++]=O,A[D++]=H,A[D++]=H,A[D++]=P}}else{m=p.version;for(let _=0,b=0;_<v;_+=3){let D=_+0,P=_+1,O=_+2;A[b++]=D,A[b++]=P,A[b++]=P,A[b++]=O,A[b++]=O,A[b++]=D}}y.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function h(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function zg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let M=0;for(let p=0;p<f;p++)M+=h[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*A*4*d),_=new Ys(T,y,A,d);_.type=ln,_.needsUpdate=!0;let b=E*4;for(let P=0;P<d;P++){let O=p[P],H=m[P],Y=v[P],N=y*A*4*P;for(let q=0;q<O.count;q++){let ee=q*b;f===!0&&(s.fromBufferAttribute(O,q),T[N+ee+0]=s.x,T[N+ee+1]=s.y,T[N+ee+2]=s.z,T[N+ee+3]=0),g===!0&&(s.fromBufferAttribute(H,q),T[N+ee+4]=s.x,T[N+ee+5]=s.y,T[N+ee+6]=s.z,T[N+ee+7]=0),M===!0&&(s.fromBufferAttribute(Y,q),T[N+ee+8]=s.x,T[N+ee+9]=s.y,T[N+ee+10]=s.z,T[N+ee+11]=Y.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new ge(y,A)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function kg(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Vg={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[Ar]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function Wg(i,e,t,n,s,r){let a=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new yt;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,d),f=new br(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,v=null,E=[],y=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let T=a.width,_=a.height;E.length>0&&o===null&&(o=new Qt(T,_,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(T,_,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new kn(T,_),r===!0&&(l.format=Yn,l.type=Fi)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<E.length;D++){let P=E[D];P.setSize&&P.setSize(T,_),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,T){if(p||A.toneMapping===Rn&&E.length===0)return!1;if(v=T,T!==null){let _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Rn,!0},this.hasRenderPass=function(){return y},this.end=function(A,T){A.toneMapping=m,p=!0;let _=a,b=o;for(let D=0;D<E.length;D++){let P=E[D];P.enabled!==!1&&(P.render(A,b,_,T),P.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==A.outputColorSpace||M!==A.toneMapping){g=A.outputColorSpace,M=A.toneMapping,d.defines={},ot.getTransfer(g)===dt&&(d.defines.SRGB_TRANSFER="");let D=Vg[M];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(v),A.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ud=new Vt,dd=new kn(1,1),fd=new ir(1),pd=new Ys,md=new Ba,gd=new nr,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Ju=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Rt(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Rt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Rt(t,n)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=vc,i.needsUpdate=!0),i}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(dd):r=ud,t.setTexture2D(e||r,s)}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||md,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(fd):r=gd,t.setTextureCube(e||r,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pd,s)}function h0(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Jg;case 35674:return $g;case 35675:return Zg;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,e){i.uniform1fv(this.addr,e)}function d0(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function f0(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function p0(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function m0(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g0(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _0(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x0(i,e){i.uniform1iv(this.addr,e)}function v0(i,e){i.uniform2iv(this.addr,e)}function y0(i,e){i.uniform3iv(this.addr,e)}function M0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function b0(i,e){i.uniform2uiv(this.addr,e)}function E0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function w0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(dd):a=ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||md,r[a])}function R0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(fd):a=gd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pd,r[a])}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return y0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return b0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h0(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P0(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$u(t,l===void 0?new Dc(o,i,e):new Fc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Uc(o),$u(t,d)),t=d}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);I0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L0=37297,N0=0;function D0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new Ze;function F0(i){ot._getMatrix(Ku,ot.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Xs:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D0(i.getShaderSource(e),o)}else return r}function U0(i,e){let t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O0={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[Ar]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function B0(i,e){let t=O0[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new L;function z0(){ot.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function G0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(V0,W0)}function W0(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oc(t)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(X0,q0)}function q0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Y0={[wr]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function J0(i){return Y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $0={[bs]:"ENVMAP_MODE_REFRACTION"};function Z0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K0={[ic]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function j0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K0[i.combine]||"ENVMAP_BLENDING_NONE"}function Q0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=J0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z0(t),d=j0(t),h=H0(t),f=G0(r),g=s.createProgram(),M,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ur).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(M=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,U0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Oc(a),a=Qu(a,t),a=ed(a,t),o=Oc(o),o=Qu(o,t),o=ed(o,t),a=td(a),o=td(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+M+a,E=m+p+o,y=Zu(s,s.VERTEX_SHADER,v),A=Zu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(A)||"",N=O.trim(),q=H.trim(),ee=Y.trim(),J=!0,me=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let Z=ju(s,y,"vertex"),le=ju(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+Z+`
`+le)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):(q===""||ee==="")&&(me=!1);me&&(P.diagnostics={runnable:J,programLog:N,vertexShader:{log:q,prefix:M},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(y),s.deleteShader(A),_=new Ts(s,g),b=k0(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,L0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var e_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zc(e),t.set(e,n)),n}},zc=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(i){return i===di||i===Nr||i===Dr}function n_(i,e,t,n,s,r){let a=new ls,o=new Bc,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,P,O,H){let Y=P.fog,N=O.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,J=e.get(_.envMap||q,ee),me=h[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let le=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,fe=le!==void 0?le.length:0,De=0;N.morphAttributes.position!==void 0&&(De=1),N.morphAttributes.normal!==void 0&&(De=2),N.morphAttributes.color!==void 0&&(De=3);let Ve,te,Ae,Fe;if(me){let Ie=Pn[me];Ve=Ie.vertexShader,te=Ie.fragmentShader}else{Ve=_.vertexShader,te=_.fragmentShader;let Ie=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,Ie,ft),Ae=Ie.id,Fe=ft.id}let Be=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),We=O.isInstancedMesh===!0,ht=O.isBatchedMesh===!0,Xe=!!_.map,je=!!_.matcap,it=!!J,he=it&&J.isPMREMTexture===!0,I=!!_.aoMap,F=!!_.lightMap,W=!!_.bumpMap&&_.wireframe===!1,G=!!_.normalMap,ae=!!_.displacementMap,$=!!_.emissiveMap,k=!!_.metalnessMap,re=!!_.roughnessMap,_e=_.anisotropy>0,R=_.clearcoat>0,ve=_.diffuseRoughness>0,ne=_.dispersion>0,oe=_.retroreflectivity>0,B=_.iridescence>0,ye=_.sheen>0,pe=_.transmission>0,Se=_e&&!!_.anisotropyMap,w=R&&!!_.clearcoatMap,x=R&&!!_.clearcoatNormalMap,z=R&&!!_.clearcoatRoughnessMap,de=ve&&!!_.diffuseRoughnessMap,ce=B&&!!_.iridescenceMap,ue=B&&!!_.iridescenceThicknessMap,be=ye&&!!_.sheenColorMap,ie=ye&&!!_.sheenRoughnessMap,se=!!_.specularMap,Ee=!!_.specularColorMap,C=!!_.specularIntensityMap,Q=pe&&!!_.transmissionMap,K=pe&&!!_.thicknessMap,Te=!!_.gradientMap,Me=!!_.alphaMap,we=_.alphaTest>0,ke=!!_.alphaHash,et=!!_.extensions,xe=Rn;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(xe=i.toneMapping);let qe=he?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Qe={shaderID:me,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:te,defines:_.defines,customVertexShaderID:Ae,customFragmentShaderID:Fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:ht,batchingColor:ht&&O._colorsTexture!==null,instancing:We,instancingColor:We&&O.instanceColor!==null,instancingMorph:We&&O.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:je,envMap:it,envMapMode:it&&J.mapping,envMapPMREM:he,envMapMaxLod:he?qe.length-1:null,envMapSize:he?qe[0].width:null,aoMap:I,lightMap:F,bumpMap:W,normalMap:G,displacementMap:ae,emissiveMap:$,normalMapObjectSpace:G&&_.normalMapType===_u,normalMapTangentSpace:G&&_.normalMapType===Ko,packedNormalMap:G&&_.normalMapType===Ko&&t_(_.normalMap.format),metalnessMap:k,roughnessMap:re,anisotropy:_e,anisotropyMap:Se,clearcoat:R,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:ve,diffuseRoughnessMap:de,dispersion:ne,retroreflection:oe,iridescence:B,iridescenceMap:ce,iridescenceThicknessMap:ue,sheen:ye,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ee,specularIntensityMap:C,transmission:pe,transmissionMap:Q,thicknessMap:K,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:we,alphaHash:ke,combine:_.combine,mapUv:Xe&&f(_.map.channel),aoMapUv:I&&f(_.aoMap.channel),lightMapUv:F&&f(_.lightMap.channel),bumpMapUv:W&&f(_.bumpMap.channel),normalMapUv:G&&f(_.normalMap.channel),displacementMapUv:ae&&f(_.displacementMap.channel),emissiveMapUv:$&&f(_.emissiveMap.channel),metalnessMapUv:k&&f(_.metalnessMap.channel),roughnessMapUv:re&&f(_.roughnessMap.channel),anisotropyMapUv:Se&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(G||_e),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(Xe||Me),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&G===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:De,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:$&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Bt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function M(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=h[_.type],D;if(b){let P=Pn[b];D=Ou.clone(P.uniforms)}else D=_.uniforms;return D}function E(_,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new Q0(i,b,_,s),l.push(D),u.set(b,D)),D}function y(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:T}}function i_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,M,p,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function c(h,f,g,M,p,m,v){v.reversedDepth===!0&&(p=-p);let E=o(h,f,g,M,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(h,f,g,M,p,m){let v=o(h,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||s_),n.length>1&&n.sort(f||id),s.length>1&&s.sort(f||id)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function r_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sd,i.set(n,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Je};break;case"SpotLight":t={position:new L,direction:new L,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l_=0;function c_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h_(i){let e=new a_,t=o_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new lt,a=new lt;function o(l){let u=0,d=0,h=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,E=0,y=0,A=0,T=0,_=0,b=0,D=0,P=0;l.sort(c_);for(let H=0,Y=l.length;H<Y;H++){let N=l[H],q=N.color,ee=N.intensity,J=N.distance,me=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===di?me=N.shadow.map.texture:me=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*ee,d+=q.g*ee,h+=q.b*ee;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(N.sh.coefficients[Z],ee);P++}else if(N.isSunLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,fe=t.get(N);fe.shadowIntensity=le.intensity,fe.shadowBias=le.bias,fe.shadowNormalBias=le.normalBias,fe.shadowRadius=le.radius,fe.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=fe,n.sunShadowMap[g]=me;let De=le.getViewportCount();for(let Ve=0;Ve<De;Ve++)n.sunShadowMatrix[M+Ve]=le.getMatrix(Ve),n.sunShadowCascade[M+Ve]=le._cascadeData[Ve];M+=De,g++}n.sun[f]=Z,f++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,fe=t.get(N);fe.shadowIntensity=le.intensity,fe.shadowBias=le.bias,fe.shadowNormalBias=le.normalBias,fe.shadowRadius=le.radius,fe.shadowMapSize=le.mapSize,n.directionalShadow[p]=fe,n.directionalShadowMap[p]=me,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=Z,p++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(q).multiplyScalar(ee),Z.distance=J,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[v]=Z;let le=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,le.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[v]=le.matrix,N.castShadow){let fe=t.get(N);fe.shadowIntensity=le.intensity,fe.shadowBias=le.bias,fe.shadowNormalBias=le.normalBias,fe.shadowRadius=le.radius,fe.shadowMapSize=le.mapSize,n.spotShadow[v]=fe,n.spotShadowMap[v]=me,_++}v++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(q).multiplyScalar(ee),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=Z,E++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let le=N.shadow,fe=t.get(N);fe.shadowIntensity=le.intensity,fe.shadowBias=le.bias,fe.shadowNormalBias=le.normalBias,fe.shadowRadius=le.radius,fe.shadowMapSize=le.mapSize,fe.shadowCameraNear=le.camera.near,fe.shadowCameraFar=le.camera.far,n.pointShadow[m]=fe,n.pointShadowMap[m]=me,n.pointShadowMatrix[m]=N.shadow.matrix,T++}n.point[m]=Z,m++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(ee),Z.groundColor.copy(N.groundColor).multiplyScalar(ee),n.hemi[y]=Z,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let O=n.hash;(O.sunLength!==f||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==E||O.hemiLength!==y||O.numSunShadows!==g||O.numDirectionalShadows!==A||O.numPointShadows!==T||O.numSpotShadows!==_||O.numSpotMaps!==b||O.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,O.sunLength=f,O.directionalLength=p,O.pointLength=m,O.spotLength=v,O.rectAreaLength=E,O.hemiLength=y,O.numSunShadows=g,O.numDirectionalShadows=A,O.numPointShadows=T,O.numSpotShadows=_,O.numSpotMaps=b,O.numLightProbes=P,n.version=l_++)}function c(l,u){let d=0,h=0,f=0,g=0,M=0,p=0,m=u.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let y=l[v];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function rd(i){let e=new h_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function u_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rd(i),e.set(s,[o])):r>=a.length?(o=new rd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,p_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],m_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ad=new lt,Fr=new L,Nc=new L;function g_(i,e,t){let n=new ii,s=new ge,r=new ge,a=new vt,o=new $a,c=new Za,l={},u=t.maxTextureSize,d={[hi]:Bt,[Bt]:hi,[nn]:nn},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ue(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let m=this.type;this.render=function(T,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Jh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Li),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=m!==this.type;Y&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=T.length;N<q;N++){let ee=T[N],J=ee.shadow;if(J===void 0){Ye("WebGLShadowMap:",ee,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let me=J.getFrameExtents();s.multiply(me),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,J.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Z,J.map===null||Y===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ms){if(ee.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Qt(s.x,s.y,{format:di,type:_n,minFilter:$t,magFilter:$t,generateMipmaps:!1}),J.map.texture.name=ee.name+".shadowMap",J.map.depthTexture=new kn(s.x,s.y,ln),J.map.depthTexture.name=ee.name+".shadowMapDepth",J.map.depthTexture.format=Gn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Nt,J.map.depthTexture.magFilter=Nt}else ee.isPointLight?(J.map=new Or(s.x),J.map.depthTexture=new ir(s.x,gn)):(J.map=new Qt(s.x,s.y),J.map.depthTexture=new kn(s.x,s.y,gn)),J.map.depthTexture.name=ee.name+".shadowMap",J.map.depthTexture.format=Gn,this.type===wr?(J.map.depthTexture.compareFunction=Z?xc:_c,J.map.depthTexture.minFilter=$t,J.map.depthTexture.magFilter=$t):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Nt,J.map.depthTexture.magFilter=Nt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let le=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ee.isPointLight!==!0&&J.updateMatrices(ee,b);let fe=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let De=0;De<le;De++){let Ve=J.getCamera(De);if(ee.isPointLight){let te=J.camera,Ae=J.matrix,Fe=ee.distance||te.far;Fe!==te.far&&(te.far=Fe,te.updateProjectionMatrix()),Fr.setFromMatrixPosition(ee.matrixWorld),te.position.copy(Fr),Nc.copy(te.position),Nc.add(p_[De]),te.up.copy(m_[De]),te.lookAt(Nc),te.updateMatrixWorld(),Ae.makeTranslation(-Fr.x,-Fr.y,-Fr.z),ad.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),J._frustum.setFromProjectionMatrix(ad,te.coordinateSystem,te.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,De),i.clear();else{De===0&&(i.setRenderTarget(J.map),i.clear());let te=J.getViewport(De);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),H.viewport(a)}n=J.getFrustum(De),y(_,b,Ve,ee,fe,this.type)}J.isPointLightShadow!==!0&&this.type===Ms&&v(J,b),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,P,O)};function v(T,_){let b=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qt(s.x,s.y,{format:di,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,b,h,M,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,b,f,M,null)}function E(T,_,b,D){let P=null,O=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)P=O;else if(P=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=P.uuid,Y=_.uuid,N=l[H];N===void 0&&(N={},l[H]=N);let q=N[Y];q===void 0&&(q=P.clone(),N[Y]=q,_.addEventListener("dispose",A)),P=q}if(P.visible=_.visible,P.wireframe=_.wireframe,D===Ms?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=b}return P}function y(T,_,b,D,P,O){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Ms)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let N=e.update(T),q=T.material;if(Array.isArray(q)){let ee=N.groups;for(let J=0,me=ee.length;J<me;J++){let Z=ee[J],le=q[Z.materialIndex];if(le&&le.visible){let fe=E(T,le,D,O);T.onBeforeShadow(i,T,_,b,N,fe,Z),i.renderBufferDirect(b,null,N,fe,T,Z),T.onAfterShadow(i,T,_,b,N,fe,Z)}}}else if(q.visible){let ee=E(T,q,D,O);T.onBeforeShadow(i,T,_,b,N,ee,null),i.renderBufferDirect(b,null,N,ee,T,null),T.onAfterShadow(i,T,_,b,N,ee,null)}}let Y=T.children;for(let N=0,q=Y.length;N<q;N++)y(Y[N],_,b,D,P,O)}function A(T){T.target.removeEventListener("dispose",A);for(let b in l){let D=l[b],P=T.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function __(i,e){function t(){let C=!1,Q=new vt,K=null,Te=new vt(0,0,0,0);return{setMask:function(Me){K!==Me&&!C&&(i.colorMask(Me,Me,Me,Me),K=Me)},setLocked:function(Me){C=Me},setClear:function(Me,we,ke,et,xe){xe===!0&&(Me*=et,we*=et,ke*=et),Q.set(Me,we,ke,et),Te.equals(Q)===!1&&(i.clearColor(Me,we,ke,et),Te.copy(Q))},reset:function(){C=!1,K=null,Te.set(-1,0,0,0)}}}function n(){let C=!1,Q=!1,K=null,Te=null,Me=null;return{setReversed:function(we){if(Q!==we){let ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Q=we;let et=Me;Me=null,this.setClear(et)}},getReversed:function(){return Q},setTest:function(we){we?Re(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(we){K!==we&&!C&&(i.depthMask(we),K=we)},setFunc:function(we){if(Q&&(we=Au[we]),Te!==we){switch(we){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=we}},setLocked:function(we){C=we},setClear:function(we){Me!==we&&(Me=we,Q&&(we=1-we),i.clearDepth(we))},reset:function(){C=!1,K=null,Te=null,Me=null,Q=!1}}}function s(){let C=!1,Q=null,K=null,Te=null,Me=null,we=null,ke=null,et=null,xe=null;return{setTest:function(qe){C||(qe?Re(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(qe){Q!==qe&&!C&&(i.stencilMask(qe),Q=qe)},setFunc:function(qe,Qe,Ie){(K!==qe||Te!==Qe||Me!==Ie)&&(i.stencilFunc(qe,Qe,Ie),K=qe,Te=Qe,Me=Ie)},setOp:function(qe,Qe,Ie){(we!==qe||ke!==Qe||et!==Ie)&&(i.stencilOp(qe,Qe,Ie),we=qe,ke=Qe,et=Ie)},setLocked:function(qe){C=qe},setClear:function(qe){xe!==qe&&(i.clearStencil(qe),xe=qe)},reset:function(){C=!1,Q=null,K=null,Te=null,Me=null,we=null,ke=null,et=null,xe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,E=null,y=null,A=null,T=null,_=null,b=new Je(0,0,0),D=0,P=!1,O=null,H=null,Y=null,N=null,q=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,me=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=me>=1):Z.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=me>=2);let le=null,fe={},De=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),te=new vt().fromArray(De),Ae=new vt().fromArray(Ve);function Fe(C,Q,K,Te){let Me=new Uint8Array(4),we=i.createTexture();i.bindTexture(C,we),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<K;ke++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Q+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return we}let Be={};Be[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(is),W(!1),G(jl),Re(i.CULL_FACE),I(Li);function Re(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function We(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ht(C,Q){return h[C]!==Q?(i.bindFramebuffer(C,Q),h[C]=Q,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Q),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Xe(C,Q){let K=g,Te=!1;if(C){K=f.get(Q),K===void 0&&(K=[],f.set(Q,K));let Me=C.textures;if(K.length!==Me.length||K[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ke=Me.length;we<ke;we++)K[we]=i.COLOR_ATTACHMENT0+we;K.length=Me.length,Te=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Te=!0);Te&&i.drawBuffers(K)}function je(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let it={[Ni]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};it[jh]=i.MIN,it[Qh]=i.MAX;let he={[eu]:i.ZERO,[tu]:i.ONE,[nu]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function I(C,Q,K,Te,Me,we,ke,et,xe,qe){if(C===Li){p===!0&&(We(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),C!==$h){if(C!==m||qe!==P){if((v!==Ni||A!==Ni)&&(i.blendEquation(i.FUNC_ADD),v=Ni,A=Ni),qe)switch(C){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",C);break}else switch(C){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",C);break}E=null,y=null,T=null,_=null,b.set(0,0,0),D=0,m=C,P=qe}return}Me=Me||Q,we=we||K,ke=ke||Te,(Q!==v||Me!==A)&&(i.blendEquationSeparate(it[Q],it[Me]),v=Q,A=Me),(K!==E||Te!==y||we!==T||ke!==_)&&(i.blendFuncSeparate(he[K],he[Te],he[we],he[ke]),E=K,y=Te,T=we,_=ke),(et.equals(b)===!1||xe!==D)&&(i.blendColor(et.r,et.g,et.b,xe),b.copy(et),D=xe),m=C,P=!1}function F(C,Q){C.side===nn?We(i.CULL_FACE):Re(i.CULL_FACE);let K=C.side===Bt;Q&&(K=!K),W(K),C.blending===Ss&&C.transparent===!1?I(Li):I(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let Te=C.stencilWrite;o.setTest(Te),Te&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function G(C){C!==qh?(Re(i.CULL_FACE),C!==H&&(C===jl?i.cullFace(i.BACK):C===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),H=C}function ae(C){C!==Y&&(J&&i.lineWidth(C),Y=C)}function $(C,Q,K){C?(Re(i.POLYGON_OFFSET_FILL),(N!==Q||q!==K)&&(N=Q,q=K,a.getReversed()&&(Q=-Q,K=-K),i.polygonOffset(Q,K))):We(i.POLYGON_OFFSET_FILL)}function k(C){C?Re(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function re(C){C===void 0&&(C=i.TEXTURE0+ee-1),le!==C&&(i.activeTexture(C),le=C)}function _e(C,Q,K){K===void 0&&(le===null?K=i.TEXTURE0+ee-1:K=le);let Te=fe[K];Te===void 0&&(Te={type:void 0,texture:void 0},fe[K]=Te),(Te.type!==C||Te.texture!==Q)&&(le!==K&&(i.activeTexture(K),le=K),i.bindTexture(C,Q||Be[C]),Te.type=C,Te.texture=Q)}function R(){let C=fe[le];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function oe(){try{i.texSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function B(){try{i.texSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Se(){try{i.texStorage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function z(){try{i.texImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function de(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ce(C,Q){d[C]!==Q&&(i.pixelStorei(C,Q),d[C]=Q)}function ue(C){te.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),te.copy(C))}function be(C){Ae.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Ae.copy(C))}function ie(C,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let Te=K.get(C);Te===void 0&&(Te=i.getUniformBlockIndex(Q,C.name),i.uniformBlockBinding(Q,Te,Te),K.set(C,Te))}function se(C,Q,K){let Me=l.get(Q).get(C);c[Me]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,K),c[Me]=K)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,fe={},h={},c={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,E=null,y=null,A=null,T=null,_=null,b=new Je(0,0,0),D=0,P=!1,O=null,H=null,Y=null,N=null,q=null,te.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:We,bindFramebuffer:ht,drawBuffers:Xe,useProgram:je,setBlending:I,setMaterial:F,setFlipSided:W,setCullFace:G,setLineWidth:ae,setPolygonOffset:$,setScissorTest:k,activeTexture:re,bindTexture:_e,unbindTexture:R,compressedTexImage2D:ve,compressedTexImage3D:ne,texImage2D:x,texImage3D:z,pixelStorei:ce,getParameter:de,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Se,texStorage3D:w,texSubImage2D:oe,texSubImage3D:B,compressedTexSubImage2D:ye,compressedTexSubImage3D:pe,scissor:ue,viewport:be,reset:Ee}}function x_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,M=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return p?new OffscreenCanvas(w,x):rs("canvas")}function v(w,x,z){let de=1,ce=Se(w);if((ce.width>z||ce.height>z)&&(de=z/Math.max(ce.width,ce.height)),de<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let ue=Math.floor(de*ce.width),be=Math.floor(de*ce.height);h===void 0&&(h=m(ue,be));let ie=x?m(ue,be):h;return ie.width=ue,ie.height=be,ie.getContext("2d").drawImage(w,0,0,ue,be),Ye("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ue+"x"+be+")."),ie}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),w;return w}function E(w){return w.generateMipmaps}function y(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,z,de,ce,ue=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let be;de&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=x;if(x===i.RED&&(z===i.FLOAT&&(ie=i.R32F),z===i.HALF_FLOAT&&(ie=i.R16F),z===i.UNSIGNED_BYTE&&(ie=i.R8),z===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),z===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.R8UI),z===i.UNSIGNED_SHORT&&(ie=i.R16UI),z===i.UNSIGNED_INT&&(ie=i.R32UI),z===i.BYTE&&(ie=i.R8I),z===i.SHORT&&(ie=i.R16I),z===i.INT&&(ie=i.R32I)),x===i.RG&&(z===i.FLOAT&&(ie=i.RG32F),z===i.HALF_FLOAT&&(ie=i.RG16F),z===i.UNSIGNED_BYTE&&(ie=i.RG8),z===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),z===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),z===i.UNSIGNED_INT&&(ie=i.RG32UI),z===i.BYTE&&(ie=i.RG8I),z===i.SHORT&&(ie=i.RG16I),z===i.INT&&(ie=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),z===i.UNSIGNED_INT&&(ie=i.RGB32UI),z===i.BYTE&&(ie=i.RGB8I),z===i.SHORT&&(ie=i.RGB16I),z===i.INT&&(ie=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),z===i.BYTE&&(ie=i.RGBA8I),z===i.SHORT&&(ie=i.RGBA16I),z===i.INT&&(ie=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),z===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),x===i.RGBA){let se=ue?Xs:ot.getTransfer(ce);z===i.FLOAT&&(ie=i.RGBA32F),z===i.HALF_FLOAT&&(ie=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ie=se===dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),z===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(w,x){let z;return w?x===null||x===gn||x===Fi?z=i.DEPTH24_STENCIL8:x===ln?z=i.DEPTH32F_STENCIL8:x===Es&&(z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gn||x===Fi?z=i.DEPTH_COMPONENT24:x===ln?z=i.DEPTH_COMPONENT32F:x===Es&&(z=i.DEPTH_COMPONENT16),z}function b(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),M.register(w,x,x)}function P(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function O(w){Y(w.target)}function H(w){N(w.target)}function Y(w){w.removeEventListener("dispose",O),P(w),ee(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function N(w){w.removeEventListener("dispose",H),P(w),me(w)}function q(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):Y(x))}g.clear(),d.clear()}function ee(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,de=f.get(z);if(de){let ce=de[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&J(w),Object.keys(de).length===0&&f.delete(z)}n.remove(w)}function J(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,de=f.get(z);delete de[x.__cacheKey],a.memory.textures--}function me(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&Y(z),w.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(x.__webglFramebuffer[ce]))for(let ue=0;ue<x.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[ce]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ce])}else{if(Array.isArray(x.__webglFramebuffer))for(let ce=0;ce<x.__webglFramebuffer.length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[ce]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ce=0;ce<x.__webglColorRenderbuffer.length;ce++)x.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ce]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let de=w.textures;for(let ce=0,ue=de.length;ce<ue;ce++){let be=n.get(de[ce]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(de[ce])}n.remove(w)}let Z=0;function le(){Z=0}function fe(){return Z}function De(w){Z=w}function Ve(){let w=Z;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,w}function te(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Ae(w,x){let z=n.get(w);if(w.isVideoTexture&&ye(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let de=w.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{F(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function Fe(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){F(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Be(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){F(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function Re(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){W(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let We={[La]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},ht={[Nt]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Xe={[vu]:i.NEVER,[vc]:i.ALWAYS,[yu]:i.LESS,[_c]:i.LEQUAL,[Mu]:i.EQUAL,[xc]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function je(w,x){if(x.type===ln&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===fo||x.magFilter===Rr||x.magFilter===qn||x.minFilter===$t||x.minFilter===fo||x.minFilter===Rr||x.minFilter===qn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,We[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,We[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,We[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nt||x.minFilter!==Rr&&x.minFilter!==qn||x.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function it(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",O),D(x));let de=x.source,ce=f.get(de);ce===void 0&&(ce={},f.set(de,ce));let ue=te(x);if(ue!==w.__cacheKey){ce[ue]===void 0&&(ce[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ce[ue].usedTimes++;let be=ce[w.__cacheKey];be!==void 0&&(ce[w.__cacheKey].usedTimes--,be.usedTimes===0&&J(x)),w.__cacheKey=ue,w.__webglTexture=ce[ue].texture}return z}function he(w,x,z){return Math.floor(Math.floor(w/z)/x)}function I(w,x,z,de){let ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,de,x.data);else{ue.sort((C,Q)=>C.start-Q.start);let be=0;for(let C=1;C<ue.length;C++){let Q=ue[be],K=ue[C],Te=Q.start+Q.count,Me=he(K.start,x.width,4),we=he(Q.start,x.width,4);K.start<=Te+1&&Me===we&&he(K.start+K.count-1,x.width,4)===Me?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++be,ue[be]=K)}ue.length=be+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,Q=ue.length;C<Q;C++){let K=ue[C],Te=Math.floor(K.start/4),Me=Math.ceil(K.count/4),we=Te%x.width,ke=Math.floor(Te/x.width),et=Me,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,we,ke,et,xe,z,de,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function F(w,x,z){let de=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(de=i.TEXTURE_3D);let ce=it(w,x),ue=x.source;t.bindTexture(de,w.__webglTexture,i.TEXTURE0+z);let be=n.get(ue);if(ue.version!==be.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let xe=ot.getPrimaries(ot.workingColorSpace),qe=x.colorSpace===Jn?null:ot.getPrimaries(x.colorSpace),Qe=x.colorSpace===Jn||xe===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let se=v(x.image,!1,s.maxTextureSize);se=pe(x,se);let Ee=r.convert(x.format,x.colorSpace),C=r.convert(x.type),Q=T(x.internalFormat,Ee,C,x.normalized,x.colorSpace,x.isVideoTexture);je(de,x);let K,Te=x.mipmaps,Me=x.isVideoTexture!==!0,we=be.__version===void 0||ce===!0,ke=ue.dataReady,et=b(x,se);if(x.isDepthTexture)Q=_(x.format===Yn,x.type),we&&(Me?t.texStorage2D(i.TEXTURE_2D,1,Q,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Q,se.width,se.height,0,Ee,C,null));else if(x.isDataTexture)if(Te.length>0){Me&&we&&t.texStorage2D(i.TEXTURE_2D,et,Q,Te[0].width,Te[0].height);for(let xe=0,qe=Te.length;xe<qe;xe++)K=Te[xe],Me?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ee,C,K.data):t.texImage2D(i.TEXTURE_2D,xe,Q,K.width,K.height,0,Ee,C,K.data);x.generateMipmaps=!1}else Me?(we&&t.texStorage2D(i.TEXTURE_2D,et,Q,se.width,se.height),ke&&I(x,se,Ee,C)):t.texImage2D(i.TEXTURE_2D,0,Q,se.width,se.height,0,Ee,C,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Me&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Q,Te[0].width,Te[0].height,se.depth);for(let xe=0,qe=Te.length;xe<qe;xe++)if(K=Te[xe],x.format!==xn)if(Ee!==null)if(Me){if(ke)if(x.layerUpdates.size>0){let Qe=wc(K.width,K.height,x.format,x.type);for(let Ie of x.layerUpdates){let ft=K.data.subarray(Ie*Qe/K.data.BYTES_PER_ELEMENT,(Ie+1)*Qe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ie,K.width,K.height,1,Ee,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,se.depth,Ee,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Q,K.width,K.height,se.depth,0,K.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,se.depth,Ee,C,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Q,K.width,K.height,se.depth,0,Ee,C,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Me&&we&&t.texStorage2D(i.TEXTURE_2D,et,Q,Te[0].width,Te[0].height);for(let xe=0,qe=Te.length;xe<qe;xe++)K=Te[xe],x.format!==xn?Ee!==null?Me?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ee,K.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Q,K.width,K.height,0,K.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ee,C,K.data):t.texImage2D(i.TEXTURE_2D,xe,Q,K.width,K.height,0,Ee,C,K.data)}else if(x.isDataArrayTexture)if(Me){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Q,se.width,se.height,se.depth),ke)if(x.layerUpdates.size>0){let xe=wc(se.width,se.height,x.format,x.type);for(let qe of x.layerUpdates){let Qe=se.data.subarray(qe*xe/se.data.BYTES_PER_ELEMENT,(qe+1)*xe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,se.width,se.height,1,Ee,C,Qe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,C,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,se.width,se.height,se.depth,0,Ee,C,se.data);else if(x.isData3DTexture)Me?(we&&t.texStorage3D(i.TEXTURE_3D,et,Q,se.width,se.height,se.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,C,se.data)):t.texImage3D(i.TEXTURE_3D,0,Q,se.width,se.height,se.depth,0,Ee,C,se.data);else if(x.isFramebufferTexture){if(we)if(Me)t.texStorage2D(i.TEXTURE_2D,et,Q,se.width,se.height);else{let xe=se.width,qe=se.height;for(let Qe=0;Qe<et;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,Q,xe,qe,0,Ee,C,null),xe>>=1,qe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),se.parentNode!==xe){xe.appendChild(se),d.add(x),xe.onpaint=qe=>{let Qe=qe.changedElements;for(let Ie of d)Qe.includes(Ie.image)&&(Ie.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Qe=i.RGBA,Ie=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Ie,ft,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Me&&we){let xe=Se(Te[0]);t.texStorage2D(i.TEXTURE_2D,et,Q,xe.width,xe.height)}for(let xe=0,qe=Te.length;xe<qe;xe++)K=Te[xe],Me?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ee,C,K):t.texImage2D(i.TEXTURE_2D,xe,Q,Ee,C,K);x.generateMipmaps=!1}else if(Me){if(we){let xe=Se(se);t.texStorage2D(i.TEXTURE_2D,et,Q,xe.width,xe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,C,se)}else t.texImage2D(i.TEXTURE_2D,0,Q,Ee,C,se);E(x)&&x.mipmapsAutoUpdate===!0&&y(de),be.__version=ue.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function W(w,x,z){if(x.image.length!==6)return;let de=it(w,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let ue=n.get(ce);if(ce.version!==ue.__version||de===!0){t.activeTexture(i.TEXTURE0+z);let be=ot.getPrimaries(ot.workingColorSpace),ie=x.colorSpace===Jn?null:ot.getPrimaries(x.colorSpace),se=x.colorSpace===Jn||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let Ie=0;Ie<6;Ie++)!Ee&&!C?Q[Ie]=v(x.image[Ie],!0,s.maxCubemapSize):Q[Ie]=C?x.image[Ie].image:x.image[Ie],Q[Ie]=pe(x,Q[Ie]);let K=Q[0],Te=r.convert(x.format,x.colorSpace),Me=r.convert(x.type),we=T(x.internalFormat,Te,Me,x.normalized,x.colorSpace),ke=x.isVideoTexture!==!0,et=ue.__version===void 0||de===!0,xe=ce.dataReady,qe=b(x,K);je(i.TEXTURE_CUBE_MAP,x);let Qe;if(x.isDepthTexture){if(we=_(x.format===Yn,x.type),et)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,K.width,K.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,K.width,K.height,0,Te,Me,null)}else if(Ee){ke&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,we,K.width,K.height);for(let Ie=0;Ie<6;Ie++){Qe=Q[Ie].mipmaps;for(let ft=0;ft<Qe.length;ft++){let Ct=Qe[ft];x.format!==xn?Te!==null?ke?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Ct.width,Ct.height,Te,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,we,Ct.width,Ct.height,0,Ct.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Ct.width,Ct.height,Te,Me,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,we,Ct.width,Ct.height,0,Te,Me,Ct.data)}}}else{if(Qe=x.mipmaps,ke&&et){Qe.length>0&&qe++;let Ie=Se(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,we,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(C){ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Q[Ie].width,Q[Ie].height,Te,Me,Q[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,Q[Ie].width,Q[Ie].height,0,Te,Me,Q[Ie].data);for(let ft=0;ft<Qe.length;ft++){let Zn=Qe[ft].image[Ie].image;ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,Zn.width,Zn.height,Te,Me,Zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,we,Zn.width,Zn.height,0,Te,Me,Zn.data)}}else{ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Te,Me,Q[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,Te,Me,Q[Ie]);for(let ft=0;ft<Qe.length;ft++){let Ct=Qe[ft];ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,Te,Me,Ct.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,we,Te,Me,Ct.image[Ie])}}}E(x)&&x.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=ce.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function G(w,x,z,de,ce,ue){let be=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),se=T(z.internalFormat,be,ie,z.normalized,z.colorSpace),Ee=n.get(x),C=n.get(z);if(C.__renderTarget=x,!Ee.__hasExternalTextures){let Q=Math.max(1,x.width>>ue),K=Math.max(1,x.height>>ue);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ue,se,Q,K,x.depth,0,be,ie,null):t.texImage2D(ce,ue,se,Q,K,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),B(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ce,C.__webglTexture,0,oe(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ce,C.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let de=x.depthTexture,ce=de&&de.isDepthTexture?de.type:null,ue=_(x.stencilBuffer,ce),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),ue,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,w)}else{let de=x.textures;for(let ce=0;ce<de.length;ce++){let ue=de[ce],be=r.convert(ue.format,ue.colorSpace),ie=r.convert(ue.type),se=T(ue.internalFormat,be,ie,ue.normalized,ue.colorSpace);B(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),se,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(w,x,z){let de=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(x.depthTexture);ce.__renderTarget=x;let ue=de?x.depthTexture.image[0]:x.depthTexture.image;(!ce.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),de?Re(x.depthTexture,0):Ae(x.depthTexture,0);let be=ce.__webglTexture,ie=oe(x),se=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Ee=x.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)B(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,be,0);else if(x.depthTexture.format===Yn)B(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function k(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let de=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),de){let ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,de.removeEventListener("dispose",ce)};de.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=de}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let de=0;de<6;de++)$(x.__webglFramebuffer[de],w,de);else w.texture.mipmaps.length>0?$(x.__webglFramebuffer[0],w,0):$(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[de]),x.__webglDepthbuffer[de]===void 0)x.__webglDepthbuffer[de]=i.createRenderbuffer(),ae(x.__webglDepthbuffer[de],w,!1);else{let ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ae(x.__webglDepthbuffer,w,!1);else{let ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,x,z){let de=n.get(w);x!==void 0&&G(de.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&k(w)}function _e(w){let x=w.texture,z=n.get(w),de=n.get(x);w.addEventListener("dispose",H),D(w);let ce=w.textures,ue=w.isWebGLCubeRenderTarget===!0,be=ce.length>1;if(be||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=x.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let se=0;se<x.mipmaps.length;se++)z.__webglFramebuffer[ie][se]=i.createFramebuffer()}else z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)z.__webglFramebuffer[ie]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,se=ce.length;ie<se;ie++){let Ee=n.get(ce[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&B(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let se=ce[ie];z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let Ee=r.convert(se.format,se.colorSpace),C=r.convert(se.type),Q=T(se.internalFormat,Ee,C,se.normalized,se.colorSpace,w.isXRRenderTarget===!0),K=oe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),je(i.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)G(z.__webglFramebuffer[ie][se],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else G(z.__webglFramebuffer[ie],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(x)?y(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=ce.length;ie<se;ie++){let Ee=ce[ie],C=n.get(Ee),Q=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,C.__webglTexture),je(Q,Ee),G(z.__webglFramebuffer,w,Ee,i.COLOR_ATTACHMENT0+ie,Q,0),E(Ee)&&y(Q)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,de.__webglTexture),je(ie,x),x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)G(z.__webglFramebuffer[se],w,x,i.COLOR_ATTACHMENT0,ie,se);else G(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ie,0);E(x)?y(ie):x.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&k(w)}function R(w){let x=w.textures;for(let z=0,de=x.length;z<de;z++){let ce=x[z];if(E(ce)&&ce.mipmapsAutoUpdate===!0){let ue=A(w),be=n.get(ce).__webglTexture;t.bindTexture(ue,be),y(ue),t.unbindTexture()}}}let ve=[];function ne(w){if(w.samples>0){if(B(w)===!1){let x=w.textures,z=w.width,de=w.height,ce=i.COLOR_BUFFER_BIT,ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(w),ie=x.length>1;if(ie)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);let C=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,z,de,0,0,z,de,ce,i.NEAREST),c===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ve.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);let C=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function oe(w){return Math.min(s.maxSamples,w.samples)}function B(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ye(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function pe(w,x){let z=w.colorSpace,de=w.format,ce=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Ws&&z!==Jn&&(ot.getTransfer(z)===dt?(de!==xn||ce!==Zt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",z)),x}function Se(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ve,this.resetTextureUnits=le,this.getTextureUnits=fe,this.setTextureUnits=De,this.setTexture2D=Ae,this.setTexture2DArray=Fe,this.setTexture3D=Be,this.setTextureCube=Re,this.rebindTextures=re,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=G,this.useMultisampledRTT=B,this.dispose=q}function v_(i,e){function t(n,s=Jn){let r,a=ot.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===dc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===mc)return i.ALPHA;if(n===gc)return i.RGB;if(n===xn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===di)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===Ir||n===Lr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===So||n===bo||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===wo||n===Ao||n===Ro||n===Co||n===Nr||n===Po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===wo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Lo||n===No||n===Do||n===Fo||n===Uo||n===Oo||n===Bo||n===zo||n===Ho||n===Go||n===ko||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===$o||n===Dr||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y_=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,M=typeof XRWebGLBinding!="undefined",p=new Hc,m={},v=t.getContextAttributes(),E=null,y=null,A=[],T=[],_=new ge,b=null,D=null,P=new Yt;P.viewport=new vt;let O=new Yt;O.viewport=new vt;let H=[P,O],Y=new lo,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Ae=A[te];return Ae===void 0&&(Ae=new cs,A[te]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(te){let Ae=A[te];return Ae===void 0&&(Ae=new cs,A[te]=Ae),Ae.getGripSpace()},this.getHand=function(te){let Ae=A[te];return Ae===void 0&&(Ae=new cs,A[te]=Ae),Ae.getHandSpace()};function ee(te){let Ae=T.indexOf(te.inputSource);if(Ae===-1)return;let Fe=A[Ae];Fe!==void 0&&(Fe.update(te.inputSource,te.frame,l||a),Fe.dispatchEvent({type:te.type,data:te.inputSource}))}function J(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",me);for(let te=0;te<A.length;te++){let Ae=T[te];Ae!==null&&(T[te]=null,A[te].disconnect(Ae))}N=null,q=null,p.reset();for(let te in m)delete m[te];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let te=D.camera;te.fov=D.fov,te.zoom=D.zoom,te.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",J),s.addEventListener("inputsourceschange",me),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Be=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=v.stencil?Yn:Gn,Be=v.stencil?Fi:gn);let We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(We),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qt(h.textureWidth,h.textureHeight,{format:xn,type:Zt,depthTexture:new kn(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qt(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function me(te){for(let Ae=0;Ae<te.removed.length;Ae++){let Fe=te.removed[Ae],Be=T.indexOf(Fe);Be>=0&&(T[Be]=null,A[Be].disconnect(Fe))}for(let Ae=0;Ae<te.added.length;Ae++){let Fe=te.added[Ae],Be=T.indexOf(Fe);if(Be===-1){for(let We=0;We<A.length;We++)if(We>=T.length){T.push(Fe),Be=We;break}else if(T[We]===null){T[We]=Fe,Be=We;break}if(Be===-1)break}let Re=A[Be];Re&&Re.connect(Fe)}}function Z(te,Ae){Ae===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Ae.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Ae=te.near,Fe=te.far;p.texture!==null&&(p.depthNear>0&&(Ae=p.depthNear),p.depthFar>0&&(Fe=p.depthFar)),Y.near=O.near=P.near=Ae,Y.far=O.far=P.far=Fe,(N!==Y.near||q!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,q=Y.far),Y.layers.mask=te.layers.mask|6,P.layers.mask=Y.layers.mask&-5,O.layers.mask=Y.layers.mask&-3;let Be=te.parent,Re=Y.cameras;Z(Y,Be);for(let We=0;We<Re.length;We++)Z(Re[We],Be);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&te.isPerspectiveCamera&&(D={camera:te,fov:te.fov,zoom:te.zoom}),le(te,Y,Be)};function le(te,Ae,Fe){Fe===null?te.matrix.copy(Ae.matrixWorld):(te.matrix.copy(Fe.matrixWorld),te.matrix.invert(),te.matrix.multiply(Ae.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Ae.projectionMatrix),te.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Fa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(te){c=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(te){return m[te]};let fe=null;function De(te,Ae){if(u=Ae.getViewerPose(l||a),g=Ae,u!==null){let Fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Be=!1;Fe.length!==Y.cameras.length&&(Y.cameras.length=0,Be=!0);for(let Xe=0;Xe<Fe.length;Xe++){let je=Fe[Xe],it=null;if(f!==null)it=f.getViewport(je);else{let I=d.getViewSubImage(h,je);it=I.viewport,Xe===0&&(e.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(y))}let he=H[Xe];he===void 0&&(he=new Yt,he.layers.enable(Xe),he.viewport=new vt,H[Xe]=he),he.matrix.fromArray(je.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(je.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(it.x,it.y,it.width,it.height),Xe===0&&(Y.matrix.copy(he.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Be===!0&&Y.cameras.push(he)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Xe=d.getDepthInformation(Fe[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,s.renderState)}if(Re&&Re.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<Fe.length;Xe++){let je=Fe[Xe].camera;if(je){let it=m[je];it||(it=new sr,m[je]=it);let he=d.getCameraImage(je);it.sourceTexture=he}}}}for(let Fe=0;Fe<A.length;Fe++){let Be=T[Fe],Re=A[Fe];Be!==null&&Re!==void 0&&Re.update(Be,Ae,l||a)}fe&&fe(te,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),g=null}let Ve=new od;Ve.setAnimationLoop(De),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}},S_=new lt,_d=new Ze;_d.set(-1,0,0,0,1,0,0,0,1);function b_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,y=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_d),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,e,t,n){let s={},r={};function a(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(g(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let E=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=y.length;T<_;T++){let b=y[T];if(Array.isArray(b))for(let D=0,P=b.length;D<P;D++)u(b[D],T,D,A);else u(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,y,A){if(h(v,E,y,A)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let P=_[D],O=M(P,!0);d(P,v.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function h(v,E,y,A){let T=v.value,_=E+"_"+y;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let b=A[_],D=!1;for(let P=0;P<T.length;P++)f(T[P],b,P)===!0&&(D=!0);return D}return f(T,A,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let A=E[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,y=0,A=16;for(let _=0,b=E.length;_<b;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,O=D.length;P<O;P++){let H=D[P],Y=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(E[_])||Array.isArray(H.value),q=y;for(let J=0,me=Y.length;J<me;J++){let Z=Y[J],le=M(Z,N),fe=y%A,De=fe%le.boundary,Ve=fe+De;y+=De,Ve!==0&&A-Ve<le.storage&&(y+=A-Ve),J===0&&(q=y),y+=le.storage}let ee=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ee((y-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let T=y%A;return T>0&&(y+=A-T),v.__size=y,v.__cache={},this}function M(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function w_(){return Cn===null&&(Cn=new Qs(T_,16,16,di,_n),Cn.name="DFG_LUT",Cn.minFilter=$t,Cn.magFilter=$t,Cn.wrapS=Mn,Cn.wrapT=Mn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var nl=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,p=new Set([yo,vo,xo]),m=new Set([Zt,gn,Es,Fi,mo,go]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,H=null,Y=null,N=null,q=null;this._outputColorSpace=Lt;let ee=0,J=0,me=null,Z=-1,le=null,fe=new vt,De=new vt,Ve=null,te=new Je(0),Ae=0,Fe=t.width,Be=t.height,Re=1,We=null,ht=null,Xe=new vt(0,0,Fe,Be),je=new vt(0,0,Fe,Be),it=!1,he=new ii,I=new Ha,F=!1,W=!1,G=new lt,ae=new L,$=new vt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function _e(){return me===null?Re:1}let R=n;function ve(S,U){return t.getContext(S,U)}let ne,oe,B,ye,pe,Se,w,x,z,de,ce,ue,be,ie,se,Ee,C,Q,K,Te,Me,we,ke;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),R===null){let U="webgl2";if(R=ve(U,S),R===null)throw ve(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(S){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),$e("WebGLRenderer: "+S.message),S}function et(){ne=new Og(R),ne.init(),Me=new v_(R,ne),oe=new wg(R,ne,e,Me),B=new __(R,ne),oe.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),Y=R.createFramebuffer(),N=R.createFramebuffer(),q=R.createFramebuffer(),ye=new Hg(R),pe=new i_,Se=new x_(R,ne,B,pe,oe,Me,ye),w=new Ug(P),x=new kf(R),we=new Eg(R,x),z=new Bg(R,x,ye,we),de=new kg(R,z,x,we,ye),Q=new Gg(R,oe,Se),se=new Ag(pe),ce=new n_(P,w,ne,oe,we,se),ue=new b_(P,pe),be=new r_,ie=new u_(ne),C=new bg(P,w,B,de,g,c),Ee=new g_(P,de,oe),ke=new E_(R,ye,oe,B),K=new Tg(R,ne,ye),Te=new zg(R,ne,ye),ye.programs=ce.programs,P.capabilities=oe,P.extensions=ne,P.properties=pe,P.renderLists=be,P.shadowMap=Ee,P.state=B,P.info=ye}M!==Zt&&(D=new Wg(M,t.width,t.height,o,s,r));let xe=new Gc(P,R);this.xr=xe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(S){S!==void 0&&(Re=S,this.setSize(Fe,Be,!1))},this.getSize=function(S){return S.set(Fe,Be)},this.setSize=function(S,U,j=!0){if(xe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=S,Be=U,t.width=Math.floor(S*Re),t.height=Math.floor(U*Re),j===!0&&(t.style.width=S+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Fe*Re,Be*Re).floor()},this.setDrawingBufferSize=function(S,U,j){Fe=S,Be=U,Re=j,t.width=Math.floor(S*j),t.height=Math.floor(U*j),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(M===Zt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(fe)},this.getViewport=function(S){return S.copy(Xe)},this.setViewport=function(S,U,j,V){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,U,j,V),B.viewport(fe.copy(Xe).multiplyScalar(_e()).round())},this.getScissor=function(S){return S.copy(je)},this.setScissor=function(S,U,j,V){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,U,j,V),B.scissor(De.copy(je).multiplyScalar(_e()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(S){B.setScissorTest(it=S)},this.setOpaqueSort=function(S){We=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,j=!0){let V=0;if(S){let X=!1;if(me!==null){let Pe=me.texture.format;X=p.has(Pe)}if(X){let Pe=me.texture.type,Oe=m.has(Pe),Ce=C.getClearColor(),Ne=C.getClearAlpha(),Ge=Ce.r,Ke=Ce.g,rt=Ce.b;Oe?(v[0]=Ge,v[1]=Ke,v[2]=rt,v[3]=Ne,R.clearBufferuiv(R.COLOR,0,v)):(E[0]=Ge,E[1]=Ke,E[2]=rt,E[3]=Ne,R.clearBufferiv(R.COLOR,0,E))}else V|=R.COLOR_BUFFER_BIT}U&&(V|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),C.dispose(),be.dispose(),ie.dispose(),Se.dispose(),pe.dispose(),w.dispose(),de.dispose(),z.dispose(),we.dispose(),ke.dispose(),ce.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Yc),xe.removeEventListener("sessionend",Jc),_i.stop()};function qe(S){S.preventDefault(),qs("WebGLRenderer: Context Lost."),O=!0}function Qe(){qs("WebGLRenderer: Context Restored."),O=!1;let S=ye.autoReset,U=Ee.enabled,j=Ee.autoUpdate,V=Ee.needsUpdate,X=Ee.type;et(),ye.autoReset=S,Ee.enabled=U,Ee.autoUpdate=j,Ee.needsUpdate=V,Ee.type=X}function Ie(S){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ft(S){let U=S.target;U.removeEventListener("dispose",ft),Ct(U)}function Ct(S){Zn(S),pe.remove(S)}function Zn(S){let U=pe.get(S).programs;U!==void 0&&(U.forEach(function(j){ce.releaseProgram(j)}),S.isShaderMaterial&&ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,j,V,X,Pe){U===null&&(U=k);let Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=Rd(S,U,j,V,X);B.setMaterial(V,Oe);let Ne=j.index,Ge=1;if(V.wireframe===!0){if(Ne=z.getWireframeAttribute(j),Ne===void 0)return;Ge=2}let Ke=j.drawRange,rt=j.attributes.position,ze=Ke.start*Ge,at=(Ke.start+Ke.count)*Ge;Pe!==null&&(ze=Math.max(ze,Pe.start*Ge),at=Math.min(at,(Pe.start+Pe.count)*Ge)),Ne!==null?(ze=Math.max(ze,0),at=Math.min(at,Ne.count)):rt!=null&&(ze=Math.max(ze,0),at=Math.min(at,rt.count));let Et=at-ze;if(Et<0||Et===1/0)return;we.setup(X,V,Ce,j,Ne);let gt,mt=K;if(Ne!==null&&(gt=x.get(Ne),mt=Te,mt.setIndex(gt)),X.isMesh)V.wireframe===!0?(B.setLineWidth(V.wireframeLinewidth*_e()),mt.setMode(R.LINES)):mt.setMode(R.TRIANGLES);else if(X.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),B.setLineWidth(zt*_e()),X.isLineSegments?mt.setMode(R.LINES):X.isLineLoop?mt.setMode(R.LINE_LOOP):mt.setMode(R.LINE_STRIP)}else X.isPoints?mt.setMode(R.POINTS):X.isSprite&&mt.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zt=X._multiDrawStarts,He=X._multiDrawCounts,Xt=X._multiDrawCount,ut=Ne?x.get(Ne).bytesPerElement:1,xi=pe.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<Xt;Ht++)xi.setValue(R,"_gl_DrawID",Ht),mt.render(zt[Ht]/ut,He[Ht])}else if(X.isInstancedMesh)mt.renderInstances(ze,Et,X.count);else if(j.isInstancedBufferGeometry){let zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,He=Math.min(j.instanceCount,zt);mt.renderInstances(ze,Et,He)}else mt.render(ze,Et)};function qc(S,U,j,V){H!==null&&S.isNodeMaterial&&H.setObject(V,S),F===!0&&se.setState(S,j,!1),S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=Bt,S.needsUpdate=!0,Rs(S,U,V),S.side=hi,S.needsUpdate=!0,Rs(S,U,V),S.side=nn):Rs(S,U,V)}this.compile=function(S,U,j=null){j===null&&(j=S),H!==null&&H.renderStart(S,U,j),T=ie.get(j),T.init(U),b.push(T),j.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),S!==j&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),W=this.localClippingEnabled,F=se.init(this.clippingPlanes,W),F===!0&&se.setGlobalState(this.clippingPlanes,U),H!==null&&Ee.render(T.state.shadowsArray,j,U);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Ce=Pe[Oe];qc(Ce,j,U,X),V.add(Ce)}else qc(Pe,j,U,X),V.add(Pe)}),T=b.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(S,U,j=null){let V=this.compile(S,U,j);return new Promise(X=>{function Pe(){if(V.forEach(function(Oe){let Ne=pe.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&V.delete(Oe)}),V.size===0){X(S);return}setTimeout(Pe,10)}ne.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ul=null;function wd(S){ul&&ul(S)}function Yc(){_i.stop()}function Jc(){_i.start()}let _i=new od;_i.setAnimationLoop(wd),typeof self!="undefined"&&_i.setContext(self),this.setAnimationLoop=function(S){ul=S,xe.setAnimationLoop(S),S===null?_i.stop():_i.start()},xe.addEventListener("sessionstart",Yc),xe.addEventListener("sessionend",Jc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(S,U);let j=xe.enabled===!0&&xe.isPresenting===!0,V=D!==null&&(me===null||j)&&D.begin(P,me);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(U),U=xe.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,U,me),T=ie.get(S,b.length),T.init(U),T.state.textureUnits=Se.getTextureUnits(),b.push(T),G.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?I.setFromArrayCamera(U):he.setFromProjectionMatrix(G,rn,U.reversedDepth),W=this.localClippingEnabled,F=se.init(this.clippingPlanes,W),A=be.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&dl(Oe,U,-1/0,P.sortObjects)}dl(S,U,0,P.sortObjects),A.finish(),H!==null&&H.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(We,ht),re=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,re&&C.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),F===!0&&se.beginShadows();let X=T.state.shadowsArray;if(Ee.render(X,S,U),F===!0&&se.endShadows(),(V&&D.hasRenderPass())===!1){let Oe=A.opaque,Ce=A.transmissive;if(T.setupLights(),U.isArrayCamera){let Ne=U.cameras;if(Ce.length>0)for(let Ge=0,Ke=Ne.length;Ge<Ke;Ge++){let rt=Ne[Ge];Zc(Oe,Ce,S,rt)}re&&C.render(S);for(let Ge=0,Ke=Ne.length;Ge<Ke;Ge++){let rt=Ne[Ge];$c(A,S,rt,rt.viewport)}}else Ce.length>0&&Zc(Oe,Ce,S,U),re&&C.render(S),$c(A,S,U)}me!==null&&J===0&&(Se.updateMultisampleRenderTarget(me),Se.updateRenderTargetMipmap(me)),V&&D.end(P),S.isScene===!0&&S.onAfterRender(P,S,U),we.resetDefaultState(),Z=-1,le=null,b.pop(),b.length>0?(T=b[b.length-1],Se.setTextureUnits(T.state.textureUnits),F===!0&&se.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function dl(S,U,j,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Oe=U.isArrayCamera?I:he;if(!S.frustumCulled||S.intersectsFrustum(Oe)){V&&$.setFromMatrixPosition(S.matrixWorld).applyMatrix4(G);let Ce=de.update(S),Ne=S.material;Ne.visible&&A.push(S,Ce,Ne,j,$.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Oe=U.isArrayCamera?I:he;if(!S.frustumCulled||S.intersectsFrustum(Oe)){let Ce=de.update(S),Ne=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),$.copy(Ce.boundingSphere.center)),$.applyMatrix4(S.matrixWorld).applyMatrix4(G)),Array.isArray(Ne)){let Ge=Ce.groups;for(let Ke=0,rt=Ge.length;Ke<rt;Ke++){let ze=Ge[Ke],at=Ne[ze.materialIndex];at&&at.visible&&A.push(S,Ce,at,j,$.z,ze,U)}}else Ne.visible&&A.push(S,Ce,Ne,j,$.z,null,U)}}}let Pe=S.children;for(let Oe=0,Ce=Pe.length;Oe<Ce;Oe++)dl(Pe[Oe],U,j,V)}function $c(S,U,j,V){let{opaque:X,transmissive:Pe,transparent:Oe}=S;T.setupLightsView(j),F===!0&&se.setGlobalState(P.clippingPlanes,j),V&&B.viewport(fe.copy(V)),X.length>0&&Hr(X,U,j),Pe.length>0&&Hr(Pe,U,j),Oe.length>0&&Hr(Oe,U,j),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Zc(S,U,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let ze=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Qt(1,1,{generateMipmaps:!0,type:ze?_n:Zt,minFilter:qn,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Pe=T.state.transmissionRenderTarget[V.id],Oe=V.viewport||fe;Pe.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let Ce=P.getRenderTarget(),Ne=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(te),Ae=P.getClearAlpha(),Ae<1&&P.setClearColor(16777215,.5),P.clear(),re&&C.render(j);let Ke=P.toneMapping;P.toneMapping=Rn;let rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),F===!0&&se.setGlobalState(P.clippingPlanes,V),Hr(S,j,V),Se.updateMultisampleRenderTarget(Pe),Se.updateRenderTargetMipmap(Pe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let at=0,Et=U.length;at<Et;at++){let gt=U[at],{object:mt,geometry:zt,material:He,group:Xt}=gt;if(He.side===nn&&mt.layers.test(V.layers)){let ut=He.side;He.side=Bt,He.needsUpdate=!0,Kc(mt,j,V,zt,He,Xt),He.side=ut,He.needsUpdate=!0,ze=!0}}ze===!0&&(Se.updateMultisampleRenderTarget(Pe),Se.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Ce,Ne,Ge),P.setClearColor(te,Ae),rt!==void 0&&(V.viewport=rt),P.toneMapping=Ke}function Hr(S,U,j){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Pe=S.length;X<Pe;X++){let Oe=S[X],{object:Ce,geometry:Ne,group:Ge}=Oe,Ke=Oe.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),Ce.layers.test(j.layers)&&Kc(Ce,U,j,Ne,Ke,Ge)}}function Kc(S,U,j,V,X,Pe){H!==null&&X.isNodeMaterial&&H.setObject(S,X),S.onBeforeRender(P,U,j,V,X,Pe),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(P,U,j,V,S,Pe),X.transparent===!0&&X.side===nn&&X.forceSinglePass===!1?(X.side=Bt,X.needsUpdate=!0,P.renderBufferDirect(j,U,V,X,S,Pe),X.side=hi,X.needsUpdate=!0,P.renderBufferDirect(j,U,V,X,S,Pe),X.side=nn):P.renderBufferDirect(j,U,V,X,S,Pe),S.onAfterRender(P,U,j,V,X,Pe)}function jc(S){let U=0;for(let j of S)j.texture!==null&&U++;return U}function Rs(S,U,j){U.isScene!==!0&&(U=k);let V=pe.get(S),X=T.state.lights,Pe=T.state.shadowsArray,Oe=X.state.version,Ce=ce.getParameters(S,X.state,Pe,U,j,T.state.lightProbeGridArray),Ne=ce.getProgramCacheKey(Ce),Ge=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=w.get(S.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",ft),Ge=new Map,V.programs=Ge,V.programVariants=new Map);let rt=Ge.get(Ne);if(rt!==void 0){if(V.currentProgram===rt&&V.lightsStateVersion===Oe)return eh(S,Ce),rt}else Ce.uniforms=ce.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,j,Ce),S.onBeforeCompile(Ce,P),rt=ce.acquireProgram(Ce,Ne),Ge.set(Ne,rt),V.uniforms=Ce.uniforms;let ze=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ze.clippingPlanes=se.uniform),eh(S,Ce),V.needsLights=Pd(S),V.lightsStateVersion=Oe,V.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=jc(T.state.lightProbeGridArray),V.currentProgram=rt,V.uniformsList=null,rt}function Ad(S,U,j,V,X){let Pe=pe.get(S),Oe=Pe.currentProgram.id+","+V+","+X,Ce=Pe.programVariants.get(Oe);return Ce===void 0?(Ce=Rs(S,U,j),Pe.programVariants.set(Oe,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=V,Pe.toneMapping=X),Ce}function Qc(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Ts.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function eh(S,U){let j=pe.get(S);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Rd(S,U,j,V,X){U.isScene!==!0&&(U=k),Se.resetTextureUnits();let Pe=U.fog,Oe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Ce=me===null?P.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ot.workingColorSpace,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=w.get(V.envMap||Oe,Ne),Ke=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,rt=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Et=!!j.morphAttributes.color,gt=Rn;V.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(gt=P.toneMapping);let mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zt=mt!==void 0?mt.length:0,He=pe.get(V),Xt=T.state.lights;if(F===!0&&(W===!0||S!==le)){let Mt=S===le&&V.id===Z;se.setState(V,S,Mt)}let ut=!1,xi=!1;V.version===He.__version?He.needsLights&&He.lightsStateVersion!==Xt.state.version||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ge||V.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==Ke||He.vertexTangents!==rt||He.morphTargets!==ze||He.morphNormals!==at||He.morphColors!==Et||He.morphTargetsCount!==zt||He.numLightProbeGrids!==jc(T.state.lightProbeGridArray)?ut=!0:(He.outputColorSpace!==Ce||He.toneMapping!==gt)&&(xi=!0):(ut=!0,He.__version=V.version);let Ht=He.currentProgram;(ut===!0||xi===!0)&&(Ht=xi===!0?Ad(V,U,X,Ce,gt):Rs(V,U,X),H&&V.isNodeMaterial&&H.onUpdateProgram(V,Ht,He));let Gr=!1,Kn=!1,vi=!1,ct=Ht.getUniforms(),Ut=He.uniforms;if(B.useProgram(Ht.program)&&(Gr=!0,Kn=!0,vi=!0),V.id!==Z&&(Z=V.id,Kn=!0),Gr||le!==S){B.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ct.setValue(R,"projectionMatrix",S.projectionMatrix),ct.setValue(R,"viewMatrix",S.matrixWorldInverse);let Pt=ct.map.cameraPosition;Pt!==void 0&&Pt.setValue(R,ae.setFromMatrixPosition(S.matrixWorld)),oe.logarithmicDepthBuffer&&ct.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ct.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),le!==S&&(le=S,Kn=!0,vi=!0)}if(He.needsLights&&(Xt.state.sunShadowMap.length>0&&ct.setValue(R,"sunShadowMap",Xt.state.sunShadowMap,Se),Xt.state.directionalShadowMap.length>0&&ct.setValue(R,"directionalShadowMap",Xt.state.directionalShadowMap,Se),Xt.state.spotShadowMap.length>0&&ct.setValue(R,"spotShadowMap",Xt.state.spotShadowMap,Se),Xt.state.pointShadowMap.length>0&&ct.setValue(R,"pointShadowMap",Xt.state.pointShadowMap,Se)),X.isSkinnedMesh){ct.setOptional(R,X,"bindMatrix"),ct.setOptional(R,X,"bindMatrixInverse");let Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ct.setValue(R,"boneTexture",Mt.boneTexture,Se))}X.isBatchedMesh&&(ct.setOptional(R,X,"batchingTexture"),ct.setValue(R,"batchingTexture",X._matricesTexture,Se),ct.setOptional(R,X,"batchingIdTexture"),ct.setValue(R,"batchingIdTexture",X._indirectTexture,Se),ct.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(R,"batchingColorTexture",X._colorsTexture,Se));let cn=j.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Q.update(X,j,Ht),(Kn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,ct.setValue(R,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ut.envMapIntensity.value=U.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=w_()),Kn){if(ct.setValue(R,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&Cd(Ut,vi),Pe&&V.fog===!0&&ue.refreshFogUniforms(Ut,Pe),ue.refreshMaterialUniforms(Ut,V,Re,Be,T.state.transmissionRenderTarget[S.id]),He.needsLights&&He.numLightProbeGrids>0){let Mt=y,Pt=0;for(let Dn of T.state.lightProbeGridArray)Dn.texture!==null&&(Mt.textures[Pt]=Dn.texture,Mt.min[Pt]=Dn.boundingBox.min,Mt.max[Pt]=Dn.boundingBox.max,Mt.resolution[Pt]=Dn.resolution,Pt++);for(let Dn in Mt)Mt[Dn].length=Pt;Ut.probesSH.value=Mt.textures,Ut.probesMin.value=Mt.min,Ut.probesMax.value=Mt.max,Ut.probesResolution.value=Mt.resolution}Ts.upload(R,Qc(He),Ut,Se)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ts.upload(R,Qc(He),Ut,Se),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ct.setValue(R,"center",X.center),ct.setValue(R,"modelViewMatrix",X.modelViewMatrix),ct.setValue(R,"normalMatrix",X.normalMatrix),ct.setValue(R,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Pt=0,Dn=Mt.length;Pt<Dn;Pt++){let nh=Mt[Pt];ke.update(nh,Ht),ke.bind(nh,Ht)}}return Ht}function Cd(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Pd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(S,U,j){let V=pe.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),pe.get(S.texture).__webglTexture=U,pe.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let j=pe.get(S);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,j=0){me=S,ee=U,J=j;let V=null,X=!1,Pe=!1;if(S){let Ce=pe.get(S);if(Ce.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,Ce.__webglFramebuffer),fe.copy(S.viewport),De.copy(S.scissor),Ve=S.scissorTest,B.viewport(fe),B.scissor(De),B.setScissorTest(Ve),Z=-1;return}else if(Ce.__webglFramebuffer===void 0)Se.setupRenderTarget(S);else if(Ce.__hasExternalTextures)Se.rebindTextures(S,pe.get(S.texture).__webglTexture,pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ke=S.depthTexture;if(Ce.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(S.width!==Ke.image.width||S.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ge=pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?V=Ge[U][j]:V=Ge[U],X=!0):S.samples>0&&Se.useMultisampledRTT(S)===!1?V=pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[j]:V=Ge,fe.copy(S.viewport),De.copy(S.scissor),Ve=S.scissorTest}else fe.copy(Xe).multiplyScalar(Re).floor(),De.copy(je).multiplyScalar(Re).floor(),Ve=it;if(j!==0&&(V=Y),B.bindFramebuffer(R.FRAMEBUFFER,V)&&B.drawBuffers(S,V),B.viewport(fe),B.scissor(De),B.setScissorTest(Ve),X){let Ce=pe.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,j)}else if(Pe){let Ce=U;for(let Ne=0;Ne<S.textures.length;Ne++){let Ge=pe.get(S.textures[Ne]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ne,Ge.__webglTexture,j,Ce)}}else if(S!==null&&j!==0){let Ce=pe.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ce.__webglTexture,j)}Z=-1};function th(S){let U=pe.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=oe.textureFormatReadable(S.format),U.__typeReadable=oe.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,j,V,X,Pe,Oe,Ce=0){if(!(S&&S.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){B.bindFramebuffer(R.FRAMEBUFFER,Ne);try{let Ge=S.textures[Ce],Ke=Ge.format,rt=Ge.type;S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce);let ze=th(Ge);if(ze.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&j>=0&&j<=S.height-X&&R.readPixels(U,j,V,X,Me.convert(Ke),Me.convert(rt),Pe)}finally{let Ge=me!==null?pe.get(me).__webglFramebuffer:null;B.bindFramebuffer(R.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,U,j,V,X,Pe,Oe,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(U>=0&&U<=S.width-V&&j>=0&&j<=S.height-X){B.bindFramebuffer(R.FRAMEBUFFER,Ne);let Ge=S.textures[Ce],Ke=Ge.format,rt=Ge.type;S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce);let ze=th(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.bufferData(R.PIXEL_PACK_BUFFER,Pe.byteLength,R.STREAM_READ),R.readPixels(U,j,V,X,Me.convert(Ke),Me.convert(rt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Et=me!==null?pe.get(me).__webglFramebuffer:null;B.bindFramebuffer(R.FRAMEBUFFER,Et);let gt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await wu(R,gt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Pe),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(at),R.deleteSync(gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,j=0){let V=Math.pow(2,-j),X=Math.floor(S.image.width*V),Pe=Math.floor(S.image.height*V),Oe=U!==null?U.x:0,Ce=U!==null?U.y:0;Se.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,j,0,0,Oe,Ce,X,Pe),B.unbindTexture()},this.copyTextureToTexture=function(S,U,j=null,V=null,X=0,Pe=0){let Oe,Ce,Ne,Ge,Ke,rt,ze,at,Et,gt=S.isCompressedTexture?S.mipmaps[Pe]:S.image;if(j!==null)Oe=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Ke=j.min.y,rt=j.isBox3?j.min.z:0;else{let ct=Math.pow(2,-X);Oe=Math.floor(gt.width*ct),Ce=Math.floor(gt.height*ct),S.isDataArrayTexture?Ne=gt.depth:S.isData3DTexture?Ne=Math.floor(gt.depth*ct):Ne=1,Ge=0,Ke=0,rt=0}V!==null?(ze=V.x,at=V.y,Et=V.z):(ze=0,at=0,Et=0);let mt=Me.convert(U.format),zt=Me.convert(U.type),He;U.isData3DTexture?(Se.setTexture3D(U,0),He=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Se.setTexture2DArray(U,0),He=R.TEXTURE_2D_ARRAY):(Se.setTexture2D(U,0),He=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let Xt=B.getParameter(R.UNPACK_ROW_LENGTH),ut=B.getParameter(R.UNPACK_IMAGE_HEIGHT),xi=B.getParameter(R.UNPACK_SKIP_PIXELS),Ht=B.getParameter(R.UNPACK_SKIP_ROWS),Gr=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,gt.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,gt.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,Ge),B.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),B.pixelStorei(R.UNPACK_SKIP_IMAGES,rt);let Kn=S.isDataArrayTexture||S.isData3DTexture,vi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ct=pe.get(S),Ut=pe.get(U),cn=pe.get(ct.__renderTarget),Mt=pe.get(Ut.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,cn.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Pt=0;Pt<Ne;Pt++)Kn&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pe.get(S).__webglTexture,X,rt+Pt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pe.get(U).__webglTexture,Pe,Et+Pt)),R.blitFramebuffer(Ge,Ke,Ge+Oe,Ke+Ce,ze,at,ze+Oe,at+Ce,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||pe.has(S)){let ct=pe.get(S),Ut=pe.get(U);B.bindFramebuffer(R.READ_FRAMEBUFFER,N),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,q);for(let cn=0;cn<Ne;cn++)Kn?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.__webglTexture,X,rt+cn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ct.__webglTexture,X),vi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ut.__webglTexture,Pe,Et+cn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ut.__webglTexture,Pe),X!==0?R.blitFramebuffer(Ge,Ke,Ge+Oe,Ke+Ce,ze,at,ze+Oe,at+Ce,R.COLOR_BUFFER_BIT,R.NEAREST):vi?R.copyTexSubImage3D(He,Pe,ze,at,Et+cn,Ge,Ke,Oe,Ce):R.copyTexSubImage2D(He,Pe,ze,at,Ge,Ke,Oe,Ce);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else vi?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(He,Pe,ze,at,Et,Oe,Ce,Ne,mt,zt,gt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(He,Pe,ze,at,Et,Oe,Ce,Ne,mt,gt.data):R.texSubImage3D(He,Pe,ze,at,Et,Oe,Ce,Ne,mt,zt,gt):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Pe,ze,at,Oe,Ce,mt,zt,gt.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Pe,ze,at,gt.width,gt.height,mt,gt.data):R.texSubImage2D(R.TEXTURE_2D,Pe,ze,at,Oe,Ce,mt,zt,gt);B.pixelStorei(R.UNPACK_ROW_LENGTH,Xt),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ut),B.pixelStorei(R.UNPACK_SKIP_PIXELS,xi),B.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),B.pixelStorei(R.UNPACK_SKIP_IMAGES,Gr),Pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&R.generateMipmap(He),B.unbindTexture()},this.initRenderTarget=function(S){pe.get(S).__webglFramebuffer===void 0&&Se.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Se.setTextureCube(S,0):S.isData3DTexture?Se.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Se.setTexture2DArray(S,0):Se.setTexture2D(S,0),B.unbindTexture()},this.resetState=function(){ee=0,J=0,me=null,B.reset(),we.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var xd="data:image/jpeg;base64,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";var pt=document,Ft=(i,e=pt)=>e.querySelector(i),pi=(i,e=pt)=>Array.from(e.querySelectorAll(i)),al=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(i,e,t)=>Math.min(t,Math.max(e,i)),As=(i,e,t)=>i+(e-i)*t,C_=(i,e,t)=>{let n=In((t-i)/(e-i),0,1);return n*n*(3-2*n)},mi=pi(".station"),Dt=mi.length,Ln=[],Nn=0,Vc=-1;function Wc(){let i=window.innerHeight;Ln=mi.map(t=>{let n=t.offsetTop,s=t.offsetHeight;return Math.max(0,s>i+4?n:n+(s-i)/2)}),Ln[0]=0;let e=pt.documentElement.scrollHeight-i;Ln[Dt-1]=Math.min(Ln[Dt-1],e)}function P_(){let i=window.scrollY;if(i<=Ln[0])return 0;for(let e=0;e<Dt-1;e++)if(i<Ln[e+1])return e+(i-Ln[e])/Math.max(1,Ln[e+1]-Ln[e]);return Dt-1}function $n(i,e){i=In(i,0,Dt-1),window.scrollTo({top:Ln[i],behavior:e||al.matches?"auto":"smooth"})}var Sd=Ft("#rail"),Xc=Ft("#planList"),gi=Ft("#plan"),I_={accueil:"Point de d\xE9part",parcours:"\xC9tudes et exp\xE9riences",mindairy:"App de r\xE9unions IA",crm:"Pilotage commercial",ssd:"App de bureau Electron",kubiq:"React vers React Native",dbmapper:"Bundle open source",gesttravaux:"Symfony et Java",arcade:"Le jeu",competences:"Ma bo\xEEte \xE0 outils",contact:"\xC9cris-moi"};mi.forEach((i,e)=>{let t=i.dataset.name,n=pt.createElement("button");n.type="button",n.setAttribute("aria-label",t),n.innerHTML=`<span>${t}</span>`,n.addEventListener("click",()=>$n(e)),Sd.appendChild(n);let s=pt.createElement("li");s.innerHTML=`<button type="button"><span class="plan-num">${e+1}</span><span class="plan-label"><strong>${t}</strong><small>${I_[i.id]||""}</small></span></button>`,s.firstChild.addEventListener("click",()=>{cl(),$n(e)}),Xc.appendChild(s)});var rl=null;function bd(){rl=pt.activeElement,gi.hidden=!1,pt.body.style.overflow="hidden";let i=pi("button",Xc);(i[Vc]||i[0]).focus()}function cl(){gi.hidden||(gi.hidden=!0,pt.body.style.overflow="",rl&&rl.focus&&rl.focus())}Ft("#planBtn").addEventListener("click",bd);pi("[data-open-plan]").forEach(i=>i.addEventListener("click",bd));Ft("#planClose").addEventListener("click",cl);gi.addEventListener("click",i=>{i.target===gi&&cl()});pi("[data-go]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault(),$n(parseInt(i.dataset.go,10))}));Ft("#prevBtn").addEventListener("click",()=>$n(Math.round(Nn)-1));Ft("#nextBtn").addEventListener("click",()=>$n(Math.round(Nn)+1));pt.addEventListener("keydown",i=>{if(i.key==="Escape"){cl();return}if(!gi.hidden||i.altKey||i.ctrlKey||i.metaKey)return;let e=pt.activeElement&&pt.activeElement.tagName||"";e==="INPUT"||e==="TEXTAREA"||(i.key==="ArrowRight"&&(i.preventDefault(),$n(Math.round(Nn)+1)),i.key==="ArrowLeft"&&(i.preventDefault(),$n(Math.round(Nn)-1)))});gi.addEventListener("keydown",i=>{if(i.key!=="Tab")return;let e=pi("button",gi),t=e[0],n=e[e.length-1];i.shiftKey&&pt.activeElement===t?(i.preventDefault(),n.focus()):!i.shiftKey&&pt.activeElement===n&&(i.preventDefault(),t.focus())});function L_(){let i=In(Math.round(Nn),0,Dt-1);i!==Vc&&(Vc=i,pt.body.classList.toggle("at-start",i===0),Ft("#hudCount").textContent=`${i+1} / ${Dt}`,Ft("#hudName").textContent=mi[i].dataset.name,Ft("#prevBtn").disabled=i===0,Ft("#nextBtn").disabled=i===Dt-1,pi("button",Sd).forEach((e,t)=>{e.classList.toggle("active",t===i),t===i?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current")}),pi("button",Xc).forEach((e,t)=>e.classList.toggle("active",t===i)))}if("IntersectionObserver"in window){let i=new IntersectionObserver(e=>{e.forEach(t=>t.target.classList.toggle("in",t.isIntersecting))},{threshold:.15});mi.forEach(e=>i.observe(e))}else mi.forEach(i=>i.classList.add("in"));var kc=Ft("#toast"),vd;function yd(i){kc.textContent=i,kc.classList.add("show"),clearTimeout(vd),vd=setTimeout(()=>kc.classList.remove("show"),2200)}var Md=Ft("#copyMail");Md.addEventListener("click",()=>{let i=Md.dataset.copy,e=()=>yd("Adresse copi\xE9e"),t=()=>yd("Copie impossible : s\xE9lectionne l\u2019adresse \xE0 la main"),n=()=>{let s=pt.createElement("textarea");s.value=i,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",pt.body.appendChild(s),s.select();let r=!1;try{r=pt.execCommand("copy")}catch{r=!1}s.remove(),r?e():t()};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(i).then(e,n):n()});function hl(){Nn=P_(),L_()}window.addEventListener("scroll",hl,{passive:!0});function Ed(){Wc(),hl()}window.addEventListener("resize",Ed);"ResizeObserver"in window&&new ResizeObserver(Ed).observe(Ft("#stations"));Wc();function N_(){if(!location.hash)return 0;let i=pt.getElementById(decodeURIComponent(location.hash.slice(1))),e=i&&i.closest(".station");return e?mi.indexOf(e):0}var ol=N_();ol>0&&("scrollRestoration"in history&&(history.scrollRestoration="manual"),requestAnimationFrame(()=>{Wc(),$n(ol,!0),hl()}));hl();(function(){let e=Ft("#dbInstalls"),t=Ft("#dbVersion");!e||!window.fetch||fetch("https://packagist.org/packages/dimoussa/doctrine-db-mapper-bundle.json").then(n=>n.ok?n.json():Promise.reject(n.status)).then(n=>{let s=n.package.downloads.total;e.textContent=s>=1e3?(s/1e3).toFixed(1).replace(".",",")+" k":String(s);let r=Object.keys(n.package.versions).filter(a=>/^v?\d+\.\d+\.\d+$/.test(a)).sort((a,o)=>{let c=a.replace(/^v/,"").split(".").map(Number),l=o.replace(/^v/,"").split(".").map(Number);for(let u=0;u<3;u++)if(c[u]!==l[u])return l[u]-c[u];return 0});r.length&&t&&(t.textContent=r[0].replace(/^v/,""))}).catch(()=>{})})();(function(){let e=pi(".fx-curtain");if(!e.length)return;let t=[[255,40,80],[235,40,150],[170,60,255],[90,90,255],[60,150,255]],n=l=>{let u=In(l,0,.999)*(t.length-1),d=Math.floor(u),h=u-d,f=t[d],g=t[d+1];return[f[0]+(g[0]-f[0])*h,f[1]+(g[1]-f[1])*h,f[2]+(g[2]-f[2])*h]},s=e.map((l,u)=>({c:l,x:l.getContext("2d"),seed:u*3.7,visible:!1,strands:Array.from({length:80},(d,h)=>({u:h/79+(Math.random()-.5)*.01,w:2.4+Math.random()*6,ph:Math.random()*6.28,sp:.4+Math.random()*.9,a:.14+Math.random()*.36}))}));function r(l){let u=l.c.getBoundingClientRect(),d=.6;l.W=Math.max(1,Math.round(u.width)),l.H=Math.max(1,Math.round(u.height)),l.c.width=l.W*d,l.c.height=l.H*d,l.x.setTransform(d,0,0,d,0,0),l.grads=null}function a(l,u){let{x:d,W:h,H:f}=l;d.globalCompositeOperation="source-over",d.fillStyle="#000",d.fillRect(0,0,h,f),d.globalCompositeOperation="lighter";let g=Math.sin(u*.15+l.seed)*.12;for(let m of l.strands){let v=Math.sin(u*m.sp+m.ph)*.012,E=m.u+v,y=E*h,A=(E-.5)*h*.42;l.grads||(l.grads=new Map);let T=l.grads.get(m);if(!T){let[_,b,D]=n(m.u);T=d.createLinearGradient(0,0,0,f),T.addColorStop(0,`rgba(${_|0},${b|0},${D|0},0)`),T.addColorStop(.35,`rgba(${_|0},${b|0},${D|0},${(m.a*.35).toFixed(3)})`),T.addColorStop(.8,`rgba(${_|0},${b|0},${D|0},${m.a.toFixed(3)})`),T.addColorStop(1,`rgba(${_|0},${b|0},${D|0},${(m.a*.6).toFixed(3)})`),l.grads.set(m,T)}d.strokeStyle=T,d.lineWidth=m.w,d.beginPath(),d.moveTo(y,0),d.bezierCurveTo(y,f*.45,y+A*.35,f*.75,y+A,f),d.stroke()}d.globalCompositeOperation="source-over";let M=d.createLinearGradient(0,f*.55,0,f);M.addColorStop(0,"rgba(255,255,255,0)"),M.addColorStop(.62,"rgba(255,244,252,0.78)"),M.addColorStop(1,"rgba(17,14,48,1)"),d.fillStyle=M,d.fillRect(0,f*.55,h,f*.45);let p=d.createRadialGradient(h/2,-f*.2,h*.05,h/2,-f*.2,h*.75);p.addColorStop(.6,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,0.85)"),d.fillStyle=p,d.fillRect(0,0,h,f*.7)}if(s.forEach(r),window.addEventListener("resize",()=>s.forEach(r)),"IntersectionObserver"in window){let l=new IntersectionObserver(u=>u.forEach(d=>{let h=s.find(f=>f.c===d.target);h&&(h.visible=d.isIntersecting)}));s.forEach(u=>l.observe(u.c))}else s.forEach(l=>{l.visible=!0});let o=al.matches;if(s.forEach(l=>a(l,0)),o)return;let c=0;(function l(u){if(requestAnimationFrame(l),u-c<40)return;c=u;let d=u/1e3;s.forEach(h=>{h.visible&&((!h.W||h.c.width<2)&&r(h),a(h,d))})})(performance.now())})();var zr=Ft("#scene"),Td=Ft("#loader"),ll=null;try{ll=new nl({canvas:zr,antialias:!0,powerPreference:"high-performance"})}catch{ll=null}ll?(pt.fonts&&pt.fonts.load?Promise.race([Promise.all([pt.fonts.load('700 48px "Funnel Display"'),pt.fonts.load('500 32px "Funnel Sans"')]),new Promise(e=>setTimeout(e,1500))]).catch(()=>{}):Promise.resolve()).then(()=>D_(ll)):(pt.documentElement.classList.add("no-webgl"),Td.classList.add("done"));function D_(i){let e={violet:8747007,violetDeep:4930518,pink:16727435,amber:16758087,ink:1380671,white:15987196,top:3813004,rock:2366302};i.outputColorSpace=Lt,i.toneMapping=Ar,i.toneMappingExposure=1.05;let t=new $s;t.fog=new Js(2760035,.0145);let n=new Yt(50,1,.1,1500),s=new _t;t.add(s);let r=new Ue(new Wn(900,32,16),new on({side:Bt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Je(657188)},horizon:{value:new Je(4860550)},bottom:{value:new Je(2759266)},glow:{value:new Je(16732058)}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 glow; varying vec3 vP;
                void main(){ vec3 d = normalize(vP); float y = d.y;
                vec3 c = mix(horizon, top, smoothstep(0.0, 0.55, y));
                c = mix(c, bottom, smoothstep(0.0, -0.6, y));
                c += vec3(0.16, 0.05, 0.2) * (1.0 - smoothstep(-0.5, 0.0, y)) * 0.35;
                float g = pow(max(0.0, dot(d, normalize(vec3(0.35, -0.02, -1.0)))), 6.0);
                c += glow * g * 0.55 * (1.0 - smoothstep(0.05, 0.4, abs(y)));
                gl_FragColor = vec4(c, 1.0); }`}));r.renderOrder=-10,s.add(r);{let F=new Float32Array(4200);for(let ae=0;ae<1400;ae++){let $=Math.random()*2-1,k=Math.random()*Math.PI*2,re=Math.abs($)*.95+.03,_e=Math.sqrt(1-re*re);F[ae*3]=Math.cos(k)*_e*700,F[ae*3+1]=re*700,F[ae*3+2]=Math.sin(k)*_e*700}let W=new yt;W.setAttribute("position",new Jt(F,3));let G=new ds(W,new Ai({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.75,fog:!1,depthWrite:!1}));s.add(G)}t.add(new Mr(10853631,2757184,1.25));let a=new vs(16767468,2);a.position.set(25,40,20),t.add(a);let o=new vs(16732058,1.1);o.position.set(-30,10,-40),t.add(o);let c=7,l=()=>(c=c*16807%2147483647,(c-1)/2147483646),u=(I,F={})=>new ai({color:I,roughness:.85,metalness:.05,flatShading:!0,...F}),d=(I,F=1.6)=>new ai({color:I,emissive:I,emissiveIntensity:F,roughness:.4}),h={top:u(e.top),rock:u(e.rock),white:u(15329023),ink:u(1775176,{flatShading:!1,roughness:.5}),violet:u(e.violet),pink:u(e.pink),amber:u(e.amber),deep:u(e.violetDeep),gPink:d(e.pink),gViolet:d(e.violet,1.2),gAmber:d(e.amber,1.8),gWhite:d(16777215,.9)};function f(I,F,W){let G=I.attributes.position;for(let ae=0;ae<G.count;ae++){let $=G.getY(ae);W!==void 0&&$>=W||G.setXYZ(ae,G.getX(ae)+(l()-.5)*F,$+(l()-.5)*F*.6,G.getZ(ae)+(l()-.5)*F)}return I.computeVertexNormals(),I}function g(I,F,W=.55){let G=pt.createElement("canvas");G.width=G.height=128;let ae=G.getContext("2d"),$=ae.createRadialGradient(64,64,0,64,64,64);$.addColorStop(0,"rgba(255,255,255,1)"),$.addColorStop(.35,"rgba(255,255,255,0.35)"),$.addColorStop(1,"rgba(255,255,255,0)"),ae.fillStyle=$,ae.fillRect(0,0,128,128);let k=new hs(new Ei({map:new Ri(G),color:I,transparent:!0,opacity:W,depthWrite:!1,blending:ui}));return k.scale.set(F,F,1),k}function M(I,{size:F=.7,bg:W="rgba(14,11,46,0.88)",fg:G="#F3F1FC",border:ae="rgba(255,255,255,0.18)",weight:$=700}={}){let R=pt.createElement("canvas"),ve=R.getContext("2d");ve.font=`${$} 64px "Funnel Display", "Funnel Sans", sans-serif`;let ne=Math.ceil(ve.measureText(I).width)+68,oe=104;R.width=ne*2/2,R.height=oe*2/2,ve.scale(2/2,2/2),ve.font=`${$} 64px "Funnel Display", "Funnel Sans", sans-serif`,ve.fillStyle=W,ve.strokeStyle=ae,ve.lineWidth=3,ve.beginPath(),ve.roundRect(2,2,ne-4,oe-4,(oe-4)/2),ve.fill(),ve.stroke(),ve.fillStyle=G,ve.textBaseline="middle",ve.textAlign="center",ve.fillText(I,ne/2,oe/2+3);let B=new Ri(R);B.colorSpace=Lt,B.anisotropy=4;let ye=new hs(new Ei({map:B,transparent:!0,depthWrite:!1,fog:!0}));return ye.scale.set(F*ne/oe,F,1),ye.renderOrder=5,ye}function p(I,F,W,G,ae){let $=new ri,k=-I/2,re=-F/2;$.moveTo(k+W,re),$.lineTo(k+I-W,re),$.quadraticCurveTo(k+I,re,k+I,re+W),$.lineTo(k+I,re+F-W),$.quadraticCurveTo(k+I,re+F,k+I-W,re+F),$.lineTo(k+W,re+F),$.quadraticCurveTo(k,re+F,k,re+F-W),$.lineTo(k,re+W),$.quadraticCurveTo(k,re,k+W,re);let _e=new gr($,{depth:G,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:6});return _e.translate(0,0,-G/2),new Ue(_e,ae)}function m(I,F,W,G){let ae=pt.createElement("canvas");ae.width=W,ae.height=G;let $=new Ri(ae);return $.colorSpace=Lt,$.anisotropy=4,{mesh:new Ue(new An(I,F),new wn({map:$,toneMapped:!1})),ctx:ae.getContext("2d"),tex:$,w:W,h:G}}function v(I,F,W,G,ae,$){I.beginPath(),I.roundRect(F,W,G,ae,$),I.fill()}let E=[],y=[];function A(I,F){let W=new _t,G=f(new Ot(F,F*.95,.9,11,1),.25,.44),ae=new Ue(G,h.top);W.add(ae);let $=f(new Vn(F*.95,F*1.7,11,4),.6,1e9);$.rotateX(Math.PI);let k=new Ue($,h.rock);k.position.y=-.45-F*.85,W.add(k);let re=4+Math.floor(l()*4);for(let R=0;R<re;R++){let ve=Math.PI*1.05+l()*Math.PI*.9,ne=F*(.7+l()*.2);if(l()>.45){let oe=.9+l()*1.2,B=new Ue(new Vn(.35+l()*.2,oe,6),l()>.6?h.pink:h.violet);B.position.set(Math.cos(ve)*ne,.45+oe/2,Math.sin(ve)*ne),W.add(B)}else{let oe=.25+l()*.35,B=new Ue(new fs(oe,0),h.rock);B.position.set(Math.cos(ve)*ne,.45+oe*.5,Math.sin(ve)*ne),W.add(B)}}let _e=g(e.pink,F*3.2,.32);return _e.position.y=-F*1.3,W.add(_e),ae.userData.station=I,k.userData.station=I,y.push(ae,k),W}let T=[];T.push(I=>{let F=new Ue(new Ot(.75,1.15,5.5,12),h.white);F.position.y=3.2,I.add(F);for(let pe of[1.6,3.4]){let Se=new Ue(new Ot(.98-pe*.06,1.02-pe*.06,.5,12),h.pink);Se.position.y=pe+.45,I.add(Se)}let W=new Ue(new Ot(1.15,1.15,.2,12),h.ink);W.position.y=6.05,I.add(W);let G=new Ue(new Ot(.6,.6,.9,12),h.gAmber);G.position.y=6.6,I.add(G);let ae=new Ue(new Vn(.9,.9,12),h.pink);ae.position.y=7.5,I.add(ae);let $=g(e.amber,5,.6);$.position.y=6.6,I.add($);let k=new _t;k.position.y=6.6,I.add(k);let re=new Vn(1.8,15,24,1,!0);re.translate(0,-7.5,0),re.rotateZ(Math.PI/2);let _e=new wn({color:16763362,transparent:!0,opacity:.07,blending:ui,depthWrite:!1,side:nn,fog:!1}),R=new Ue(re,_e);k.add(R);let ve=new _t;ve.add(p(2.7,3.1,.3,.16,h.pink));let ne=new vr().load(xd);ne.colorSpace=Lt,ne.anisotropy=4;let oe=new Ue(new An(2.4,2.8),new wn({map:ne,toneMapped:!1}));oe.position.z=.14,ve.add(oe),ve.position.set(-3.4,3.4,1.6),ve.rotation.y=.32,I.add(ve);let B=g(e.pink,6,.3);B.position.set(-3.4,3.4,1.2),I.add(B);let ye=new Ue(new Ot(.5,.7,.5,8),h.deep);return ye.position.set(-3.4,.7,1.6),I.add(ye),pe=>{k.rotation.y=pe*.6,ve.position.y=3.4+Math.sin(pe*1.1)*.15,ve.rotation.y=.32+Math.sin(pe*.5)*.06}}),T.push(I=>{let F=["2023","2024","2025","2026"],W=[];return F.forEach((G,ae)=>{let $=1+ae*.9,k=-.9+ae*.6,re=Math.sin(k)*2.8,_e=Math.cos(k)*1.6-.6,R=new Ue(new Ot(.55,.65,$,7),h.deep);R.position.set(re,.45+$/2,_e),I.add(R);let ve=new Ue(new Ot(.62,.62,.22,7),ae===3?h.gPink:h.gViolet);ve.position.set(re,.45+$+.11,_e),I.add(ve),W.push(ve);let ne=M(G,{size:.5,bg:ae===3?"#FF3D8B":"rgba(14,11,46,0.88)"});ne.position.set(re,.45+$+1,_e),I.add(ne)}),G=>{W.forEach((ae,$)=>{ae.position.y+=Math.sin(G*2+$)*.002})}}),T.push(I=>{let F=new _t,W=p(3.1,6.2,.45,.3,h.ink);F.add(W);let G=m(2.8,5.8,420,870);G.mesh.position.z=.21,F.add(G.mesh),F.position.set(.4,4.2,0),F.rotation.set(-.08,-.32,.04),I.add(F);let ae=[];[[-2.6,5.6,.8,h.white],[2.9,3.4,.5,h.pink],[-2.2,2.6,1.2,h.violet]].forEach(([oe,B,ye,pe],Se)=>{let w=new _t;w.add(p(1.5,.9,.4,.2,pe));for(let x=0;x<3;x++){let z=new Ue(new Wn(.09,8,6),pe===h.white?h.ink:h.white);z.position.set(-.32+x*.32,0,.17),w.add(z)}w.position.set(oe,B,ye),w.userData.y=B,w.userData.k=Se,I.add(w),ae.push(w)});let $=M(" App Store",{size:.55,bg:"#ffffff",fg:"#0E0B2E",border:"rgba(0,0,0,0)"});$.position.set(.4,8.1,0),I.add($);let k=G.ctx,re=G.w,_e=G.h,R=0,ve=[];for(let oe=0;oe<9;oe++)ve.push({who:oe%3,w:.45+Math.random()*.45});function ne(oe){k.fillStyle="#100C2C",k.fillRect(0,0,re,_e),k.fillStyle="#F3F1FC",k.font='700 44px "Funnel Display", sans-serif',k.textBaseline="alphabetic",k.fillText("Mindairy",34,84),k.fillStyle="#B9B4DB",k.font='500 24px "Funnel Sans", sans-serif',k.fillText("R\xE9union d'\xE9quipe",34,122),k.fillStyle="rgba(255,61,139,0.16)",v(k,34,146,230,46,23),k.fillStyle=Math.sin(oe*5)>-.2?"#FF3D8B":"#7a2550",k.beginPath(),k.arc(60,169,9,0,Math.PI*2),k.fill();let B=768+Math.floor(oe);k.fillStyle="#FFD1E3",k.font='600 22px "Funnel Sans", sans-serif',k.fillText(`En cours  ${String(Math.floor(B/60)).padStart(2,"0")}:${String(B%60).padStart(2,"0")}`,80,177);let ye=34,pe=(re-68)/ye;for(let x=0;x<ye;x++){let de=(Math.abs(Math.sin(oe*3.1+x*.55)*Math.sin(oe*1.7+x*.23))*.85+.08)*120;k.fillStyle=x%5===0?"#FF3D8B":"#8577FF",v(k,34+x*pe+2,290-de/2,pe-5,de,4)}k.fillStyle="#F3F1FC",k.font='700 28px "Funnel Display", sans-serif',k.fillText("Transcription",34,400),k.save(),k.beginPath(),k.rect(0,420,re,300),k.clip();let Se=oe*22%70,w=["#FFB547","#8577FF","#FF3D8B"];for(let x=0;x<6;x++){let z=ve[(x+Math.floor(oe*22/70))%ve.length],de=440+x*70-Se;k.fillStyle=w[z.who],k.beginPath(),k.arc(56,de+18,18,0,Math.PI*2),k.fill(),k.fillStyle="rgba(243,241,252,0.85)",v(k,90,de+6,(re-130)*z.w,12,6),k.fillStyle="rgba(185,180,219,0.5)",v(k,90,de+26,(re-130)*z.w*.7,10,5)}k.restore(),k.fillStyle="#FF3D8B",v(k,34,735,re-68,104,22),k.fillStyle="#fff",k.font='700 26px "Funnel Display", sans-serif',k.fillText("R\xE9sum\xE9 IA pr\xEAt",60,778),k.font='500 21px "Funnel Sans", sans-serif',k.fillStyle="rgba(255,255,255,0.88)",k.fillText("3 d\xE9cisions, 5 actions, 4 p\xF4les",60,812),G.tex.needsUpdate=!0}return ne(0),(oe,B,ye)=>{ae.forEach(pe=>{pe.position.y=pe.userData.y+Math.sin(oe*1.4+pe.userData.k*2)*.25,pe.rotation.y=Math.sin(oe*.8+pe.userData.k)*.25}),F.rotation.y=-.32+Math.sin(oe*.5)*.06,ye&&(R+=B,R>1/24&&(R=0,ne(oe)))}}),T.push(I=>{let F=new Ue(new bt(6.4,.25,3.6),h.ink);F.position.y=.6,I.add(F);let W=new Tr(6,6,8747007,3813004);W.position.y=.74,W.scale.z=3.4/6,I.add(W);let G=[1.3,2.1,1.7,3,2.5,3.8],ae=G.map((B,ye)=>{let pe=new ai({color:new Je(e.violet).lerp(new Je(e.pink),ye/5),roughness:.45,emissive:new Je(e.violet).lerp(new Je(e.pink),ye/5),emissiveIntensity:.25}),Se=new Ue(new bt(.62,1,.62),pe);return Se.geometry.translate(0,.5,0),Se.position.set(-2.5+ye,.74,.3),Se.userData.h=B,Se.scale.y=.05,I.add(Se),Se}),$=G.map((B,ye)=>new L(-2.5+ye,.74+B+.45,.3)),k=new Ci($),re=new Ue(new Ii(k,60,.05,6),h.gAmber);I.add(re),re.scale.y=.05,re.position.y=0;let _e=new _t,R=[[.42,h.gViolet],[.28,h.gPink],[.18,h.gAmber],[.12,h.white]],ve=0;R.forEach(([B,ye])=>{let pe=new Ue(new Xn(1.15,.28,8,40,B*Math.PI*2-.06),ye);pe.rotation.z=ve,ve+=B*Math.PI*2,_e.add(pe)}),_e.position.set(2.6,5.6,-1.2),I.add(_e);let ne=M("Pipeline commercial",{size:.5});ne.position.set(-1,5.9,.3),I.add(ne);let oe=0;return(B,ye,pe,Se)=>{oe=As(oe,Se>.5?1:.05,1-Math.exp(-ye*2.5)),ae.forEach((w,x)=>{let z=w.userData.h*(.85+Math.sin(B*1.2+x)*.08);w.scale.y=Math.max(.05,z*In(oe*1.4-x*.08,0,1))}),re.scale.y=In((oe-.6)*2.5,.02,1),re.position.y=(1-re.scale.y)*.74,_e.rotation.y=Math.sin(B*.6)*.5,_e.rotation.z=B*.25}}),T.push(I=>{let F=[];for(let ne=0;ne<3;ne++){let oe=new _t;oe.add(new Ue(new bt(1.9,.32,1.2),h.ink));let B=new Ue(new bt(.5,.34,1.22),h.gPink);B.position.x=-.55,oe.add(B),oe.position.set(-2.8,1+ne*.9,.6-ne*.3),oe.rotation.y=.25,I.add(oe),F.push(oe)}let W=new _t,G=p(4.2,3.6,.25,.18,h.white);W.add(G);let ae=new Ue(new bt(3.8,.38,.05),h.deep);ae.position.set(0,1.4,.15),W.add(ae);let $=[],k=new bt(.56,.34,.05);for(let ne=0;ne<6;ne++)for(let oe=0;oe<6;oe++){let B=new ai({color:14276085,emissive:e.amber,emissiveIntensity:0,roughness:.6}),ye=new Ue(k,B);ye.position.set(-1.6+oe*.64,.95-ne*.45,.15),W.add(ye),$.push(ye)}W.position.set(1.7,3,-.4),W.rotation.y=-.3,I.add(W);let re=M("Google Sheets",{size:.48});re.position.set(1.7,5.4,-.4),I.add(re);let _e=F.map((ne,oe)=>{let B=ne.position.clone().add(new L(.95,0,0)),ye=new L(-.2,3.6-oe*.6,-.1),pe=new ms(B,B.clone().add(new L(1.3,.4,.3)),ye.clone().add(new L(-1.2,0,.3)),ye);I.add(new Ue(new Ii(pe,30,.05,6),h.violet));let Se=new Ue(new Wn(.13,10,8),h.gAmber);return I.add(Se),{curve:pe,dot:Se,k:oe}}),R=0,ve=0;return(ne,oe,B)=>{_e.forEach(ye=>{let pe=(ne*.45+ye.k/3)%1;ye.dot.position.copy(ye.curve.getPoint(pe))}),F.forEach((ye,pe)=>{ye.position.y=1+pe*.9+Math.sin(ne*1.3+pe)*.06}),B&&(ve+=oe,ve>.14&&(ve=0,$[R%$.length].material.emissiveIntensity=1.3,R++,R%$.length===0&&$.forEach(ye=>{ye.material.emissiveIntensity=0})),$.forEach(ye=>{ye.material.emissiveIntensity>.35&&(ye.material.emissiveIntensity-=oe*.25)}))}}),T.push(I=>{let F=new _t;F.add(p(4.6,3.1,.2,.18,h.ink));let W=m(4.3,2.75,640,410);W.mesh.position.z=.15,F.add(W.mesh),F.position.set(-1.6,2.6,-.3),F.rotation.y=.28,I.add(F);let G=new _t;G.add(p(1.5,3,.25,.2,h.ink));let ae=m(1.32,2.8,220,466);ae.mesh.position.z=.16,G.add(ae.mesh),G.position.set(2.5,2.2,.6),G.rotation.y=-.35,I.add(G);let $=(ne,oe)=>{let B=ne.ctx,ye=ne.w,pe=ne.h;B.fillStyle="#F4F2FF",B.fillRect(0,0,ye,pe),B.fillStyle="#2B2370",B.fillRect(0,0,ye,oe?58:46),B.fillStyle="#fff",B.font=`700 ${oe?26:24}px "Funnel Display", sans-serif`,B.fillText("kubiq",oe?18:22,oe?38:31),oe||["#FF6B6B","#FFB547","#4ADE80"].forEach((x,z)=>{B.fillStyle=x,B.beginPath(),B.arc(ye-70+z*22,23,6,0,7),B.fill()});let Se=oe?1:2,w=(ye-24*(Se+1))/Se;for(let x=0;x<(oe?3:4);x++){let z=24+x%Se*(w+24),de=(oe?76:66)+Math.floor(x/Se)*(oe?128:170);B.fillStyle="#fff",v(B,z,de,w,oe?112:150,14),B.fillStyle=x%2?"#FF3D8B":"#8577FF",B.beginPath(),B.arc(z+26,de+26,14,0,7),B.fill(),B.fillStyle="#2B2370",v(B,z+50,de+18,w*.45,10,5),B.fillStyle="#C9C3F0",v(B,z+16,de+52,w-32,9,4),v(B,z+16,de+70,(w-32)*.7,9,4),oe||(B.fillStyle="#E8E4FF",v(B,z+16,de+92,w-32,42,8))}ne.tex.needsUpdate=!0};$(W,!1),$(ae,!0);let k=new L(.5,3.6,.1),re=new L(2.2,3.4,.7),_e=new si(k,new L(1.3,6.2,.4),re),R=[];for(let ne=0;ne<7;ne++){let oe=new Ue(new Wn(.11,8,6),ne%2?h.gPink:h.gViolet);I.add(oe),R.push(oe)}let ve=M("React vers React Native",{size:.46});return ve.position.set(.5,6.6,.2),I.add(ve),ne=>{R.forEach((oe,B)=>oe.position.copy(_e.getPoint((ne*.35+B/R.length)%1))),G.position.y=2.2+Math.sin(ne*1.2)*.1}}),T.push(I=>{let F=[];for(let ne=0;ne<3;ne++){let oe=new Ue(new Ot(1.35,1.35,.75,24),ne===2?h.violet:h.deep);oe.position.set(-1.4,1+ne*.95,0),I.add(oe);let B=new Ue(new Xn(1.36,.05,6,40),h.gPink);B.rotation.x=Math.PI/2,B.position.set(-1.4,1.38+ne*.95,0),I.add(B),F.push(oe)}let W=new _t;W.add(p(4.4,3,.22,.2,h.ink));let G=m(4.1,2.7,600,395);G.mesh.position.z=.16,W.add(G.mesh),W.position.set(1.9,3.5,.2),W.rotation.y=-.22,I.add(W);let ae=M("Packagist",{size:.48});ae.position.set(1.9,5.5,.2),I.add(ae);let $=new si(new L(-.1,3,0),new L(.1,4.4,.2),new L(.1,3.6,.3));I.add(new Ue(new Ii($,20,.04,6),h.violet));let k=[["#B9B4DB","$ php bin/console dbmapper:generate-entities"],["#B9B4DB","Analyse du sch\xE9ma de la base\u2026"],["#FFB547","Tables ManyToMany : user_roles, post_tags"],["#7CF0B0","+ User.php  [2 OneToMany] [1 ManyToMany]"],["#7CF0B0","+ Post.php  [1 OneToMany] [1 ManyToMany]"],["#7CF0B0","+ Comment.php"],["#FF8FB8","Base synchronis\xE9e avec le mapping."],["#F3F1FC","G\xE9n\xE9ration termin\xE9e."]],re=-1;function _e(ne,oe){let B=G.ctx,ye=G.w,pe=G.h;B.fillStyle="#0D0A26",B.fillRect(0,0,ye,pe),B.fillStyle="#1C1750",B.fillRect(0,0,ye,38),["#FF6B6B","#FFB547","#4ADE80"].forEach((Se,w)=>{B.fillStyle=Se,B.beginPath(),B.arc(22+w*22,19,6,0,7),B.fill()}),B.fillStyle="#B9B4DB",B.font='600 17px "Funnel Sans", sans-serif',B.fillText("dbmapper",96,25),B.font='500 19px ui-monospace, "Cascadia Mono", Consolas, monospace';for(let Se=0;Se<=Math.min(ne,k.length-1);Se++)B.fillStyle=k[Se][0],B.fillText(k[Se][1],20,72+Se*40);oe&&ne<k.length&&(B.fillStyle="#FF3D8B",B.fillRect(20,58+(ne+1)*40,11,20)),G.tex.needsUpdate=!0}_e(k.length-1,!1);let R=0,ve=0;return(ne,oe,B)=>{F.forEach((ye,pe)=>{ye.rotation.y=ne*(.2+pe*.1)}),W.position.y=3.5+Math.sin(ne*1.1)*.08,B&&(R+=oe,ve+=oe,R>(re>=k.length-1?2.2:.55)?(R=0,re=re>=k.length-1?-1:re+1,_e(re,!0)):ve>.4&&(ve=0,_e(re,Math.floor(ne*2.5)%2===0)))}}),T.push(I=>{let F=new Ue(new bt(2.6,1.9,2.1),h.white);F.position.set(-1.3,1.4,.3),I.add(F);let W=new Ue(new Vn(2.1,1.3,4),h.pink);W.rotation.y=Math.PI/4,W.position.set(-1.3,3,.3),W.scale.z=.85,I.add(W),[[-1.9,1.5],[-.7,1.5]].forEach(([ne,oe])=>{let B=new Ue(new An(.5,.5),h.gAmber);B.position.set(ne,oe,1.36),I.add(B)});let G=new Ue(new An(.5,.9),h.deep);G.position.set(-1.3,.9,1.36),I.add(G);let ae=new Ue(new bt(.28,6.4,.28),h.amber);ae.position.set(2,3.6,-.6),I.add(ae);let $=new _t;$.position.set(2,6.7,-.6),I.add($);let k=new Ue(new bt(5.6,.22,.22),h.amber);k.position.x=-1.6,$.add(k);let re=new Ue(new bt(.7,.5,.5),h.ink);re.position.x=.9,$.add(re);let _e=new _t;_e.position.x=-3.4,$.add(_e);let R=new Ue(new Ot(.02,.02,2.2,4),h.white);R.position.y=-1.1,_e.add(R);let ve=new Ue(new bt(.7,.45,.7),h.violet);return ve.position.y=-2.4,_e.add(ve),ne=>{$.rotation.y=Math.sin(ne*.35)*.6,_e.rotation.z=Math.sin(ne*1.3)*.08}}),T.push(I=>{let F=new _t,W=new Ue(new bt(2.6,4.8,1.9),h.deep);W.position.y=2.4,F.add(W);let G=new Ue(new bt(.12,5,2),h.pink);G.position.set(-1.33,2.5,0),F.add(G);let ae=G.clone();ae.position.x=1.33,F.add(ae);let $=m(2.4,.7,384,112);$.mesh.position.set(0,4.45,.96),F.add($.mesh);{let C=$.ctx,Q=C.createLinearGradient(0,0,384,0);Q.addColorStop(0,"#FF3D8B"),Q.addColorStop(1,"#8577FF"),C.fillStyle=Q,C.fillRect(0,0,384,112),C.fillStyle="#fff",C.font='800 58px "Funnel Display", sans-serif',C.textAlign="center",C.textBaseline="middle",C.fillText("Arcade",192,60),$.tex.needsUpdate=!0}let k=m(2.1,2.2,256,268);k.mesh.position.set(0,2.95,.97),k.mesh.rotation.x=-.12,F.add(k.mesh);let re=new Ue(new bt(2.6,.35,1),h.ink);re.position.set(0,1.75,1.2),re.rotation.x=.35,F.add(re);let _e=new Ue(new Ot(.05,.05,.4,6),h.white);_e.position.set(-.6,2.05,1.25),F.add(_e);let R=new Ue(new Wn(.14,10,8),h.gPink);R.position.set(-.6,2.27,1.25),F.add(R),[.3,.7].forEach((C,Q)=>{let K=new Ue(new Ot(.12,.12,.08,12),Q?h.gAmber:h.gViolet);K.position.set(C,1.98,1.3),K.rotation.x=.35,F.add(K)}),F.position.y=.45,F.rotation.y=.12,F.scale.setScalar(1.15),I.add(F);let ve=g(e.violet,6,.35);ve.position.set(0,3.4,1.4),I.add(ve);let ne=k.ctx,oe=k.w,B=k.h,ye=7,pe=6,Se=(oe-16)/ye,w=16,x=["#FF3D8B","#FF6FA8","#FF8FB8","#FFB547","#8577FF","#C9C3FF"],z,de=0,ce=()=>{z=Array.from({length:pe*ye},()=>!0)};ce();let ue={x:oe/2,y:B-60,vx:150,vy:-170},be=oe/2,ie=0;function se(C){ue.x+=ue.vx*C,ue.y+=ue.vy*C,(ue.x<6||ue.x>oe-6)&&(ue.vx*=-1,ue.x=In(ue.x,6,oe-6)),ue.y<34&&(ue.vy=Math.abs(ue.vy)),be=As(be,ue.x+Math.sin(ue.y*.05)*14,1-Math.exp(-C*9)),ue.y>B-26&&ue.vy>0&&(ue.vy=-Math.abs(ue.vy),ue.vx+=(ue.x-be)*2.2,ue.vx=In(ue.vx,-220,220),Math.abs(ue.vx)<60&&(ue.vx=60*Math.sign(ue.vx||1)));let Q=Math.floor((ue.x-8)/Se),K=Math.floor((ue.y-40)/(w+4));K>=0&&K<pe&&Q>=0&&Q<ye&&z[K*ye+Q]&&(z[K*ye+Q]=!1,ue.vy*=-1,de+=10*(pe-K),z.filter(Boolean).length<ye*pe*.35&&ce())}function Ee(){ne.fillStyle="#0D0A26",ne.fillRect(0,0,oe,B),ne.fillStyle="#F3F1FC",ne.font='700 16px "Funnel Display", sans-serif',ne.textBaseline="alphabetic",ne.fillText(`Score ${de}`,10,22);for(let C=0;C<pe;C++)for(let Q=0;Q<ye;Q++)z[C*ye+Q]&&(ne.fillStyle=x[C],v(ne,8+Q*Se+2,40+C*(w+4),Se-4,w,3));ne.fillStyle="#FF3D8B",v(ne,be-28,B-20,56,8,4),ne.fillStyle="#fff",ne.beginPath(),ne.arc(ue.x,ue.y,5,0,7),ne.fill(),k.tex.needsUpdate=!0}return Ee(),(C,Q,K)=>{if(!K)return;let Te=Math.min(Q,.05);se(Te/2),se(Te/2),ie+=Q,ie>1/30&&(ie=0,Ee())}}),T.push(I=>{let F=new Ue(new _s(1.2,1),h.gViolet);F.position.y=4,I.add(F);let W=new us(new or(new _s(1.5,1)),new wi({color:e.pink,transparent:!0,opacity:.6}));W.position.y=4,I.add(W);{let $=g(e.violet,7,.5);$.position.y=4,I.add($)}let G=["React","Symfony","AWS","Next.js","n8n","Docker","OpenAI","TypeScript"],ae=[];return G.forEach(($,k)=>{let re=k%3,_e=2.4+re*1,R=[.25,-.35,.55][re],ve=M($,{size:.4,bg:k%2?"rgba(14,11,46,0.9)":"rgba(133,119,255,0.92)"});I.add(ve);let ne=Math.floor(k/3),oe=re===2?2:3;ae.push({s:ve,radius:_e,tilt:R,speed:.16,phase:ne/oe*Math.PI*2+re*1.05})}),[2.4,3.4,4.4].forEach(($,k)=>{let re=new Ue(new Xn($,.02,4,80),new wn({color:e.violet,transparent:!0,opacity:.35}));re.rotation.x=Math.PI/2+[.25,-.35,.55][k],re.position.y=4,I.add(re)}),$=>{F.rotation.y=$*.4,W.rotation.y=-$*.25,W.rotation.x=$*.15,ae.forEach(k=>{let re=k.phase+$*k.speed,_e=new L(Math.cos(re)*k.radius,0,Math.sin(re)*k.radius);_e.applyAxisAngle(new L(1,0,0),k.tilt),k.s.position.set(_e.x,4+_e.y,_e.z)})}}),T.push(I=>{let F=new _t;F.position.y=3.6,I.add(F),F.add(new Ue(new Xn(2.4,.28,12,64),h.gPink)),F.add(new Ue(new Xn(2,.05,6,64),h.gAmber));let W=new Ue(new rr(2.2,48),new wn({color:8747007,transparent:!0,opacity:.18,blending:ui,depthWrite:!1,side:nn}));F.add(W);let G=260,ae=new Float32Array(G*3),$=[];for(let ne=0;ne<G;ne++)$.push({a:Math.random()*Math.PI*2,r:Math.random(),s:.3+Math.random()*.6});let k=new yt;k.setAttribute("position",new Jt(ae,3));let re=new ds(k,new Ai({color:16763362,size:.09,transparent:!0,opacity:.9,blending:ui,depthWrite:!1}));F.add(re);let _e=new _t;_e.add(new Ue(new bt(1.3,.85,.1),h.white));let R=new ri;R.moveTo(-.65,.42),R.lineTo(.65,.42),R.lineTo(0,-.1),R.lineTo(-.65,.42);let ve=new Ue(new _r(R),h.pink);return ve.position.z=.06,_e.add(ve),I.add(_e),ne=>{F.rotation.y=Math.sin(ne*.4)*.2;for(let B=0;B<G;B++){let ye=$[B],pe=2.1*((ye.r+ne*ye.s*.25)%1),Se=ye.a+ne*ye.s+(1-pe/2.1)*3;ae[B*3]=Math.cos(Se)*(2.1-pe),ae[B*3+1]=Math.sin(Se)*(2.1-pe),ae[B*3+2]=0}k.attributes.position.needsUpdate=!0;let oe=ne*.18%1;_e.position.set(Math.sin(oe*Math.PI*2)*.6,3.6+Math.cos(oe*Math.PI*2)*.3,As(4,-4,oe)),_e.rotation.y=Math.sin(ne)*.3,_e.scale.setScalar(Math.sin(oe*Math.PI)*1.1+.05)}});let _=[],b=[];for(let I=0;I<Dt;I++){let F=new L(I===0?0:I%2?13:-13,Math.sin(I*.8)*3.5,-I*42);_.push(F);let W=I===0?5.2:4.6,G=new _t;G.position.copy(F),G.add(A(I,W));let ae=T[I]||(()=>()=>{});b.push(ae(G)||(()=>{})),G.userData.base=F.y,t.add(G),E.push(G)}{let I=new fs(1,0),F=70,W=new tr(I,h.rock,F),G=new lt,ae=new an,$=new L,k=new L;for(let re=0;re<F;re++){let _e=30-l()*(Dt*42+40),R=l()>.5?1:-1;k.set(R*(22+l()*40),-14+l()*30,_e),ae.setFromEuler(new pn(l()*3,l()*3,l()*3));let ve=.4+l()*1.8;$.set(ve,ve*(.6+l()*.6),ve),G.compose(k,ae,$),W.setMatrixAt(re,G)}t.add(W)}let D=[],P=[];for(let I=0;I<Dt;I++){let F=I===0?0:I%2?1:-1,W=I===0?new L(-2,6.5,21):new L(F*3,5.2,15.5);D.push(_[I].clone().add(W)),P.push(_[I].clone().add(new L(0,I===0?3.6:3,0))),E[I].rotation.y=Math.atan2(D[I].x-_[I].x,D[I].z-_[I].z)+(I===0?.35:0)}let O=[];for(let I=0;I<Dt;I++)if(O.push(D[I]),I<Dt-1){let F=D[I].clone().lerp(D[I+1],.5);F.y=Math.max(D[I].y,D[I+1].y)+3.5,O.push(F)}let H=new Ci(O,!1,"centripetal"),Y=0,N=0,q=!1;function ee(){Y=window.innerWidth,N=window.innerHeight,q=Y<760||Y<1100&&N>Y,i.setPixelRatio(Math.min(window.devicePixelRatio||1,q?1.25:1.5)),i.setSize(Y,N,!1),n.aspect=Y/N,n.fov=q?58:46,q?n.setViewOffset(Y,N,0,N*.2,Y,N):n.setViewOffset(Y,N,-Math.min(Y*.2,320),0,Y,N),n.updateProjectionMatrix()}ee(),window.addEventListener("resize",ee);let J=new Er,me=new ge,Z={x:0,y:0,tx:0,ty:0},le=null;function fe(I){me.set(I.clientX/Y*2-1,-(I.clientY/N)*2+1),J.setFromCamera(me,n);let F=J.intersectObjects(y,!1)[0];return F?F.object.userData.station:-1}zr.addEventListener("pointerdown",I=>{le={x:I.clientX,y:I.clientY}}),zr.addEventListener("pointerup",I=>{if(!le||Math.hypot(I.clientX-le.x,I.clientY-le.y)>8)return;le=null;let F=fe(I);F>=0&&F!==Math.round(Nn)&&$n(F)});let De=0;window.addEventListener("pointermove",I=>{I.pointerType==="mouse"&&(Z.tx=I.clientX/Y*2-1,Z.ty=I.clientY/N*2-1,I.target===zr&&++De%3===0&&(zr.style.cursor=fe(I)>=0?"pointer":""))},{passive:!0});let Ve=performance.now(),te=Nn,Ae=al.matches||ol>0?1:0,Fe=D[0].clone().add(new L(-6,22,46)),Be=new L,Re=new L,We=new L,ht=!0,Xe=!0,je=0;function it(I){let F=Math.floor(I),W=I-F;return F+C_(.14,.86,W)}function he(){if(!ht)return;requestAnimationFrame(he);let I=performance.now(),F=Math.min((I-Ve)/1e3,.1);Ve=I;let W=al.matches;je+=W?0:F,te=Xe&&ol>0?Nn:As(te,Nn,1-Math.exp(-F*(W?30:4.2)));let G=In(it(In(te,0,Dt-1)),0,Dt-1);H.getPoint(G/(Dt-1),Be);let ae=Math.floor(G),$=Math.min(Dt-1,ae+1);Re.copy(P[ae]).lerp(P[$],G-ae),Re.y+=Math.sin((G-ae)*Math.PI)*3.5,Z.x=As(Z.x,Z.tx,1-Math.exp(-F*3)),Z.y=As(Z.y,Z.ty,1-Math.exp(-F*3));let k=q?Y<760?1.22:1.05:1;if(We.copy(Be).sub(Re).multiplyScalar(k).add(Re),Be.copy(We),W||(Be.x+=Z.x*1.4,Be.y-=Z.y*.8),Ae<1){Ae=Math.min(1,Ae+F/2.4);let re=1-Math.pow(1-Ae,3);Be.lerpVectors(Fe,Be,re)}n.position.copy(Be),n.lookAt(Re),s.position.copy(Be);for(let re=0;re<Dt;re++){let _e=Math.abs(te-re),R=_e<1.4,ve=E[re];W||(ve.position.y=ve.userData.base+Math.sin(je*.6+re)*.25),(R||_e<2.5)&&b[re](je,W?0:F,R,1-Math.min(1,_e))}i.render(t,n),Xe&&(Xe=!1,Td.classList.add("done"),mi[0].classList.add("in"))}pt.addEventListener("visibilitychange",()=>{pt.hidden?ht=!1:ht||(ht=!0,Ve=performance.now(),he())}),i.domElement.addEventListener("webglcontextlost",I=>{I.preventDefault(),ht=!1,pt.documentElement.classList.add("no-webgl")}),he()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
