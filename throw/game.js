(()=>{var jf=0,yu=1,Qf=2;var Ns=1,tp=2,Br=3,bi=0,qe=1,dn=2,Us=0,ds=1,Vi=2,Mu=3,Su=4,ep=5;var Fs=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,bu=204,Eu=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,xp=213,_p=214,El=0,wl=1,Tl=2,Mr=3,Al=4,Rl=5,Cl=6,Pl=7,lc=0,vp=1,yp=2,Ei=0,wu=1,Tu=2,Au=3,zr=4,Ru=5,Cu=6,Pu=7;var Iu=300,Os=301,kr=302,cc=303,hc=304,Sr=1e3,$n=1001,Il=1002,on=1003,Mp=1004;var so=1005;var An=1006,uc=1007;var Wi=1008;var Fn=1009,Lu=1010,Du=1011,Hr=1012,dc=1013,di=1014,ti=1015,fi=1016,fc=1017,pc=1018,Bs=1020,Nu=35902,Uu=35899,Fu=1021,Ou=1022,pi=1023,Bi=1026,Xi=1027,mc=1028,gc=1029,fs=1030,xc=1031;var _c=1033,ro=33776,ao=33777,oo=33778,lo=33779,vc=35840,yc=35841,Mc=35842,Sc=35843,bc=36196,Ec=37492,wc=37496,Tc=37488,Ac=37489,co=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,ho=36285,Zc=36286;var ya=2300,Ll=2301,Sl=2302,ou=2303,lu=2400,cu=2401,hu=2402;var Sp=3200;var uo=0,bp=1,qi="",rn="srgb",Ma="srgb-linear",Sa="linear",Te="srgb";var bl=7680;var Ep=519,wp=512,Tp=513,Ap=514,Bu=515,Rp=516,Cp=517,zu=518,ku=519,Hu=35044,mi=35048;var Gu="300 es",Jn=2e3,br=2001;function Xm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=ba("canvas");return i.style.display="block",i}var hf={},Er=null;function Ea(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Ip(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Ip(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in hf||(hf[t]=!0,$t(...i))}function Lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dp={[El]:El,[Tl]:Cl,[Al]:Al,[Mr]:Rl,[wl]:wl,[Cl]:Tl,[Pl]:Pl,[Rl]:Mr},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dh=Math.PI/180,wa=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Ym(i,t){return(i%t+t)%t}function Nh(i,t,e){return(1-e)*i+e*t}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(i,t){if(t.constructor===Float32Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fp(i,t){if(t.constructor===Float32Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zu=class Zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;var nt=Zu,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,o=Math.sin(o*_)/M,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+x*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$u=class $u{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$u.prototype.isVector3=!0;var R=$u,Uh=new R,uf=new Je,Ju=class Ju{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],M=s[4],v=s[7],w=s[2],T=s[5],y=s[8];return r[0]=a*x+o*_+c*w,r[3]=a*m+o*M+c*T,r[6]=a*p+o*v+c*y,r[1]=l*x+h*_+u*w,r[4]=l*m+h*M+u*T,r[7]=l*p+h*v+u*y,r[2]=d*x+f*_+g*w,r[5]=d*m+f*M+g*T,r[8]=d*p+f*v+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fh.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fh.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;var Qt=Ju,Fh=new Qt,df=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ve=Zm();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=ba("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oh(s[a].image)):r.push(Oh(s[a]))}else r=Oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Jm=0,Bh=new R,Rn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=An,a=Wi,o=pi,c=Fn,l=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ps(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Iu;Rn.DEFAULT_ANISOTROPY=1;var Ku=class Ku{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(f+1)/2,w=(p+1)/2,T=(h+d)/4,y=(u+x)/4,b=(g+m)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=y/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;var Be=Ku,Nl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,jm)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ts.crossVectors(n,kn),ts.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ts.crossVectors(n,kn)),ts.normalize(),Xo.crossVectors(kn,ts),s[0]=ts.x,s[4]=Xo.x,s[8]=kn.x,s[1]=ts.y,s[5]=Xo.y,s[9]=kn.y,s[2]=ts.z,s[6]=Xo.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],M=n[7],v=n[11],w=n[15],T=s[0],y=s[4],b=s[8],D=s[12],C=s[1],U=s[5],I=s[9],z=s[13],L=s[2],B=s[6],W=s[10],V=s[14],at=s[3],X=s[7],it=s[11],rt=s[15];return r[0]=a*T+o*C+c*L+l*at,r[4]=a*y+o*U+c*B+l*X,r[8]=a*b+o*I+c*W+l*it,r[12]=a*D+o*z+c*V+l*rt,r[1]=h*T+u*C+d*L+f*at,r[5]=h*y+u*U+d*B+f*X,r[9]=h*b+u*I+d*W+f*it,r[13]=h*D+u*z+d*V+f*rt,r[2]=g*T+x*C+m*L+p*at,r[6]=g*y+x*U+m*B+p*X,r[10]=g*b+x*I+m*W+p*it,r[14]=g*D+x*z+m*V+p*rt,r[3]=_*T+M*C+v*L+w*at,r[7]=_*y+M*U+v*B+w*X,r[11]=_*b+M*I+v*W+w*it,r[15]=_*D+M*z+v*V+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],_=c*f-l*d,M=o*f-l*u,v=o*d-c*u,w=a*f-l*h,T=a*d-c*h,y=a*u-o*h;return e*(x*_-m*M+p*v)-n*(g*_-m*w+p*T)+s*(g*M-x*w+p*y)-r*(g*v-x*T+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=e*o-n*a,M=e*c-s*a,v=e*l-r*a,w=n*c-s*o,T=n*l-r*o,y=s*l-r*c,b=h*x-u*g,D=h*m-d*g,C=h*p-f*g,U=u*m-d*x,I=u*p-f*x,z=d*p-f*m,L=_*z-M*I+v*U+w*C-T*D+y*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(o*z-c*I+l*U)*B,t[1]=(s*I-n*z-r*U)*B,t[2]=(x*y-m*T+p*w)*B,t[3]=(d*T-u*y-f*w)*B,t[4]=(c*C-a*z-l*D)*B,t[5]=(e*z-s*C+r*D)*B,t[6]=(m*v-g*y-p*M)*B,t[7]=(h*y-d*v+f*M)*B,t[8]=(a*I-o*C+l*b)*B,t[9]=(n*C-e*I-r*b)*B,t[10]=(g*T-x*v+p*_)*B,t[11]=(u*v-h*T-f*_)*B,t[12]=(o*D-a*U-c*b)*B,t[13]=(e*U-n*D+s*b)*B,t[14]=(x*M-g*w-m*_)*B,t[15]=(h*w-u*M+d*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,_=c*l,M=c*h,v=c*u,w=n.x,T=n.y,y=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+v)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*y,s[9]=(m-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),c=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,u=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Jn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var me=oc,er=new R,ri=new me,Km=new R(0,0,0),jm=new R(1,1,1),ts=new R,Xo=new R,kn=new R,pf=new me,mf=new Je,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,gf=new R,nr=new Je,Li=new me,qo=new R,oa=new R,tg=new R,eg=new Je,xf=new R(1,0,0),_f=new R(0,1,0),vf=new R(0,0,1),yf={type:"added"},ng={type:"removed"},ir={type:"childadded",child:null},zh={type:"childremoved",child:null},De=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new yn,n=new Je,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(oa,qo,this.up):Li.lookAt(qo,oa,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Li),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),ir.child=t,this.dispatchEvent(ir),ir.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ng),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};De.DEFAULT_UP=new R(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Ym(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kh(a,r,t+1/3),this.g=kh(a,r,t),this.b=kh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ve.workingToColorSpace(vn.copy(this),t),Math.round(ee(vn.r*255,0,255))*65536+Math.round(ee(vn.g*255,0,255))*256+Math.round(ee(vn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=rn){ve.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Yo);let n=Nh(es.h,Yo.h,e),s=Nh(es.s,Yo.s,e),r=Nh(es.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Bt;Bt.NAMES=Op;var ci=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zi=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new R,Di=new R,Hh=new R,Ni=new R,sr=new R,rr=new R,Mf=new R,Gh=new R,Vh=new R,Wh=new R,Xh=new Be,qh=new Be,Yh=new Be,li=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Di.subVectors(n,e),Hh.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Di),c=ai.dot(Hh),l=Di.dot(Di),h=Di.dot(Hh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,n),Yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Di.subVectors(t,e),ai.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ai.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),Gh.subVectors(t,n);let c=sr.dot(Gh),l=rr.dot(Gh);if(c<=0&&l<=0)return e.copy(n);Vh.subVectors(t,s);let h=sr.dot(Vh),u=rr.dot(Vh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(sr,a);Wh.subVectors(t,r);let f=sr.dot(Wh),g=rr.dot(Wh);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(rr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Mf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Mf,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),$o.subVectors(this.max,la),ar.subVectors(t.a,la),or.subVectors(t.b,la),lr.subVectors(t.c,la),ns.subVectors(or,ar),is.subVectors(lr,or),bs.subVectors(ar,lr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-bs.z,bs.y,ns.z,0,-ns.x,is.z,0,-is.x,bs.z,0,-bs.x,-ns.y,ns.x,0,-is.y,is.x,0,-bs.y,bs.x,0];return!Zh(e,ar,or,lr,$o)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,ar,or,lr,$o))?!1:(Jo.crossVectors(ns,is),e=[Jo.x,Jo.y,Jo.z],Zh(e,ar,or,lr,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new R,new R,new R,new R,new R,new R,new R,new R],oi=new R,Zo=new Mn,ar=new R,or=new R,lr=new R,ns=new R,is=new R,bs=new R,la=new R,$o=new R,Jo=new R,Es=new R;function Zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $e=new R,Ko=new nt,sg=0,Ve=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}};var Ra=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},rg=new Mn,ca=new R,$h=new R,Kn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add($h)),this.expandByPoint(ca.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ag=0,Zn=new me,Jh=new De,cr=new R,Hn=new Mn,ha=new Mn,sn=new R,Ae=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xm(t)?Ca:Ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Hn.min,ha.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,ha.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(ha.min),Hn.expandByPoint(ha.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(cr.fromBufferAttribute(t,l),sn.add(cr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new R,c[D]=new R;let h=new R,u=new R,d=new R,f=new nt,g=new nt,x=new nt,m=new R,p=new R;function _(D,C,U){l[D]=l[C]=l[U]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(I),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(I),o[D].add(m),o[C].add(m),o[U].add(m),c[D].add(p),c[C].add(p),c[U].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,C=M.length;D<C;++D){let U=M[D],I=U.start,z=U.count;for(let L=I,B=I+z;L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new R,w=new R,T=new R,y=new R;function b(D){T.fromBufferAttribute(s,D),y.copy(T);let C=o[D];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),w.crossVectors(y,C);let I=w.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,I)}for(let D=0,C=n.count;D<C;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ve(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new R,Pa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.data.array)}},Kh=new R,og=new R,lg=new Qt,Gn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kh.subVectors(n,e).cross(og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lg.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cg=0,jn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=ds,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Eu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ar=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,ua=new R,ur=new R,dr=new R,fr=new nt,da=new nt,Bp=new me,jo=new R,fa=new R,Qo=new R,bf=new nt,jh=new nt,Ef=new nt,Ia=class extends De{constructor(t=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fl(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Pa(n,3,0,!1)),hr.setAttribute("uv",new Pa(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Bp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;tl(jo.set(-.5,-.5,0),dr,a,ur,s,r),tl(fa.set(.5,-.5,0),dr,a,ur,s,r),tl(Qo.set(.5,.5,0),dr,a,ur,s,r),bf.set(0,0),jh.set(1,0),Ef.set(1,1);let o=t.ray.intersectTriangle(jo,fa,Qo,!1,ua);if(o===null&&(tl(fa.set(-.5,.5,0),dr,a,ur,s,r),jh.set(0,1),o=t.ray.intersectTriangle(jo,Qo,fa,!1,ua),o===null))return;let c=t.ray.origin.distanceTo(ua);c<t.near||c>t.far||e.push({distance:c,point:ua.clone(),uv:li.getInterpolation(ua,jo,fa,Qo,bf,jh,Ef,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function tl(i,t,e,n,s,r){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(da.x=r*fr.x-s*fr.y,da.y=s*fr.x+r*fr.y):da.copy(fr),i.copy(t),i.x+=da.x,i.y+=da.y,i.applyMatrix4(Bp)}var Fi=new R,Qh=new R,el=new R,nl=new R,Rr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qh.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(el),o=nl.dot(this.direction),c=-nl.dot(el),l=nl.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qh).addScaledVector(el,d),f}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=n.x-a.x,_=n.y-a.y,M=n.z-a.z,v=Math.abs(c),w=Math.abs(l),T=Math.abs(h),y,b,D,C,U,I,z,L,B,W,V,at;if(v>=w&&v>=T?(D=c,I=u,B=g,at=p,c>=0?(y=l,b=h,C=d,U=f,z=x,L=m,W=_,V=M):(y=h,b=l,C=f,U=d,z=m,L=x,W=M,V=_)):w>=T?(D=l,I=d,B=x,at=_,l>=0?(y=h,b=c,C=f,U=u,z=m,L=g,W=M,V=p):(y=c,b=h,C=u,U=f,z=g,L=m,W=p,V=M)):(D=h,I=f,B=m,at=M,h>=0?(y=c,b=l,C=u,U=d,z=g,L=x,W=p,V=_):(y=l,b=c,C=d,U=u,z=x,L=g,W=_,V=p)),D===0)return null;let X=y/D,it=b/D,rt=1/D,Lt=C-X*I,Zt=U-it*I,$=z-X*B,St=L-it*B,Dt=W-X*at,Xt=V-it*at,Et=Dt*St-Xt*$,qt=Lt*Xt-Zt*Dt,Ne=$*Zt-St*Lt;if(s){if(Et<0||qt<0||Ne<0)return null}else if((Et<0||qt<0||Ne<0)&&(Et>0||qt>0||Ne>0))return null;let Jt=Et+qt+Ne;if(Jt===0)return null;let le=rt*(Et*I+qt*B+Ne*at);return(Jt>0?le<0:le>0)?null:this.at(le/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new me,ws=new Rr,il=new Kn,Tf=new R,sl=new R,rl=new R,al=new R,tu=new R,ol=new R,Af=new R,ll=new R,Pt=class extends De{constructor(t=new Ae,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(tu.fromBufferAttribute(u,t),a?ol.addScaledVector(tu,h):ol.addScaledVector(tu.sub(e),h))}e.add(ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(il.containsPoint(ws.origin)===!1&&(ws.intersectSphere(il,Tf)===null||ws.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let T=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);s=cl(this,p,t,n,l,h,u,T,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=cl(this,a,t,n,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let T=v,y=v+1,b=v+2;s=cl(this,p,t,n,l,h,u,T,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,v=m+2;s=cl(this,a,t,n,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hg(i,t,e,n,s,r,a,o){let c;if(t.side===qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===bi,o),c===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ll);return l<e.near||l>e.far?null:{distance:l,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,sl),i.getVertexPosition(c,rl),i.getVertexPosition(l,al);let h=hg(i,t,e,n,sl,rl,al,Af);if(h){let u=new R;li.getBarycoord(Af,sl,rl,al,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,c,l,u,new nt)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,c,l,u,new nt)),a&&(h.normal=li.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};li.getNormal(sl,rl,al,d.normal),h.face=d,h.barycoord=u}return h}var La=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new me,Rf=new me,hl=[],Cf=new Mn,ug=new me,pa=new Pt,ma=new Kn,Nn=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Cf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),ma.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Rf.multiplyMatrices(n,pr),pa.matrixWorld=Rf,pa.raycast(t,hl);for(let a=0,o=hl.length;a<o;a++){let c=hl[a];c.instanceId=r,c.object=this,e.push(c)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,mc,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new Kn,dg=new nt(.5,.5),ul=new R,rs=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-g,w-_).normalize(),s[1].setComponents(l+a,f+h,p+g,w+_).normalize(),s[2].setComponents(l+o,f+u,p+x,w+M).normalize(),s[3].setComponents(l-o,f-u,p-x,w-M).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,w-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-v).normalize(),e===Jn)s[5].setComponents(l+c,f+d,p+m,w+v).normalize();else if(e===br)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=dg.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new me,Ol=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rs=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new R,zl=new R,If=new me,ga=new Rr,dl=new Kn,eu=new R,Lf=new R,kl=class extends De{constructor(t=new Ae,e=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(zl);t.setAttribute("lineDistance",new Wt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;If.copy(s).invert(),ga.copy(t.ray).applyMatrix4(If);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),M=fl(this,t,ga,c,p,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=fl(this,t,ga,c,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=fl(this,t,ga,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=fl(this,t,ga,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Bl.fromBufferAttribute(o,s),zl.fromBufferAttribute(o,r),e.distanceSqToSegment(Bl,zl,eu,Lf)>n)return;eu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(eu);if(!(l<t.near||l>t.far))return{distance:l,point:Lf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Df=new R,Nf=new R,Cr=class extends kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Df.fromBufferAttribute(e,s),Nf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Df.distanceTo(Nf);t.setAttribute("lineDistance",new Wt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hl=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uf=new me,uu=new Rr,pl=new Kn,ml=new R,Pr=class extends De{constructor(t=new Ae,e=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;Uf.copy(s).invert(),uu.copy(t.ray).applyMatrix4(Uf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);ml.fromBufferAttribute(u,m),Ff(ml,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)ml.fromBufferAttribute(u,g),Ff(ml,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ff(i,t,e,n,s,r,a){let o=uu.distanceSqToPoint(i);if(o<e){let c=new R;uu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Na=class extends Rn{constructor(t=[],e=Os,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Rn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Rn{constructor(t,e,n=di,s,r,a,o=on,c=on,l,h=Bi,u=1){if(h!==Bi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends Hi{constructor(t,e=di,n=Os,s,r,a=on,o=on,c,l=Bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(x,m,p,_,M,v,w,T,y,b,D){let C=v/y,U=w/b,I=v/2,z=w/2,L=T/2,B=y+1,W=b+1,V=0,at=0,X=new R;for(let it=0;it<W;it++){let rt=it*U-z;for(let Lt=0;Lt<B;Lt++){let Zt=Lt*C-I;X[x]=Zt*_,X[m]=rt*M,X[p]=L,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Lt/y),u.push(1-it/b),V+=1}}for(let it=0;it<b;it++)for(let rt=0;rt<y;rt++){let Lt=d+rt+B*it,Zt=d+rt+B*(it+1),$=d+(rt+1)+B*(it+1),St=d+(rt+1)+B*it;c.push(Lt,Zt,St),c.push(Zt,$,St),at+=6}o.addGroup(f,at,D),f+=at,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cn=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new R,h=new nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){let v=new R,w=new R,T=0,y=(e-t)/n;for(let b=0;b<=r;b++){let D=[],C=b/r,U=C*(e-t)+t;for(let I=0;I<=s;I++){let z=I/s,L=z*c+o,B=Math.sin(L),W=Math.cos(L);w.x=U*B,w.y=-C*n+m,w.z=U*W,u.push(w.x,w.y,w.z),v.set(B,y,W).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-C),D.push(g++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=x[D][b],U=x[D+1][b],I=x[D+1][b+1],z=x[D][b+1];(t>0||D!==0)&&(h.push(C,U,z),T+=3),(e>0||D!==r-1)&&(h.push(U,I,z),T+=3)}l.addGroup(p,T,0),p+=T}function M(v){let w=g,T=new nt,y=new R,b=0,D=v===!0?t:e,C=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let I=0;I<=s;I++){let L=I/s*c+o,B=Math.cos(L),W=Math.sin(L);y.x=D*W,y.y=m*C,y.z=D*B,u.push(y.x,y.y,y.z),d.push(0,C,0),T.x=B*.5+.5,T.y=W*.5*C+.5,f.push(T.x,T.y),g++}for(let I=0;I<s;I++){let z=w+I,L=U+I;v===!0?h.push(L,L+1,z):h.push(L+1,L,z),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class i extends Un{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new R,v=new R,w=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],v),f(e[T+2],w),c(M,v,w,_)}function c(_,M,v,w){let T=w+1,y=[];for(let b=0;b<=T;b++){y[b]=[];let D=_.clone().lerp(v,b/T),C=M.clone().lerp(v,b/T),U=T-b;for(let I=0;I<=U;I++)I===0&&b===T?y[b][I]=D:y[b][I]=D.clone().lerp(C,I/U)}for(let b=0;b<T;b++)for(let D=0;D<2*(T-b)-1;D++){let C=Math.floor(D/2);D%2===0?(d(y[b][C+1]),d(y[b+1][C]),d(y[b][C])):(d(y[b][C+1]),d(y[b+1][C+1]),d(y[b+1][C]))}}function l(_){let M=new R;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new R;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(v,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],w=a[_+4],T=Math.max(M,v,w),y=Math.min(M,v,w);T>.9&&y<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let _=new R,M=new R,v=new R,w=new R,T=new nt,y=new nt,b=new nt;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),T.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(_).add(M).add(v).divideScalar(3);let U=m(w);x(T,C+0,_,U),x(y,C+2,M,U),x(b,C+4,v,U)}}function x(_,M,v,w){w<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ba=class i extends Ir{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new nt:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Of=new R,Bf=new R,nu=new Vu,iu=new Vu,su=new Vu,Dr=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bf.subVectors(s[0],s[1]).add(s[0]),l=Bf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Of.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Of),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),iu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),su.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),iu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),su.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(nu.calc(c),iu.calc(c),su.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function fg(i,t){let e=1-i;return e*e*t}function pg(i,t){return 2*(1-i)*i*t}function mg(i,t){return i*i*t}function _a(i,t,e,n){return fg(i,t)+pg(i,e)+mg(i,n)}function gg(i,t){let e=1-i;return e*e*e*t}function xg(i,t){let e=1-i;return 3*e*e*i*t}function _g(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function va(i,t,e,n,s){return gg(i,t)+xg(i,e)+_g(i,n)+vg(i,s)}var za=class extends Wn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Wn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y),va(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Wn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Wn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Wn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(zf(o,c.x,l.x,h.x,u.x),zf(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Dr,CubicBezierCurve:za,CubicBezierCurve3:Vl,EllipseCurve:Lr,LineCurve:ka,LineCurve3:Wl,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Ga,SplineCurve:Va}),ql=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wa=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ka(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ha(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new za(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Lr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class extends Wa{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}};function yg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=wg(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Xa(r,a,e,o,c,l,0),a}function zp(i,t,e,n,s){let r;if(s===Fg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=kf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=kf(a/n|0,i[a],i[a+1],r);return r&&Nr(r,r.next)&&(Ya(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Sg(i,n,s,r):Mg(i)){t.push(c.i,i.i,l.i),Ya(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=bg(Cs(i),t),Xa(i,t,e,n,s,r,2)):a===2&&Eg(i,t,e,n,s,r):Xa(Cs(i),t,e,n,s,r,1);break}}}function Mg(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&xa(s,o,r,c,a,l,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=du(f,g,t,e,n),_=du(x,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&xa(o,h,c,u,l,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&xa(o,h,c,u,l,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&xa(o,h,c,u,l,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&xa(o,h,c,u,l,d,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Nr(n,s)&&Hp(n,e,e.next,s)&&qa(n,s)&&qa(s,n)&&(t.push(n.i,e.i,s.i),Ya(e),Ya(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Eg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dg(a,o)){let c=Gp(a,o);a=Cs(a,a.next),c=Cs(c,c.next),Xa(a,t,e,n,s,r,0),Xa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=zp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Lg(l))}s.sort(Tg);for(let r=0;r<s.length;r++)e=Ag(s[r],e);return e}function Tg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ag(i,t){let e=Rg(i,t);if(!e)return t;let n=Gp(e,i);return Cs(n,n.next),Cs(e,e.next)}function Rg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Nr(i,e))return e;do{if(Nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&kp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Cg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Cg(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Pg(i,t,e,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&kp(i,t,e,n,s,r,a,o)}function Dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(qa(i,t)&&qa(t,i)&&Ug(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Nr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nr(i,t){return i.x===t.x&&i.y===t.y}function Hp(i,t,e,n){let s=xl(Ge(i,t,e)),r=xl(Ge(i,t,n)),a=xl(Ge(e,n,i)),o=xl(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&gl(i,e,t)||r===0&&gl(i,n,t)||a===0&&gl(e,i,n)||o===0&&gl(e,t,n))}function gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xl(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Ug(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gp(i,t){let e=fu(i.i,i.x,i.y),n=fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kf(i,t,e,n){let s=fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pu=class{static triangulate(t,e,n=2){return yg(t,e,n)}},yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hf(t),Gf(n,t);let a=t.length;e.forEach(Hf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Gf(n,e[c]);let o=pu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Hf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var as=class i extends Ae{constructor(t=new Xn([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Og,M,v=!1,w,T,y,b;if(p){M=p.getSpacedPoints(h),v=!0,d=!1;let st=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,st),T=new R,y=new R,b=new R}d||(m=0,f=0,g=0,x=0);let D=o.extractPoints(l),C=D.shape,U=D.holes;if(!yi.isClockWise(C)){C=C.reverse();for(let st=0,pt=U.length;st<pt;st++){let ut=U[st];yi.isClockWise(ut)&&(U[st]=ut.reverse())}}function z(st){let ut=10000000000000001e-36,Ct=st[0];for(let Mt=1;Mt<=st.length;Mt++){let ie=Mt%st.length,kt=st[ie],pe=kt.x-Ct.x,ge=kt.y-Ct.y,Ee=pe*pe+ge*ge,O=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ye=ut*O*O;if(Ee<=Ye){st.splice(ie,1),Mt--;continue}Ct=kt}}z(C),U.forEach(z);let L=U.length,B=C;for(let st=0;st<L;st++){let pt=U[st];C=C.concat(pt)}function W(st,pt,ut){return pt||jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ut)}let V=C.length;function at(st,pt,ut){let Ct,Mt,ie,kt=st.x-pt.x,pe=st.y-pt.y,ge=ut.x-st.x,Ee=ut.y-st.y,O=kt*kt+pe*pe,Ye=kt*Ee-pe*ge;if(Math.abs(Ye)>Number.EPSILON){let he=Math.sqrt(O),Ce=Math.sqrt(ge*ge+Ee*Ee),_t=pt.x-pe/he,Xe=pt.y+kt/he,Yt=ut.x-Ee/Ce,te=ut.y+ge/Ce,A=((Yt-_t)*Ee-(te-Xe)*ge)/(kt*Ee-pe*ge);Ct=_t+kt*A-st.x,Mt=Xe+pe*A-st.y;let S=Ct*Ct+Mt*Mt;if(S<=2)return new nt(Ct,Mt);ie=Math.sqrt(S/2)}else{let he=!1;kt>Number.EPSILON?ge>Number.EPSILON&&(he=!0):kt<-Number.EPSILON?ge<-Number.EPSILON&&(he=!0):Math.sign(pe)===Math.sign(Ee)&&(he=!0),he?(Ct=-pe,Mt=kt,ie=Math.sqrt(O)):(Ct=kt,Mt=pe,ie=Math.sqrt(O/2))}return new nt(Ct/ie,Mt/ie)}let X=[];for(let st=0,pt=B.length,ut=pt-1,Ct=st+1;st<pt;st++,ut++,Ct++)ut===pt&&(ut=0),Ct===pt&&(Ct=0),X[st]=at(B[st],B[ut],B[Ct]);let it=[],rt,Lt=X.concat();for(let st=0,pt=L;st<pt;st++){let ut=U[st];rt=[];for(let Ct=0,Mt=ut.length,ie=Mt-1,kt=Ct+1;Ct<Mt;Ct++,ie++,kt++)ie===Mt&&(ie=0),kt===Mt&&(kt=0),rt[Ct]=at(ut[Ct],ut[ie],ut[kt]);it.push(rt),Lt=Lt.concat(rt)}let Zt;if(m===0)Zt=yi.triangulateShape(B,U);else{let st=[],pt=[];for(let ut=0;ut<m;ut++){let Ct=ut/m,Mt=f*Math.cos(Ct*Math.PI/2),ie=g*Math.sin(Ct*Math.PI/2)+x;for(let kt=0,pe=B.length;kt<pe;kt++){let ge=W(B[kt],X[kt],ie);qt(ge.x,ge.y,-Mt),Ct===0&&st.push(ge)}for(let kt=0,pe=L;kt<pe;kt++){let ge=U[kt];rt=it[kt];let Ee=[];for(let O=0,Ye=ge.length;O<Ye;O++){let he=W(ge[O],rt[O],ie);qt(he.x,he.y,-Mt),Ct===0&&Ee.push(he)}Ct===0&&pt.push(Ee)}}Zt=yi.triangulateShape(st,pt)}let $=Zt.length,St=g+x;for(let st=0;st<V;st++){let pt=d?W(C[st],Lt[st],St):C[st];v?(y.copy(w.normals[0]).multiplyScalar(pt.x),T.copy(w.binormals[0]).multiplyScalar(pt.y),b.copy(M[0]).add(y).add(T),qt(b.x,b.y,b.z)):qt(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<V;pt++){let ut=d?W(C[pt],Lt[pt],St):C[pt];v?(y.copy(w.normals[st]).multiplyScalar(ut.x),T.copy(w.binormals[st]).multiplyScalar(ut.y),b.copy(M[st]).add(y).add(T),qt(b.x,b.y,b.z)):qt(ut.x,ut.y,u/h*st)}for(let st=m-1;st>=0;st--){let pt=st/m,ut=f*Math.cos(pt*Math.PI/2),Ct=g*Math.sin(pt*Math.PI/2)+x;for(let Mt=0,ie=B.length;Mt<ie;Mt++){let kt=W(B[Mt],X[Mt],Ct);qt(kt.x,kt.y,u+ut)}for(let Mt=0,ie=U.length;Mt<ie;Mt++){let kt=U[Mt];rt=it[Mt];for(let pe=0,ge=kt.length;pe<ge;pe++){let Ee=W(kt[pe],rt[pe],Ct);v?qt(Ee.x,Ee.y+M[h-1].y,M[h-1].x+ut):qt(Ee.x,Ee.y,u+ut)}}}Dt(),Xt();function Dt(){let st=s.length/3;if(d){let pt=0,ut=V*pt;for(let Ct=0;Ct<$;Ct++){let Mt=Zt[Ct];Ne(Mt[2]+ut,Mt[1]+ut,Mt[0]+ut)}pt=h+m*2,ut=V*pt;for(let Ct=0;Ct<$;Ct++){let Mt=Zt[Ct];Ne(Mt[0]+ut,Mt[1]+ut,Mt[2]+ut)}}else{for(let pt=0;pt<$;pt++){let ut=Zt[pt];Ne(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){let ut=Zt[pt];Ne(ut[0]+V*h,ut[1]+V*h,ut[2]+V*h)}}n.addGroup(st,s.length/3-st,0)}function Xt(){let st=s.length/3,pt=0;Et(B,pt),pt+=B.length;for(let ut=0,Ct=U.length;ut<Ct;ut++){let Mt=U[ut];Et(Mt,pt),pt+=Mt.length}n.addGroup(st,s.length/3-st,1)}function Et(st,pt){let ut=st.length;for(;--ut>=0;){let Ct=ut,Mt=ut-1;Mt<0&&(Mt=st.length-1);for(let ie=0,kt=h+m*2;ie<kt;ie++){let pe=V*ie,ge=V*(ie+1),Ee=pt+Ct+pe,O=pt+Mt+pe,Ye=pt+Mt+ge,he=pt+Ct+ge;Jt(Ee,O,Ye,he)}}}function qt(st,pt,ut){c.push(st),c.push(pt),c.push(ut)}function Ne(st,pt,ut){le(st),le(pt),le(ut);let Ct=s.length/3,Mt=_.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);fe(Mt[0]),fe(Mt[1]),fe(Mt[2])}function Jt(st,pt,ut,Ct){le(st),le(pt),le(Ct),le(pt),le(ut),le(Ct);let Mt=s.length/3,ie=_.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);fe(ie[0]),fe(ie[1]),fe(ie[3]),fe(ie[1]),fe(ie[2]),fe(ie[3])}function le(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function fe(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,t.options)}},Og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,c),new nt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new nt(a,1-c),new nt(l,1-u),new nt(d,1-g),new nt(x,1-p)]:[new nt(o,1-c),new nt(h,1-u),new nt(f,1-g),new nt(m,1-p)]}};function Bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hi=class i extends Ir{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends Ae{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new R,d=new nt,f=new R,g=new R,x=new R,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let M=n+_*h*s,v=Math.sin(M),w=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),o.push(d.x,d.y);let y=c[3*T+0]*v,b=c[3*T+1],D=c[3*T+0]*w;l.push(y,b,D)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,w=v,T=v+t.length,y=v+t.length+1,b=v+1;r.push(w,T,b),r.push(y,b,T)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Za=class i extends Ir{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let M=_+l*p,v=_+l*(p+1),w=_+1+l*(p+1),T=_+1+l*p;f.push(M,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ps=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new R,g=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,v=_+n+1,w=_+n+2,T=_+1;o.push(M,v,T),o.push(v,w,T)}}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ur=class i extends Ae{constructor(t=new Xn([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(a,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;yi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];yi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=yi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],M=_[0]+u,v=_[1]+u,w=_[2]+u;n.push(M,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function zg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Si=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,v=a+M*o,w=t*Math.cos(v),T=Math.sqrt(t*t-w*w),y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let D=b/e,C=s+D*r;u.x=-T*Math.cos(C),u.y=w,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(D+y,1-M),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=h[p][_+1],v=h[p][_],w=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(M,v,T),(p!==n-1||c<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new R,f=new R,g=new R;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,v=(s+1)*x+m;c.push(p,_,v),c.push(_,M,v)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var $a=class i extends Ae{constructor(t=new Ga(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new nt,h=new R,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),p()}function m(M){h=t.getPointAt(M/e,h);let v=a.normals[M],w=a.binormals[M];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,b=Math.sin(y),D=-Math.cos(y);c.x=D*v.x+b*w.x,c.y=D*v.y+b*w.y,c.z=D*v.z+b*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),y=(s+1)*M+v,b=(s+1)*(M-1)+v;g.push(w,T,b),g.push(T,y,b)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ja=class extends Ae{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new R,r=new R;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let g=d,x=d+f;g<x;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),_=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,_),Vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Vf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wf(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Vp={clone:zs,merge:bn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yl=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ka=class extends ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ja=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:r=t,o=2*e-n;break;case hu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:a=t,c=2*n-e;break;case hu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[l+w]+M*a[c+w]+v*a[u+w];return r}},Kl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},jl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],p=f*d+g*2,_=u[p],M=u[p+1],v=t*d+g*2,w=h[v],T=h[v+1],y=Wg(n,e,_,w,s);r[g]=Wp(y,x,M,T,m)}return r}};function Wp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Vg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(Xf(this.settings.inTangents,t),Xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(qf(this.settings.inTangents,t),qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&qm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ll;var cs=class extends qn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ya;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="color";var ec=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="number";var nc=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Je.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qa=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends qn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ya;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qn=class extends us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ru=new me,Yf=new R,Zf=new R,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),Zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new R,yl=new Je,vi=new R,to=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,yl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vl,yl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new R,$f=new nt,Jf=new nt,an=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,$f,Jf),e.subVectors(Jf,$f)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mu=class extends Fr{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=wa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ls=class extends us{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},gu=class extends Fr{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},ui=class extends us{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},eo=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xu=class extends Fr{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},no=class extends us{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gr=-90,xr=1,Or=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new an(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new an(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new an(gr,xr,t,e);o.layers=this.layers,this.add(o);let c=new an(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new an(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ac=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",Xg=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",qg="[^"+Xu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",qu),Zg=/(WCOD+)?/.source.replace("WCOD",qg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),Kg=new RegExp("^"+Yg+Zg+$g+Jg+"$"),jg=["material","materials","bones","map"],_u=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=_u;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var ju=class ju{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ju.prototype.isMatrix2=!0;var vu=ju;var Kf=new R,Ml=new R,_r=new R,vr=new R,au=new R,Qg=new R,tx=new R,io=class{constructor(t=new R,e=new R){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Kf.subVectors(t,this.start),Ml.subVectors(this.end,this.start);let n=Ml.dot(Ml);if(n===0)return 0;let r=Ml.dot(Kf)/n;return e&&(r=ee(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Qg,n=tx){let s=10000000000000001e-32,r,a,o=this.start,c=t.start,l=this.end,h=t.end;_r.subVectors(l,o),vr.subVectors(h,c),au.subVectors(o,c);let u=_r.dot(_r),d=vr.dot(vr),f=vr.dot(au);if(u<=s&&d<=s)return e.copy(o),n.copy(c),e.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=ee(a,0,1);else{let g=_r.dot(au);if(d<=s)a=0,r=ee(-g/u,0,1);else{let x=_r.dot(vr),m=u*d-x*x;m!==0?r=ee((x*f-g*d)/m,0,1):r=0,a=(x*r+f)/d,a<0?(a=0,r=ee(-g/u,0,1)):a>1&&(a=1,r=ee((x-g)/u,0,1))}}return e.copy(o).addScaledVector(_r,r),n.copy(c).addScaledVector(vr,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Yu(i,t,e,n){let s=ex(n);switch(e){case Fu:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Ec:case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case co:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(i){switch(i){case Fn:case Lu:return{byteLength:1,components:1};case Hr:case Du:case fi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case di:case dc:case ti:return{byteLength:4,components:1};case Nu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function f0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ix(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,e_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,Ev=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Iv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ax,alphamap_pars_fragment:ox,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:dx,batching_vertex:fx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Sx,color_fragment:bx,color_pars_fragment:Ex,color_pars_vertex:wx,color_vertex:Tx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:$x,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Zx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:t_,lights_physical_pars_fragment:e_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:v_,morphtarget_vertex:y_,normal_fragment_begin:M_,normal_fragment_maps:S_,normal_pars_fragment:b_,normal_pars_vertex:E_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:F_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:k_,shadowmap_vertex:H_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:Z_,tonemapping_fragment:$_,tonemapping_pars_fragment:J_,transmission_fragment:K_,transmission_pars_fragment:j_,uv_pars_fragment:Q_,uv_pars_vertex:tv,uv_vertex:ev,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:av,cube_vert:ov,cube_frag:lv,depth_vert:cv,depth_frag:hv,distance_vert:uv,distance_frag:dv,equirect_vert:fv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:vv,meshlambert_frag:yv,meshmatcap_vert:Mv,meshmatcap_frag:Sv,meshnormal_vert:bv,meshnormal_frag:Ev,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Pv,points_vert:Iv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Nv,sprite_vert:Uv,sprite_frag:Fv},Tt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:bn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:bn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:bn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:bn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:bn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:bn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:bn([Tt.common,Tt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:bn([Tt.lights,Tt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Jc={r:0,b:0,g:0},Ov=new me,p0=new Qt;p0.set(-1,0,0,0,1,0,0,0,1);function Bv(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(_){let M=!1,v=f(_);v===null?m(a,o):v&&v.isColor&&(m(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let v=f(M);v&&v.isCubeTexture?(l===void 0&&(l=new Pt(new hn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:zs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(p0),l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pt(new Sn(2,2),new un({name:"BackgroundMaterial",uniforms:zs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Jc,Wu(i)),e.buffers.color.setClear(Jc.r,Jc.g,Jc.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:x,dispose:p}}function zv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,I,z,L,B){let W=!1,V=u(U,L,z,I);r!==V&&(r=V,l(r.object)),W=f(U,L,z,B),W&&g(U,L,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(U,I,z,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,I,z,L){let B=L.wireframe===!0,W=n[I.id];W===void 0&&(W={},n[I.id]=W);let V=U.isInstancedMesh===!0?U.id:0,at=W[V];at===void 0&&(at={},W[V]=at);let X=at[z.id];X===void 0&&(X={},at[z.id]=X);let it=X[B];return it===void 0&&(it=d(c()),X[B]=it),it}function d(U){let I=[],z=[],L=[];for(let B=0;B<e;B++)I[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:L,object:U,attributes:{},index:null}}function f(U,I,z,L){let B=r.attributes,W=I.attributes,V=0,at=z.getAttributes();for(let X in at)if(at[X].location>=0){let rt=B[X],Lt=W[X];if(Lt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Lt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Lt=U.instanceColor)),rt===void 0||rt.attribute!==Lt||Lt&&rt.data!==Lt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(U,I,z,L){let B={},W=I.attributes,V=0,at=z.getAttributes();for(let X in at)if(at[X].location>=0){let rt=W[X];rt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor));let Lt={};Lt.attribute=rt,rt&&rt.data&&(Lt.data=rt.data),B[X]=Lt,V++}r.attributes=B,r.attributesNum=V,r.index=L}function x(){let U=r.newAttributes;for(let I=0,z=U.length;I<z;I++)U[I]=0}function m(U){p(U,0)}function p(U,I){let z=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;z[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),B[U]!==I&&(i.vertexAttribDivisor(U,I),B[U]=I)}function _(){let U=r.newAttributes,I=r.enabledAttributes;for(let z=0,L=I.length;z<L;z++)I[z]!==U[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function M(U,I,z,L,B,W,V){V===!0?i.vertexAttribIPointer(U,I,z,B,W):i.vertexAttribPointer(U,I,z,L,B,W)}function v(U,I,z,L){x();let B=L.attributes,W=z.getAttributes(),V=I.defaultAttributeValues;for(let at in W){let X=W[at];if(X.location>=0){let it=B[at];if(it===void 0&&(at==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),at==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),it!==void 0){let rt=it.normalized,Lt=it.itemSize,Zt=t.get(it);if(Zt===void 0)continue;let $=Zt.buffer,St=Zt.type,Dt=Zt.bytesPerElement,Xt=St===i.INT||St===i.UNSIGNED_INT||it.gpuType===dc;if(it.isInterleavedBufferAttribute){let Et=it.data,qt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ne=it.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Jt=0;Jt<X.locationSize;Jt++)p(X.location+Jt,Et.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Jt=0;Jt<X.locationSize;Jt++)m(X.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Jt=0;Jt<X.locationSize;Jt++)M(X.location+Jt,Lt/X.locationSize,St,rt,qt*Dt,(Ne+Lt/X.locationSize*Jt)*Dt,Xt)}else{if(it.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,it.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<X.locationSize;Et++)m(X.location+Et);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Et=0;Et<X.locationSize;Et++)M(X.location+Et,Lt/X.locationSize,St,rt,Lt*Dt,Lt/X.locationSize*Et*Dt,Xt)}}else if(V!==void 0){let rt=V[at];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(X.location,rt);break;case 3:i.vertexAttrib3fv(X.location,rt);break;case 4:i.vertexAttrib4fv(X.location,rt);break;default:i.vertexAttrib1fv(X.location,rt)}}}}_()}function w(){D();for(let U in n){let I=n[U];for(let z in I){let L=I[z];for(let B in L){let W=L[B];for(let V in W)h(W[V].object),delete W[V];delete L[B]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let I=n[U.id];for(let z in I){let L=I[z];for(let B in L){let W=L[B];for(let V in W)h(W[V].object),delete W[V];delete L[B]}}delete n[U.id]}function y(U){for(let I in n){let z=n[I];for(let L in z){let B=z[L];if(B[U.id]===void 0)continue;let W=B[U.id];for(let V in W)h(W[V].object),delete W[V];delete B[U.id]}}}function b(U){for(let I in n){let z=n[I],L=U.isInstancedMesh===!0?U.id:0,B=z[L];if(B!==void 0){for(let W in B){let V=B[W];for(let at in V)h(V[at].object),delete V[at];delete B[W]}delete z[L],Object.keys(z).length===0&&delete n[I]}}}function D(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function kv(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==pi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==ti&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:T}}function Gv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,M=_*4,v=p.clippingState||null;c.value=v,v=h(g,d,M,f);for(let w=0;w!==M;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var mo=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Us});r.uniforms.tEquirect.value=e;let a=new Pt(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=An),new Or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qp=256,Vv=3,Wv=20,m0=256,g0=16,Xv=3,qv=new R,Yv=new Bt,ks=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Pt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=qv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Yv));let m=new Or(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qp,Np(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===kr?this._setSize(t.image.length===0?qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yp(t,!1,!1),n=Math.log2(t)-Vv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zv(),this._integrationMaterial=$v());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/g0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Xv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(m0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yp(i,t,e){return new mo(i,{minFilter:Wi,generateMipmaps:t,type:fi,colorSpace:Ma,depthBuffer:e})}function xo(i,t,e){return new un({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:qe,blending:Us,depthTest:!1,depthWrite:!1})}function Zv(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m0}u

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
	`)}function $v(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g0}},`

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
	`)}function Jv(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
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
	`)}function Zp(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===cc||f===hc)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new mo(g.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===cc||f===hc,x=f===Os||f===kr;if(g||x){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ks(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new ks(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===cc?d.mapping=Os:f===hc&&(d.mapping=kr),d}function c(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function jv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ca:Ra,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(x!==null){let y=x.array;p=x.version;for(let b=0,D=0;b<_;b+=3){let C=y[b+0],U=y[b+1],I=y[b+2];w[D++]=C,w[D++]=U,w[D++]=U,w[D++]=I,w[D++]=I,w[D++]=C}}else{p=m.version;for(let y=0,b=0;y<_;y+=3){let D=y+0,C=y+1,U=y+2;w[b++]=D,w[b++]=C,w[b++]=C,w[b++]=U,w[b++]=U,w[b++]=D}}v.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function ty(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ey(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ny(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),y=new Ta(T,v,w,u);y.type=ti,y.needsUpdate=!0;let b=M*4;for(let C=0;C<u;C++){let U=m[C],I=p[C],z=_[C],L=v*w*4*C;for(let B=0;B<U.count;B++){let W=B*b;f===!0&&(s.fromBufferAttribute(U,B),T[L+W+0]=s.x,T[L+W+1]=s.y,T[L+W+2]=s.z,T[L+W+3]=0),g===!0&&(s.fromBufferAttribute(I,B),T[L+W+4]=s.x,T[L+W+5]=s.y,T[L+W+6]=s.z,T[L+W+7]=0),x===!0&&(s.fromBufferAttribute(z,B),T[L+W+8]=s.x,T[L+W+9]=s.y,T[L+W+10]=s.z,T[L+W+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new nt(v,w)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function iy(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sy={[wu]:"LINEAR_TONE_MAPPING",[Tu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function ry(i,t,e,n,s,r){let a=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ae;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),f=new eo(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,_=null,M=[],v=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let T=a.width,y=a.height;M.length>0&&o===null&&(o=new Vn(T,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(T,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Hi(T,y),r===!0&&(l.format=Xi,l.type=Bs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<M.length;D++){let C=M[D];C.setSize&&C.setSize(T,y),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,T){if(m||w.toneMapping===Ei&&M.length===0)return!1;if(_=T,T!==null){let y=T.width,b=T.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return v===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(w,T){w.toneMapping=p,m=!0;let y=a,b=o;for(let D=0;D<M.length;D++){let C=M[D];C.enabled!==!1&&(C.render(w,b,y,T),C.needsSwap!==!1&&(y=b,b=b===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},ve.getTransfer(g)===Te&&(u.defines.SRGB_TRANSFER="");let D=sy[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var x0=new Rn,_0=new Hi(1,1),v0=new Fa(1),y0=new Ta,M0=new Ul,S0=new Na,Jp=[],Kp=[],jp=new Float32Array(16),Qp=new Float32Array(9),t0=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jp[s];if(r===void 0&&(r=new Float32Array(s),Jp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;t0.set(n),i.uniformMatrix2fv(this.addr,!1,t0),je(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),je(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;jp.set(n),i.uniformMatrix4fv(this.addr,!1,jp),je(e,n)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(_0):r=x0,e.setTexture2D(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||M0,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(v0):r=S0,e.setTextureCube(t||r,s)}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||y0,s)}function wy(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(i,t){i.uniform1fv(this.addr,t)}function Ay(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cy(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iy(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ly(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dy(i,t){i.uniform1iv(this.addr,t)}function Ny(i,t){i.uniform2iv(this.addr,t)}function Uy(i,t){i.uniform3iv(this.addr,t)}function Fy(i,t){i.uniform4iv(this.addr,t)}function Oy(i,t){i.uniform1uiv(this.addr,t)}function By(i,t){i.uniform2uiv(this.addr,t)}function zy(i,t){i.uniform3uiv(this.addr,t)}function ky(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(_0):a=x0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||M0,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(v0):a=S0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||y0,r[a])}function Xy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}var ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function e0(i,t){i.seq.push(t),i.map[t.id]=t}function qy(i,t,e){let n=i.name,s=n.length;for(Qu.lastIndex=0;;){let r=Qu.exec(n),a=Qu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){e0(e,l===void 0?new ed(o,i,t):new nd(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new id(o),e0(e,u)),e=u}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);qy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function n0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yy=37297,Zy=0;function $y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var i0=new Qt;function Jy(i){ve._getMatrix(i0,ve.workingColorSpace,i);let t=`mat3( ${i0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function s0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$y(i.getShaderSource(t),o)}else return r}function Ky(i,t){let e=Jy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[wu]:"Linear",[Tu]:"Reinhard",[Au]:"Cineon",[zr]:"ACESFilmic",[Cu]:"AgX",[Pu]:"Neutral",[Ru]:"Custom"};function Qy(i,t){let e=jy[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new R;function t1(){ve.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function n1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function po(i){return i!==""}function r0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace(s1,r1)}function r1(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sd(e)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(i){return i.replace(a1,o1)}function o1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function l0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var l1={[Ns]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function c1(i){return l1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h1={[kr]:"ENVMAP_MODE_REFRACTION"};function u1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[lc]:"ENVMAP_BLENDING_MULTIPLY",[vp]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function p1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=c1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u1(e),u=f1(e),d=e1(e),f=n1(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),m.length>0&&(m+=`
`)):(x=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),t1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),a=sd(a),a=r0(a,e),a=a0(a,e),o=sd(o),o=r0(o,e),o=a0(o,e),a=o0(a),o=o0(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+x+a,M=p+m+o,v=n0(s,s.VERTEX_SHADER,_),w=n0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(w)||"",L=U.trim(),B=I.trim(),W=z.trim(),V=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,w);else{let X=s0(s,v,"vertex"),it=s0(s,w,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+X+`
`+it)}else L!==""?$t("WebGLProgram: Program Info Log:",L):(B===""||W==="")&&(at=!1);at&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(v),s.deleteShader(w),y=new Gr(s,g),b=i1(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Yy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var m1=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ad(t),e.set(t,n)),n}},ad=class{constructor(t){this.id=m1++,this.code=t,this.usedTimes=0}};function g1(i){return i===fs||i===co||i===ho}function x1(i,t,e,n,s,r){let a=new Aa,o=new rd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,b,D,C,U,I){let z=C.fog,L=U.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||B,W),at=d[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=it!==void 0?it.length:0,Lt=0;L.morphAttributes.position!==void 0&&(Lt=1),L.morphAttributes.normal!==void 0&&(Lt=2),L.morphAttributes.color!==void 0&&(Lt=3);let Zt,$,St,Dt;if(at){let wt=Ti[at];Zt=wt.vertexShader,$=wt.fragmentShader}else{Zt=y.vertexShader,$=y.fragmentShader;let wt=o.getVertexShaderStage(y),Re=o.getFragmentShaderStage(y);o.update(y,wt,Re),St=wt.id,Dt=Re.id}let Xt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),qt=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,Jt=!!y.map,le=!!y.matcap,fe=!!V,st=fe&&V.isPMREMTexture===!0,pt=!!y.aoMap,ut=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,ie=!!y.displacementMap,kt=!!y.emissiveMap,pe=!!y.metalnessMap,ge=!!y.roughnessMap,Ee=y.anisotropy>0,O=y.clearcoat>0,Ye=y.diffuseRoughness>0,he=y.dispersion>0,Ce=y.retroreflectivity>0,_t=y.iridescence>0,Xe=y.sheen>0,Yt=y.transmission>0,te=Ee&&!!y.anisotropyMap,A=O&&!!y.clearcoatMap,S=O&&!!y.clearcoatNormalMap,H=O&&!!y.clearcoatRoughnessMap,ot=Ye&&!!y.diffuseRoughnessMap,et=_t&&!!y.iridescenceMap,dt=_t&&!!y.iridescenceThicknessMap,vt=Xe&&!!y.sheenColorMap,J=Xe&&!!y.sheenRoughnessMap,K=!!y.specularMap,mt=!!y.specularColorMap,N=!!y.specularIntensityMap,j=Yt&&!!y.transmissionMap,Y=Yt&&!!y.thicknessMap,gt=!!y.gradientMap,ht=!!y.alphaMap,ft=y.alphaTest>0,Ht=!!y.alphaHash,ae=!!y.extensions,lt=Ei;y.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Vt=st?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,re={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:Zt,fragmentShader:$,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:Dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:qt,instancingColor:qt&&U.instanceColor!==null,instancingMorph:qt&&U.morphTexture!==null,outputColorSpace:Xt===null?i.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Jt,matcap:le,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:st,envMapMaxLod:st?Vt.length-1:null,envMapSize:st?Vt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Ct,normalMap:Mt,displacementMap:ie,emissiveMap:kt,normalMapObjectSpace:Mt&&y.normalMapType===bp,normalMapTangentSpace:Mt&&y.normalMapType===uo,packedNormalMap:Mt&&y.normalMapType===uo&&g1(y.normalMap.format),metalnessMap:pe,roughnessMap:ge,anisotropy:Ee,anisotropyMap:te,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Ye,diffuseRoughnessMap:ot,dispersion:he,retroreflection:Ce,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Xe,sheenColorMap:vt,sheenRoughnessMap:J,specularMap:K,specularColorMap:mt,specularIntensityMap:N,transmission:Yt,transmissionMap:j,thicknessMap:Y,gradientMap:gt,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Ht,combine:y.combine,mapUv:Jt&&f(y.map.channel),aoMapUv:pt&&f(y.aoMap.channel),lightMapUv:ut&&f(y.lightMap.channel),bumpMapUv:Ct&&f(y.bumpMap.channel),normalMapUv:Mt&&f(y.normalMap.channel),displacementMapUv:ie&&f(y.displacementMap.channel),emissiveMapUv:kt&&f(y.emissiveMap.channel),metalnessMapUv:pe&&f(y.metalnessMap.channel),roughnessMapUv:ge&&f(y.roughnessMap.channel),anisotropyMapUv:te&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:K&&f(y.specularMap.channel),specularColorMapUv:mt&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:j&&f(y.transmissionMap.channel),thicknessMapUv:Y&&f(y.thicknessMap.channel),alphaMapUv:ht&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||Ee),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Jt||ht),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Jt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let b=d[y.type],D;if(b){let C=Ti[b];D=Vp.clone(C.uniforms)}else D=y.uniforms;return D}function M(y,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new p1(i,b,y,s),l.push(D),h.set(b,D)),D}function v(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:T}}function _1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function c0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function h0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,m,p){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=p),t++,_}function c(d,f,g,x,m,p,_){_.reversedDepth===!0&&(m=-m);let M=o(d,f,g,x,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(d,f,g,x,m,p){let _=o(d,f,g,x,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||v1),n.length>1&&n.sort(f||c0),s.length>1&&s.sort(f||c0)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new h0,i.set(n,[a])):s>=r.length?(a=new h0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Bt};break;case"SpotLight":e={position:new R,direction:new R,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b1=0;function E1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new M1,e=S1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new me,a=new me;function o(l){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,M=0,v=0,w=0,T=0,y=0,b=0,D=0,C=0;l.sort(E1);for(let I=0,z=l.length;I<z;I++){let L=l[I],B=L.color,W=L.intensity,V=L.distance,at=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fs?at=L.shadow.map.texture:at=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],W);C++}else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,rt=e.get(L);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=at;let Lt=it.getViewportCount();for(let Zt=0;Zt<Lt;Zt++)n.sunShadowMatrix[x+Zt]=it.getMatrix(Zt),n.sunShadowCascade[x+Zt]=it._cascadeData[Zt];x+=Lt,g++}n.sun[f]=X,f++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,rt=e.get(L);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=X,m++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(W),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let it=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,it.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[_]=it.matrix,L.castShadow){let rt=e.get(L);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=at,y++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(B).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=X,M++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let it=L.shadow,rt=e.get(L);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,rt.shadowCameraNear=it.camera.near,rt.shadowCameraFar=it.camera.far,n.pointShadow[p]=rt,n.pointShadowMap[p]=at,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=X,p++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(W),X.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[v]=X,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==_||U.rectAreaLength!==M||U.hemiLength!==v||U.numSunShadows!==g||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==y||U.numSpotMaps!==b||U.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=_,U.rectAreaLength=M,U.hemiLength=v,U.numSunShadows=g,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=y,U.numSpotMaps=b,U.numLightProbes=C,n.version=b1++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let v=l[_];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function u0(i){let t=new w1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function T1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new u0(i),t.set(s,[o])):r>=a.length?(o=new u0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`,C1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],P1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],d0=new me,fo=new R,td=new R;function I1(i,t,e){let n=new rs,s=new nt,r=new nt,a=new Be,o=new Zl,c=new $l,l={},h=e.maxTextureSize,u={[bi]:qe,[qe]:bi,[dn]:dn},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(T,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tp&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==this.type;z&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=T.length;L<B;L++){let W=T[L],V=W.shadow;if(V===void 0){$t("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let at=V.getFrameExtents();s.multiply(at),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Br){if(W.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vn(s.x,s.y,{format:fs,type:fi,minFilter:An,magFilter:An,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Hi(s.x,s.y,ti),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=Bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on}else W.isPointLight?(V.map=new mo(s.x),V.map.depthTexture=new Fa(s.x,di)):(V.map=new Vn(s.x,s.y),V.map.depthTexture=new Hi(s.x,s.y,di)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=Bi,this.type===Ns?(V.map.depthTexture.compareFunction=X?zu:Bu,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let it=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,b);let rt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Lt=0;Lt<it;Lt++){let Zt=V.getCamera(Lt);if(W.isPointLight){let $=V.camera,St=V.matrix,Dt=W.distance||$.far;Dt!==$.far&&($.far=Dt,$.updateProjectionMatrix()),fo.setFromMatrixPosition(W.matrixWorld),$.position.copy(fo),td.copy($.position),td.add(C1[Lt]),$.up.copy(P1[Lt]),$.lookAt(td),$.updateMatrixWorld(),St.makeTranslation(-fo.x,-fo.y,-fo.z),d0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(d0,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(Lt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(a)}n=V.getFrustum(Lt),v(y,b,Zt,W,rt,this.type)}V.isPointLightShadow!==!0&&this.type===Br&&_(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,U)};function _(T,y){let b=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vn(s.x,s.y,{format:fs,type:fi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,b,f,x,null)}function M(T,y,b,D){let C=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=C.uuid,z=y.uuid,L=l[I];L===void 0&&(L={},l[I]=L);let B=L[z];B===void 0&&(B=C.clone(),L[z]=B,y.addEventListener("dispose",w)),C=B}if(C.visible=y.visible,C.wireframe=y.wireframe,D===Br?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=b}return C}function v(T,y,b,D,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Br)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let L=t.update(T),B=T.material;if(Array.isArray(B)){let W=L.groups;for(let V=0,at=W.length;V<at;V++){let X=W[V],it=B[X.materialIndex];if(it&&it.visible){let rt=M(T,it,D,U);T.onBeforeShadow(i,T,y,b,L,rt,X),i.renderBufferDirect(b,null,L,rt,T,X),T.onAfterShadow(i,T,y,b,L,rt,X)}}}else if(B.visible){let W=M(T,B,D,U);T.onBeforeShadow(i,T,y,b,L,W,null),i.renderBufferDirect(b,null,L,W,T,null),T.onAfterShadow(i,T,y,b,L,W,null)}}let z=T.children;for(let L=0,B=z.length;L<B;L++)v(z[L],y,b,D,C,U)}function w(T){T.target.removeEventListener("dispose",w);for(let b in l){let D=l[b],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function L1(i,t){function e(){let N=!1,j=new Be,Y=null,gt=new Be(0,0,0,0);return{setMask:function(ht){Y!==ht&&!N&&(i.colorMask(ht,ht,ht,ht),Y=ht)},setLocked:function(ht){N=ht},setClear:function(ht,ft,Ht,ae,lt){lt===!0&&(ht*=ae,ft*=ae,Ht*=ae),j.set(ht,ft,Ht,ae),gt.equals(j)===!1&&(i.clearColor(ht,ft,Ht,ae),gt.copy(j))},reset:function(){N=!1,Y=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,Y=null,gt=null,ht=null;return{setReversed:function(ft){if(j!==ft){let Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),j=ft;let ae=ht;ht=null,this.setClear(ae)}},getReversed:function(){return j},setTest:function(ft){ft?Et(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!N&&(i.depthMask(ft),Y=ft)},setFunc:function(ft){if(j&&(ft=Dp[ft]),gt!==ft){switch(ft){case El:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ft}},setLocked:function(ft){N=ft},setClear:function(ft){ht!==ft&&(ht=ft,j&&(ft=1-ft),i.clearDepth(ft))},reset:function(){N=!1,Y=null,gt=null,ht=null,j=!1}}}function s(){let N=!1,j=null,Y=null,gt=null,ht=null,ft=null,Ht=null,ae=null,lt=null;return{setTest:function(Vt){N||(Vt?Et(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Vt){j!==Vt&&!N&&(i.stencilMask(Vt),j=Vt)},setFunc:function(Vt,re,wt){(Y!==Vt||gt!==re||ht!==wt)&&(i.stencilFunc(Vt,re,wt),Y=Vt,gt=re,ht=wt)},setOp:function(Vt,re,wt){(ft!==Vt||Ht!==re||ae!==wt)&&(i.stencilOp(Vt,re,wt),ft=Vt,Ht=re,ae=wt)},setLocked:function(Vt){N=Vt},setClear:function(Vt){lt!==Vt&&(i.clearStencil(Vt),lt=Vt)},reset:function(){N=!1,j=null,Y=null,gt=null,ht=null,ft=null,Ht=null,ae=null,lt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,_=null,M=null,v=null,w=null,T=null,y=null,b=new Bt(0,0,0),D=0,C=!1,U=null,I=null,z=null,L=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,at=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=at>=1):X.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=at>=2);let it=null,rt={},Lt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),$=new Be().fromArray(Lt),St=new Be().fromArray(Zt);function Dt(N,j,Y,gt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(N,ft),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Y;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(j+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let Xt={};Xt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(Mr),Ct(!1),Mt(yu),Et(i.CULL_FACE),pt(Us);function Et(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function qt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ne(N,j){return d[N]!==j?(i.bindFramebuffer(N,j),d[N]=j,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=j),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Jt(N,j){let Y=g,gt=!1;if(N){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));let ht=N.textures;if(Y.length!==ht.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ht=ht.length;ft<Ht;ft++)Y[ft]=i.COLOR_ATTACHMENT0+ft;Y.length=ht.length,gt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,gt=!0);gt&&i.drawBuffers(Y)}function le(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let fe={[Fs]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};fe[sp]=i.MIN,fe[rp]=i.MAX;let st={[ap]:i.ZERO,[op]:i.ONE,[lp]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[hp]:i.DST_ALPHA,[cp]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(N,j,Y,gt,ht,ft,Ht,ae,lt,Vt){if(N===Us){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(Et(i.BLEND),m=!0),N!==ep){if(N!==p||Vt!==C){if((_!==Fs||w!==Fs)&&(i.blendEquation(i.FUNC_ADD),_=Fs,w=Fs),Vt)switch(N){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mu:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}M=null,v=null,T=null,y=null,b.set(0,0,0),D=0,p=N,C=Vt}return}ht=ht||j,ft=ft||Y,Ht=Ht||gt,(j!==_||ht!==w)&&(i.blendEquationSeparate(fe[j],fe[ht]),_=j,w=ht),(Y!==M||gt!==v||ft!==T||Ht!==y)&&(i.blendFuncSeparate(st[Y],st[gt],st[ft],st[Ht]),M=Y,v=gt,T=ft,y=Ht),(ae.equals(b)===!1||lt!==D)&&(i.blendColor(ae.r,ae.g,ae.b,lt),b.copy(ae),D=lt),p=N,C=!1}function ut(N,j){N.side===dn?qt(i.CULL_FACE):Et(i.CULL_FACE);let Y=N.side===qe;j&&(Y=!Y),Ct(Y),N.blending===ds&&N.transparent===!1?pt(Us):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){U!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),U=N)}function Mt(N){N!==jf?(Et(i.CULL_FACE),N!==I&&(N===yu?i.cullFace(i.BACK):N===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),I=N}function ie(N){N!==z&&(V&&i.lineWidth(N),z=N)}function kt(N,j,Y){N?(Et(i.POLYGON_OFFSET_FILL),(L!==j||B!==Y)&&(L=j,B=Y,a.getReversed()&&(j=-j,Y=-Y),i.polygonOffset(j,Y))):qt(i.POLYGON_OFFSET_FILL)}function pe(N){N?Et(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function ge(N){N===void 0&&(N=i.TEXTURE0+W-1),it!==N&&(i.activeTexture(N),it=N)}function Ee(N,j,Y){Y===void 0&&(it===null?Y=i.TEXTURE0+W-1:Y=it);let gt=rt[Y];gt===void 0&&(gt={type:void 0,texture:void 0},rt[Y]=gt),(gt.type!==N||gt.texture!==j)&&(it!==Y&&(i.activeTexture(Y),it=Y),i.bindTexture(N,j||Xt[N]),gt.type=N,gt.texture=j)}function O(){let N=rt[it];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function _t(){try{i.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function te(){try{i.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function H(){try{i.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function ot(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function et(N,j){u[N]!==j&&(i.pixelStorei(N,j),u[N]=j)}function dt(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function vt(N){St.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function J(N,j){let Y=l.get(j);Y===void 0&&(Y=new WeakMap,l.set(j,Y));let gt=Y.get(N);gt===void 0&&(gt=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,gt,gt),Y.set(N,gt))}function K(N,j,Y){let ht=l.get(j).get(N);c[ht]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,Y),c[ht]=Y)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,rt={},d={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,_=null,M=null,v=null,w=null,T=null,y=null,b=new Bt(0,0,0),D=0,C=!1,U=null,I=null,z=null,L=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:qt,bindFramebuffer:Ne,drawBuffers:Jt,useProgram:le,setBlending:pt,setMaterial:ut,setFlipSided:Ct,setCullFace:Mt,setLineWidth:ie,setPolygonOffset:kt,setScissorTest:pe,activeTexture:ge,bindTexture:Ee,unbindTexture:O,compressedTexImage2D:Ye,compressedTexImage3D:he,texImage2D:S,texImage3D:H,pixelStorei:et,getParameter:ot,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:te,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:_t,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Yt,scissor:dt,viewport:vt,reset:mt}}function D1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return m?new OffscreenCanvas(A,S):ba("canvas")}function _(A,S,H){let ot=1,et=te(A);if((et.width>H||et.height>H)&&(ot=H/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ot*et.width),vt=Math.floor(ot*et.height);d===void 0&&(d=p(dt,vt));let J=S?p(dt,vt):d;return J.width=dt,J.height=vt,J.getContext("2d").drawImage(A,0,0,dt,vt),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+vt+")."),J}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function M(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,H,ot,et,dt=!1){if(A!==null){if(i[A]!==void 0)return i[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&vt&&(J=vt.R16_EXT),H===i.SHORT&&vt&&(J=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),S===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&vt&&(J=vt.RG16_EXT),H===i.SHORT&&vt&&(J=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&vt&&(J=vt.RGB16_EXT),H===i.SHORT&&vt&&(J=vt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let K=dt?Sa:ve.getTransfer(et);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===Te?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&vt&&(J=vt.RGBA16_EXT),H===i.SHORT&&vt&&(J=vt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(A,S){let H;return A?S===null||S===di||S===Bs?H=i.DEPTH24_STENCIL8:S===ti?H=i.DEPTH32F_STENCIL8:S===Hr&&(H=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===di||S===Bs?H=i.DEPTH_COMPONENT24:S===ti?H=i.DEPTH_COMPONENT32F:S===Hr&&(H=i.DEPTH_COMPONENT16),H}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function D(A){let S=new WeakRef(A);n.get(A).__ref=S,g.add(S),x.register(A,S,S)}function C(A){let S=n.get(A).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(A){z(A.target)}function I(A){L(A.target)}function z(A){A.removeEventListener("dispose",U),C(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",I),C(A),at(A)}function B(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):z(S))}g.clear(),u.clear()}function W(A){let S=n.get(A);if(S.__webglInit===void 0)return;let H=A.source,ot=f.get(H);if(ot){let et=ot[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(A),Object.keys(ot).length===0&&f.delete(H)}n.remove(A)}function V(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let H=A.source,ot=f.get(H);delete ot[S.__cacheKey],a.memory.textures--}function at(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&z(H),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let dt=0;dt<S.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ot=A.textures;for(let et=0,dt=ot.length;et<dt;et++){let vt=n.get(ot[et]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ot[et])}n.remove(A)}let X=0;function it(){X=0}function rt(){return X}function Lt(A){X=A}function Zt(){let A=X;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function St(A,S){let H=n.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ot=A.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,A,S);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function Dt(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ut(H,A,S);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Xt(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ut(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function Et(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){Ct(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let qt={[Sr]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},Ne={[on]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Jt={[wp]:i.NEVER,[ku]:i.ALWAYS,[Tp]:i.LESS,[Bu]:i.LEQUAL,[Ap]:i.EQUAL,[zu]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function le(A,S){if(S.type===ti&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===uc||S.magFilter===so||S.magFilter===Wi||S.minFilter===An||S.minFilter===uc||S.minFilter===so||S.minFilter===Wi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,qt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ne[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ne[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==so&&S.minFilter!==Wi||S.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),D(S));let ot=S.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let dt=$(S);if(dt!==A.__cacheKey){et[dt]===void 0&&(et[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[dt].usedTimes++;let vt=et[A.__cacheKey];vt!==void 0&&(et[A.__cacheKey].usedTimes--,vt.usedTimes===0&&V(S)),A.__cacheKey=dt,A.__webglTexture=et[dt].texture}return H}function st(A,S,H){return Math.floor(Math.floor(A/H)/S)}function pt(A,S,H,ot){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,ot,S.data);else{dt.sort((N,j)=>N.start-j.start);let vt=0;for(let N=1;N<dt.length;N++){let j=dt[vt],Y=dt[N],gt=j.start+j.count,ht=st(Y.start,S.width,4),ft=st(j.start,S.width,4);Y.start<=gt+1&&ht===ft&&st(Y.start+Y.count-1,S.width,4)===ht?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++vt,dt[vt]=Y)}dt.length=vt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,j=dt.length;N<j;N++){let Y=dt[N],gt=Math.floor(Y.start/4),ht=Math.ceil(Y.count/4),ft=gt%S.width,Ht=Math.floor(gt/S.width),ae=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,ft,Ht,ae,lt,H,ot,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(A,S,H){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);let et=fe(A,S),dt=S.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+H);let vt=n.get(dt);if(dt.version!==vt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=ve.getPrimaries(ve.workingColorSpace),Vt=S.colorSpace===qi?null:ve.getPrimaries(S.colorSpace),re=S.colorSpace===qi||lt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=_(S.image,!1,s.maxTextureSize);K=Yt(S,K);let mt=r.convert(S.format,S.colorSpace),N=r.convert(S.type),j=T(S.internalFormat,mt,N,S.normalized,S.colorSpace,S.isVideoTexture);le(ot,S);let Y,gt=S.mipmaps,ht=S.isVideoTexture!==!0,ft=vt.__version===void 0||et===!0,Ht=dt.dataReady,ae=b(S,K);if(S.isDepthTexture)j=y(S.format===Xi,S.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,mt,N,null));else if(S.isDataTexture)if(gt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ae,j,gt[0].width,gt[0].height);for(let lt=0,Vt=gt.length;lt<Vt;lt++)Y=gt[lt],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Y.width,Y.height,mt,N,Y.data):e.texImage2D(i.TEXTURE_2D,lt,j,Y.width,Y.height,0,mt,N,Y.data);S.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,ae,j,K.width,K.height),Ht&&pt(S,K,mt,N)):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,mt,N,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,j,gt[0].width,gt[0].height,K.depth);for(let lt=0,Vt=gt.length;lt<Vt;lt++)if(Y=gt[lt],S.format!==pi)if(mt!==null)if(ht){if(Ht)if(S.layerUpdates.size>0){let re=Yu(Y.width,Y.height,S.format,S.type);for(let wt of S.layerUpdates){let Re=Y.data.subarray(wt*re/Y.data.BYTES_PER_ELEMENT,(wt+1)*re/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,wt,Y.width,Y.height,1,mt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,K.depth,mt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,K.depth,mt,N,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,j,Y.width,Y.height,K.depth,0,mt,N,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,ae,j,gt[0].width,gt[0].height);for(let lt=0,Vt=gt.length;lt<Vt;lt++)Y=gt[lt],S.format!==pi?mt!==null?ht?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Y.width,Y.height,mt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,j,Y.width,Y.height,0,Y.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Y.width,Y.height,mt,N,Y.data):e.texImage2D(i.TEXTURE_2D,lt,j,Y.width,Y.height,0,mt,N,Y.data)}else if(S.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,j,K.width,K.height,K.depth),Ht)if(S.layerUpdates.size>0){let lt=Yu(K.width,K.height,S.format,S.type);for(let Vt of S.layerUpdates){let re=K.data.subarray(Vt*lt/K.data.BYTES_PER_ELEMENT,(Vt+1)*lt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,mt,N,re)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,mt,N,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,mt,N,K.data);else if(S.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,ae,j,K.width,K.height,K.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,mt,N,K.data)):e.texImage3D(i.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,mt,N,K.data);else if(S.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,ae,j,K.width,K.height);else{let lt=K.width,Vt=K.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,j,lt,Vt,0,mt,N,null),lt>>=1,Vt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),K.parentNode!==lt){lt.appendChild(K),u.add(S),lt.onpaint=Vt=>{let re=Vt.changedElements;for(let wt of u)re.includes(wt.image)&&(wt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let re=i.RGBA,wt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,wt,Re,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&ft){let lt=te(gt[0]);e.texStorage2D(i.TEXTURE_2D,ae,j,lt.width,lt.height)}for(let lt=0,Vt=gt.length;lt<Vt;lt++)Y=gt[lt],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,mt,N,Y):e.texImage2D(i.TEXTURE_2D,lt,j,mt,N,Y);S.generateMipmaps=!1}else if(ht){if(ft){let lt=te(K);e.texStorage2D(i.TEXTURE_2D,ae,j,lt.width,lt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,N,K)}else e.texImage2D(i.TEXTURE_2D,0,j,mt,N,K);M(S)&&S.mipmapsAutoUpdate===!0&&v(ot),vt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ct(A,S,H){if(S.image.length!==6)return;let ot=fe(A,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let dt=n.get(et);if(et.version!==dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let vt=ve.getPrimaries(ve.workingColorSpace),J=S.colorSpace===qi?null:ve.getPrimaries(S.colorSpace),K=S.colorSpace===qi||vt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,j=[];for(let wt=0;wt<6;wt++)!mt&&!N?j[wt]=_(S.image[wt],!0,s.maxCubemapSize):j[wt]=N?S.image[wt].image:S.image[wt],j[wt]=Yt(S,j[wt]);let Y=j[0],gt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),ft=T(S.internalFormat,gt,ht,S.normalized,S.colorSpace),Ht=S.isVideoTexture!==!0,ae=dt.__version===void 0||ot===!0,lt=et.dataReady,Vt=b(S,Y);le(i.TEXTURE_CUBE_MAP,S);let re;if(S.isDepthTexture){if(ft=y(S.format===Xi,S.type),ae)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,Y.width,Y.height,0,gt,ht,null)}else if(mt){Ht&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Y.width,Y.height);for(let wt=0;wt<6;wt++){re=j[wt].mipmaps;for(let Re=0;Re<re.length;Re++){let en=re[Re];S.format!==pi?gt!==null?Ht?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re,0,0,en.width,en.height,gt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re,ft,en.width,en.height,0,en.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re,0,0,en.width,en.height,gt,ht,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re,ft,en.width,en.height,0,gt,ht,en.data)}}}else{if(re=S.mipmaps,Ht&&ae){re.length>0&&Vt++;let wt=te(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(N){Ht?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,j[wt].width,j[wt].height,gt,ht,j[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,j[wt].width,j[wt].height,0,gt,ht,j[wt].data);for(let Re=0;Re<re.length;Re++){let ji=re[Re].image[wt].image;Ht?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re+1,0,0,ji.width,ji.height,gt,ht,ji.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re+1,ft,ji.width,ji.height,0,gt,ht,ji.data)}}else{Ht?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,gt,ht,j[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,gt,ht,j[wt]);for(let Re=0;Re<re.length;Re++){let en=re[Re];Ht?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re+1,0,0,gt,ht,en.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Re+1,ft,gt,ht,en.image[wt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Mt(A,S,H,ot,et,dt){let vt=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=T(H.internalFormat,vt,J,H.normalized,H.colorSpace),mt=n.get(S),N=n.get(H);if(N.__renderTarget=S,!mt.__hasExternalTextures){let j=Math.max(1,S.width>>dt),Y=Math.max(1,S.height>>dt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,K,j,Y,S.depth,0,vt,J,null):e.texImage2D(et,dt,K,j,Y,0,vt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,et,N.__webglTexture,0,Ce(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,et,N.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ot=S.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,dt=y(S.stencilBuffer,et),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(S),dt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(S),dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{let ot=S.textures;for(let et=0;et<ot.length;et++){let dt=ot[et],vt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),K=T(dt.internalFormat,vt,J,dt.normalized,dt.colorSpace);_t(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(S),K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(A,S,H){let ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(S.depthTexture);et.__renderTarget=S;let dt=ot?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),ot?Et(S.depthTexture,0):St(S.depthTexture,0);let vt=et.__webglTexture,J=Ce(S),K=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=S.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Bi)_t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,K,vt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,K,vt,0);else if(S.depthTexture.format===Xi)_t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,K,vt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,K,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(A){let S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=ot}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)kt(S.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?kt(S.__webglFramebuffer[0],A,0):kt(S.__webglFramebuffer,A,0);else if(H){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),ie(S.__webglDepthbuffer[ot],A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ie(S.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,S,H){let ot=n.get(A);S!==void 0&&Mt(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&pe(A)}function Ee(A){let S=A.texture,H=n.get(A),ot=n.get(S);A.addEventListener("dispose",I),D(A);let et=A.textures,dt=A.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(vt)for(let J=0,K=et.length;J<K;J++){let mt=n.get(et[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let K=et[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let mt=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=T(K.internalFormat,mt,N,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),le(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Mt(H.__webglFramebuffer[J][K],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Mt(H.__webglFramebuffer[J],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let J=0,K=et.length;J<K;J++){let mt=et[J],N=n.get(mt),j=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),le(j,mt),Mt(H.__webglFramebuffer,A,mt,i.COLOR_ATTACHMENT0+J,j,0),M(mt)&&v(j)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,ot.__webglTexture),le(J,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Mt(H.__webglFramebuffer[K],A,S,i.COLOR_ATTACHMENT0,J,K);else Mt(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,J,0);M(S)?v(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&pe(A)}function O(A){let S=A.textures;for(let H=0,ot=S.length;H<ot;H++){let et=S[H];if(M(et)&&et.mipmapsAutoUpdate===!0){let dt=w(A),vt=n.get(et).__webglTexture;e.bindTexture(dt,vt),v(dt),e.unbindTexture()}}}let Ye=[];function he(A){if(A.samples>0){if(_t(A)===!1){let S=A.textures,H=A.width,ot=A.height,et=i.COLOR_BUFFER_BIT,dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),J=S.length>1;if(J)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let N=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,et,i.NEAREST),c===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ye.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let N=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ce(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Yt(A,S){let H=A.colorSpace,ot=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ma&&H!==qi&&(ve.getTransfer(H)===Te?(ot!==pi||et!==Fn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",H)),S}function te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Zt,this.resetTextureUnits=it,this.getTextureUnits=rt,this.setTextureUnits=Lt,this.setTexture2D=St,this.setTexture2DArray=Dt,this.setTexture3D=Xt,this.setTextureCube=Et,this.rebindTextures=ge,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t,this.dispose=B}function N1(i,t){function e(n,s=qi){let r,a=ve.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===pi)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===lo)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===co||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Ec)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===ho||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new od,p={},_=e.getContextAttributes(),M=null,v=null,w=[],T=[],y=new nt,b=null,D=null,C=new an;C.viewport=new Be;let U=new an;U.viewport=new Be;let I=[C,U],z=new ac,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let St=w[$];return St===void 0&&(St=new Tr,w[$]=St),St.getTargetRaySpace()},this.getControllerGrip=function($){let St=w[$];return St===void 0&&(St=new Tr,w[$]=St),St.getGripSpace()},this.getHand=function($){let St=w[$];return St===void 0&&(St=new Tr,w[$]=St),St.getHandSpace()};function W($){let St=T.indexOf($.inputSource);if(St===-1)return;let Dt=w[St];Dt!==void 0&&(Dt.update($.inputSource,$.frame,l||a),Dt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",at);for(let $=0;$<w.length;$++){let St=T[$];St!==null&&(T[$]=null,w[$].disconnect(St))}L=null,B=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Xt=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=_.stencil?Xi:Bi,Xt=_.stencil?Bs:di);let qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Vn(d.textureWidth,d.textureHeight,{format:pi,type:Fn,depthTexture:new Hi(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Vn(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at($){for(let St=0;St<$.removed.length;St++){let Dt=$.removed[St],Xt=T.indexOf(Dt);Xt>=0&&(T[Xt]=null,w[Xt].disconnect(Dt))}for(let St=0;St<$.added.length;St++){let Dt=$.added[St],Xt=T.indexOf(Dt);if(Xt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=T.length){T.push(Dt),Xt=qt;break}else if(T[qt]===null){T[qt]=Dt,Xt=qt;break}if(Xt===-1)break}let Et=w[Xt];Et&&Et.connect(Dt)}}function X($,St){St===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(St.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let St=$.near,Dt=$.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),z.near=U.near=C.near=St,z.far=U.far=C.far=Dt,(L!==z.near||B!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=$.layers.mask|6,C.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let Xt=$.parent,Et=z.cameras;X(z,Xt);for(let qt=0;qt<Et.length;qt++)X(Et[qt],Xt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),it($,z,Xt)};function it($,St,Dt){Dt===null?$.matrix.copy(St.matrixWorld):($.matrix.copy(Dt.matrixWorld),$.matrix.invert(),$.matrix.multiply(St.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function($){return p[$]};let rt=null;function Lt($,St){if(h=St.getViewerPose(l||a),g=St,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Xt=!1;Dt.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Jt=0;Jt<Dt.length;Jt++){let le=Dt[Jt],fe=null;if(f!==null)fe=f.getViewport(le);else{let pt=u.getViewSubImage(d,le);fe=pt.viewport,Jt===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let st=I[Jt];st===void 0&&(st=new an,st.layers.enable(Jt),st.viewport=new Be,I[Jt]=st),st.matrix.fromArray(le.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(le.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(fe.x,fe.y,fe.width,fe.height),Jt===0&&(z.matrix.copy(st.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(st)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Jt=u.getDepthInformation(Dt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Jt=0;Jt<Dt.length;Jt++){let le=Dt[Jt].camera;if(le){let fe=p[le];fe||(fe=new Oa,p[le]=fe);let st=u.getCameraImage(le);fe.sourceTexture=st}}}}for(let Dt=0;Dt<w.length;Dt++){let Xt=T[Dt],Et=w[Dt];Xt!==null&&Et!==void 0&&Et.update(Xt,St,l||a)}rt&&rt($,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}let Zt=new f0;Zt.setAnimationLoop(Lt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}},O1=new me,b0=new Qt;b0.set(-1,0,0,0,1,0,0,0,1);function B1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(b0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z1(i,t,e,n){let s={},r={};function a(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(g(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(_,w);let T=t.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=i.createBuffer(),v=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,y=v.length;T<y;T++){let b=v[T];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],T,D,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,w){if(d(_,M,v,w)===!0){let T=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let D=0;D<y.length;D++){let C=y[D],U=x(C,!0);u(C,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function d(_,M,v,w){let T=_.value,y=M+"_"+v;if(Array.isArray(T)){w[y]===void 0&&(w[y]=[]);let b=w[y],D=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(D=!0);return D}return f(T,w,y)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let M=_.uniforms,v=0,w=16;for(let y=0,b=M.length;y<b;y++){let D=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,U=D.length;C<U;C++){let I=D[C],z=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[y])||Array.isArray(I.value),B=v;for(let V=0,at=z.length;V<at;V++){let X=z[V],it=x(X,L),rt=v%w,Lt=rt%it.boundary,Zt=rt+Lt;v+=Lt,Zt!==0&&w-Zt<it.storage&&(v+=w-Zt),V===0&&(B=v),v+=it.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((v-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let T=v%w;return T>0&&(v+=w-T),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function H1(){return wi===null&&(wi=new La(k1,16,16,fs,fi),wi.name="DFG_LUT",wi.minFilter=An,wi.magFilter=An,wi.wrapS=$n,wi.wrapT=$n,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var go=class{constructor(t={}){let{canvas:e=Pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([_c,xc,gc]),p=new Set([Fn,di,Hr,Bs,fc,pc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,T=null,y=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,I=null,z=null,L=null,B=null;this._outputColorSpace=rn;let W=0,V=0,at=null,X=-1,it=null,rt=new Be,Lt=new Be,Zt=null,$=new Bt(0),St=0,Dt=e.width,Xt=e.height,Et=1,qt=null,Ne=null,Jt=new Be(0,0,Dt,Xt),le=new Be(0,0,Dt,Xt),fe=!1,st=new rs,pt=new Ol,ut=!1,Ct=!1,Mt=new me,ie=new R,kt=new Be,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ee(){return at===null?Et:1}let O=n;function Ye(E,F){return e.getContext(E,F)}let he,Ce,_t,Xe,Yt,te,A,S,H,ot,et,dt,vt,J,K,mt,N,j,Y,gt,ht,ft,Ht;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",wt,!1),O===null){let F="webgl2";if(O=Ye(F,E),O===null)throw Ye(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),jt("WebGLRenderer: "+E.message),E}function ae(){he=new jv(O),he.init(),ht=new N1(O,he),Ce=new Hv(O,he,t,ht),_t=new L1(O,he),Ce.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),z=O.createFramebuffer(),L=O.createFramebuffer(),B=O.createFramebuffer(),Xe=new ey(O),Yt=new _1,te=new D1(O,he,_t,Yt,Ce,ht,Xe),A=new Kv(C),S=new ix(O),ft=new zv(O,S),H=new Qv(O,S,Xe,ft),ot=new iy(O,H,S,ft,Xe),j=new ny(O,Ce,te),K=new Gv(Yt),et=new x1(C,A,he,Ce,ft,K),dt=new B1(C,Yt),vt=new y1,J=new T1(he),N=new Bv(C,A,_t,ot,g,c),mt=new I1(C,ot,Ce),Ht=new z1(O,Xe,Ce,_t),Y=new kv(O,he,Xe),gt=new ty(O,he,Xe),Xe.programs=et.programs,C.capabilities=Ce,C.extensions=he,C.properties=Yt,C.renderLists=vt,C.shadowMap=mt,C.state=_t,C.info=Xe}x!==Fn&&(D=new ry(x,e.width,e.height,o,s,r));let lt=new ld(C,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=he.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=he.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(E){E!==void 0&&(Et=E,this.setSize(Dt,Xt,!1))},this.getSize=function(E){return E.set(Dt,Xt)},this.setSize=function(E,F,q=!0){if(lt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=E,Xt=F,e.width=Math.floor(E*Et),e.height=Math.floor(F*Et),q===!0&&(e.style.width=E+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Dt*Et,Xt*Et).floor()},this.setDrawingBufferSize=function(E,F,q){Dt=E,Xt=F,Et=q,e.width=Math.floor(E*q),e.height=Math.floor(F*q),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Fn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Jt)},this.setViewport=function(E,F,q,k){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,F,q,k),_t.viewport(rt.copy(Jt).multiplyScalar(Ee()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,F,q,k){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,F,q,k),_t.scissor(Lt.copy(le).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){_t.setScissorTest(fe=E)},this.setOpaqueSort=function(E){qt=E},this.setTransparentSort=function(E){Ne=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let k=0;if(E){let G=!1;if(at!==null){let yt=at.texture.format;G=m.has(yt)}if(G){let yt=at.texture.type,Nt=p.has(yt),xt=N.getClearColor(),Rt=N.getClearAlpha(),zt=xt.r,ne=xt.g,xe=xt.b;Nt?(_[0]=zt,_[1]=ne,_[2]=xe,_[3]=Rt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=zt,M[1]=ne,M[2]=xe,M[3]=Rt,O.clearBufferiv(O.COLOR,0,M))}else k|=O.COLOR_BUFFER_BIT}F&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N.dispose(),vt.dispose(),J.dispose(),te.dispose(),Yt.dispose(),A.dispose(),ot.dispose(),H.dispose(),ft.dispose(),Ht.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Qd),lt.removeEventListener("sessionend",tf),ys.stop()};function Vt(E){E.preventDefault(),Ea("WebGLRenderer: Context Lost."),U=!0}function re(){Ea("WebGLRenderer: Context Restored."),U=!1;let E=Xe.autoReset,F=mt.enabled,q=mt.autoUpdate,k=mt.needsUpdate,G=mt.type;ae(),Xe.autoReset=E,mt.enabled=F,mt.autoUpdate=q,mt.needsUpdate=k,mt.type=G}function wt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Re(E){let F=E.target;F.removeEventListener("dispose",Re),en(F)}function en(E){ji(E),Yt.remove(E)}function ji(E){let F=Yt.get(E).programs;F!==void 0&&(F.forEach(function(q){et.releaseProgram(q)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,q,k,G,yt){F===null&&(F=pe);let Nt=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=Gm(E,F,q,k,G);_t.setMaterial(k,Nt);let Rt=q.index,zt=1;if(k.wireframe===!0){if(Rt=H.getWireframeAttribute(q),Rt===void 0)return;zt=2}let ne=q.drawRange,xe=q.attributes.position,Ut=ne.start*zt,_e=(ne.start+ne.count)*zt;yt!==null&&(Ut=Math.max(Ut,yt.start*zt),_e=Math.min(_e,(yt.start+yt.count)*zt)),Rt!==null?(Ut=Math.max(Ut,0),_e=Math.min(_e,Rt.count)):xe!=null&&(Ut=Math.max(Ut,0),_e=Math.min(_e,xe.count));let Ze=_e-Ut;if(Ze<0||Ze===1/0)return;ft.setup(G,k,xt,q,Rt);let Le,Pe=Y;if(Rt!==null&&(Le=S.get(Rt),Pe=gt,Pe.setIndex(Le)),G.isMesh)k.wireframe===!0?(_t.setLineWidth(k.wireframeLinewidth*Ee()),Pe.setMode(O.LINES)):Pe.setMode(O.TRIANGLES);else if(G.isLine){let gn=k.linewidth;gn===void 0&&(gn=1),_t.setLineWidth(gn*Ee()),G.isLineSegments?Pe.setMode(O.LINES):G.isLineLoop?Pe.setMode(O.LINE_LOOP):Pe.setMode(O.LINE_STRIP)}else G.isPoints?Pe.setMode(O.POINTS):G.isSprite&&Pe.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let gn=G._multiDrawStarts,Ft=G._multiDrawCounts,wn=G._multiDrawCount,we=Rt?S.get(Rt).bytesPerElement:1,Ms=Yt.get(k).currentProgram.getUniforms();for(let xn=0;xn<wn;xn++)Ms.setValue(O,"_gl_DrawID",xn),Pe.render(gn[xn]/we,Ft[xn])}else if(G.isInstancedMesh)Pe.renderInstances(Ut,Ze,G.count);else if(q.isInstancedBufferGeometry){let gn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,gn);Pe.renderInstances(Ut,Ze,Ft)}else Pe.render(Ut,Ze)};function jd(E,F,q,k){I!==null&&E.isNodeMaterial&&I.setObject(k,E),ut===!0&&K.setState(E,q,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=qe,E.needsUpdate=!0,aa(E,F,k),E.side=bi,E.needsUpdate=!0,aa(E,F,k),E.side=dn):aa(E,F,k)}this.compile=function(E,F,q=null){q===null&&(q=E),I!==null&&I.renderStart(E,F,q),T=J.get(q),T.init(F),b.push(T),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Ct=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Ct),ut===!0&&K.setGlobalState(this.clippingPlanes,F),I!==null&&mt.render(T.state.shadowsArray,q,F);let k=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let xt=yt[Nt];jd(xt,q,F,G),k.add(xt)}else jd(yt,q,F,G),k.add(yt)}),T=b.pop(),I!==null&&I.renderEnd(),k},this.compileAsync=function(E,F,q=null){let k=this.compile(E,F,q);return new Promise(G=>{function yt(){if(k.forEach(function(Nt){let Rt=Yt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&k.delete(Nt)}),k.size===0){G(E);return}setTimeout(yt,10)}he.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ih=null;function km(E){Ih&&Ih(E)}function Qd(){ys.stop()}function tf(){ys.start()}let ys=new f0;ys.setAnimationLoop(km),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){Ih=E,lt.setAnimationLoop(E),E===null?ys.stop():ys.start()},lt.addEventListener("sessionstart",Qd),lt.addEventListener("sessionend",tf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(E,F);let q=lt.enabled===!0&&lt.isPresenting===!0,k=D!==null&&(at===null||q)&&D.begin(C,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,at),T=J.get(E,b.length),T.init(F),T.state.textureUnits=te.getTextureUnits(),b.push(T),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?pt.setFromArrayCamera(F):st.setFromProjectionMatrix(Mt,Jn,F.reversedDepth),Ct=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Ct),w=vt.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&Lh(Nt,F,-1/0,C.sortObjects)}Lh(E,F,0,C.sortObjects),w.finish(),I!==null&&I.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(qt,Ne),ge=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ge&&N.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();let G=T.state.shadowsArray;if(mt.render(G,E,F),ut===!0&&K.endShadows(),(k&&D.hasRenderPass())===!1){let Nt=w.opaque,xt=w.transmissive;if(T.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(xt.length>0)for(let zt=0,ne=Rt.length;zt<ne;zt++){let xe=Rt[zt];nf(Nt,xt,E,xe)}ge&&N.render(E);for(let zt=0,ne=Rt.length;zt<ne;zt++){let xe=Rt[zt];ef(w,E,xe,xe.viewport)}}else xt.length>0&&nf(Nt,xt,E,F),ge&&N.render(E),ef(w,E,F)}at!==null&&V===0&&(te.updateMultisampleRenderTarget(at),te.updateRenderTargetMipmap(at)),k&&D.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),ft.resetDefaultState(),X=-1,it=null,b.pop(),b.length>0?(T=b[b.length-1],te.setTextureUnits(T.state.textureUnits),ut===!0&&K.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,I!==null&&I.renderEnd()};function Lh(E,F,q,k){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Nt=F.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Nt)){k&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let xt=ot.update(E),Rt=E.material;Rt.visible&&w.push(E,xt,Rt,q,kt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=F.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let xt=ot.update(E),Rt=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),kt.copy(xt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Rt)){let zt=xt.groups;for(let ne=0,xe=zt.length;ne<xe;ne++){let Ut=zt[ne],_e=Rt[Ut.materialIndex];_e&&_e.visible&&w.push(E,xt,_e,q,kt.z,Ut,F)}}else Rt.visible&&w.push(E,xt,Rt,q,kt.z,null,F)}}}let yt=E.children;for(let Nt=0,xt=yt.length;Nt<xt;Nt++)Lh(yt[Nt],F,q,k)}function ef(E,F,q,k){let{opaque:G,transmissive:yt,transparent:Nt}=E;T.setupLightsView(q),ut===!0&&K.setGlobalState(C.clippingPlanes,q),k&&_t.viewport(rt.copy(k)),G.length>0&&Vo(G,F,q),yt.length>0&&Vo(yt,F,q),Nt.length>0&&Vo(Nt,F,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function nf(E,F,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ut=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Vn(1,1,{generateMipmaps:!0,type:Ut?fi:Fn,minFilter:Wi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let yt=T.state.transmissionRenderTarget[k.id],Nt=k.viewport||rt;yt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor($),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),ge&&N.render(q);let ne=C.toneMapping;C.toneMapping=Ei;let xe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ut===!0&&K.setGlobalState(C.clippingPlanes,k),Vo(E,q,k),te.updateMultisampleRenderTarget(yt),te.updateRenderTargetMipmap(yt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let _e=0,Ze=F.length;_e<Ze;_e++){let Le=F[_e],{object:Pe,geometry:gn,material:Ft,group:wn}=Le;if(Ft.side===dn&&Pe.layers.test(k.layers)){let we=Ft.side;Ft.side=qe,Ft.needsUpdate=!0,sf(Pe,q,k,gn,Ft,wn),Ft.side=we,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(te.updateMultisampleRenderTarget(yt),te.updateRenderTargetMipmap(yt))}C.setRenderTarget(xt,Rt,zt),C.setClearColor($,St),xe!==void 0&&(k.viewport=xe),C.toneMapping=ne}function Vo(E,F,q){let k=F.isScene===!0?F.overrideMaterial:null;for(let G=0,yt=E.length;G<yt;G++){let Nt=E[G],{object:xt,geometry:Rt,group:zt}=Nt,ne=Nt.material;ne.allowOverride===!0&&k!==null&&(ne=k),xt.layers.test(q.layers)&&sf(xt,F,q,Rt,ne,zt)}}function sf(E,F,q,k,G,yt){I!==null&&G.isNodeMaterial&&I.setObject(E,G),E.onBeforeRender(C,F,q,k,G,yt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(C,F,q,k,E,yt),G.transparent===!0&&G.side===dn&&G.forceSinglePass===!1?(G.side=qe,G.needsUpdate=!0,C.renderBufferDirect(q,F,k,G,E,yt),G.side=bi,G.needsUpdate=!0,C.renderBufferDirect(q,F,k,G,E,yt),G.side=dn):C.renderBufferDirect(q,F,k,G,E,yt),E.onAfterRender(C,F,q,k,G,yt)}function rf(E){let F=0;for(let q of E)q.texture!==null&&F++;return F}function aa(E,F,q){F.isScene!==!0&&(F=pe);let k=Yt.get(E),G=T.state.lights,yt=T.state.shadowsArray,Nt=G.state.version,xt=et.getParameters(E,G.state,yt,F,q,T.state.lightProbeGridArray),Rt=et.getProgramCacheKey(xt),zt=k.programs;k.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;k.envMap=A.get(E.envMap||k.environment,ne),k.envMapRotation=k.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Re),zt=new Map,k.programs=zt,k.programVariants=new Map);let xe=zt.get(Rt);if(xe!==void 0){if(k.currentProgram===xe&&k.lightsStateVersion===Nt)return of(E,xt),xe}else xt.uniforms=et.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,q,xt),E.onBeforeCompile(xt,C),xe=et.acquireProgram(xt,Rt),zt.set(Rt,xe),k.uniforms=xt.uniforms;let Ut=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=K.uniform),of(E,xt),k.needsLights=Wm(E),k.lightsStateVersion=Nt,k.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.sunLights.value=G.state.sun,Ut.sunLightShadows.value=G.state.sunShadow,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.sunShadowMatrix.value=G.state.sunShadowMatrix,Ut.sunShadowCascade.value=G.state.sunShadowCascade,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=rf(T.state.lightProbeGridArray),k.currentProgram=xe,k.uniformsList=null,xe}function Hm(E,F,q,k,G){let yt=Yt.get(E),Nt=yt.currentProgram.id+","+k+","+G,xt=yt.programVariants.get(Nt);return xt===void 0?(xt=aa(E,F,q),yt.programVariants.set(Nt,xt)):(yt.currentProgram=xt,yt.uniformsList=null,yt.outputColorSpace=k,yt.toneMapping=G),xt}function af(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Gr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function of(E,F){let q=Yt.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Gm(E,F,q,k,G){F.isScene!==!0&&(F=pe),te.resetTextureUnits();let yt=F.fog,Nt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,xt=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ve.workingColorSpace,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,zt=A.get(k.envMap||Nt,Rt),ne=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ut=!!q.morphAttributes.position,_e=!!q.morphAttributes.normal,Ze=!!q.morphAttributes.color,Le=Ei;k.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gn=Pe!==void 0?Pe.length:0,Ft=Yt.get(k),wn=T.state.lights;if(ut===!0&&(Ct===!0||E!==it)){let He=E===it&&k.id===X;K.setState(k,E,He)}let we=!1,Ms=!1;k.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==wn.state.version||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==zt||k.fog===!0&&Ft.fog!==yt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==K.numPlanes||Ft.numIntersection!==K.numIntersection)||Ft.vertexAlphas!==ne||Ft.vertexTangents!==xe||Ft.morphTargets!==Ut||Ft.morphNormals!==_e||Ft.morphColors!==Ze||Ft.morphTargetsCount!==gn||Ft.numLightProbeGrids!==rf(T.state.lightProbeGridArray)?we=!0:(Ft.outputColorSpace!==xt||Ft.toneMapping!==Le)&&(Ms=!0):(we=!0,Ft.__version=k.version);let xn=Ft.currentProgram;(we===!0||Ms===!0)&&(xn=Ms===!0?Hm(k,F,G,xt,Le):aa(k,F,G),I&&k.isNodeMaterial&&I.onUpdateProgram(k,xn,Ft));let Wo=!1,Qi=!1,Ss=!1,Se=xn.getUniforms(),cn=Ft.uniforms;if(_t.useProgram(xn.program)&&(Wo=!0,Qi=!0,Ss=!0),k.id!==X&&(X=k.id,Qi=!0),Wo||it!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(O,"projectionMatrix",E.projectionMatrix),Se.setValue(O,"viewMatrix",E.matrixWorldInverse);let nn=Se.map.cameraPosition;nn!==void 0&&nn.setValue(O,ie.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Se.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,Qi=!0,Ss=!0)}if(Ft.needsLights&&(wn.state.sunShadowMap.length>0&&Se.setValue(O,"sunShadowMap",wn.state.sunShadowMap,te),wn.state.directionalShadowMap.length>0&&Se.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,te),wn.state.spotShadowMap.length>0&&Se.setValue(O,"spotShadowMap",wn.state.spotShadowMap,te),wn.state.pointShadowMap.length>0&&Se.setValue(O,"pointShadowMap",wn.state.pointShadowMap,te)),G.isSkinnedMesh){Se.setOptional(O,G,"bindMatrix"),Se.setOptional(O,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Se.setValue(O,"boneTexture",He.boneTexture,te))}G.isBatchedMesh&&(Se.setOptional(O,G,"batchingTexture"),Se.setValue(O,"batchingTexture",G._matricesTexture,te),Se.setOptional(O,G,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",G._indirectTexture,te),Se.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",G._colorsTexture,te));let si=q.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&j.update(G,q,xn),(Qi||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,Se.setValue(O,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=H1()),Qi){if(Se.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&Vm(cn,Ss),yt&&k.fog===!0&&dt.refreshFogUniforms(cn,yt),dt.refreshMaterialUniforms(cn,k,Et,Xt,T.state.transmissionRenderTarget[E.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let He=v,nn=0;for(let Ii of T.state.lightProbeGridArray)Ii.texture!==null&&(He.textures[nn]=Ii.texture,He.min[nn]=Ii.boundingBox.min,He.max[nn]=Ii.boundingBox.max,He.resolution[nn]=Ii.resolution,nn++);for(let Ii in He)He[Ii].length=nn;cn.probesSH.value=He.textures,cn.probesMin.value=He.min,cn.probesMax.value=He.max,cn.probesResolution.value=He.resolution}Gr.upload(O,af(Ft),cn,te)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Gr.upload(O,af(Ft),cn,te),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Se.setValue(O,"center",G.center),Se.setValue(O,"modelViewMatrix",G.modelViewMatrix),Se.setValue(O,"normalMatrix",G.normalMatrix),Se.setValue(O,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let He=k.uniformsGroups;for(let nn=0,Ii=He.length;nn<Ii;nn++){let cf=He[nn];Ht.update(cf,xn),Ht.bind(cf,xn)}}return xn}function Vm(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Wm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,F,q){let k=Yt.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=F,Yt.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let q=Yt.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,q=0){at=E,W=F,V=q;let k=null,G=!1,yt=!1;if(E){let xt=Yt.get(E);if(xt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),rt.copy(E.viewport),Lt.copy(E.scissor),Zt=E.scissorTest,_t.viewport(rt),_t.scissor(Lt),_t.setScissorTest(Zt),X=-1;return}else if(xt.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(xt.__hasExternalTextures)te.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ne=E.depthTexture;if(xt.__boundDepthTexture!==ne){if(ne!==null&&Yt.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let zt=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?k=zt[F][q]:k=zt[F],G=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?k=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[q]:k=zt,rt.copy(E.viewport),Lt.copy(E.scissor),Zt=E.scissorTest}else rt.copy(Jt).multiplyScalar(Et).floor(),Lt.copy(le).multiplyScalar(Et).floor(),Zt=fe;if(q!==0&&(k=z),_t.bindFramebuffer(O.FRAMEBUFFER,k)&&_t.drawBuffers(E,k),_t.viewport(rt),_t.scissor(Lt),_t.setScissorTest(Zt),G){let xt=Yt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,q)}else if(yt){let xt=F;for(let Rt=0;Rt<E.textures.length;Rt++){let zt=Yt.get(E.textures[Rt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Rt,zt.__webglTexture,q,xt)}}else if(E!==null&&q!==0){let xt=Yt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,q)}X=-1};function lf(E){let F=Yt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ce.textureFormatReadable(E.format),F.__typeReadable=Ce.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,q,k,G,yt,Nt,xt=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){_t.bindFramebuffer(O.FRAMEBUFFER,Rt);try{let zt=E.textures[xt],ne=zt.format,xe=zt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Ut=lf(zt);if(Ut.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-k&&q>=0&&q<=E.height-G&&O.readPixels(F,q,k,G,ht.convert(ne),ht.convert(xe),yt)}finally{let zt=at!==null?Yt.get(at).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,k,G,yt,Nt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(F>=0&&F<=E.width-k&&q>=0&&q<=E.height-G){_t.bindFramebuffer(O.FRAMEBUFFER,Rt);let zt=E.textures[xt],ne=zt.format,xe=zt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Ut=lf(zt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(F,q,k,G,ht.convert(ne),ht.convert(xe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ze=at!==null?Yt.get(at).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Ze);let Le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lp(O,Le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_e),O.deleteSync(Le),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,q=0){let k=Math.pow(2,-q),G=Math.floor(E.image.width*k),yt=Math.floor(E.image.height*k),Nt=F!==null?F.x:0,xt=F!==null?F.y:0;te.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Nt,xt,G,yt),_t.unbindTexture()},this.copyTextureToTexture=function(E,F,q=null,k=null,G=0,yt=0){let Nt,xt,Rt,zt,ne,xe,Ut,_e,Ze,Le=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(q!==null)Nt=q.max.x-q.min.x,xt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,ne=q.min.y,xe=q.isBox3?q.min.z:0;else{let Se=Math.pow(2,-G);Nt=Math.floor(Le.width*Se),xt=Math.floor(Le.height*Se),E.isDataArrayTexture?Rt=Le.depth:E.isData3DTexture?Rt=Math.floor(Le.depth*Se):Rt=1,zt=0,ne=0,xe=0}k!==null?(Ut=k.x,_e=k.y,Ze=k.z):(Ut=0,_e=0,Ze=0);let Pe=ht.convert(F.format),gn=ht.convert(F.type),Ft;F.isData3DTexture?(te.setTexture3D(F,0),Ft=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(te.setTexture2DArray(F,0),Ft=O.TEXTURE_2D_ARRAY):(te.setTexture2D(F,0),Ft=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let wn=_t.getParameter(O.UNPACK_ROW_LENGTH),we=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Ms=_t.getParameter(O.UNPACK_SKIP_PIXELS),xn=_t.getParameter(O.UNPACK_SKIP_ROWS),Wo=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Le.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,ne),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,xe);let Qi=E.isDataArrayTexture||E.isData3DTexture,Ss=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Se=Yt.get(E),cn=Yt.get(F),si=Yt.get(Se.__renderTarget),He=Yt.get(cn.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,si.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let nn=0;nn<Rt;nn++)Qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,G,xe+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(F).__webglTexture,yt,Ze+nn)),O.blitFramebuffer(zt,ne,zt+Nt,ne+xt,Ut,_e,Ut+Nt,_e+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Yt.has(E)){let Se=Yt.get(E),cn=Yt.get(F);_t.bindFramebuffer(O.READ_FRAMEBUFFER,L),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let si=0;si<Rt;si++)Qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,G,xe+si):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,G),Ss?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,yt,Ze+si):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,yt),G!==0?O.blitFramebuffer(zt,ne,zt+Nt,ne+xt,Ut,_e,Ut+Nt,_e+xt,O.COLOR_BUFFER_BIT,O.NEAREST):Ss?O.copyTexSubImage3D(Ft,yt,Ut,_e,Ze+si,zt,ne,Nt,xt):O.copyTexSubImage2D(Ft,yt,Ut,_e,zt,ne,Nt,xt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ss?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ft,yt,Ut,_e,Ze,Nt,xt,Rt,Pe,gn,Le.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,yt,Ut,_e,Ze,Nt,xt,Rt,Pe,Le.data):O.texSubImage3D(Ft,yt,Ut,_e,Ze,Nt,xt,Rt,Pe,gn,Le):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Ut,_e,Nt,xt,Pe,gn,Le.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Ut,_e,Le.width,Le.height,Pe,Le.data):O.texSubImage2D(O.TEXTURE_2D,yt,Ut,_e,Nt,xt,Pe,gn,Le);_t.pixelStorei(O.UNPACK_ROW_LENGTH,wn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Ms),_t.pixelStorei(O.UNPACK_SKIP_ROWS,xn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,Wo),yt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ft),_t.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){W=0,V=0,at=null,_t.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var _o=class extends zi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new hn;t.deleteAttribute("uv");let e=new ce({side:qe}),n=new ce,s=new ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Nn(t,n,6),o=new De;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Pt(t,Wr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Pt(t,Wr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Pt(t,Wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Pt(t,Wr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Pt(t,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Pt(t,Wr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wr(i){return new ja({color:0,emissive:16777215,emissiveIntensity:i})}var cd=new Map,Ie={uTime:{value:0},uStrength:{value:1}};function G1(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uTime=Ie.uTime,e.uniforms.uStrength=Ie.uStrength,e.vertexShader=`uniform float uTime; uniform float uStrength;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef USE_INSTANCING
          vec4 wpw = modelMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 wpw = modelMatrix * vec4(position, 1.0);
        #endif
        float ph = wpw.x * 0.31 + wpw.z * 0.23;
        float gust = 0.6 + 0.4 * sin(uTime * 0.35 + wpw.x * 0.05);
        float sw = (sin(uTime * 1.3 + ph) * 0.6 + sin(uTime * 2.9 + ph * 1.7) * 0.3 + sin(uTime * 6.1 + ph * 3.3) * 0.1) * gust;
        float hgt = max(0.0, wpw.y);
        transformed.x += sw * hgt * 0.012 * ${t.toFixed(3)} * uStrength;
        transformed.z += cos(uTime * 1.1 + ph * 1.3) * hgt * 0.006 * ${t.toFixed(3)} * uStrength;
      }`)},i.customProgramCacheKey=()=>"wind"+t,i}function tt(i,t={}){let e=i+JSON.stringify(t);if(!cd.has(e)){let n=new ce({color:i,roughness:t.r??.7,metalness:t.m??0,...t.extra||{}});t.wind&&G1(n,t.wind),t.e&&(n.emissive=new Bt(t.e),n.emissiveIntensity=t.ei??1),t.t!=null&&(n.transparent=!0,n.opacity=t.t,n.depthWrite=t.t>.8),t.ds&&(n.side=dn),t.flat&&(n.flatShading=!0),n.userData.cached=!0,cd.set(e,n)}return cd.get(e)}var Fe=(i=13159634,t=.3)=>tt(i,{m:.9,r:t}),Kt=(i=10119740)=>tt(i,{r:.85}),E0=i=>tt(i,{r:.45});var hd=new Map;function ms(i,t){if(!hd.has(i)){let e=t();e.userData.cached=!0,hd.set(i,e)}return hd.get(i)}function gs(i,t,e,n=0,s=0,r=0,a=0,o=0,c=0){let l=new Pt(t,e);return l.position.set(n,s,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function At(i,t,e,n,s,r,a,o,c,l,h){let u=gs(i,ms("box",()=>new hn(1,1,1)),t,r,a,o,c,l,h);return u.scale.set(e,n,s),u}function bt(i,t,e,n,s,r,a,o,c,l,h,u=16){return gs(i,ms(`c${e},${n},${s},${u}`,()=>new Un(e,n,s,u)),t,r,a,o,c,l,h)}function ze(i,t,e,n,s,r,a=1,o=1,c=1,l=16){let h=gs(i,ms(`s${e},${l}`,()=>new Si(e,l,Math.max(6,l*.75|0))),t,n,s,r);return h.scale.set(a,o,c),h}function Qe(i,t,e,n,s,r,a,o,c,l,h=12){return gs(i,ms(`k${e},${n},${h}`,()=>new Gi(e,n,h)),t,s,r,a,o,c,l)}function Pn(i,t,e,n,s,r,a,o,c,l,h=Math.PI*2,u=24){return gs(i,ms(`t${e},${n},${h},${u}`,()=>new Is(e,n,8,u,h)),t,s,r,a,o,c,l)}function vo(i,t,e,n,s,r,a=20){let o="l"+e.join(",")+a;return gs(i,ms(o,()=>new os(e.map(c=>new nt(c[0],c[1])),a)),t,n,s,r)}function gi(i,t,e,n,s,r,a,o,c,l,h=0){let u="x"+e.join(",")+n+h,d=ms(u,()=>{let f=new Xn(e.map(x=>new nt(x[0],x[1]))),g=new as(f,{depth:n,bevelEnabled:h>0,bevelThickness:h,bevelSize:h,bevelSegments:1,curveSegments:6});return g.translate(0,0,-n/2),g});return gs(i,d,t,s,r,a,o,c,l)}function Yi(i,t,e,n,s,r,a,o=0,c=0,l=0){let h=gs(i,ms(`p${e},${n}`,()=>new Sn(e,n)),t,s,r,a,o,c,l);return h.castShadow=!1,h}function xs(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ua(s);return r.colorSpace=rn,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Sr,r.repeat.set(n[0],n[1])),r}var ud=new Map;function In(i,t,e,n,s){if(!ud.has(i)){let r=xs(t,e,n,s);r.userData.cached=!0,ud.set(i,r)}return ud.get(i)}function V1(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Ai(i,t,e,n=20){return In("g"+i+t+e+n,256,256,(s,r,a)=>{let o=V1(i.length*99+t);s.fillStyle="#"+t.toString(16).padStart(6,"0"),s.fillRect(0,0,r,a);let c="#"+e.toString(16).padStart(6,"0");if(i==="planks"||i==="floor"){for(let l=0;l<8;l++)s.fillStyle=l%2?c:"rgba(0,0,0,0.05)",s.globalAlpha=.35,s.fillRect(0,l*32,r,32),s.globalAlpha=.5,s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(0,l*32,r,2),s.fillRect(o()*r|0,l*32,2,32);s.globalAlpha=.12;for(let l=0;l<300;l++)s.fillStyle=o()>.5?"#000":"#fff",s.fillRect(o()*r,o()*a,18*o(),1)}else if(i==="tiles"){s.strokeStyle=c,s.lineWidth=3;for(let l=0;l<=4;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,a),s.moveTo(0,l*64),s.lineTo(r,l*64),s.stroke();s.globalAlpha=.08;for(let l=0;l<600;l++)s.fillStyle=o()>.5?"#000":"#fff",s.fillRect(o()*r,o()*a,2,2)}else if(i==="bricks"){for(let l=0;l<8;l++)for(let h=-1;h<5;h++){let u=l%2?32:0;s.fillStyle=c,s.globalAlpha=.25+o()*.35,s.fillRect(h*64+u+2,l*32+2,60,28)}s.globalAlpha=1}else{for(let l=0;l<2600;l++){s.globalAlpha=.08+o()*.25,s.fillStyle=o()>.5?c:o()>.5?"rgba(0,0,0,1)":"rgba(255,255,255,1)";let h=i==="grass"?1+o()*2:1+o()*3;i==="grass"?s.fillRect(o()*r,o()*a,1.2,h*3):s.fillRect(o()*r,o()*a,h,h)}for(let l=0;l<14;l++)s.globalAlpha=.06,s.fillStyle=c,s.beginPath(),s.arc(o()*r,o()*a,20+o()*40,0,7),s.fill()}s.globalAlpha=1},[n,n])}function th(i,t,e,n=16773832,s=!1){let r=new un({side:qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Bt(i)},bot:{value:new Bt(t)},sun:{value:e.clone().normalize()},sunCol:{value:new Bt(n)},stars:{value:s?1:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sun; uniform vec3 sunCol; uniform float stars; varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){
        float y = max(vP.y, -0.1);
        vec3 c = mix(bot, top, pow(clamp(y*1.3+0.05,0.0,1.0), 0.75));
        float d = max(dot(vP, sun), 0.0);
        c += sunCol * (pow(d, 600.0)*2.5 + pow(d, 12.0)*0.25);
        if (stars > 0.5) { vec3 q = floor(vP*220.0); float s = step(0.996, h(q)); c += vec3(s)*smoothstep(0.05,0.4,y); }
        gl_FragColor = vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new Pt(new Si(400,32,16),r);return a.frustumCulled=!1,a.renderOrder=-10,a}var dd=Math.PI,ue=dd/2,W1=[["pencil","Pencil","point","flip","wood",2,5,6,1,.75,.03],["ruler","Ruler","flat","flat","wood",3,5,8,1,.15,.05],["cd","CD","flat","flat","plastic",3,6,9,1,.35,.06],["chisel","Chisel","blade","flip","steel",4,6,6,2,.85,.035],["chefknife","Chef's knife","blade","flip","steel",5,7,7,2,.9,.04],["cleaver","Cleaver","heavy","flip","steel",7,6,6,4,.9,.055],["dart","Dart","point","point","steel",3,10,2,1,.98,.03],["snowball","Snowball","snow","tumble","snow",4,7,3,2,0,.06],["javelin","Javelin","point","point","steel",8,9,1,4,.96,.04],["machete","Machete","blade","flip","steel",7,7,7,3,.9,.06],["pole","Sharpened pole","point","point","wood",8,8,1,5,.95,.05],["tknife","Throwing knife","blade","flip","steel",6,9,8,2,.97,.04],["axe","Axe","heavy","flip","steel",9,8,6,5,.96,.07],["kunai","Kunai","blade","flip","steel",6,10,7,1,.98,.035],["shuriken","Shuriken","star","flat","steel",5,8,10,1,.95,.06,"triple"],["plunger","Plunger","suction","point","rubber",4,7,2,2,1,.07],["katana","Katana","blade","flip","steel",9,9,8,4,.96,.05]],Xr=W1.map(([i,t,e,n,s,r,a,o,c,l,h,u])=>({id:i,name:t,kind:e,flight:n,mat:s,pow:r,acc:a,spin:o,wt:c,stick:l,r:h,special:u||null})),Gs=Object.fromEntries(Xr.map(i=>[i.id,i]));function fd(i){return 21+i.pow*1.2-Math.max(0,i.wt-5)*.6}var Zi=()=>Fe(14080992,.22),w0=()=>tt(2763310,{r:.6});function T0(i,t,e,n=0,s=0,r=0,a=Zi(),o=.004){return gi(i,a,[[0,0],[t*.85,0],[t,e*.15],[t*.15,e],[0,e]],o,n,s,r,0,ue,0)}var X1={pencil(i){bt(i,tt(16171803,{r:.5}),.0075,.0075,.15,0,0,.01,ue,0,0,6),Qe(i,tt(15320986),.0075,.022,0,0,-.076,-ue,0,0,6),Qe(i,w0(),.0028,.008,0,0,-.084,-ue,0,0,6),bt(i,Fe(12568009),.008,.008,.014,0,0,.092,ue,0,0,10),bt(i,tt(15764128),.0075,.0075,.014,0,0,.105,ue,0,0,10)},ruler(i){At(i,tt(15983272,{r:.4}),.035,.003,.3,0,0,0);for(let t=0;t<15;t++)At(i,w0(),.012+(t%5===0?.01:0),.0035,.0015,-.012,0,-.14+t*.02)},cd(i){let t=tt(15265012,{m:1,r:.08,e:4202602,ei:.2});vo(i,t,[[.0075,-7e-4],[.06,-7e-4],[.06,7e-4],[.0075,7e-4],[.0075,-7e-4]],0,0,0,40),bt(i,tt(14606046,{t:.6}),.018,.018,.0016,0,0,0,0,0,0,24)},chisel(i){At(i,Zi(),.02,.005,.1,0,0,-.04),gi(i,Zi(),[[0,0],[.02,0],[.02,.005]],.02,0,0,-.09,0,ue,0),bt(i,Kt(12091454),.013,.016,.1,0,0,.06,ue,0,0,10),bt(i,Fe(13015610),.014,.014,.01,0,0,.012,ue,0,0,10)},chefknife(i){T0(i,.18,.04,0,-.022,0),At(i,tt(1907999,{r:.4}),.014,.024,.11,0,-.008,.055);for(let t of[.03,.06,.09])bt(i,Zi(),.003,.003,.016,0,-.008,t,0,0,ue,6)},cleaver(i){At(i,Zi(),.004,.08,.15,0,-.03,-.06),bt(i,tt(1118481),.008,.008,.005,0,0,-.11,0,0,ue,10),At(i,Kt(5913122),.015,.025,.11,0,0,.07)},dart(i){Qe(i,Zi(),.002,.04,0,0,-.07,-ue,0,0,6),bt(i,Fe(10133672,.2),.0055,.004,.05,0,0,-.03,ue,0,0,10),bt(i,E0(2236962),.002,.002,.04,0,0,.012,ue,0,0,6);for(let t=0;t<4;t++)gi(i,tt(13904426,{ds:!0}),[[0,0],[.018,.012],[.018,.04],[0,.03]],.001,0,0,.065,-ue,0,t*ue).rotation.set(-ue,0,t*ue)},javelin(i){bt(i,Fe(14212578,.3),.009,.007,1.5,0,0,.05,ue,0,0,8),Qe(i,Zi(),.009,.16,0,0,-.78,-ue,0,0,8),bt(i,tt(1907997,{r:.9}),.0115,.0115,.16,0,0,-.1,ue,0,0,8)},machete(i){gi(i,Zi(),[[0,0],[.38,0],[.45,.03],[.42,.06],[0,.045]],.004,0,-.03,.05,0,ue,0),At(i,tt(2236962,{r:.6}),.016,.03,.13,0,-.01,.12)},pole(i){bt(i,Kt(10187080),.02,.022,1.6,0,0,.1,ue,0,0,8),Qe(i,Kt(14201994),.02,.2,0,0,-.8,-ue,0,0,8);for(let t of[.3,.5])bt(i,tt(7031338),.023,.023,.04,0,0,t,ue,0,0,8)},tknife(i){T0(i,.16,.026,0,-.012,-.03),At(i,tt(1118481,{r:.5}),.008,.02,.09,0,-.002,.08),bt(i,Zi(),.008,.008,.01,0,-.002,.13,0,0,ue,12)},axe(i){bt(i,Kt(7029798),.014,.016,.42,0,0,.08,ue,0,0,10),gi(i,Fe(10134186,.25),[[0,0],[.06,-.04],[.13,-.07],[.13,.07],[.06,.04],[0,.025]],.012,0,-.04,-.12,ue,-ue,0),At(i,tt(2236962),.03,.06,.05,0,0,-.12)},kunai(i){gi(i,tt(3882821,{m:.8,r:.3}),[[0,-.022],[.1,0],[0,.022],[-.01,0]],.005,0,0,-.06,0,ue,0),bt(i,tt(8004130,{r:.9}),.007,.007,.08,0,0,0,ue,0,0,8),Pn(i,tt(3882821,{m:.8,r:.3}),.014,.004,0,0,.055,0,ue,0)},shuriken(i){let t=[];for(let e=0;e<8;e++){let n=e*dd/4,s=e%2?.02:.07;t.push([Math.cos(n)*s,Math.sin(n)*s])}gi(i,tt(3422270,{m:.85,r:.25}),t,.004,0,0,0,ue,0,0),bt(i,tt(1118481),.008,.008,.006,0,0,0,0,0,0,12)},plunger(i){vo(i,tt(11867674,{r:.4}),[[0,0],[.03,.005],[.06,.03],[.065,.06],[.06,.062],[.012,.01],[0,.01]],0,0,-.17,20).rotation.x=ue,bt(i,Kt(12159578),.012,.012,.38,0,0,.05,ue,0,0,10)},katana(i){gi(i,Fe(15265266,.12),[[0,0],[.68,.03],[.72,.022],[.68,0],[0,-.028]],.004,0,0,-.18,0,ue,0),bt(i,Fe(12884538,.3),.035,.035,.008,0,0,.17,ue,0,0,16),bt(i,tt(1381658,{r:.8}),.014,.014,.26,0,0,.31,ue,0,0,8);for(let t=0;t<6;t++)At(i,tt(13158616),.03,.03,.006,0,0,.2+t*.04,0,0,dd/4)},snowball(i){let t=new hi(.042,2),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=1+Math.sin(e.getX(s)*140)*Math.cos(e.getY(s)*170)*Math.sin(e.getZ(s)*120)*.12;e.setXYZ(s,e.getX(s)*r,e.getY(s)*r,e.getZ(s)*r)}t.computeVertexNormals();let n=new Pt(t,tt(16054527,{r:.95,flat:!0}));n.castShadow=!0,i.add(n);for(let s=0;s<5;s++)ze(i,tt(16777215,{r:1}),.012,Math.cos(s*1.3)*.036,Math.sin(s*2.1)*.03,Math.sin(s*1.3)*.03,1,1,1,6)}},q1=1.6;function eh(i){let t=new Gt,e=new Gt;X1[i](e),e.scale.setScalar(q1),t.add(e);let n=new Mn().setFromObject(t);return t.userData.tip=-n.min.z,t.userData.size=n.getSize(new R).length(),t}var nh=Math.PI,Vs=nh/2,ln=(i,t)=>i+Math.random()*(t-i);function Ws(i,t,e,n=1,s="round"){let r=new Gt;r.position.set(t,0,e),r.scale.setScalar(n),r.rotation.y=ln(0,6.28),i.add(r);let a=Kt(s==="blossom"?4861992:7031342);if(s==="pine"||s==="snowpine"){bt(r,a,.1,.16,2.2,0,1.1,0,0,0,0,7);let o=tt(s==="snowpine"?2773056:2775604,{r:.9,flat:!0,wind:1.6}),c=tt(16054527,{r:.9,flat:!0,wind:1.6});for(let l=0;l<5;l++){let h=1.35-l*.24,u=1.3+l*.75,d=Qe(r,o,h,1.3,0,u,0,ln(-.05,.05),l*.7,ln(-.05,.05),9);s==="snowpine"&&Qe(r,c,h*.75,.45,0,u+.35,0,0,l*.7+.3,0,9)}}else if(s==="palm"){for(let o=0;o<6;o++)bt(r,Kt(9071166),.14-o*.012,.15-o*.012,1,Math.sin(o*.25)*.5,.5+o*.95,0,0,0,-.1-o*.03,7);for(let o=0;o<7;o++)gi(r,tt(3840570,{ds:!0,r:.8,wind:3}),[[0,0],[1.2,.25],[2.2,-.3],[1.1,-.05]],.02,1.6,5.8,0,-Vs,o*.9,0).rotation.set(-.4,o*.9,-.3)}else if(s==="cactus"){let o=tt(4885050,{r:.8});bt(r,o,.22,.25,2.6,0,1.3,0,0,0,0,10),ze(r,o,.22,0,2.6,0),bt(r,o,.13,.13,.9,.45,1.7,0,0,0,0,8),bt(r,o,.13,.13,.4,.28,1.25,0,0,0,Vs,8),ze(r,o,.13,.45,2.15,0),bt(r,o,.11,.11,.6,-.4,1.4,0,0,0,0,8),bt(r,o,.11,.11,.3,-.25,1.1,0,0,0,Vs,8),ze(r,o,.11,-.4,1.7,0)}else if(s==="dead"){bt(r,Kt(3811874),.1,.16,2,0,1,0,0,0,0,7);for(let o=0;o<4;o++)bt(r,Kt(3811874),.04,.07,1.2,Math.cos(o*1.6)*.4,1.9,Math.sin(o*1.6)*.4,Math.sin(o*1.6)*.6,0,-Math.cos(o*1.6)*.6,5)}else{bt(r,a,.13,.2,2,0,1,0,0,0,0,8),bt(r,a,.06,.1,1.2,.35,2.2,0,0,0,-.5,6),bt(r,a,.06,.1,1.1,-.3,2.2,.1,.2,0,.5,6);let o=s==="blossom"?[16758988,16752828,16765148,16289968]:[4165434,5020220,3111476,5939264],c=9;for(let l=0;l<c;l++){let h=l/c*6.283+ln(-.3,.3),u=l===0?0:ln(.5,1.1),d=2.6+ln(-.3,.6)+(l===0?.4:0),f=new Pt(new hi(ln(.55,.85),1),tt(o[l%o.length],{r:.9,flat:!0,wind:1.4}));f.position.set(Math.cos(h)*u,d,Math.sin(h)*u),f.scale.set(1,ln(.7,.9),1),f.rotation.set(ln(0,3),ln(0,3),0),f.castShadow=!0,f.receiveShadow=!0,r.add(f)}}return r}function A0(i,t,e,n=1,s=4164154){ze(i,tt(s,{r:.9,flat:!0}),.5*n,t,.3*n,e,1.3,.8,1,7)}function R0(i,t,e,n=1,s=9079430){let r=ze(i,tt(s,{r:.95,flat:!0}),.5*n,t,.15*n,e,1.3,.7,1,5);return r.rotation.y=t,r}function ih(i,t=8229800,e=160,n=!0,s=14){for(let r=0;r<s;r++){let a=-nh*.95+r/(s-1)*nh*.9-Vs*.1,o=ln(25,60),c=Math.cos(a-Vs)*e,l=Math.sin(a-Vs)*e;Qe(i,tt(t,{r:1,flat:!0}),ln(30,50),o,c,o/2-2,l,0,ln(0,3),0,6),n&&Qe(i,tt(16777215,{r:1,flat:!0}),12,o*.25,c,o*.88-2,l,0,0,0,6)}}function sh(i,t,e=10,n=90){for(let s=0;s<e;s++){let r=ln(-120,120),a=-n-ln(0,60);ze(i,tt(t,{r:1,flat:!0}),ln(15,30),r,-5,a,1.6,.6,1,8)}}function C0(i,t,e,n,s=1,r=15921126,a=!0){let o=Kt(r);At(i,o,e-t,.08,.04,(t+e)/2,s*.75,n),At(i,o,e-t,.08,.04,(t+e)/2,s*.3,n);for(let c=t;c<=e;c+=a?.3:2)At(i,o,a?.1:.12,s,.04,c,s/2,n+.03)}function pd(i,t,e,n=9067050){bt(i,Kt(n),.32,.32,.9,t,.45,e,0,0,0,12);for(let s of[.15,.75])Pn(i,Fe(3355443,.5),.325,.015,t,s,e,Vs,0,0)}function qr(i,t,e,n=0){At(i,tt(14729312,{r:1}),1.1,.5,.6,t,.25,e,0,n,0)}function md(i,t,e=0){let n=tt(13120042,{r:.6});for(let s of[-1,1])bt(i,n,.2,.22,5,e+s*2.2,2.5,t,0,0,0,10);At(i,tt(2236962),6.4,.35,.5,e,5.1,t),At(i,n,5.4,.3,.4,e,4.3,t)}var Y1=[15911333,14262394,11039050,8014380,16768188],Z1=[14960443,3898852,3126122,15906354,9063392,15790320,2238513,16743094,2733768],$1=[2759184,6961690,14725200,1118481,11553312,8947848];function rh(i={}){let t=Math.random,e=f=>f[t()*f.length|0],n=new Gt,s=new Gt;n.add(s);let r=tt(i.skin??e(Y1)),a=tt(i.shirt??e(Z1),{r:.8}),o=tt(i.legs??e([2964058,3815994,5917242,1911364]),{r:.8}),c=[],l=[];for(let f of[-1,1]){let g=new Gt;g.position.set(f*.09,.82,0),s.add(g),bt(g,o,.065,.055,.78,0,-.39,0,0,0,0,10),At(g,tt(2236962),.11,.07,.2,0,-.78,-.03),c.push(g);let x=new Gt;x.position.set(f*.24,1.38,0),s.add(x),bt(x,a,.05,.045,.32,0,-.16,0,0,0,0,8),bt(x,r,.042,.038,.28,0,-.44,0,0,0,0,8),ze(x,r,.05,0,-.6,0),x.rotation.z=f*.12,l.push(x)}vo(s,a,[[0,.78],[.2,.8],[.23,1.05],[.25,1.3],[.2,1.42],[.06,1.46],[0,1.46]],0,0,0,14);let h=new Gt;h.position.y=1.62,s.add(h),bt(h,r,.05,.05,.12,0,-.1,0,0,0,0,8),ze(h,r,.13,0,.02,0,.95,1.05,1);let u=tt(i.hair??e($1),{r:.9});ze(h,u,.135,0,.06,.015,1,.75,1);for(let f of[-1,1])ze(h,tt(16777215),.026,f*.045,.03,-.118),ze(h,tt(1118481),.013,f*.045,.03,-.138);let d=At(h,tt(8006186),.05,.012,.01,0,-.04,-.125);return i.hat&&i.hat(h),i.face!==!1&&(n.rotation.y=nh),n.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),n.userData={body:s,head:h,legs:c,arms:l,mouth:d},n}function P0(i,t="#fff",e="#e23b2f"){let n=In("sp"+i+t+e,256,128,(r,a,o)=>{r.fillStyle=e,r.beginPath(),r.roundRect(8,8,a-16,o-36,30),r.fill(),r.beginPath(),r.moveTo(a/2-14,o-30),r.lineTo(a/2,o-4),r.lineTo(a/2+14,o-30),r.fill(),r.fillStyle=t,r.font="bold 56px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,a/2,(o-28)/2+6)}),s=new Ia(new Ar({map:n,depthTest:!1}));return s.scale.set(.8,.4,1),s.renderOrder=10,s}var Z=(i,t)=>i+Math.random()*(t-i),Xs=i=>i[Math.random()*i.length|0],On=new R,yo=new R,xi=new Je,$i=new me,Mo=new R,Bn=new Bt,I0=new R(0,0,1),L0=new R(0,1,0);function _d(i,t,e=new R){for(let n=0;n<8&&(e.set(Z(-1,1),Z(-1,1),Z(-1,1)),!(e.lengthSq()<=1&&e.lengthSq()>.01));n++);return e.normalize().multiplyScalar(t).add(i).normalize(),e}var xd=class{constructor(t,e=260){let n=new ki({color:16777215,toneMapped:!1,transparent:!0,blending:Vi,depthWrite:!1});this.mesh=new Nn(new hn(1,1,1),n,e),this.mesh.instanceMatrix.setUsage(mi),this.mesh.setColorAt(0,Bn.set(0)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh),this.p=[],this.max=e}emit(t,e,n,s={}){let r=new Bt(s.color??16760928);for(let a=0;a<n;a++){this.p.length>=this.max&&this.p.shift();let o=_d(e,s.spread??.9).multiplyScalar(Z(s.speed?.[0]??3,s.speed?.[1]??9));this.p.push({pos:t.clone(),vel:o,t:0,life:Z(.2,.55)*(s.life??1),col:r,w:s.width??.012,g:s.g??1})}}update(t,e){let n=this.p,s=0;for(let r=n.length-1;r>=0;r--)(n[r].t+=t)>n[r].life&&n.splice(r,1);for(let r of n){r.vel.y-=9.8*r.g*t,r.vel.multiplyScalar(1-1.2*t),r.pos.addScaledVector(r.vel,t),r.pos.y<e&&r.vel.y<0&&(r.pos.y=e,r.vel.y*=-.35,r.vel.x*=.6,r.vel.z*=.6);let a=r.vel.length(),o=r.t/r.life;xi.setFromUnitVectors(I0,On.copy(r.vel).divideScalar(a||1)),Mo.set(r.w,r.w,Math.max(r.w,a*.022)),$i.compose(r.pos,xi,Mo),this.mesh.setMatrixAt(s,$i),Bn.copy(r.col).multiplyScalar(1.6*(1-o)*(1-o)+.05),this.mesh.setColorAt(s,Bn),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},ah=class{constructor(t,e=600,n={}){let s=new ce({color:16777215,roughness:n.r??.8,metalness:n.m??0,transparent:!!n.t,opacity:n.t??1,envMapIntensity:n.env??1});this.mesh=new Nn(n.geo||new hn(1,1,1),s,e),this.mesh.instanceMatrix.setUsage(mi),this.mesh.setColorAt(0,Bn.set(0)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!!n.shadow,t.add(this.mesh),this.p=[],this.max=e}emit(t,e,n,s={}){let r=s.colors||[11567184];for(let a=0;a<n;a++){this.p.length>=this.max&&this.p.shift();let o=Z(s.size?.[0]??.01,s.size?.[1]??.03),c=s.shape||[1,1,1],l=_d(e,s.spread??.8).multiplyScalar(Z(s.speed?.[0]??1.5,s.speed?.[1]??5)),h=new Je().setFromEuler(new yn(Z(0,6),Z(0,6),Z(0,6))),u=s.jitter?t.clone().add(new R(Z(-1,1),Z(-1,1),Z(-1,1)).multiplyScalar(s.jitter)):t.clone();this.p.push({pos:u,vel:l,q:h,w:new R(Z(-1,1),Z(-1,1),Z(-1,1)).multiplyScalar(s.spin??18),scale:new R(o*c[0]*Z(.7,1.3),o*c[1]*Z(.7,1.3),o*c[2]*Z(.7,1.3)),col:new Bt(Xs(r)).multiplyScalar(Z(.8,1.15)),t:0,life:Z(3,6)*(s.life??1),bounce:s.bounce??.3,fric:s.fric??.5,drag:s.drag??.4,g:s.g??1,rest:!1,flutter:s.flutter||0,ph:Z(0,6)})}}update(t,e,n){let s=this.p,r=0;for(let a=s.length-1;a>=0;a--)(s[a].t+=t)>s[a].life&&s.splice(a,1);for(let a of s){if(!a.rest){a.vel.y-=9.8*a.g*t,a.vel.multiplyScalar(1-a.drag*t),a.flutter&&(a.vel.x+=Math.sin(n*7+a.ph)*a.flutter*t,a.vel.z+=Math.cos(n*5+a.ph)*a.flutter*t),a.pos.addScaledVector(a.vel,t),xi.setFromAxisAngle(On.copy(a.w).normalize(),a.w.length()*t),a.q.premultiply(xi);let c=e+a.scale.y*.5;a.pos.y<c&&(a.pos.y=c,a.vel.y<-.6?(a.vel.y*=-a.bounce,a.vel.x*=a.fric,a.vel.z*=a.fric,a.w.multiplyScalar(.5)):(a.rest=!0,a.vel.set(0,0,0),On.set(0,1,0).applyQuaternion(a.q),a.q.setFromEuler(new yn(0,Z(0,6),0))))}let o=a.t>a.life-.6?(a.life-a.t)/.6:1;$i.compose(a.pos,a.q,Mo.copy(a.scale).multiplyScalar(o)),this.mesh.setMatrixAt(r,$i),this.mesh.setColorAt(r,a.col),r++}this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},J1=`uniform float uScale; attribute float size; attribute float alpha; attribute vec3 pcol; varying float vA; varying vec3 vC;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * uScale / max(0.05, -mv.z); vA = alpha; vC = pcol; }`,K1=`varying float vA; varying vec3 vC; uniform float uHard;
  void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; float a = mix(pow(1.0 - r, 1.6), 1.0 - smoothstep(0.7, 1.0, r), uHard);
  gl_FragColor = vec4(vC, a * vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`,vd={value:500};function D0(i=!1,t=0){return new un({uniforms:{uScale:vd,uHard:{value:t}},vertexShader:J1,fragmentShader:K1,transparent:!0,depthWrite:!1,blending:i?Vi:ds})}var oh=class{constructor(t,e=700,n=!1){this.max=e;let s=new Ae;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),s.setAttribute("position",new Ve(this.pos,3).setUsage(mi)),s.setAttribute("pcol",new Ve(this.col,3).setUsage(mi)),s.setAttribute("size",new Ve(this.size,1).setUsage(mi)),s.setAttribute("alpha",new Ve(this.alpha,1).setUsage(mi)),this.points=new Pr(s,D0(n)),this.points.frustumCulled=!1,this.points.renderOrder=4,t.add(this.points),this.p=[]}emit(t,e,n={}){let s=Array.isArray(n.color)?n.color:[n.color??14207144],r=n.dir||L0;for(let a=0;a<e;a++){this.p.length>=this.max&&this.p.shift();let o=n.jitter?t.clone().add(new R(Z(-1,1),Z(-1,1),Z(-1,1)).multiplyScalar(n.jitter)):t.clone();this.p.push({pos:o,vel:_d(r,n.spread??1,new R).multiplyScalar(Z(n.speed?.[0]??.2,n.speed?.[1]??1.2)),col:new Bt(Xs(s)),s0:Z(n.size?.[0]??.08,n.size?.[1]??.2),grow:n.grow??1.5,t:0,life:Z(n.life?.[0]??.6,n.life?.[1]??1.4),a:n.alpha??.6,rise:n.rise??0,drag:n.drag??2.5,g:n.g??0})}}update(t,e){let n=this.p;for(let a=n.length-1;a>=0;a--)(n[a].t+=t)>n[a].life&&n.splice(a,1);let s=0;for(let a of n){a.vel.multiplyScalar(Math.max(0,1-a.drag*t)),a.vel.y+=(a.rise-9.8*a.g)*t,a.pos.addScaledVector(a.vel,t),a.pos.y<e&&(a.pos.y=e,a.vel.y=Math.abs(a.vel.y)*.2);let o=a.t/a.life;this.pos[s*3]=a.pos.x,this.pos[s*3+1]=a.pos.y,this.pos[s*3+2]=a.pos.z,this.col[s*3]=a.col.r,this.col[s*3+1]=a.col.g,this.col[s*3+2]=a.col.b,this.size[s]=a.s0*(1+a.grow*o),this.alpha[s]=a.a*Math.min(1,o*8)*(1-o)*(1-o*.5),s++}let r=this.points.geometry;r.setDrawRange(0,s);for(let a of["position","pcol","size","alpha"])r.attributes[a].needsUpdate=!0}},j1={hole:(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(10,6,2,1)"),n.addColorStop(.25,"rgba(25,15,8,0.95)"),n.addColorStop(.55,"rgba(40,25,12,0.4)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(20,12,4,0.6)",i.lineWidth=2;for(let s=0;s<9;s++){let r=Math.random()*6.3,a=e*Z(.35,.8);i.beginPath(),i.moveTo(e,e),i.lineTo(e+Math.cos(r)*a,e+Math.sin(r)*a),i.stroke()}},chip:(i,t)=>{let e=t/2;i.fillStyle="rgba(236,206,150,0.95)",i.beginPath();for(let n=0;n<14;n++){let s=n/14*6.283,r=e*(n%2?Z(.3,.5):Z(.6,.95));i.lineTo(e+Math.cos(s)*r,e+Math.sin(s)*r*.6)}i.fill(),i.fillStyle="rgba(90,55,25,0.8)",i.beginPath(),i.ellipse(e,e,e*.22,e*.08,0,0,7),i.fill(),i.strokeStyle="rgba(150,110,60,0.6)",i.lineWidth=1.5;for(let n=0;n<6;n++)i.beginPath(),i.moveTo(e-e*.6,e+Z(-e*.3,e*.3)),i.lineTo(e+e*.6,e+Z(-e*.3,e*.3)),i.stroke()},dent:(i,t)=>{let e=t/2,n=i.createRadialGradient(e*.9,e*.9,0,e,e,e);n.addColorStop(0,"rgba(20,12,4,0.85)"),n.addColorStop(.45,"rgba(60,40,15,0.5)"),n.addColorStop(.62,"rgba(255,230,170,0.75)"),n.addColorStop(.75,"rgba(255,220,150,0.2)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t)},scratch:(i,t)=>{i.strokeStyle="rgba(255,240,200,0.9)",i.lineCap="round";for(let e=0;e<3;e++){i.lineWidth=Z(1,3),i.beginPath();let n=t/2+Z(-8,8);i.moveTo(t*.1,n),i.quadraticCurveTo(t/2,n+Z(-10,10),t*.9,n+Z(-6,6)),i.stroke()}},paint:(i,t)=>{let e=t/2;i.fillStyle="rgba(150,155,160,1)",i.beginPath();for(let s=0;s<16;s++){let r=s/16*6.283,a=e*Z(.35,.95);i.lineTo(e+Math.cos(r)*a,e+Math.sin(r)*a)}i.fill();let n=i.createRadialGradient(e,e,0,e,e,e*.4);n.addColorStop(0,"rgba(230,235,240,1)"),n.addColorStop(1,"rgba(150,155,160,0)"),i.fillStyle=n,i.fillRect(0,0,t,t)},snow:(i,t)=>{let e=t/2;i.fillStyle="rgba(250,252,255,0.97)",i.beginPath(),i.arc(e,e,e*.42,0,7),i.fill();for(let n=0;n<22;n++){let s=Z(0,6.3),r=e*Z(.4,.95),a=Z(2,e*.16);i.globalAlpha=Z(.6,1),i.beginPath(),i.arc(e+Math.cos(s)*r,e+Math.sin(s)*r,a,0,7),i.fill()}i.globalAlpha=1},frost:(i,t)=>{let e=t/2;i.strokeStyle="rgba(255,255,255,0.85)",i.lineWidth=1.6;for(let s=0;s<9;s++){let r=e,a=e,o=Z(0,6.3);i.beginPath(),i.moveTo(r,a);for(let c=0;c<4;c++){o+=Z(-.6,.6);let l=Z(6,e*.32);r+=Math.cos(o)*l,a+=Math.sin(o)*l,i.lineTo(r,a)}i.stroke()}let n=i.createRadialGradient(e,e,0,e,e,e*.3);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,t)},straw:(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(60,40,10,0.9)"),n.addColorStop(.3,"rgba(120,90,30,0.6)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(240,210,120,0.9)",i.lineWidth=1.5;for(let s=0;s<12;s++){let r=Z(0,6.3),a=e*Z(.1,.3),o=e*Z(.5,.95);i.beginPath(),i.moveTo(e+Math.cos(r)*a,e+Math.sin(r)*a),i.lineTo(e+Math.cos(r+Z(-.3,.3))*o,e+Math.sin(r+Z(-.3,.3))*o),i.stroke()}}},gd=new Map;function Q1(i){let t=i+(Math.random()*3|0);if(!gd.has(t)){let e=xs(128,128,(s,r)=>j1[i](s,r)),n=new ce({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:i==="dent"||i==="paint"||i==="scratch"?.35:.9,metalness:i==="paint"?.7:0});n.userData.cached=!0,e.userData.cached=!0,gd.set(t,n)}return gd.get(t)}var N0=new Sn(1,1);N0.userData.cached=!0;var lh=class{constructor(t,e={}){this.scene=t,this.floor=e.floor??0,this.mu=e.mu??.5,this.quality=e.quality||"high",this.sparks=new xd(t),this.chips=new ah(t,700),this.shards=new ah(t,260,{r:.05,m:.1,t:.85,env:1.6}),this.puffs=new oh(t,800),this.glow=new oh(t,300,!0),this.bodies=[],this.decals=[],this.updaters=[],this.T=0}add(t){return this.updaters.push(t),t}decal(t,e,n,s,r=.08){let a=new Pt(N0,Q1(s));return a.position.copy(e).addScaledVector(n,.002),a.quaternion.setFromUnitVectors(I0,n),a.rotateZ(Z(0,6.28)),a.scale.setScalar(r*Z(.85,1.2)),a.receiveShadow=!0,this.scene.add(a),t.attach(a),this.decals.push(a),this.decals.length>90&&this.decals.shift().removeFromParent(),a}debris(t,e,n,s={}){t.userData.dead=!0,this.scene.attach(t);let r=new Mn,a=new me().copy(t.matrixWorld).invert();t.traverse(u=>{if(!u.isMesh||!u.geometry||u.userData.noBounds)return;u.geometry.boundingBox||u.geometry.computeBoundingBox();let d=u.geometry.boundingBox.clone().applyMatrix4($i.multiplyMatrices(a,u.matrixWorld));r.union(d)}),r.isEmpty()&&r.set(new R(-.05,-.05,-.05),new R(.05,.05,.05));let o=[];for(let u=0;u<8;u++)o.push(new R(u&1?r.max.x:r.min.x,u&2?r.max.y:r.min.y,u&4?r.max.z:r.min.z));let c=r.getCenter(new R),l=r.getSize(new R),h={obj:t,vel:e.clone(),ang:n.clone(),corners:o,com:c,invI:18/Math.max(1e-4,l.lengthSq()*t.scale.x*t.scale.x),e:s.bounce??.25,mu:s.mu??this.mu,life:s.life??Z(9,14),t:0,sleep:0,asleep:!1,onLand:s.onLand,lastLand:0,sink:0};return this.bodies.push(h),this.bodies.length>120&&this.removeBody(this.bodies[0]),h}removeBody(t){let e=this.bodies.indexOf(t);e>=0&&this.bodies.splice(e,1),t.obj.removeFromParent()}stepBody(t,e){let n=t.obj;if(!t.asleep){t.vel.y-=9.8*e;let s=On.copy(t.com).applyMatrix4(n.matrixWorld),r=t.ang.length();if(r>1e-5){xi.setFromAxisAngle(yo.copy(t.ang).divideScalar(r),r*e);let c=n.position.clone().sub(s).applyQuaternion(xi);n.quaternion.premultiply(xi),n.position.copy(s).add(c)}n.position.addScaledVector(t.vel,e),n.updateMatrixWorld();let a=null,o=this.floor;for(let c of t.corners)yo.copy(c).applyMatrix4(n.matrixWorld),yo.y<o&&(o=yo.y,a=(a||new R).copy(yo));if(a){n.position.y+=this.floor-o;let c=On.copy(t.com).applyMatrix4(n.matrixWorld),l=a.clone().sub(c),h=t.vel.clone().add(new R().crossVectors(t.ang,l));if(h.y<0){let u=new R().crossVectors(l,L0),d=1+t.invI*u.lengthSq(),g=-(1+(-h.y>1?t.e:0))*h.y/d;-h.y>1.2&&t.onLand&&t.t-t.lastLand>.12&&(t.lastLand=t.t,t.onLand(-h.y,a.clone())),t.vel.y+=g,t.ang.addScaledVector(u,t.invI*g);let x=new R(h.x,0,h.z),m=x.length();if(m>1e-4){let p=x.divideScalar(m),_=new R().crossVectors(l,p),M=Math.min(m/(1+t.invI*_.lengthSq()),t.mu*g);t.vel.addScaledVector(p,-M),t.ang.addScaledVector(_,-t.invI*M)}}t.ang.multiplyScalar(Math.max(0,1-1.5*e)),t.vel.x*=Math.max(0,1-.3*e),t.vel.z*=Math.max(0,1-.3*e),t.vel.lengthSq()<.01&&t.ang.lengthSq()<.04?(t.sleep+=e)>.4&&(t.asleep=!0):t.sleep=0}else t.ang.multiplyScalar(Math.max(0,1-.1*e))}}update(t,e){this.T=e;let n=this.floor;this.sparks.update(t,n),this.chips.update(t,n,e),this.shards.update(t,n,e),this.puffs.update(t,n),this.glow.update(t,n);let s=3,r=t/s;for(let a=this.bodies.length-1;a>=0;a--){let o=this.bodies[a];o.t+=t;for(let c=0;c<s;c++)this.stepBody(o,r);o.t>o.life&&(o.obj.position.y-=t*.25,o.sink+=t*.25,o.asleep=!0,o.obj.updateMatrixWorld(),o.sink>.6&&this.removeBody(o))}for(let a of this.updaters)a(t,e)}};function U0(i=.25){let e=[],n=[],s=[],r=[];for(let o=0;o<=4;o++){let c=o/4,l=.5*(1-c)**.9*(o===4?0:1),h=i*c*c;e.push(-l,c,h,l,c,h);let u=.35+.65*c;n.push(u,u,u,u,u,u),s.push(0,.9,.45,0,.9,.45)}for(let o=0;o<4;o++){let c=o*2;r.push(c,c+1,c+2,c+1,c+3,c+2),r.push(c,c+2,c+1,c+1,c+2,c+3)}let a=new Ae;return a.setAttribute("position",new Wt(e,3)),a.setAttribute("color",new Wt(n,3)),a.setAttribute("normal",new Wt(s,3)),a.setIndex(r),a}var tM=`
  {
    vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    float hsh = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
    float h = position.y;
    float wave = sin(uTime * 1.7 - dot(ip.xz, vec2(0.45, 0.16)) + hsh * 0.8);
    float gust = 0.5 + 0.5 * sin(uTime * 0.37 - ip.x * 0.07 - ip.z * 0.05);
    float bend = (0.25 + 0.75 * gust) * (0.55 + 0.45 * wave) + 0.22 * sin(uTime * (2.6 + hsh * 2.2) + hsh * 40.0);
    vec3 off = vec3(1.0, 0.0, 0.35) * bend * h * h * uBend * uStrength;
    off.y = -0.35 * length(off) * h;
    transformed += inverse(mat3(instanceMatrix)) * off;
  }`;function F0(i={}){let t=new ce({vertexColors:!0,roughness:i.r??.85,color:i.color??16777215,side:i.side??bi});return t.onBeforeCompile=e=>{e.uniforms.uTime=Ie.uTime,e.uniforms.uStrength=Ie.uStrength,e.uniforms.uBend={value:i.bend??.28},e.vertexShader=`uniform float uTime; uniform float uStrength; uniform float uBend;
`+e.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+tM)},t.customProgramCacheKey=()=>"grass"+(i.bend??.28),t}function qs(i,t){let e=i.quality==="high"?1:.4,n=Math.round(t.count*e),s=U0(t.curve??.25),r=new Nn(s,F0({bend:t.bend}),n),[a,o,c,l]=t.area,h=t.colors||[5937722,8041546,10143834,6982202],u=0,d=0,f=new De;for(;u<n&&d++<n*6;){let g=Z(a,o),x=t.dense?c+(l-c)*Math.pow(Math.random(),t.dense):Z(c,l),m=1+(Math.random()*(t.clump??10)|0);for(let p=0;p<m&&u<n;p++){let _=g+Z(-.25,.25),M=x+Z(-.25,.25);if(t.skip&&t.skip(_,M))continue;let v=Z(t.h?.[0]??.2,t.h?.[1]??.5);f.position.set(_,t.y??0,M),f.rotation.set(Z(-.15,.15),Z(0,6.28),Z(-.15,.15)),f.scale.set((t.width??.035)*Z(.7,1.3),v,v),f.updateMatrix(),r.setMatrixAt(u,f.matrix),r.setColorAt(u,Bn.set(Xs(h)).multiplyScalar(Z(.85,1.15))),u++}}return r.count=u,r.receiveShadow=!0,r.castShadow=!1,i.scene.add(r),r}function O0(i,t){let e=i.quality==="high"?1:.5,n=U0(.1),s=[];for(let r of t.colors||[16777215,16767050,14174936]){let a=new hi(1,0);a.scale(.12,.06,.12),a.translate(0,1,.1);let o=new Float32Array(a.attributes.position.count*3).fill(1);a.setAttribute("color",new Ve(o,3));let c=a.attributes.normal;for(let w=0;w<c.count;w++)c.setXYZ(w,c.getX(w)*.4,.9,c.getZ(w)*.4);let l=n.clone(),h=l.attributes.color;for(let w=0;w<h.count;w++)h.setXYZ(w,.25,.45,.15);let u=l.attributes.position;for(let w=0;w<u.count;w++)u.setX(w,u.getX(w)*.4);let d=eM([l,a]),f=Math.round((t.count||200)*e),g=new Nn(d,F0({bend:t.bend??.22}),f),x=new De,[m,p,_,M]=t.area,v=0;for(;v<f;){let w=Z(m,p),T=Z(_,M);if(t.skip&&t.skip(w,T))continue;let y=Z(t.h?.[0]??.25,t.h?.[1]??.5);x.position.set(w,0,T),x.rotation.set(0,Z(0,6.28),0),x.scale.set(.05,y,y),x.updateMatrix(),g.setMatrixAt(v,x.matrix),g.setColorAt(v,Bn.set(r)),v++}g.receiveShadow=!0,i.scene.add(g),s.push(g)}return s}function eM(i){let t=[],e=[],n=[],s=[],r=0;for(let o of i){let c=o,l=c.attributes.position,h=c.attributes.color,u=c.attributes.normal;for(let d=0;d<l.count;d++)t.push(l.getX(d),l.getY(d),l.getZ(d)),e.push(h.getX(d),h.getY(d),h.getZ(d)),n.push(u.getX(d),u.getY(d),u.getZ(d));if(c.index)for(let d=0;d<c.index.count;d++)s.push(c.index.getX(d)+r);else for(let d=0;d<l.count;d++)s.push(d+r);r+=l.count}let a=new Ae;return a.setAttribute("position",new Wt(t,3)),a.setAttribute("color",new Wt(e,3)),a.setAttribute("normal",new Wt(n,3)),a.setIndex(s),a}function yd(i,t){let e=i.quality==="high"?1:.45,n=Math.round((t.count||1400)*e),[s,r,a,o]=t.area,c=t.top??10,l=new Float32Array(n*6),h=[];for(let v=0;v<n;v++)h.push({x:Z(s,r),y:Z(0,c),z:Z(a,o),s:Z(8,11)});let u=new Ae;u.setAttribute("position",new Ve(l,3).setUsage(mi));let d=new Cr(u,new Rs({color:t.color??11057356,transparent:!0,opacity:t.opacity??.42,depthWrite:!1}));d.frustumCulled=!1,i.scene.add(d);let f=160,g=new Ps(.8,1,20);g.rotateX(-Math.PI/2);let x=new Nn(g,new ki({color:16777215,transparent:!0,blending:Vi,depthWrite:!1}),f);x.setColorAt(0,Bn.set(0)),x.count=0,x.frustumCulled=!1,i.scene.add(x);let m=[],p=t.floorAt||(()=>i.floor),_=t.wind??.8,M=.38;return i.add((v,w)=>{let T=_*(.7+.3*Math.sin(w*.3))*Ie.uStrength.value;for(let b=0;b<n;b++){let D=h[b];D.y-=D.s*v,D.x+=T*v;let C=p(D.x,D.z);D.y<C&&(C>=-.5&&Math.random()<(t.ripples??.5)&&m.length<f&&Math.abs(D.x)<(t.rippleX??9)&&D.z>(t.rippleZ??-30)&&m.push({x:D.x,y:C+.01,z:D.z,t:0,l:Z(.3,.5),s:Z(.06,.14)}),D.y=c+Z(0,2),D.x=Z(s,r),D.z=Z(a,o));let U=b*6;l[U]=D.x,l[U+1]=D.y,l[U+2]=D.z,l[U+3]=D.x-T*M/D.s,l[U+4]=D.y+M,l[U+5]=D.z}u.attributes.position.needsUpdate=!0;let y=0;for(let b=m.length-1;b>=0;b--)(m[b].t+=v)>m[b].l&&m.splice(b,1);for(let b of m){let D=b.t/b.l,C=b.s*(.2+D);$i.compose(On.set(b.x,b.y,b.z),xi.identity(),Mo.set(C,1,C)),x.setMatrixAt(y,$i),x.setColorAt(y,Bn.setScalar(.35*(1-D))),y++}x.count=y,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}),d}function B0(i,t){let e=i.quality==="high"?1:.5,n=Math.round(t.count*e),[s,r,a,o,c,l]=t.box,h=new Ae,u=new Float32Array(n*3),d=new Float32Array(n*3),f=new Float32Array(n),g=new Float32Array(n),x=[],m=t.colors||[16777215];for(let _=0;_<n;_++)x.push({x:Z(s,r),y:Z(a,o),z:Z(c,l),ph:Z(0,100),sp:Z(.7,1.3),a:Z(.5,1)}),Bn.set(Xs(m)),d[_*3]=Bn.r,d[_*3+1]=Bn.g,d[_*3+2]=Bn.b,f[_]=Z(t.size[0],t.size[1]);h.setAttribute("position",new Ve(u,3).setUsage(mi)),h.setAttribute("pcol",new Ve(d,3)),h.setAttribute("size",new Ve(f,1)),h.setAttribute("alpha",new Ve(g,1).setUsage(mi));let p=new Pr(h,D0(!!t.additive,t.hard??.6));return p.frustumCulled=!1,i.scene.add(p),i.add((_,M)=>{for(let v=0;v<n;v++){let w=x[v];t.step(w,_,M),w.y<a&&(w.y=o,w.x=Z(s,r),w.z=Z(c,l)),w.y>o&&(w.y=a,w.x=Z(s,r),w.z=Z(c,l)),w.x<s&&(w.x+=r-s),w.x>r&&(w.x-=r-s),u[v*3]=w.x,u[v*3+1]=w.y,u[v*3+2]=w.z,g[v]=(t.alpha??.9)*w.a*(t.twinkle?.5+.5*Math.sin(M*t.twinkle*w.sp+w.ph):1)}h.attributes.position.needsUpdate=!0,h.attributes.alpha.needsUpdate=!0}),p}function z0(i,t,e=1600,n=1){return B0(i,{box:t,count:e,size:[.025,.07],colors:[16777215,15660287],alpha:.95,hard:.5,step(s,r,a){let o=(1.2+Math.sin(a*.25)*.8+Math.max(0,Math.sin(a*.11+1))*2.5*n)*Ie.uStrength.value;s.y-=(.55+.35*s.sp)*r,s.x+=(o*s.sp+Math.sin(a*1.3*s.sp+s.ph)*.4)*r,s.z+=Math.cos(a*.9*s.sp+s.ph)*.3*r}})}function Md(i,t,e=260,n=16769192){return B0(i,{box:t,count:e,size:[.008,.02],colors:[n],alpha:.55,twinkle:1.3,additive:!0,hard:.2,step(s,r,a){s.x+=Math.sin(a*.21*s.sp+s.ph)*.04*r,s.y+=Math.sin(a*.17*s.sp+s.ph*2)*.03*r-.005*r,s.z+=Math.cos(a*.19*s.sp+s.ph)*.04*r}})}function Sd(i,t){let e=i.quality==="high"?1:.5,n=Math.round((t.count||220)*e),s=new Xn;s.moveTo(0,-.5),s.quadraticCurveTo(.55,-.1,.25,.5),s.lineTo(0,.38),s.lineTo(-.25,.5),s.quadraticCurveTo(-.55,-.1,0,-.5);let r=new Ur(s,3),a=new Nn(r,new ce({color:16777215,side:dn,roughness:.7}),n);a.setColorAt(0,Bn.set(0)),a.frustumCulled=!1,i.scene.add(a);let o=t.colors||[16763096,16756936,16773364,16751288],[c,l,h,u,d,f]=t.box,g=[],x=(m,p)=>{let _=t.sources&&Math.random()<.7?Xs(t.sources):null;m.x=_?_.x+Z(-2,2):Z(c,l),m.z=_?_.z+Z(-2,2):Z(d,f),m.y=p?Z(0,u):_?_.y+Z(-.5,.8):Z(h,u),m.t=0,m.rest=0,m.vy=Z(.35,.6)};for(let m=0;m<n;m++){let p={ph:Z(0,100),sp:Z(.7,1.4),ax:new R(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),ang:Z(0,6),s:Z(.022,.035)};x(p,!0),g.push(p),a.setColorAt(m,Bn.set(Xs(o)))}return i.add((m,p)=>{let _=(.6+.6*Math.sin(p*.3))*Ie.uStrength.value;for(let M=0;M<n;M++){let v=g[M];v.y>.01?(v.y-=v.vy*m*(.7+.5*Math.sin(p*3*v.sp+v.ph)),v.x+=(_+Math.sin(p*1.7*v.sp+v.ph)*.7)*m,v.z+=Math.cos(p*1.3*v.sp+v.ph)*.4*m,v.ang+=m*5*v.sp):(v.y=.005,(v.rest+=m)>6&&x(v));let w=v.rest>5?1-(v.rest-5):1;xi.setFromAxisAngle(v.ax,v.ang),v.y<=.01&&xi.setFromEuler(new yn(-Math.PI/2,0,v.ph)),$i.compose(On.set(v.x,v.y,v.z),xi,Mo.setScalar(v.s*w)),a.setMatrixAt(M,$i)}a.instanceMatrix.needsUpdate=!0}),a}function k0(i,t){return Sd(i,{...t,colors:t.colors||[9087034,13148218,6982186,14189610]})}var nM=`uniform float uTime; uniform float uSeed; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  void main(){
    vec2 uv = vUv; float t = uTime * 2.2 + uSeed;
    float nn = n(vec2(uv.x * 4.0, uv.y * 3.0 - t * 1.6)) * 0.6 + n(vec2(uv.x * 9.0, uv.y * 7.0 - t * 2.7)) * 0.4;
    float w = 1.0 - abs(uv.x - 0.5) * 2.0;
    float shape = w * (1.15 - uv.y) - uv.y * 0.35 + nn * 0.55 - 0.45;
    float a = smoothstep(0.0, 0.25, shape);
    vec3 c = mix(vec3(1.0, 0.25, 0.02), vec3(1.0, 0.85, 0.4), smoothstep(0.1, 0.6, shape));
    gl_FragColor = vec4(c * 2.2 * a, a);
  }`;function bd(i,t,e,n=1){let s=new Gt;s.position.set(t,0,e),s.scale.setScalar(n),i.scene.add(s);let r=tt(5913122,{r:.95}),a=tt(1709072,{r:1,e:7346176,ei:.6});for(let d=0;d<5;d++){let f=new Pt(new Un(.06,.07,.7,7),d%2?r:a);f.position.set(0,.18,0),f.rotation.set(0,d*1.26,1.05),f.translateY(-.1),f.castShadow=!0,s.add(f)}for(let d=0;d<9;d++){let f=d/9*6.283,g=new Pt(new Ba(.1,0),tt(6973024,{r:1,flat:!0}));g.position.set(Math.cos(f)*.45,.05,Math.sin(f)*.45),g.scale.set(1.2,.7,1),g.rotation.y=f,g.castShadow=!0,s.add(g)}let o=[];for(let d=0;d<4;d++){let f=new un({uniforms:{uTime:Ie.uTime,uSeed:{value:d*7.3}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:nM,transparent:!0,depthWrite:!1,blending:Vi,side:dn}),g=new Pt(new Sn(.55,.85),f);g.position.y=.48,g.rotation.y=d*Math.PI/4,s.add(g),o.push(g)}let c=new ui(16747066,6,9,1.6);c.position.set(0,.7,0),s.add(c);let l=0,h=0,u=new R(t,.5*n,e);return i.add((d,f)=>{c.intensity=5+Math.sin(f*13)*.8+Math.sin(f*27.3)*.6+Math.sin(f*5.1)*.9;for(let g of o)g.scale.y=.9+.12*Math.sin(f*9+g.rotation.y*3);(l+=d)>.07&&(l=0,i.glow.emit(u,1,{color:[16747050,16758858,16734746],size:[.02,.035],grow:-.6,speed:[.3,1],spread:.5,rise:1.6,drag:.6,life:[1,2.2],alpha:1,jitter:.12*n})),(h+=d)>.12&&(h=0,i.puffs.emit(On.set(t,.95*n,e),1,{color:[5920080,6972768,4736063],size:[.25,.4],grow:3.5,speed:[.2,.4],spread:.3,rise:.4,drag:.4,life:[3,4.5],alpha:.32}))}),s}function So(i,t){let e=t.count||6,n=[],s=tt(t.color??2763312,{r:.8,ds:!0});for(let r=0;r<e;r++){let a=new Gt,o=new Pt(new Gi(.08,.5,5),s);o.rotation.x=-Math.PI/2,a.add(o);let c=[];for(let l of[-1,1]){let h=new Gt;a.add(h);let u=new Xn([new nt(0,.1),new nt(.55,0),new nt(.75,-.12),new nt(0,-.15)]),d=new Pt(new Ur(u),s);d.rotation.x=-Math.PI/2,d.scale.x=l,h.add(d),c.push(h)}a.scale.setScalar(t.scale??1),i.scene.add(a),n.push({b:a,wings:c,ph:Z(0,6.28),r:Z(t.radius*.7,t.radius*1.2),h:t.y+Z(-2,2),sp:Z(.12,.2)*(Math.random()<.5?1:-1),flap:Z(0,6)})}return i.add((r,a)=>{for(let o of n){o.ph+=o.sp*r;let c=t.x+Math.cos(o.ph)*o.r,l=t.z+Math.sin(o.ph)*o.r*.6,h=o.h+Math.sin(a*.4+o.flap)*1.2;o.b.position.set(c,h,l),o.b.rotation.set(0,-o.ph-(o.sp>0?0:Math.PI),o.sp>0?.25:-.25);let d=(t.glide?Math.sin(a*.5+o.flap)>.3:Math.sin(a*.7+o.flap)>-.4)?Math.sin(a*9+o.flap)*.6:.08;o.wings[0].rotation.z=d,o.wings[1].rotation.z=-d}}),n}function H0(i,t){let e=[],[n,s,r,a]=t.area;for(let o=0;o<(t.count||6);o++){let c=new Gt,l=Xs(t.colors||[16777215,16756778,6992127,16769098]),h=tt(l,{ds:!0,r:.6}),u=[];for(let d of[-1,1]){let f=new Gt;c.add(f);let g=new Pt(new Cn(.035,8),h);g.position.x=d*.035,g.scale.set(1,1.3,1),g.rotation.x=-Math.PI/2,f.add(g);let x=new Pt(new Cn(.025,8),h);x.position.set(d*.028,0,.035),x.rotation.x=-Math.PI/2,f.add(x),u.push(f)}i.scene.add(c),e.push({b:c,wings:u,p:new R(Z(n,s),Z(.3,1.2),Z(r,a)),goal:new R,t:0,ph:Z(0,9)})}i.add((o,c)=>{for(let l of e){(l.t-=o)<0&&(l.t=Z(1.5,4),l.goal.set(Z(n,s),Z(.25,1.4),Z(r,a))),On.copy(l.goal).sub(l.p);let h=On.length();h>.05&&l.p.addScaledVector(On.divideScalar(h),Math.min(h,.9*o)),l.p.y+=Math.sin(c*6+l.ph)*.4*o,l.b.position.copy(l.p),l.b.rotation.y=Math.atan2(On.x,On.z)+Math.PI;let u=Math.sin(c*22+l.ph)*1.1;l.wings[0].rotation.z=u,l.wings[1].rotation.z=-u}})}function G0(i,t,e,n,s,r,a,o,c=0){let l=new Sn(r,a,18,6);l.translate(r/2,0,0);let h=new ce({map:o,side:dn,roughness:.85});h.onBeforeCompile=d=>{d.uniforms.uTime=Ie.uTime,d.uniforms.uStrength=Ie.uStrength,d.uniforms.uW={value:r},d.vertexShader=`uniform float uTime; uniform float uStrength; uniform float uW;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float k = position.x / uW;
      float s = 0.7 + 0.3 * uStrength;
      transformed.z += (sin(position.x * 5.0 - uTime * 7.0 * s) * 0.08 + sin(position.x * 9.0 - uTime * 11.0 + position.y * 3.0) * 0.03) * k * uW;
      transformed.y -= k * k * 0.06 * uW * (1.2 - s);
    `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      objectNormal = normalize(objectNormal + vec3(-cos(position.x * 5.0 - uTime * 7.0) * 0.4 * position.x / uW, 0.0, 0.0));`)},h.customProgramCacheKey=()=>"flag";let u=new Pt(l,h);return u.position.set(e,n,s),u.rotation.y=c,u.castShadow=!0,t.add(u),u}function V0(i,t){let e=[];for(let n=0;n<(t.count||2);n++){let s=new Gt,r=new Rs({color:9071162}),a=new hi(.35,1),o=new Cr(new Ja(a),r);s.add(o);let c=o.clone();c.rotation.set(.6,.3,.9),c.scale.setScalar(.85),s.add(c);let l=o.clone();l.rotation.set(1.3,.8,.2),l.scale.setScalar(.7),s.add(l),i.scene.add(s),e.push({g:s,x:0,z:0,vx:0,y:0,vy:0,wait:Z(1,10)+n*6,s:Z(.7,1.2)})}i.add((n,s)=>{for(let r of e){if(r.wait>0){r.wait-=n,r.g.visible=!1,r.wait<=0&&(r.x=t.x0,r.z=Z(t.z0,t.z1),r.vx=Z(2.5,4.5),r.y=.4,r.vy=0,r.g.visible=!0,r.g.scale.setScalar(r.s));continue}r.vy-=9.8*n,r.y+=r.vy*n,r.x+=r.vx*n*Ie.uStrength.value,r.y<.33*r.s&&(r.y=.33*r.s,r.vy=Z(1,3.2),i.puffs.emit(On.set(r.x,.05,r.z),2,{color:14203016,size:[.2,.35],speed:[.2,.6],life:[.8,1.4],alpha:.35})),r.g.position.set(r.x,r.y,r.z),r.g.rotation.z-=r.vx*n/(.35*r.s),r.g.rotation.x+=n*.5,r.x>t.x1&&(r.wait=Z(4,12))}})}function bo(i,t=8,e=30,n=16777215,s=1){let r=[],a=tt(n,{r:1,flat:!0,t:s<1?s:void 0});for(let o=0;o<t;o++){let c=new Gt;c.position.set(Z(-140,140),e+Z(-4,6),Z(-220,-70));for(let l=0;l<5;l++){let h=new Pt(new hi(Z(3,6.5),1),a);h.position.set(l*3.6-7+Z(-1,1),Z(-1,2),Z(-2,2)),h.scale.set(1.4,.65,1),c.add(h)}i.scene.add(c),r.push({g:c,sp:Z(.6,1.4)})}return i.add(o=>{for(let c of r)c.g.position.x+=c.sp*o*Ie.uStrength.value,c.g.position.x>160&&(c.g.position.x=-160)}),r}function W0(i,t,e=.08,n=1.6){let s=Z(0,6);i.add((r,a)=>{let o=Ie.uStrength.value;t.rotation.z=(Math.sin(a*n+s)*e+Math.sin(a*n*2.3+s)*e*.3)*o,t.rotation.x=Math.cos(a*n*.8+s)*e*.5*o})}function Eo(i,t,e,n,s,r,a,o=16773312,c=.12,l=0,h=0){let u=new Un(s,r,a,24,1,!0);u.translate(0,-a/2,0);let d=new un({uniforms:{c:{value:new Bt(o)},op:{value:c}},transparent:!0,depthWrite:!1,blending:Vi,side:dn,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = -position.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec3 c; uniform float op; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(vN, vV)), 1.5); float a = op * f * exp(-vY * ${(1.6/a).toFixed(3)}); gl_FragColor = vec4(c * a, a);
      #include <colorspace_fragment>
    }`}),f=new Pt(u,d);return f.position.set(t,e,n),f.rotation.set(l,0,h),f.renderOrder=6,i.add(f),f}function X0(i,t){return new un({uniforms:{uTime:Ie.uTime,uTint:{value:new Bt(1714756)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uTint; varying vec2 vUv;
      float h1(float n){ return fract(sin(n) * 43758.5453); }
      void main(){
        vec2 uv = vUv * vec2(${(i*6).toFixed(1)}, ${(t*3).toFixed(1)});
        float col = floor(uv.x); float r = h1(col * 13.7);
        float t = uTime * (0.08 + r * 0.12) + r * 10.0;
        float y = fract(uv.y * 0.35 + t);
        float x = fract(uv.x) - 0.5 + sin(uv.y * 3.0 + r * 6.0) * 0.08;
        float drop = smoothstep(0.12, 0.0, length(vec2(x * 1.6, (y - 0.9) * 3.0)));
        float trail = smoothstep(0.04, 0.0, abs(x)) * smoothstep(0.9, 0.2, y) * step(y, 0.9) * 0.35;
        vec2 g = fract(vUv * vec2(${(i*30).toFixed(1)}, ${(t*30).toFixed(1)})) - 0.5; vec2 gi = floor(vUv * vec2(${(i*30).toFixed(1)}, ${(t*30).toFixed(1)}));
        float dots = smoothstep(0.2, 0.05, length(g + (vec2(h1(gi.x*7.0+gi.y), h1(gi.y*3.0+gi.x)) - 0.5) * 0.5)) * step(0.6, h1(gi.x * 1.3 + gi.y * 7.1));
        float a = clamp(drop + trail + dots * 0.5, 0.0, 1.0);
        gl_FragColor = vec4(mix(uTint, vec3(0.75, 0.82, 0.95), a), 0.35 + a * 0.5);
        #include <colorspace_fragment>
      }`})}var hh=0,iM=1,sM=new R,q0=new io,Ed=new Gn,Y0=new R,ch=new li,uh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new dh,this.unassigned=new dh,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new wd(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let a=0,o=r.count;a<o;a++){let c=new R;c.fromBufferAttribute(r,a).applyMatrix4(n.matrixWorld),e.push(c)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let a=0,o=n.length;a<o;a++){let c=n[a],l=c.distanceToPoint(t.origin),h=c.normal.dot(t.direction);if(l>0&&h>=0)return null;let u=h!==0?-l/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,sM)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let a=0;a<t.length;a++){let o=t[a];if(o.mark===hh){let c=o.distanceToPoint(e.point);if(c>s&&(s=c,r=o),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new R,e=new R,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,a=this.vertices.length;r<a;r++){let o=this.vertices[r],c=o.point;for(let l=0;l<3;l++)c.getComponent(l)<t.getComponent(l)&&(t.setComponent(l,c.getComponent(l)),n[l]=o);for(let l=0;l<3;l++)c.getComponent(l)>e.getComponent(l)&&(e.setComponent(l,c.getComponent(l)),s[l]=o)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,a=0;for(let d=0;d<3;d++){let f=s[d].point.getComponent(d)-n[d].point.getComponent(d);f>r&&(r=f,a=d)}let o=n[a],c=s[a],l,h;r=0,q0.set(o.point,c.point);for(let d=0,f=this.vertices.length;d<f;d++){let g=t[d];if(g!==o&&g!==c){q0.closestPointToPoint(g.point,!0,Y0);let x=Y0.distanceToSquared(g.point);x>r&&(r=x,l=g)}}r=-1,Ed.setFromCoplanarPoints(o.point,c.point,l.point);for(let d=0,f=this.vertices.length;d<f;d++){let g=t[d];if(g!==o&&g!==c&&g!==l){let x=Math.abs(Ed.distanceToPoint(g.point));x>r&&(r=x,h=g)}}let u=[];if(Ed.distanceToPoint(h.point)<0){u.push(_i.create(o,c,l),_i.create(h,c,o),_i.create(h,l,c),_i.create(h,o,l));for(let d=0;d<3;d++){let f=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge(f)),u[d+1].getEdge(1).setTwin(u[f+1].getEdge(0))}}else{u.push(_i.create(o,l,c),_i.create(h,o,c),_i.create(h,c,l),_i.create(h,l,o));for(let d=0;d<3;d++){let f=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge((3-d)%3)),u[d+1].getEdge(0).setTwin(u[f+1].getEdge(1))}}for(let d=0;d<4;d++)this.faces.push(u[d]);for(let d=0,f=t.length;d<f;d++){let g=t[d];if(g!==o&&g!==c&&g!==l&&g!==h){r=this.tolerance;let x=null;for(let m=0;m<4;m++){let p=this.faces[m].distanceToPoint(g.point);p>r&&(r=p,x=this.faces[m])}x!==null&&this._addVertexToFace(g,x)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===hh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=iM;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let a=r.twin,o=a.face;o.mark===hh&&(o.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,a,o,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=_i.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let a=e[r],o=this._addAdjoiningFace(t,a);n===null?n=o:o.next.setTwin(s),this.newFaces.push(o.face),s=o}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},_i=class i{constructor(){this.normal=new R,this.midpoint=new R,this.area=0,this.constant=0,this.outside=null,this.mark=hh,this.edge=null}static create(t,e,n){let s=new i,r=new wo(t,s),a=new wo(e,s),o=new wo(n,s);return r.next=o.prev=a,a.next=r.prev=o,o.next=a.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return ch.set(t.point,e.point,n.point),ch.getNormal(this.normal),ch.getMidpoint(this.midpoint),this.area=ch.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},wo=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},wd=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},dh=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var fh=class extends Ae{constructor(t=[]){super();let e=[],n=[],r=new uh().setFromPoints(t).faces;for(let a=0;a<r.length;a++){let o=r[a],c=o.edge;do{let l=c.head().point;e.push(l.x,l.y,l.z),n.push(o.normal.x,o.normal.y,o.normal.z),c=c.next}while(c!==o.edge)}this.setAttribute("position",new Wt(e,3)),this.setAttribute("normal",new Wt(n,3))}};var To=new R;function ei(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let l=.5*a/(a+o),h=1-To.angleTo(i)/c;return Math.sign(To[e])===1?h*l:o/(a+o)+l+l*(1-h)}var ph=class i extends hn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new R,l=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new R,m=.5/a;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[_+0]=ei(x,l,"z","y",r,n),f[_+1]=1-ei(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-ei(x,l,"z","y",r,n),f[_+1]=1-ei(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-ei(x,l,"x","z",r,t),f[_+1]=ei(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-ei(x,l,"x","z",r,t),f[_+1]=1-ei(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-ei(x,l,"x","y",r,t),f[_+1]=1-ei(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=ei(x,l,"x","y",r,t),f[_+1]=1-ei(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var zn=Math.PI,En=zn/2,Me=zn*2,Q=(i,t)=>i+Math.random()*(t-i),Yn=(i,t,e)=>Math.max(t,Math.min(e,i)),ct=(i=0,t=0,e=0)=>new R(i,t,e),J0=ct(),K0=ct(),Ro=i=>i[Math.random()*i.length|0],Ji=class{constructor(t){this.game=t,this.group=new Gt,this.colliders=[],this.broken=0,this.total=1,this.intro="pop"}col(t){return t.target=this,this.colliders.push(t),t}hit(t,e,n){let s=e.c.surface||"wood";return n.it.kind==="snow"?{action:"splat"}:Math.random()<Po(n.it,s,n.align)?{action:"stick",attach:e.c.obj}:{action:"bounce"}}update(){}done(){return!1}collapse(){}},Ys=class extends Ji{constructor(t,e,n){super(t),this.group=e;for(let s of n)this.col({obj:e,...s});this.prop=!0}};function Po(i,t,e=1){if(i.kind==="snow")return 0;if(i.kind==="suction")return{metal:1,paint:1,ice:1,plank:.95,wood:.6,sisal:.2,straw:.05,sack:.1,flesh:0}[t]??.5;if(t==="metal"||t==="paint"||t==="flesh"||t==="stone")return 0;let n=t==="straw"||t==="sack"||t==="sisal",s=i.stick;return i.id==="ruler"?s=n?.45:.12:i.id==="cd"?s=n?.6:.3:t==="ice"?s=i.kind==="heavy"?.55:i.id==="javelin"||i.id==="pole"?.45:i.kind==="blade"||i.kind==="star"?.2:.05:n&&(s=Math.min(1,s+.08)),i.flight==="flip"&&e<-.25&&(s*=.35),s}var Td=new Map;function rM(i,t,e,n,s){let r=[i,t,e,n,s].map(c=>c.toFixed(4)).join();if(Td.has(r))return Td.get(r);let a=new Xn;if(i<=0&&n-e>=Me-1e-6)a.absarc(0,0,t,0,Me,!1);else{let c=Math.max(2,Math.ceil((n-e)/.07));i<=0?a.moveTo(0,0):a.moveTo(Math.cos(e)*i,Math.sin(e)*i);for(let l=0;l<=c;l++){let h=e+(n-e)*l/c;a.lineTo(Math.cos(h)*t,Math.sin(h)*t)}if(i>0)for(let l=c;l>=0;l--){let h=e+(n-e)*l/c;a.lineTo(Math.cos(h)*i,Math.sin(h)*i)}}let o=new as(a,{depth:s,bevelEnabled:!1,curveSegments:32});return o.translate(0,0,-s/2),o.userData.cached=!0,Td.set(r,o),o}function Rd(i,t){return i.repeat.set(1/(2*t),1/(2*t)),i.offset.set(.5,.5),i.wrapS=i.wrapT=$n,i}function Zs(i,t,e,n,s,r){for(let a=0;a<n;a++)i.globalAlpha=Q(.02,s),i.fillStyle=Ro(r),i.fillRect(Math.random()*t,Math.random()*e,Q(1,3),Q(1,4));i.globalAlpha=1}var Co=class extends Ji{constructor(t,e){super(t),this.o=e,this.pieces=[],this.R=e.bands[e.bands.length-1][1],this.face=new Gt,this.group.add(this.face);let n=e.rot||0;e.bands.forEach(([s,r,a,o],c)=>{for(let l=0;l<a;l++){let h=n+l*Me/a,u=n+(l+1)*Me/a,d=new Pt(rM(s,r,h,u,e.depth),[e.faceMat,o||e.sideMat]);d.castShadow=!0,d.receiveShadow=!0,this.face.add(d),this.pieces.push({bi:c,k:l,r0:s,r1:r,a0:h,a1:u,n:a,mesh:d,hp:(e.hp||10)*(e.hpBand?.[c]??1),alive:!0})}}),this.total=this.pieces.length,this.col({type:"box",round:"z",c:ct(),h:ct(this.R,this.R,e.depth/2),obj:this.face,surface:e.surface,test:s=>!!this.pieceAt(s)})}pieceAt(t){let e=Math.hypot(t.x,t.y);if(e>this.R)return null;let n=Math.atan2(t.y,t.x)-(this.o.rot||0);n=(n%Me+Me)%Me;for(let s of this.pieces)if(!(e<s.r0||e>=s.r1)&&(s.n===1||Math.floor(n/(Me/s.n))%s.n===s.k))return s.alive?s:null;return null}neighbours(t){return this.pieces.filter(e=>e!==t&&e.alive&&(e.bi===t.bi&&(Math.abs(e.k-t.k)===1||Math.abs(e.k-t.k)===t.n-1)||Math.abs(e.bi-t.bi)===1&&aM(e,t)))}hit(t,e,n){let s=this.game,r=e.local,a=this.pieceAt(r);if(!a)return{action:"pass"};let o=Math.hypot(r.x,r.y),c=Math.atan2(r.y,r.x),l=this.o.score?this.o.score(o,c):null;if(a.hp-=n.dmg,n.it.kind==="heavy"||n.pw>9)for(let u of this.neighbours(a))u.hp-=n.dmg*.3;l&&s.score(l.pts,e.point,l.txt,l.cls);let h=this.o.surface;if(a.hp<=0){this.breakPiece(a,n);for(let u of this.pieces)u.alive&&u.hp<=0&&this.breakPiece(u,n,.5);return s.impact(h,n,e,"break"),{action:"pass",slow:.45,quiet:!0}}return n.it.kind==="snow"?{action:"splat"}:Math.random()<Po(n.it,h,n.align)?{action:"stick",attach:a.mesh}:{action:"bounce",k:.25}}breakPiece(t,e,n=1){let s=this.game;t.alive=!1,this.broken++;let r=(t.a0+t.a1)/2,a=(t.r0+t.r1)/2,o=ct(Math.cos(r),Math.sin(r),0).transformDirection(this.face.matrixWorld),c=t.mesh.localToWorld(ct(Math.cos(r)*a,Math.sin(r)*a,0)),l=e.dir.clone().multiplyScalar((.8+e.pw*.2)*n).addScaledVector(o,Q(.6,1.6)*(t.r0>0?1:.3)).add(ct(0,Q(.4,1.4),0));s.fx.debris(t.mesh,l,ct(Q(-1,1),Q(-1,1),Q(-1,1)).multiplyScalar(Q(3,9)),{bounce:.2,onLand:(h,u)=>s.land(this.o.surface,h,u)}),s.burst(this.o.surface,c,e.dir,1.4*n),s.score(this.o.breakPts??5,c,this.o.breakTxt||"SMASH!","great")}done(){return this.broken/this.total>(this.o.doneAt??.45)}collapse(){for(let t of this.pieces)t.alive&&(t.alive=!1,this.game.fx.debris(t.mesh,ct(Q(-.5,.5),Q(0,1),Q(-.3,.6)),ct(Q(-3,3),Q(-3,3),Q(-3,3)),{bounce:.15}))}};function aM(i,t){if(i.n===1||t.n===1)return!0;let e=s=>(s%Me+Me)%Me,n=Math.abs(e((i.a0+i.a1)/2)-e((t.a0+t.a1)/2));return n=Math.min(n,Me-n),n<(i.a1-i.a0+(t.a1-t.a0))/2}var j0=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],Ad=1.3/1e3;function oM(){return In("dartboard",1024,1024,(i,t)=>{let e=t/2,n=e/225,s=(a,o)=>[e+Math.cos(o*zn/180)*a*n,e-Math.sin(o*zn/180)*a*n];i.fillStyle="#121212",i.fillRect(0,0,t,t);let r=(a,o,c,l,h)=>{i.fillStyle=h,i.beginPath(),i.arc(e,e,o*n,-c*zn/180,-l*zn/180,!0),i.arc(e,e,a*n,-l*zn/180,-c*zn/180,!1),i.closePath(),i.fill()};for(let a=0;a<20;a++){let o=90-a*18-9,c=o+18,l=a%2===0;r(15.9,170,o,c,l?"#1a1a1a":"#efe0bc"),r(99,107,o,c,l?"#c8262a":"#178a3c"),r(162,170,o,c,l?"#c8262a":"#178a3c")}i.fillStyle="#178a3c",i.beginPath(),i.arc(e,e,15.9*n,0,Me),i.fill(),i.fillStyle="#c8262a",i.beginPath(),i.arc(e,e,6.35*n,0,Me),i.fill(),Zs(i,t,t,26e3,.18,["#000","#fff","#8a6a3a"]),i.strokeStyle="#d8dde4",i.lineWidth=2.2;for(let a of[6.35,15.9,99,107,162,170])i.beginPath(),i.arc(e,e,a*n,0,Me),i.stroke();for(let a=0;a<20;a++){let o=90-a*18-9;i.beginPath(),i.moveTo(...s(15.9,o)),i.lineTo(...s(170,o)),i.stroke()}i.fillStyle="#f4f4f4",i.font="bold 54px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle";for(let a=0;a<20;a++){let[o,c]=s(197,90-a*18);i.save(),i.translate(o,c),i.rotate(a*18*zn/180),i.fillText(j0[a],0,0),i.restore()}i.strokeStyle="#d8dde4",i.lineWidth=3,i.beginPath(),i.arc(e,e,182*n,0,Me),i.stroke()})}function Q0(i){let t=Rd(oM().clone(),225*Ad);t.needsUpdate=!0;let e=new ce({map:t,roughness:.92}),n=tt(6967862,{r:1}),s=tt(1447446,{r:.9}),r=o=>o*Ad,a=new Co(i,{depth:.045,faceMat:e,sideMat:n,surface:"sisal",hp:8,rot:zn/20,doneAt:.4,breakPts:0,breakTxt:"CHUNK!",bands:[[0,r(6.35),1],[r(6.35),r(15.9),4],[r(15.9),r(58),20],[r(58),r(99),20],[r(99),r(107),20],[r(107),r(162),20],[r(162),r(170),20],[r(170),r(225),20,s]],score(o){return null}});return a.o.score=(o,c)=>{let l=o/Ad;if(l<6.35)return{pts:50,txt:"BULLSEYE!",cls:"great"};if(l<15.9)return{pts:25,txt:"BULL",cls:"great"};if(l>170)return{pts:0,txt:"Outside",cls:"miss"};let h=c*180/zn,u=(Math.round((90-h)/18)%20+20)%20,d=j0[u];return l>99&&l<107?{pts:d*3,txt:"T"+d,cls:d*3>=45?"great":""}:l>162?{pts:d*2,txt:"D"+d,cls:d*2>=30?"great":""}:{pts:d,txt:""+d}},a.intro="pop",a}function lM(){return In("archery",1024,1024,(i,t)=>{let e=t/2,n=e/.66;i.fillStyle="#c9a857",i.fillRect(0,0,t,t),Zs(i,t,t,9e3,.35,["#8a6a2a","#f0d890","#6a5020"]);let s=["#f4f1e8","#f4f1e8","#1d1d1f","#1d1d1f","#2a8ad8","#2a8ad8","#e0302a","#e0302a","#ffd23a","#ffd23a"];for(let r=0;r<10;r++){let a=(.61-r*.061)*n;i.fillStyle=s[r],i.beginPath(),i.arc(e,e,a,0,Me),i.fill(),i.strokeStyle=r===2||r===3?"#ddd":"#222",i.lineWidth=2,i.stroke()}i.strokeStyle="#222",i.lineWidth=1.5,i.beginPath(),i.arc(e,e,.0305*n,0,Me),i.stroke(),i.beginPath(),i.moveTo(e-8,e),i.lineTo(e+8,e),i.moveTo(e,e-8),i.lineTo(e,e+8),i.stroke(),i.globalAlpha=.05;for(let r=0;r<40;r++)i.strokeStyle=Math.random()<.5?"#000":"#fff",i.lineWidth=Q(1,4),i.beginPath(),i.moveTo(Q(0,t),Q(0,t)),i.lineTo(Q(0,t),Q(0,t)),i.stroke();i.globalAlpha=1})}function cM(){return In("straw",256,256,(i,t)=>{i.fillStyle="#c8a24e",i.fillRect(0,0,t,t);for(let e=0;e<1400;e++){i.strokeStyle=Ro(["#f0d68a","#9a7a30","#e0c070","#7a5a20"]),i.globalAlpha=Q(.3,.8),i.lineWidth=Q(.6,1.6);let n=Q(0,t),s=Q(0,t),r=Q(-.4,.4);i.beginPath(),i.moveTo(n,s),i.lineTo(n+Math.cos(r)*Q(10,40),s+Math.sin(r)*Q(10,40)),i.stroke()}i.globalAlpha=1},[2,2])}function tm(i){let t=Rd(lM().clone(),.66);t.needsUpdate=!0;let e=new ce({map:t,roughness:.95}),n=new ce({map:cM(),roughness:1});return new Co(i,{depth:.3,faceMat:e,sideMat:n,surface:"straw",hp:9,doneAt:.4,breakPts:0,breakTxt:"STRAW BURST!",bands:[[0,.061,1],[.061,.122,6],[.122,.244,10],[.244,.366,12],[.366,.488,14],[.488,.61,16],[.61,.66,18]],score(r){if(r<.0305)return{pts:10,txt:"X",cls:"great"};if(r>=.61)return{pts:0,txt:"Straw",cls:"miss"};let a=10-Math.floor(r/.061);return{pts:a,txt:a>=9?"GOLD":"",cls:a>=9?"great":""}}})}function hM(){return In("logend",1024,1024,(i,t)=>{let e=t/2,n=e/.45,s=i.createRadialGradient(e,e,0,e,e,e);s.addColorStop(0,"#c89a62"),s.addColorStop(.7,"#d8b07a"),s.addColorStop(.93,"#b8875a"),s.addColorStop(.95,"#4a3020"),s.addColorStop(1,"#3a2418"),i.fillStyle=s,i.fillRect(0,0,t,t);for(let r=6;r<.41*n;r+=Q(5,11)){i.strokeStyle=`rgba(110,70,35,${Q(.15,.4)})`,i.lineWidth=Q(1,2.5),i.beginPath();for(let a=0;a<=Me+.05;a+=.05){let o=r*(1+Math.sin(a*3+r*.05)*.015+Math.sin(a*7+r)*.006);i.lineTo(e+Math.cos(a)*o,e+Math.sin(a)*o)}i.stroke()}i.strokeStyle="rgba(40,22,10,0.8)";for(let r=0;r<7;r++){let a=Q(0,Me),o=Q(.05,.2)*n;i.lineWidth=Q(1.5,3.5),i.beginPath(),i.moveTo(e+Math.cos(a)*o,e+Math.sin(a)*o);let c=o+Q(.08,.2)*n;for(let l=0;l<6;l++){a+=Q(-.05,.05);let h=o+(c-o)*l/5;i.lineTo(e+Math.cos(a)*h,e+Math.sin(a)*h)}i.stroke()}i.globalAlpha=.85,i.fillStyle="#d0302a",i.beginPath(),i.arc(e,e,.09*n,0,Me),i.fill(),i.lineWidth=.022*n,i.strokeStyle="#2a5ab8",i.beginPath(),i.arc(e,e,.2*n,0,Me),i.stroke(),i.strokeStyle="#1a1a1a",i.lineWidth=.016*n,i.beginPath(),i.arc(e,e,.31*n,0,Me),i.stroke(),i.globalAlpha=1,Zs(i,t,t,12e3,.2,["#3a2010","#f0d8b0","#8a5a2a"])})}function em(i){let t=Rd(hM().clone(),.45);t.needsUpdate=!0;let e=new ce({map:t,roughness:.9}),n=tt(14200954,{r:.95}),s=new ce({roughness:1,map:In("bark",256,256,(a,o)=>{a.fillStyle="#4a3222",a.fillRect(0,0,o,o);for(let c=0;c<90;c++)a.fillStyle=Ro(["#2a1a10","#5a4030","#3a2618"]),a.fillRect(Q(0,o),0,Q(2,8),o);Zs(a,o,o,3e3,.4,["#000","#6a5040"])},[6,1])});return new Co(i,{depth:.55,faceMat:e,sideMat:n,surface:"wood",hp:17,doneAt:.42,breakPts:0,breakTxt:"CHOPPED!",bands:[[0,.09,1],[.09,.2,6],[.2,.31,9],[.31,.41,12],[.41,.45,14,s]],hpBand:[1,1,1,1,.6],score(a){return a<.09?{pts:6,txt:"BULLSEYE!",cls:"great"}:a<.2?{pts:4,txt:""}:a<.31?{pts:3,txt:""}:a<.41?{pts:2,txt:""}:{pts:1,txt:"Bark"}}})}function Z0(i){return In("burlap"+(i?"f":""),256,256,(t,e)=>{t.fillStyle="#b8955a",t.fillRect(0,0,e,e);for(let n=0;n<e;n+=4)t.fillStyle=`rgba(80,55,25,${Q(.15,.35)})`,t.fillRect(n,0,1.5,e),t.fillRect(0,n,e,1.5);if(Zs(t,e,e,4e3,.25,["#5a4020","#e8d0a0"]),i){t.strokeStyle="#2a1a10",t.lineWidth=6,t.lineCap="round";for(let n of[.38,.62])t.beginPath(),t.moveTo(e*n-12,e*.42-12),t.lineTo(e*n+12,e*.42+12),t.moveTo(e*n+12,e*.42-12),t.lineTo(e*n-12,e*.42+12),t.stroke();t.lineWidth=4,t.beginPath(),t.moveTo(e*.35,e*.66),t.lineTo(e*.65,e*.66),t.stroke();for(let n=0;n<6;n++)t.beginPath(),t.moveTo(e*(.37+n*.054),e*.62),t.lineTo(e*(.37+n*.054),e*.7),t.stroke()}})}var Yr=class extends Ji{constructor(t,e=0){super(t),this.intro="rise";let n=this.group,s=Fe(6975092,.45),r=new ce({map:Z0(!1),roughness:1}),a=tt(9071162,{r:1});bt(n,s,.28,.32,.06,0,.03,0,0,0,0,20);let o=[];for(let m=0;m<=120;m++){let p=m/120;o.push(ct(Math.cos(p*Me*6)*.09,.06+p*.32,Math.sin(p*Me*6)*.09))}this.spring=new Pt(new $a(new Dr(o),240,.014,6),s),this.spring.castShadow=!0,n.add(this.spring),this.pivot=new Gt,this.pivot.position.y=.38,n.add(this.pivot);let c=this.pivot;bt(c,Kt(8017460),.045,.05,1.5,0,.75,0,0,0,0,8),this.parts={};let l=(m,p,_)=>{let M=new Gt;return M.position.y=p,c.add(M),this.parts[m]={o:M,hp:_,alive:!0},M},h=l("torso",.62,26),u=[];for(let m=0;m<=10;m++){let p=m/10;u.push(new nt(.2+Math.sin(p*zn)*.05-(p>.9?(p-.9)*1.2:0),-.33+p*.66))}u.unshift(new nt(.001,-.33)),u.push(new nt(.001,.33));let d=new Pt(new os(u,18),r);d.castShadow=!0,d.receiveShadow=!0,h.add(d);for(let m of[-.28,.27])Pn(h,a,.205,.014,0,m,0,En,0,0);let f=new Pt(new Cn(.11,24),new ce({map:In("chest",128,128,(m,p)=>{let _=p/2;for(let[M,v]of[[1,"#c82a24"],[.72,"#f0e6d0"],[.45,"#c82a24"],[.2,"#f0e6d0"]])m.fillStyle=v,m.beginPath(),m.arc(_,_,M*_,0,Me),m.fill();Zs(m,p,p,800,.3,["#5a4020"])}),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.set(0,.04,.247),h.add(f);for(let m of[-1,1]){let p=l(m<0?"armL":"armR",1.05,9);bt(p,Kt(8017460),.028,.028,.5,m*.22,0,0,0,0,En,6);let _=bt(p,r,.065,.06,.34,m*.3,0,0,0,0,En,10);Pn(p,a,.066,.01,m*.15,0,0,0,En,0),Pn(p,a,.062,.01,m*.45,0,0,0,En,0),this.parts[m<0?"armL":"armR"].s=m}let g=l("head",1.38,14),x=new Pt(new Si(.15,16,12),new ce({map:Z0(!0),roughness:1}));x.rotation.y=-En,x.scale.set(1,1.08,1),x.castShadow=!0,g.add(x),Pn(g,a,.07,.016,0,-.14,0,En,0,0);for(let m=0;m<7;m++)Qe(g,tt(14729312,{r:1}),.012,.1,Q(-.04,.04),.17,Q(-.04,.04),Q(-.5,.5),0,Q(-.5,.5),4);this.col({type:"box",round:"y",c:ct(),h:ct(.24,.33,.24),obj:h,surface:"sack",part:"torso"}),this.col({type:"box",c:ct(-.29,0,0),h:ct(.2,.075,.075),obj:this.parts.armL.o,surface:"sack",part:"armL"}),this.col({type:"box",c:ct(.29,0,0),h:ct(.2,.075,.075),obj:this.parts.armR.o,surface:"sack",part:"armR"}),this.col({type:"sphere",c:ct(),r:.16,obj:g,surface:"sack",part:"head"}),this.col({type:"box",round:"y",c:ct(0,.15,0),h:ct(.05,.16,.05),obj:c,surface:"wood",part:"post"}),this.col({type:"box",round:"y",c:ct(0,.2,0),h:ct(.1,.18,.1),obj:n,surface:"metal",part:"spring"}),this.th=ct(),this.om=ct(),this.total=4,this.gone=0}hit(t,e,n){let s=this.game,r=e.c.part,a=this.parts[r],o=J0.copy(e.point).sub(this.pivot.getWorldPosition(K0)),c=n.dir.clone().multiplyScalar(.25+n.pw*.11),l=new R().crossVectors(o,c);if(this.om.x+=l.x*6,this.om.z+=l.z*6,this.om.y+=l.y*3,r==="post"||r==="spring")return r==="spring"?{action:"bounce",k:.3}:super.hit(t,e,n);a.hp-=n.dmg;let h=e.local,u=0,d="";if(r==="head")u=30,d="HEAD!";else if(r==="torso"){let f=Math.hypot(h.x,h.y-.04);h.z>0&&f<.035?(u=40,d="BULLSEYE!"):h.z>0&&f<.11?(u=25,d="CHEST!"):u=15}else u=10,d="ARM";return s.score(u,e.point,d,u>=30?"great":""),a.hp<=0?(this.detach(r,n),{action:"pass",slow:.55,quiet:!0}):n.it.kind==="snow"?{action:"splat"}:Math.random()<Po(n.it,"sack",n.align)?{action:"stick",attach:a.o}:{action:"bounce",k:.2}}detach(t,e){let n=this.game,s=this.parts[t];if(!s.alive)return;s.alive=!1,this.gone++;let r=s.o.getWorldPosition(ct()),a=e.dir.clone().multiplyScalar(1+e.pw*.25).add(ct(Q(-.6,.6),Q(1.2,2.5),0));(t==="armL"||t==="armR")&&(a.x+=s.s*-2.2*(this.group.scale.x||1)*0);let o=t==="torso";if(n.burst("straw",r,e.dir,o?3.5:1.4),n.snd("cloth",{pos:r,vol:.9}),n.snd(o?"softHeavy":"softLight",{pos:r,vol:1,rate:o?.8:1}),o){n.score(40,r,"BURST!","great"),n.shake(.35),n.hitstop(.07),n.slowmo(.4,.45);let c=s.o;n.fx.debris(c,a.multiplyScalar(.6),ct(Q(-4,4),Q(-4,4),Q(-4,4)),{bounce:.1,mu:.8,onLand:(l,h)=>n.land("sack",l,h)});for(let l of["head","armL","armR"])this.parts[l].alive&&this.detach(l,{...e,pw:e.pw*.6})}else n.score(t==="head"?50:20,r,t==="head"?"HEAD OFF!":"ARM OFF!","great"),t==="head"&&(n.hitstop(.06),n.shake(.2)),n.fx.debris(s.o,a,ct(Q(-8,8),Q(-8,8),Q(-8,8)),{bounce:.15,mu:.8,onLand:(c,l)=>n.land("sack",c,l)})}update(t){this.om.x+=(-70*this.th.x-3.2*this.om.x)*t,this.om.z+=(-70*this.th.z-3.2*this.om.z)*t,this.om.y+=(-30*this.th.y-2*this.om.y)*t,this.th.addScaledVector(this.om,t),this.th.x=Yn(this.th.x,-.75,.75),this.th.z=Yn(this.th.z,-.75,.75),this.th.y=Yn(this.th.y,-.6,.6),this.pivot.rotation.set(this.th.x,this.th.y,this.th.z),this.spring.rotation.set(this.th.x*.5,0,this.th.z*.5),this.parts.head.alive&&this.parts.head.o.rotation.set(-this.om.x*.02,0,-this.om.z*.02)}done(){return!this.parts.torso.alive||this.gone>=3}collapse(){for(let t of["head","armL","armR","torso"])this.parts[t].alive&&(this.parts[t].alive=!1,this.game.fx.debris(this.parts[t].o,ct(Q(-.5,.5),Q(.5,1.5),Q(-.5,.5)),ct(Q(-3,3),Q(-3,3),Q(-3,3))))}},Ao=null;function $0(){if(Ao)return Ao;let i=xs(256,256,(t,e)=>{t.fillStyle="#e8f8ff",t.fillRect(0,0,e,e);for(let n=0;n<30;n++){t.strokeStyle=`rgba(255,255,255,${Q(.3,.8)})`,t.lineWidth=Q(.5,2),t.beginPath();let s=Q(0,e),r=Q(0,e);t.moveTo(s,r);for(let a=0;a<5;a++)s+=Q(-30,30),r+=Q(-30,30),t.lineTo(s,r);t.stroke()}for(let n=0;n<120;n++)t.fillStyle=`rgba(255,255,255,${Q(.3,.9)})`,t.beginPath(),t.arc(Q(0,e),Q(0,e),Q(.5,2.5),0,Me),t.fill();for(let n=0;n<6;n++){let s=t.createRadialGradient(Q(0,e),Q(0,e),0,Q(0,e),Q(0,e),90);s.addColorStop(0,"rgba(160,215,245,0.5)"),s.addColorStop(1,"rgba(160,215,245,0)"),t.fillStyle=s,t.fillRect(0,0,e,e)}});return Ao=new Ka({color:8177904,map:i,roughness:.05,metalness:0,transparent:!0,opacity:.9,emissive:670298,emissiveIntensity:.35,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.8,specularIntensity:1,sheen:0}),Ao.userData.cached=!0,i.userData.cached=!0,Ao}function uM(i,t,e){let n=[];for(let r=0;r<e;r++){let o=r<e*.6?t.clone().add(ct(Q(-1,1),Q(-1,1),Q(-1,1)).multiply(i).multiplyScalar(.55)):ct(Q(-1,1),Q(-1,1),Q(-1,1)).multiply(i);o.x=Yn(o.x,-i.x*.95,i.x*.95),o.y=Yn(o.y,-i.y*.95,i.y*.95),o.z=Yn(o.z,-i.z*.95,i.z*.95),n.push(o)}let s=[];for(let r=0;r<e;r++){let a=[[ct(1,0,0),i.x],[ct(-1,0,0),i.x],[ct(0,1,0),i.y],[ct(0,-1,0),i.y],[ct(0,0,1),i.z],[ct(0,0,-1),i.z]];for(let h=0;h<e;h++){if(h===r)continue;let u=n[h].clone().sub(n[r]),d=u.length();d<1e-4||(u.divideScalar(d),a.push([u,u.dot(n[r].clone().add(n[h]).multiplyScalar(.5))]))}let o=[],c=new Qt,l=a.length;for(let h=0;h<l;h++)for(let u=h+1;u<l;u++)for(let d=u+1;d<l;d++){let f=a[h][0],g=a[u][0],x=a[d][0];c.set(f.x,f.y,f.z,g.x,g.y,g.z,x.x,x.y,x.z);let m=c.determinant();if(Math.abs(m)<1e-8)continue;c.invert();let p=ct(a[h][1],a[u][1],a[d][1]).applyMatrix3(c),_=!0;for(let M=0;M<l&&_;M++)a[M][0].dot(p)>a[M][1]+1e-5&&(_=!1);_&&!o.some(M=>M.distanceToSquared(p)<1e-8)&&o.push(p)}if(!(o.length<4))try{let h=new fh(o),u=o.reduce((d,f)=>d.add(f),ct()).divideScalar(o.length);h.translate(-u.x,-u.y,-u.z),s.push({geo:h,ctr:u})}catch{}}return s}var mh=class extends Ji{constructor(t,e){super(t),this.intro="drop",this.blocks=[];for(let n of e){let[s,r,a,o,c,l]=n,h=new Pt(new ph(o,c,l,2,.025),$0());h.position.set(s,r+c/2,a),h.rotation.y=Q(-.06,.06),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h);let u={mesh:h,hs:ct(o/2,c/2,l/2),hp:11*(o*c*l/.125)**.33,alive:!0,below:[],cracks:0};this.blocks.push(u),this.col({type:"box",c:ct(),h:u.hs.clone(),obj:h,surface:"ice",blk:u})}for(let n of this.blocks)for(let s of this.blocks){if(n===s)continue;let r=n.mesh.position.y-n.hs.y,a=s.mesh.position.y+s.hs.y;Math.abs(r-a)<.02&&Math.abs(n.mesh.position.x-s.mesh.position.x)<n.hs.x+s.hs.x-.02&&Math.abs(n.mesh.position.z-s.mesh.position.z)<n.hs.z+s.hs.z-.02&&n.below.push(s)}this.total=this.blocks.length}hit(t,e,n){let s=this.game,r=e.c.blk;return r.alive?(r.hp-=n.dmg*(n.it.kind==="snow"?.4:1),r.hp<=0||n.it.kind==="heavy"&&n.pw>10?(this.shatter(r,e.point,n.dir,n.pw),{action:"pass",slow:.55,quiet:!0}):(r.cracks++,s.fx.decal(r.mesh,e.point,e.normal,"frost",.12+n.pw*.012),s.score(5,e.point,"Crack",""),n.it.kind==="snow"?{action:"splat"}:Math.random()<Po(n.it,"ice",n.align)?{action:"stick",attach:r.mesh}:{action:"bounce",k:.3})):{action:"pass"}}shatter(t,e,n,s,r=0){let a=this.game;if(!t.alive)return;t.alive=!1,this.broken++;let o=t.mesh;o.updateMatrixWorld();let c=o.worldToLocal(e.clone()),l=uM(t.hs,c,Math.round(Yn(7+s*.7,8,15))),h=o.getWorldQuaternion(new Je);for(let d of l){let f=new Pt(d.geo,$0());f.castShadow=!0,f.position.copy(o.localToWorld(d.ctr.clone())),f.quaternion.copy(h),a.fx.scene.add(f),f.userData.ownGeo=!0;let g=f.position.clone().sub(e),x=g.length();g.divideScalar(x||1);let m=g.multiplyScalar((1.2+s*.28)/(.6+x*2)).addScaledVector(n,s*.12).add(ct(0,Q(.5,1.5),0));a.fx.debris(f,m,ct(Q(-1,1),Q(-1,1),Q(-1,1)).multiplyScalar(Q(4,12)),{bounce:.2,mu:.04,life:Q(7,11),onLand:(p,_)=>a.land("ice",p*.7,_)})}a.release(o),o.removeFromParent(),o.userData.dead=!0;let u=e.clone();a.fx.shards.emit(u,n.clone().negate().add(ct(0,.6,0)).normalize(),30+s*3,{colors:[15268095,16777215,13167871],size:[.008,.03],speed:[1.5,5+s*.3],spread:1,bounce:.25,fric:.95}),a.fx.puffs.emit(u,14,{color:[16777215,15267071],size:[.15,.3],speed:[.4,1.8],life:[.6,1.3],alpha:.55,grow:2}),a.snd("glassHeavy",{pos:u,vol:1}),a.snd("crack",{pos:u,vol:.8,rate:.9}),a.snd("glassMed",{pos:u,vol:.6,delay:.07}),a.score(r?30:25,u,r?"CHAIN!":"SHATTERED!","great"),a.shake(.25+s*.015),a.hitstop(.05),a.vibe([25,20,40]),this.blocks.every(d=>!d.alive)&&(a.slowmo(.35,.6),a.score(50,u.clone().add(ct(0,.5,0)),"ALL CLEAR!","great"));for(let d of this.blocks)d.alive&&d.below.includes(t)&&this.fall(d)}fall(t){if(!t.alive||t.falling)return;t.falling=!0;let e=this.game;for(let r of this.blocks)r.alive&&r.below.includes(t)&&setTimeout(()=>this.fall(r),40);let n=t.mesh,s=e.fx.debris(n,ct(Q(-.3,.3),0,Q(-.3,.3)),ct(Q(-1.5,1.5),0,Q(-1.5,1.5)),{bounce:.1,mu:.1,onLand:(r,a)=>{t.alive&&(e.fx.removeBody(s),e.fx.scene.add(n),n.userData.dead=!1,this.shatter(t,a,ct(0,-1,0),6+r,1))}});n.userData.dead=!0}done(){return this.blocks.every(t=>!t.alive)}collapse(){for(let t of this.blocks)t.alive&&this.shatter(t,t.mesh.getWorldPosition(ct()),ct(0,-1,0),4,1)}};function dM(){return In("gong",512,512,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"#b88a3a"),n.addColorStop(.2,"#e0b860"),n.addColorStop(.24,"#8a6a2a"),n.addColorStop(.3,"#d8aa50"),n.addColorStop(.85,"#c89848"),n.addColorStop(.93,"#7a5a2a"),n.addColorStop(1,"#4a3a1a"),i.fillStyle=n,i.fillRect(0,0,t,t);for(let s=0;s<900;s++){let r=Q(0,Me),a=Q(.26,.9)*e;i.fillStyle=Math.random()<.5?"rgba(255,230,160,0.18)":"rgba(80,50,10,0.16)",i.beginPath(),i.ellipse(e+Math.cos(r)*a,e+Math.sin(r)*a,Q(4,9),Q(3,6),r,0,Me),i.fill()}for(let s=.3;s<.9;s+=.012)i.strokeStyle=`rgba(${Math.random()<.5?"255,220,150":"90,60,20"},${Q(.04,.12)})`,i.lineWidth=1,i.beginPath(),i.arc(e,e,s*e,0,Me),i.stroke();for(let s=0;s<18;s++){let r=Q(0,Me),a=Q(.75,.97)*e,o=i.createRadialGradient(e+Math.cos(r)*a,e+Math.sin(r)*a,0,e+Math.cos(r)*a,e+Math.sin(r)*a,40);o.addColorStop(0,"rgba(60,110,90,0.35)"),o.addColorStop(1,"rgba(60,110,90,0)"),i.fillStyle=o,i.fillRect(0,0,t,t)}})}var gh=class extends Ji{constructor(t,e=.72,n=.55){super(t),this.intro="lower",this.selfFx=!0,this.R=e,this.L=n+e;let s=this.pivot=new Gt;this.group.add(s);let r=[[0,.07],[.06,.066],[.12,.04],[.15,.012],[.2,.004],[.45,0],[.66,-.008],[.71,-.025],[.73,-.07],[.715,-.08],[.69,-.035],[.45,-.018],[.2,-.014],[.15,-.006],[.12,.02],[.06,.05],[.001,.055]].map(([u,d])=>new nt(u*e/.73,d*e/.73)),a=new os(r,72);a.rotateX(En);let o=a.attributes.uv,c=a.attributes.position;for(let u=0;u<c.count;u++)o.setXY(u,c.getX(u)/(2*e)+.5,c.getY(u)/(2*e)+.5);a.computeVertexNormals(),this.geo=a;let l=new ce({map:dM(),metalness:.92,roughness:.3,envMapIntensity:1.3});this.vib={uAmp:{value:0},uHit:{value:new nt},uT:{value:0}},l.onBeforeCompile=u=>{Object.assign(u.uniforms,this.vib),u.vertexShader=`uniform float uAmp; uniform vec2 uHit; uniform float uT;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float rr = length(position.xy);
        transformed.z += (sin(length(position.xy - uHit) * 26.0 - uT * 60.0) * 0.7 + sin(rr * 11.0 - uT * 31.0) * 0.3) * uAmp * smoothstep(${(e*1.02).toFixed(3)}, 0.0, rr);`)},l.customProgramCacheKey=()=>"gongvib",this.disc=new Pt(a,l),this.disc.castShadow=!0,this.disc.receiveShadow=!0,this.disc.position.y=-this.L,s.add(this.disc),this.chains=[];let h=tt(3815998,{m:.85,r:.4});for(let u of[-1,1]){let d=new Gt;s.add(d),this.chains.push(d);let f=ct(u*e*.62,0,0),g=ct(u*e*.42,-this.L+e*.92,0),x=Math.round(f.distanceTo(g)/.045);for(let m=0;m<x;m++){let p=f.clone().lerp(g,(m+.5)/x),_=Pn(d,h,.022,.005,p.x,p.y,p.z,0,m%2?En:0,0,Me,10);_.rotation.z=Math.atan2(g.x-f.x,f.y-g.y),_.rotation.y=m%2?En:0,_.scale.set(.7,1.15,1)}Pn(s,tt(2763306,{m:.8,r:.4}),.035,.008,g.x,g.y-.01,0,0,0,0,Me,12)}this.col({type:"box",round:"z",c:ct(),h:ct(e,e,.06),obj:this.disc,surface:"metal"}),this.th=0,this.om=0,this.ty=0,this.oy=0,this.hp=70,this.dents=0,this.T=0}hit(t,e,n){let s=this.game,r=n.it,a=e.local,o=Math.hypot(a.x,a.y);if(o>this.R*1.01)return{action:"pass"};let c=n.pw,l=r.mat==="steel";this.om+=-n.dir.z*c*.09,this.oy+=a.x*-n.dir.z*c*.35;let h=Yn(c/9,.15,1.3);this.vib.uAmp.value=Math.min(.03,this.vib.uAmp.value+.004*h),this.vib.uHit.value.set(a.x,a.y);let u=e.point;if(r.kind==="snow")s.snd("bell",{pos:u,vol:.25,rate:.5,lowpass:900}),s.synth("gongHum",.95,.35);else if(r.kind==="suction")s.snd("bell",{pos:u,vol:.35,rate:.55}),s.synth("thwop"),s.synth("gongHum",1,.4);else{let f=r.kind==="heavy"||r.wt>=4;s.snd(f?"bellLong":"bell",{pos:u,vol:Yn(.35+h*.6,.3,1.1),rate:Q(.46,.54)*(o<.16*this.R/.72?.92:1)}),s.synth("gongHum",o<this.R*.25?.92:1.02,h),l?s.snd(r.kind==="blade"||r.kind==="heavy"?"metalHeavy":"metalLight",{pos:u,vol:.5+h*.3,rate:1.05}):s.snd("woodLight",{pos:u,vol:.6,rate:1.3}),l&&s.fx.sparks.emit(u,e.normal,Math.round(8+c*2.5),{speed:[3,7+c*.5]}),f&&c>6&&this.dent(a,.004+c*.0011,.06+c*.006),f&&c>6?s.fx.decal(this.disc,u,e.normal,"dent",.1+c*.008):(r.kind==="blade"||r.kind==="star")&&s.fx.decal(this.disc,u,e.normal,"scratch",.12)}s.shake(.08+h*.18),s.vibe(Math.round(20+h*50));let d=o<this.R*.22;return s.score(d?30:o<this.R*.6?15:8,u,d?"BOSS!":h>.9?"GONG!":"",d||h>.9?"great":""),this.hp-=n.dmg*(r.kind==="snow"?.1:1),this.hp<=0&&!this.fallen?(this.drop(n),{action:"bounce",k:.2}):r.kind==="snow"?{action:"splat"}:r.kind==="suction"?{action:"stick",attach:this.disc}:{action:"bounce",k:.22}}dent(t,e,n){let s=this.geo.attributes.position;for(let r=0;r<s.count;r++){let a=Math.hypot(s.getX(r)-t.x,s.getY(r)-t.y);if(a<n){let o=Math.cos(a/n*En);s.setZ(r,s.getZ(r)-e*o*o)}}s.needsUpdate=!0,this.geo.computeVertexNormals()}drop(t){let e=this.game;this.fallen=!0,e.score(100,this.disc.getWorldPosition(ct()),"CHAINS SNAPPED!","great"),e.snd("metalHeavy",{vol:1,rate:1.2}),e.slowmo(.35,.8),e.hitstop(.08),e.shake(.4);for(let n of this.chains)e.fx.debris(n,ct(Q(-1,1),Q(0,2),Q(-.5,.5)),ct(Q(-5,5),Q(-5,5),Q(-5,5)),{bounce:.2,onLand:(s,r)=>s>2&&e.snd("metalLight",{pos:r,vol:.4,rate:1.4})});e.fx.debris(this.disc,t.dir.clone().multiplyScalar(.6).add(ct(0,.3,0)),ct(Q(-1,1),Q(-.5,.5),Q(-1,1)),{bounce:.25,mu:.5,life:14,onLand:(n,s)=>{let r=Yn(n/5,.2,1.2);e.snd("bellLong",{pos:s,vol:r,rate:.42}),e.synth("gongHum",.85,r),e.snd("metalHeavy",{pos:s,vol:r*.8,rate:.8}),e.fx.puffs.emit(s,10,{color:[12101776,11049088],size:[.3,.6],speed:[.5,1.6],life:[1,2],alpha:.4}),n>3&&(e.shake(.3*r),e.vibe(60))}})}update(t){this.T+=t,this.vib.uT.value=this.T,this.vib.uAmp.value*=Math.exp(-t*1.6),!this.fallen&&(this.om+=(-(9.8/this.L)*Math.sin(this.th)-.22*this.om)*t,this.th+=this.om*t,this.oy+=(-9*this.ty-.9*this.oy)*t,this.ty+=this.oy*t,this.th+=Math.sin(Ie.uTime.value*.7)*4e-4,this.pivot.rotation.set(this.th,this.ty,0))}done(){return this.fallen}},xh=class extends Ji{constructor(t,e=1,n=15921126){super(t),this.selfFx=!0;let s=e,r=Fe(5593180,.5);At(this.group,r,.42*s,.03,.34*s,0,.015,-.05),bt(this.group,r,.025,.025,.26*s,0,.06,0,0,0,En,10),At(this.group,r,.06,.1,.06,-.11*s,.06,-.02),At(this.group,r,.06,.1,.06,.11*s,.06,-.02),At(this.group,tt(3815994,{m:.6,r:.5}),.3*s,.08,.08,0,.07,-.18*s),this.hinge=new Gt,this.hinge.position.y=.06,this.group.add(this.hinge);let a=new Xn,o=.15*s,c=.62*s;a.moveTo(-.11*s,0),a.lineTo(.11*s,0),a.lineTo(.045*s,c-o*.8),a.absarc(0,c,o,-Math.acos(.045*s/o),zn+Math.acos(.045*s/o),!1),a.lineTo(-.045*s,c-o*.8),a.lineTo(-.11*s,0);let l=new as(a,{depth:.014,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:24});l.translate(0,0,-.007),this.plate=new Pt(l,[tt(n,{r:.55,m:.2}),tt(8027780,{m:.85,r:.4})]),this.plate.castShadow=!0,this.plate.receiveShadow=!0,this.hinge.add(this.plate),this.col({type:"box",round:"z",c:ct(0,c,0),h:ct(o,o,.012),obj:this.plate,surface:"paint",head:!0}),this.col({type:"box",c:ct(0,c*.42,0),h:ct(.08*s,c*.42,.012),obj:this.plate,surface:"paint"}),this.th=0,this.om=0,this.state="up",this.t=0,this.size=s,this.need=2.2+s*1.2}hit(t,e,n){let s=this.game,r=n.it,a=e.point,o=Yn(n.pw/9,.2,1.3),c=r.mat==="steel";r.kind==="snow"?(s.synth("ping",1.4/this.size,.3),s.synth("snow",1)):(s.snd(r.kind==="heavy"?"metalMed":"metalLight",{pos:a,vol:.5+o*.5,rate:Q(1.05,1.25)/Math.sqrt(this.size)}),s.synth("ping",1.15/this.size,.4+o*.6),c&&s.fx.sparks.emit(a,e.normal,Math.round(6+n.pw*2),{speed:[2.5,7]}),s.fx.decal(this.plate,a,e.normal,"paint",.03+n.pw*.004));let l=e.c.head?1.2:.75;return this.state==="up"&&n.pw*l>=this.need?(this.state="falling",this.om=-(2.5+n.pw*.5)*l,this.t=0,s.score(10+Math.round(-this.group.position.z),a,e.c.head?"DOWN! HEAD":"DOWN!","great")):this.state==="up"&&(this.om-=n.pw*.25*l,s.score(2,a,"Ping","")),s.vibe(15+o*25),r.kind==="snow"?{action:"splat"}:r.kind==="suction"?{action:"stick",attach:this.plate}:{action:"bounce",k:.28}}update(t){let e=this.game;if(this.t+=t,this.state==="up")this.om+=(-60*this.th-6*this.om)*t,this.th+=this.om*t,this.th>0&&(this.th=0,this.om*=-.3);else if(this.state==="falling"){if(this.om-=9*Math.cos(this.th)*t*1.4,this.th+=this.om*t,this.th<-1.42){if(this.th=-1.42,Math.abs(this.om)>1.2){let n=this.plate.localToWorld(ct(0,.6*this.size,0));e.snd("metalMed",{pos:n,vol:Yn(-this.om/8,.2,.8),rate:.85}),e.fx.puffs.emit(n,6,{color:[14205072,13152384],size:[.15,.3],speed:[.3,1],life:[.8,1.6],alpha:.4})}this.om*=-.25,Math.abs(this.om)<.4&&(this.state="down",this.t=0,this.om=0)}}else this.state==="down"?this.t>3.2&&!this.hold&&(this.state="rising",this.t=0):this.state==="rising"&&(this.th=Math.min(0,this.th+t*3.5),this.th>=0&&(this.state="up",this.om=1.5,e.snd("metalLight",{pos:this.plate.getWorldPosition(ct()),vol:.35,rate:.9})));this.hinge.rotation.x=this.th}};function fM(){return In("circusboard",512,640,(i,t,e)=>{let n=i.createRadialGradient(t/2,e*.45,20,t/2,e/2,e*.7);n.addColorStop(0,"#2a4ab8"),n.addColorStop(1,"#122266"),i.fillStyle=n,i.fillRect(0,0,t,e),i.globalAlpha=.18;for(let r=0;r<24;r++){i.fillStyle=r%2?"#ffffff":"#ffd84a",i.beginPath(),i.moveTo(t/2,e*.45);let a=r/24*Me,o=(r+1)/24*Me;i.lineTo(t/2+Math.cos(a)*e,e*.45+Math.sin(a)*e),i.lineTo(t/2+Math.cos(o)*e,e*.45+Math.sin(o)*e),i.fill()}i.globalAlpha=1;let s=(r,a,o,c)=>{i.fillStyle=c,i.beginPath();for(let l=0;l<10;l++){let h=-En+l*zn/5,u=l%2?o*.45:o;i.lineTo(r+Math.cos(h)*u,a+Math.sin(h)*u)}i.fill()};for(let r=0;r<26;r++)s(Q(20,t-20),Q(20,e-20),Q(6,16),Math.random()<.5?"#ffd84a":"#ffffff");i.lineWidth=18,i.strokeStyle="#d8262f",i.strokeRect(9,9,t-18,e-18),i.lineWidth=4,i.setLineDash([16,12]),i.strokeStyle="#ffd84a",i.strokeRect(26,26,t-52,e-52),i.setLineDash([]),Zs(i,t,e,7e3,.12,["#000","#fff","#8a6a3a"])})}var _h=class extends Ji{constructor(t){super(t),this.intro="pop";let e=1.9,n=2.5,s=.08,r=8,a=7,o=.25;this.W=e,this.Hh=n,this.y0=o;let c=new ce({map:fM(),roughness:.75}),l=tt(12095578,{r:.9}),h=tt(8018490,{r:.95});this.pieces=[];let u=e/r,d=n/a;for(let p=0;p<r;p++)for(let _=0;_<a;_++){let M=new hn(u-.01,d-.004,s),v=-e/2+u*(p+.5),w=o+d*(_+.5),T=M.attributes.position,y=M.attributes.uv;for(let C=0;C<T.count;C++)y.setXY(C,(T.getX(C)+v+e/2)/e,(T.getY(C)+w-o)/n);let b=new Pt(M,[l,l,l,l,c,h]);b.position.set(v,w,0),b.castShadow=!0,b.receiveShadow=!0,this.group.add(b);let D={m:b,hp:16,alive:!0,i:p,j:_};this.pieces.push(D),this.col({type:"box",c:ct(),h:ct(u/2,d/2,s/2),obj:b,surface:"plank",piece:D})}this.total=this.pieces.length;let f=Kt(5913122);At(this.group,f,.12,n+.6,.12,-e/2-.08,(n+.6)/2,-.1),At(this.group,f,.12,n+.6,.12,e/2+.08,(n+.6)/2,-.1),At(this.group,f,e+.3,.1,.3,0,.05,.2),At(this.group,tt(14165551,{r:.6}),.7,.2,.3,0,.1,.2);let g=this.person=rh({shirt:14165551,legs:1911364,skin:15911333,hair:2759184});g.position.set(0,.2,.14),this.group.add(g);let x=g.userData;x.arms.forEach((p,_)=>{p.rotation.z=(_?1:-1)*2.25}),x.legs.forEach((p,_)=>{p.rotation.z=(_?1:-1)*.16});let m=tt(3810324,{r:.6});for(let p of x.arms)At(p,m,.12,.04,.12,0,-.52,0);for(let p of x.legs)At(p,m,.14,.04,.14,0,-.66,0);Pn(x.body,m,.25,.02,0,.98,0,En,0,0),this.stars=new Gt,x.head.add(this.stars),this.stars.position.y=.22,this.stars.visible=!1;for(let p=0;p<4;p++){let _=new Pt(new Za(.035,0),tt(16767050,{e:16756736,ei:.8}));_.position.set(Math.cos(p*En)*.16,0,Math.sin(p*En)*.16),this.stars.add(_)}this.col({type:"sphere",c:ct(0,.02,0),r:.15,obj:x.head,surface:"flesh",person:"head"}),this.col({type:"box",c:ct(0,1.12,0),h:ct(.25,.34,.16),obj:x.body,surface:"flesh",person:"body"});for(let p of x.arms)this.col({type:"box",c:ct(0,-.33,0),h:ct(.065,.34,.065),obj:p,surface:"flesh",person:"arm"});for(let p of x.legs)this.col({type:"box",c:ct(0,-.4,0),h:ct(.075,.42,.075),obj:p,surface:"flesh",person:"leg"});this.react=null,this.T=0}nearness(t){let e=this.person.userData;this.person.updateMatrixWorld(!0);let n=[[e.head.localToWorld(ct(0,.02,0)),null,.14],[e.body.localToWorld(ct(0,.85,0)),e.body.localToWorld(ct(0,1.42,0)),.2],...e.arms.map(r=>[r.localToWorld(ct(0,0,0)),r.localToWorld(ct(0,-.62,0)),.06]),...e.legs.map(r=>[r.localToWorld(ct(0,0,0)),r.localToWorld(ct(0,-.8,0)),.07])],s=9;for(let[r,a,o]of n){let c;if(!a)c=r.distanceTo(t);else{let l=J0.copy(a).sub(r),h=Yn(K0.copy(t).sub(r).dot(l)/l.lengthSq(),0,1);c=r.clone().addScaledVector(l,h).distanceTo(t)}s=Math.min(s,c-o)}return Math.max(0,s)}hit(t,e,n){let s=this.game;if(e.c.person)return s.snd(n.it.kind==="snow"?"softLight":n.pw>7?"punch":"punchMed",{pos:e.point,vol:.9}),n.it.kind!=="snow"&&s.snd("voice",{pos:e.point,vol:.9,delay:.1,var:.05}),s.say(Ro(["OW!","OUCH!","HEY!!","OI!","YIKES!"]),this.person.userData.head.getWorldPosition(ct()).add(ct(0,.45,0))),s.score(-50,e.point,n.it.kind==="snow"?"Brr! Not me!":"OUCH! Hit the board, not me!","bad"),s.streakBreak(),this.react={t:0,kind:n.pw>6?"dizzy":"hurt"},s.vibe([40,30,60]),s.shake(.15),n.it.kind==="snow"?{action:"splat",noDecal:!1}:{action:"bounce",k:.15};let r=e.c.piece;if(r.hp-=n.dmg,r.hp<=0){r.alive=!1,this.broken++;let o=n.dir.clone().multiplyScalar(.8+n.pw*.2).add(ct(Q(-.5,.5),Q(.3,1.2),0));s.fx.debris(r.m,o,ct(Q(-6,6),Q(-6,6),Q(-6,6)),{bounce:.25,onLand:(c,l)=>s.land("wood",c,l)}),s.impact("wood",n,e,"break"),s.score(5,e.point,"CRACK!","");for(let c of this.pieces)c.alive&&c!==r&&Math.abs(c.i-r.i)+Math.abs(c.j-r.j)===1&&(c.hp-=n.dmg*.25);return{action:"pass",slow:.5,quiet:!0}}if(n.it.kind==="snow")return s.score(1,e.point,"Splat","miss"),{action:"splat"};if(Math.random()<Po(n.it,"plank",n.align)){let o=this.nearness(e.point),c=[[.06,100,"CLOSE SHAVE!!","great"],[.14,60,"SO CLOSE!","great"],[.28,30,"Nice!",""],[.5,15,"",""],[9,5,"",""]],[,l,h,u]=c.find(d=>o<d[0]);return s.score(l,e.point,h,u),o<.14&&(this.react={t:0,kind:"flinch"},s.synth("gasp",1),o<.06&&(s.synth("cheer",1),s.say(Ro(["PHEW!","TOO CLOSE!","EEK!"]),this.person.userData.head.getWorldPosition(ct()).add(ct(0,.45,0)),"#fff","#2a8ad8"))),{action:"stick",attach:r.m}}return s.score(0,e.point,"Bounced","miss"),{action:"bounce",k:.25}}update(t){this.T+=t;let e=this.person.userData,n=this.react;if(e.body.position.y=Math.sin(this.T*2.2)*.006,e.head.rotation.y=Math.sin(this.T*.6)*.25+Math.sin(this.T*1.7)*.08,e.head.rotation.z=0,e.mouth.scale.y=1,this.stars.visible=!1,!!n)if(n.t+=t,n.kind==="flinch")e.head.rotation.y=Math.sin(n.t*40)*.08+.5,e.body.position.x=Math.sin(n.t*50)*.01*Math.max(0,1-n.t),e.mouth.scale.y=3,n.t>.9&&(this.react=null);else{let s=n.kind==="dizzy";e.head.rotation.z=Math.sin(n.t*(s?4:25))*(s?.3:.15)*Math.max(0,1-n.t/(s?3:1)),e.mouth.scale.y=4,s&&n.t<2.6&&(this.stars.visible=!0,this.stars.rotation.y=n.t*6),n.t>(s?3:1)&&(this.react=null)}}done(){return this.broken/this.total>.3}collapse(){for(let t of this.pieces)t.alive&&(t.alive=!1,this.game.fx.debris(t.m,ct(Q(-.5,.5),Q(0,1),Q(0,.8)),ct(Q(-3,3),Q(-3,3),Q(-3,3))));this.game.fx.puffs.emit(this.person.getWorldPosition(ct()).add(ct(0,1,0)),20,{color:[16777215,14737632],size:[.3,.6],speed:[.5,2],life:[.6,1.2],alpha:.6}),this.person.removeFromParent()}};var Ln=Math.PI,ke=Ln/2,Io=Ln*2,Ot=(i=0,t=0,e=0)=>new R(i,t,e),It=ln;function Zr(i,t,e,n,s,r=!1){i.add(th(t,e,n,s,r))}function $r(i,t,e,n,s,r=9){let a=new Ds(e,n);return a.position.copy(t).normalize().multiplyScalar(30).add(Ot(0,0,s)),a.target.position.set(0,0,s),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:80}),a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.03,i.add(a,a.target),a}function Jr(i,t,e=300,n=.95,s={}){let r=new Pt(new Sn(e,e),new ce({map:t,roughness:n,...s}));return r.rotation.x=-ke,r.receiveShadow=!0,i.add(r),r}function $s(i,t,e,n,s){return In(i,t,e,n,s)}var vh=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){i.globalAlpha=It(.03,s),i.fillStyle=r[Math.random()*r.length|0];let o=It(1,3);i.fillRect(Math.random()*t,Math.random()*e,o,o)}i.globalAlpha=1};var Lo=[{id:"pub",name:"The Pub",emoji:"\u{1F3AF}",blurb:"Darts on a rainy night",card:["#4a2a18","#1a0e08"],build(i,t,e){i.background=new Bt(1182728);let o=$s("pubfloor",512,512,(I,z,L)=>{for(let B=0;B<8;B++)I.fillStyle=["#5a3a22","#4e321c","#623f25","#553620"][B%4],I.fillRect(0,B*64,z,64),I.fillStyle="rgba(0,0,0,0.55)",I.fillRect(0,B*64,z,3),I.fillRect(B*173%z,B*64,3,64);for(let B=0;B<900;B++)I.globalAlpha=.08,I.fillStyle=Math.random()<.5?"#000":"#a07850",I.fillRect(It(0,z),It(0,L),It(10,60),1.5);I.globalAlpha=1},[3,6]),c=new Pt(new Sn(6.4,6- -3.6),new ce({map:o,roughness:.55}));c.rotation.x=-ke,c.position.z=(-3.6+6)/2,c.receiveShadow=!0,i.add(c);let l=$s("pubpaper",256,256,(I,z)=>{I.fillStyle="#1d3a2c",I.fillRect(0,0,z,z),I.strokeStyle="rgba(200,170,90,0.25)",I.lineWidth=2;for(let L=0;L<4;L++)for(let B=0;B<4;B++)I.beginPath(),I.ellipse(L*64+32,B*64+32,14,24,0,0,Io),I.stroke(),I.beginPath(),I.moveTo(L*64+32,B*64+4),I.lineTo(L*64+32,B*64+60),I.stroke();vh(I,z,z,2e3,.15,["#000","#3a5a4a"])},[6,2]),h=$s("pubpanel",256,128,(I,z,L)=>{I.fillStyle="#3a2214",I.fillRect(0,0,z,L);for(let B=0;B<4;B++)I.strokeStyle="#26150c",I.lineWidth=6,I.strokeRect(B*64+8,14,48,L-28),I.strokeStyle="rgba(255,200,140,0.12)",I.lineWidth=2,I.strokeRect(B*64+11,17,42,L-34)},[4,1]),u=new ce({map:l,roughness:.9}),d=new ce({map:h,roughness:.6}),f=(I,z,L,B)=>{let W=new Gt;return W.position.set(z,0,L),W.rotation.y=B,i.add(W),Yi(W,d,I,1.1,0,.55,0).receiveShadow=!0,Yi(W,u,I,3-1.1,0,1.1+(3-1.1)/2,0).receiveShadow=!0,At(W,Kt(2758412),I,.06,.05,0,1.12,.02),W};f(6.4,0,-3.6,0),f(6- -3.6,-6.4/2,(-3.6+6)/2,ke),f(6- -3.6,6.4/2,(-3.6+6)/2,-ke),f(6.4,0,6,Ln),Yi(i,tt(1708556,{r:1}),6.4,6- -3.6,0,3,(-3.6+6)/2,ke,0,0);for(let I=-3.6+.8;I<6;I+=1.6)At(i,Kt(2759184),6.4,.18,.16,0,3-.09,I);let g=new Gt;g.position.set(0,1.73,-3.6+.03),i.add(g);let x=Kt(2759182);At(g,x,1.15,1.15,.05,0,0,.025);for(let I of[-1,1]){let z=new Gt;z.position.set(I*.575,0,.06),z.rotation.y=I*-2.2,g.add(z),At(z,x,.58,1.15,.04,I*.29,0,0);let L=$s("chalk"+I,256,512,(B,W,V)=>{B.fillStyle="#1c2420",B.fillRect(0,0,W,V),B.fillStyle="rgba(240,240,230,0.85)",B.font="bold 44px Georgia, serif",B.textAlign="center",B.fillText(I<0?"HOME":"AWAY",W/2,60),B.font="36px Georgia, serif";let at=501;for(let X=0;X<8&&(B.fillText(at,W/2,120+X*46),at-=40+X*37%60,!(at<0));X++);B.globalAlpha=.08;for(let X=0;X<300;X++)B.fillStyle="#fff",B.fillRect(It(0,W),It(0,V),It(2,30),It(1,4))});Yi(z,new ce({map:L,roughness:1}),.48,1.02,I*.29,0,.022,0,(I>0,0),0)}let m=new Pt(new Ps(.3,.46,48),tt(1315860,{r:.95}));m.position.z=.055,g.add(m);let p=new Pt(new Un(.46,.46,.04,48,1,!0),tt(921102,{r:.9}));p.rotation.x=ke,p.position.z=.035,g.add(p);let _=new Ys(e,g,[{type:"box",c:Ot(0,0,.03),h:Ot(.575,.575,.03),surface:"wood"},{type:"box",round:"z",c:Ot(0,0,.055),h:Ot(.46,.46,.012),surface:"sisal",test:I=>Math.hypot(I.x,I.y)>.3}]);At(i,Fe(13148224,.3),1.2,.012,.05,0,.006,-3.6+2.37*1.3);let M=new Gt;M.position.set(0,3,-3.6+.85),i.add(M),bt(M,tt(1118481),.006,.006,.6,0,-.3,0,0,0,0,4),Qe(M,tt(1980970,{r:.4,m:.5,ds:!0}),.28,.2,0,-.68,0,0,0,0,20),ze(M,tt(16773320,{e:16769184,ei:3}),.06,0,-.74,0);let v=new Ls(16769712,28,6,.75,.55,1.4);v.position.set(0,3-.72,-3.6+.85),v.target.position.set(0,1.6,-3.6),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.bias=-5e-4,i.add(v,v.target),Eo(i,0,3-.72,-3.6+.85,.12,.9,1.9,16769192,.07,-.45,0),i.add(new Qn(9071184,1708556,.55));let w=new ui(16756848,5,9,1.5);w.position.set(1.8,2.4,1.5),i.add(w);let T=new Gt;T.position.set(6.4/2-.55,0,2.2),i.add(T),At(T,Kt(4860438),.6,1.05,4,0,.525,0),At(T,Kt(3021326),.75,.06,4.1,-.05,1.08,0),At(T,Fe(13148224,.3),.04,.04,4,-.36,.2,0);for(let I=0;I<4;I++){let z=new Gt;z.position.set(-.75,0,-1.4+I*.9),T.add(z),bt(z,Fe(2763306,.4),.025,.025,.75,0,.375,0,0,0,0,6),bt(z,tt(6953498,{r:.5}),.2,.2,.08,0,.78,0,0,0,0,16)}for(let I=0;I<3;I++)bt(T,Fe(14209200,.2),.02,.025,.35,-.1,1.28,-1+I*.4,0,0,0,8),At(T,tt([1710618,13148224,9050650][I]),.05,.12,.03,-.12,1.44,-1+I*.4);for(let I=0;I<2;I++){At(i,Kt(3021326),.25,.03,3,6.4/2-.13,1.5+I*.5,2.2);for(let z=0;z<12;z++){let L=[3828266,9062938,14207120,2767466,6953514][(z+I)%5];bt(i,tt(L,{r:.1,t:.75}),.035,.04,.26,6.4/2-.13,1.645+I*.5,.9+z*.22,0,0,0,10)}}let y=new Gt;y.position.set(-6.4/2+.01,1.7,.6),y.rotation.y=ke,i.add(y),At(y,Kt(2758412),1.6,.08,.1,0,.62,0),At(y,Kt(2758412),1.6,.08,.1,0,-.62,0);for(let I of[-.78,0,.78])At(y,Kt(2758412),.07,1.3,.1,I,0,0);At(y,Kt(2758412),1.6,.05,.08,0,0,0),Yi(y,X0(1.5,1.2),1.5,1.2,0,0,.02);let b=Yi(y,tt(660516,{e:661552,ei:.6}),4,3,0,0,-1.6);b.material.fog=!1,ze(y,tt(16767120,{e:16760928,ei:3}),.08,.9,.7,-1.5),yd(t,{area:[-6.4/2-3,-6.4/2-.3,-1.6,2.8],top:4,count:500,wind:.4,ripples:0,color:8951984,opacity:.5});for(let[I,z]of[[-1.6,6961706],[3.2,2771562]]){let L=new Gt;L.position.set(-6.4/2+.03,2.1,I),L.rotation.y=ke,i.add(L),At(L,Kt(9071146),.62,.48,.04,0,0,0),Yi(L,tt(z,{r:1}),.52,.38,0,0,.025)}let D=new Gt;D.position.set(6.4/2-.05,0,-1.5),D.rotation.y=-ke,i.add(D);let C=new ce({map:Ai("bricks",6957594,9058850,2),roughness:.95});At(D,C,1.4,1.1,.5,0,.55,.1),At(D,tt(657414,{r:1}),.8,.7,.3,0,.35,.22),At(D,Kt(2758412),1.6,.08,.6,0,1.14,.12),bd(t,6.4/2-.25,-1.5,.45),Md(t,[-1,1,.9,2.6,-3.6+.1,-3.6+1.8],220);let U=0;return{floor:0,ground:"floor",mu:.45,env:"room",exposure:1.05,focus:Ot(0,1.73,-3.6+.09),halfW:.36,dists:[2.6,3.1,4.5],label:["Close","Oche","Far"],slots:[{make:()=>Q0(e),pos:Ot(0,1.73,-3.6+.105)}],props:[_],ambient:[{name:"Rain",vol:.45,lowpass:900},{name:"Fire",vol:.18}],update(I,z){U-=I,v.intensity=28*(U>0?.55+Math.random()*.3:1)*(.97+Math.sin(z*50)*.01),U<-It(4,12)&&(U=It(.05,.18))}}}},{id:"meadow",name:"Archery Meadow",emoji:"\u{1F3F9}",blurb:"Long grass, butterflies, a straw boss",card:["#5ab04a","#2a6a3a"],build(i,t,e){let n=Ot(.5,.75,.3);Zr(i,4886752,13625589,n,16773832),i.fog=new ci(13623528,40,200),i.add(new Qn(12574975,5925424,1.1)),$r(i,n,16773328,2.6,-8,12),Jr(i,Ai("grass",5933620,8038472,80));let s=(l,h)=>Math.abs(l)<.6&&h<1&&h>-10;qs(t,{area:[-12,12,-30,4],count:26e3,h:[.25,.6],skip:s,dense:1.3,clump:12}),qs(t,{area:[-.65,.65,-10,1],count:1800,h:[.06,.13],colors:[8038474,9091162]}),O0(t,{area:[-10,10,-24,2],count:260,skip:s,colors:[16777215,16767050,13134552,16738922]});for(let[l,h,u]of[[-7,-14,1.5],[-9,-6,1.3],[8,-12,1.6],[10,-4,1.2],[-4,-22,1.8],[5,-24,1.7],[-12,-18,1.4],[13,-18,1.5]])Ws(i,l,h,u);sh(i,5933632,12,70),sh(i,6986320,8,110);for(let l=0;l<10;l++)A0(i,It(-11,11),It(-26,-14),It(.8,1.4),[4160050,4885050][l%2]);C0(i,-12,12,-20,1,10517074,!1),qr(i,-2.2,-12.6,.3),qr(i,2.4,-12.8,-.2),qr(i,2.2,-12.4,.1);let r=new Gt;r.position.set(0,0,-11),i.add(r);let a=Kt(9071170);for(let l of[-1,1])At(r,a,.08,2,.08,l*.55,.95,.05,-.2,0,l*.12);At(r,a,.08,2.1,.08,0,.95,-.55,.45,0,0),At(r,a,1.3,.08,.1,0,.62,.15);let o=new Ys(e,r,[{type:"box",c:Ot(-.55,.95,.05),h:Ot(.04,1,.04),surface:"wood"},{type:"box",c:Ot(.55,.95,.05),h:Ot(.04,1,.04),surface:"wood"},{type:"box",c:Ot(0,.62,.15),h:Ot(.65,.04,.05),surface:"wood"}]);At(i,Kt(9071170),1.2,.06,.35,-1.6,.45,-.5);for(let l of[-2.1,-1.1])At(i,Kt(8018482),.06,.45,.3,l,.22,-.5);H0(t,{area:[-6,6,-14,-1],count:7}),So(t,{x:0,z:-40,y:22,radius:25,count:5,color:2763312,scale:.7}),bo(t,10,32),k0(t,{box:[-10,10,2,5,-20,0],count:50,sources:[Ot(-7,3.4,-14),Ot(-9,3,-6),Ot(8,3.6,-12),Ot(10,2.8,-4)]});let c=3;return{floor:0,ground:"grass",mu:.7,env:{top:4886752,bot:13625589,sun:n,sunCol:16773832},focus:Ot(0,1.27,-11),halfW:.75,dists:[7,11,16],slots:[{make:()=>{let l=tm(e);return l.group.rotation.x=-.2,l},pos:Ot(0,1.27,-10.9)}],props:[o],ambient:[{name:"Wind2",vol:.18},{name:"Bird",vol:.3}],update(l,h){Ie.uStrength.value=.8+.25*Math.sin(h*.13)}}}},{id:"lumber",name:"Lumber Camp",emoji:"\u{1FAB5}",blurb:"Rain, pine trees and a log round",card:["#4a5a4a","#1a2420"],build(i,t,e){let n=Ot(-.3,.5,-.6);Zr(i,4871520,9082008,n,10133672),i.fog=new ci(8029320,10,55),i.add(new Qn(10529976,3814440,1.25)),$r(i,Ot(.4,.8,.4),13160664,.9,-6,10);let s=Ai("dirt",4864554,3023898,60);Jr(i,s,300,.42,{metalness:.05});for(let[f,g,x]of[[-1.4,-2.5,.7],[1.6,-4.2,.9],[-2.4,-7.5,1.1],[.4,-9.5,.8],[2.8,-1.5,.6]]){let m=new Pt(new Cn(x,28),new ce({color:1711650,roughness:.03,metalness:.2}));m.rotation.x=-ke,m.position.set(f,.004,g),m.scale.y=It(.5,.8),m.receiveShadow=!0,i.add(m)}qs(t,{area:[-14,14,-30,3],count:7e3,h:[.12,.32],colors:[4872746,5925426,3820066,6974010],skip:(f,g)=>Math.abs(f)<3&&g>-9,clump:14});for(let f=0;f<46;f++){let g=It(-Ln,0),x=It(9,30),m=Math.cos(g)*x*1.2,p=Math.sin(g)*x-3;Math.abs(m)<4&&p>-12||Ws(i,m,p,It(1.1,2),"pine")}ih(i,5924464,140,!1,12);let r=new Gt;r.position.set(0,0,-6),i.add(r);let a=Kt(6965806);for(let f of[-1,1])At(r,a,.12,1.25,.12,f*.38,.55,.15,0,0,f*.35),At(r,a,.12,1.25,.12,f*.38,.55,-.15,0,0,f*.35);At(r,a,1.1,.1,.5,0,.88,0);let o=new Ys(e,r,[{type:"box",c:Ot(0,.88,0),h:Ot(.55,.05,.25),surface:"wood"}]);bd(t,-3.4,-4.5,1);for(let f=0;f<3;f++){let g=bt(i,Kt(5914150),.18,.18,1.4,-3.4+Math.cos(f*2.1)*1.1,.18,-4.5+Math.sin(f*2.1)*1.1,0,f*2.1+ke,ke,10)}for(let f=0;f<3;f++)for(let g=0;g<4-f;g++)bt(i,Kt(6965806),.2,.2,2.6,4.2+(g-(3-f)/2)*.41,.2+f*.36,-8,ke,0,0,12);for(let f=0;f<3;f++)for(let g=0;g<4-f;g++){let x=new Pt(new Cn(.2,12),tt(13148272,{r:.9}));x.position.set(4.2+(g-(3-f)/2)*.41,.2+f*.36,-6.69),i.add(x)}bt(i,Kt(8018490),.35,.4,.6,2.8,.3,-3.2,0,0,0,14);let c=new Gt;c.position.set(2.8,.75,-3.2),c.rotation.set(.5,.4,.2),i.add(c),bt(c,Kt(9067058),.02,.025,.7,0,.2,0,0,0,0,8),At(c,Fe(8028296,.35),.03,.1,.2,0,-.12,.04);let l=new Gt;l.position.set(-5.5,0,-9),l.rotation.y=.5,i.add(l);let h=tt(6978122,{r:.95,ds:!0}),u=new Un(.01,1.3,1.6,3,1,!0),d=new Pt(u,h);return d.position.y=.8,d.rotation.y=Ln/6,d.scale.z=1.6,d.castShadow=!0,l.add(d),yd(t,{area:[-12,12,-24,4],top:11,count:1700,wind:-.6,ripples:.6,rippleX:8,rippleZ:-14}),{floor:0,ground:"mud",mu:.6,env:{top:4871520,bot:9082008,sun:n,sunCol:10133672},exposure:1.05,focus:Ot(0,1.38,-6),halfW:.55,dists:[4,6,9],slots:[{make:()=>em(e),pos:Ot(0,1.38,-6)}],props:[o],ambient:[{name:"Rain2",vol:.55},{name:"Fire",vol:.3}],update(f,g){Ie.uStrength.value=1.1+.4*Math.sin(g*.2)}}}},{id:"yard",name:"Training Yard",emoji:"\u{1F94B}",blurb:"Knock the dummies apart",card:["#c8823a","#6a3a1a"],build(i,t,e){let n=Ot(-.6,.45,.35);Zr(i,5933776,15915184,n,16767136),i.fog=new ci(15257776,35,160),i.add(new Qn(16769216,6967360,1.05)),$r(i,n,16767144,2.8,-7,10),Jr(i,Ai("grass",6982202,9085002,70));let s=Ai("dirt",11044954,9071172,6),r=new Pt(new Cn(7,48),new ce({map:s,roughness:1}));r.rotation.x=-ke,r.position.set(0,.003,-5),r.scale.set(1,1.3,1),r.receiveShadow=!0,i.add(r);let a=(u,d)=>u*u/49+(d+5)*(d+5)/82<1;qs(t,{area:[-16,16,-26,4],count:16e3,h:[.18,.45],skip:a,clump:12}),qs(t,{area:[-6.5,6.5,-13,2],count:1200,h:[.06,.16],colors:[9079370,8030778,10525274],skip:(u,d)=>!a(u,d)||Math.random()<.85,clump:6});let o=Kt(8018488);for(let u=-Ln*.95;u<-Ln*.05;u+=.05){let d=Math.cos(u)*9,f=Math.sin(u)*11-3;bt(i,o,.13,.14,2.6+It(-.2,.2),d,1.3,f,0,0,0,7),Qe(i,o,.13,.3,d,2.75,f,0,0,0,7)}let c=(u,d)=>xs(128,96,(f,g,x)=>{f.fillStyle=u,f.fillRect(0,0,g,x),f.fillStyle=d,f.fillRect(0,x*.38,g,x*.24),f.beginPath(),f.arc(g*.35,x/2,x*.22,0,Io),f.fill()});for(let[u,d,f,g]of[[-4.5,-12,"#c82a2a","#f2d84a"],[4.5,-12,"#2a4ac8","#ffffff"],[-7.5,-7,"#2a8a3a","#f2f2f2"]])bt(i,Kt(5913122),.04,.05,5,u,2.5,d,0,0,0,8),ze(i,Fe(14200896,.3),.07,u,5.05,d),G0(t,i,u,4.55,d,1.5,.95,c(f,g),.2);let l=new Gt;l.position.set(4.2,0,-3.5),l.rotation.y=-.6,i.add(l),At(l,Kt(6965802),1.6,.08,.1,0,1.4,0),At(l,Kt(6965802),1.6,.08,.1,0,.3,0);for(let u of[-.75,.75])At(l,Kt(6965802),.08,1.6,.1,u,.8,0);for(let u=0;u<5;u++)bt(l,Kt(10123850),.018,.018,1.9,-.6+u*.3,.95,.06,.1,0,0,6),Qe(l,Fe(12106944,.3),.035,.16,-.6+u*.3+.01,1.95,.16,.1,0,0,6);pd(i,-4.3,-3.2),pd(i,-4.9,-3.9,8014370),qr(i,4.8,-9,.4),qr(i,-5.2,-10,-.3);for(let[u,d,f]of[[-10,-16,1.6],[11,-15,1.7],[-13,-6,1.4],[14,-5,1.5]])Ws(i,u,d,f);sh(i,8030800,10,80),So(t,{x:0,z:-40,y:20,radius:25,count:4,scale:.6}),bo(t,8,34,16773344);let h=0;return{floor:0,ground:"dirt",mu:.65,env:{top:5933776,bot:15915184,sun:n,sunCol:16767136},focus:Ot(0,1.15,-7.3),halfW:2.3,dists:[4.5,7,10],slots:[{make:()=>new Yr(e),pos:Ot(-1.75,0,-6.6),rot:.15},{make:()=>new Yr(e),pos:Ot(0,0,-8),rot:0},{make:()=>new Yr(e),pos:Ot(1.75,0,-6.6),rot:-.15}],props:[],ambient:[{name:"Wind2",vol:.25},{name:"Bird",vol:.12}],update(u,d){Ie.uStrength.value=.9+.5*Math.max(0,Math.sin(d*.21)),(h-=u)<0&&(h=It(.08,.2),Math.sin(d*.21)>.4&&t.puffs.emit(Ot(It(-6,-2),.05,It(-11,-2)),1,{color:[13150328,12097640],size:[.4,.8],dir:Ot(1,.15,0),spread:.2,speed:[1.5,3],drag:.3,life:[1.5,2.5],alpha:.22,grow:2}))}}}},{id:"ice",name:"Frozen Lake",emoji:"\u{1F9CA}",blurb:"Shatter ice blocks in the snow",card:["#8ac8e8","#2a4a6a"],build(i,t,e){let n=Ot(.4,.35,-.6);Zr(i,9087176,14477552,n,15791359),i.fog=new ci(13688038,18,110),i.add(new Qn(14477567,9083562,1.3)),$r(i,Ot(.5,.8,.3),15791359,1.6,-8,10);let s=$s("lakeice",512,512,(d,f,g)=>{d.fillStyle="#6e9cba",d.fillRect(0,0,f,g);for(let x=0;x<20;x++){let m=d.createRadialGradient(It(0,f),It(0,g),0,It(0,f),It(0,g),It(60,160));m.addColorStop(0,"rgba(60,110,150,0.35)"),m.addColorStop(1,"rgba(60,110,150,0)"),d.fillStyle=m,d.fillRect(0,0,f,g)}d.strokeStyle="rgba(255,255,255,0.55)";for(let x=0;x<26;x++){d.lineWidth=It(.5,2),d.beginPath();let m=It(0,f),p=It(0,g);d.moveTo(m,p);for(let _=0;_<8;_++)m+=It(-50,50),p+=It(-50,50),d.lineTo(m,p);d.stroke()}for(let x=0;x<30;x++)d.fillStyle="rgba(255,255,255,0.5)",d.beginPath(),d.ellipse(It(0,f),It(0,g),It(10,50),It(4,14),It(0,3),0,Io),d.fill()},[14,14]);Jr(i,s,300,.12,{metalness:.05,envMapIntensity:1.2});let r=tt(16054527,{r:.9});for(let d=0;d<40;d++){let f=It(-Ln,0),g=It(14,26),x=ze(i,r,It(2,5),Math.cos(f)*g*1.3,-It(.8,1.6),Math.sin(f)*g-4,1.5,.5,1,10);x.castShadow=!1}for(let d=0;d<18;d++){let f=new Pt(new Cn(It(.4,1.4),16),tt(16054527,{r:.95,t:.85}));f.rotation.x=-ke,f.position.set(It(-8,8),.003,It(-14,2)),f.scale.y=It(.3,.6),i.add(f)}for(let d=0;d<40;d++){let f=It(-Ln,0),g=It(15,32),x=Math.cos(f)*g*1.3,m=Math.sin(f)*g-4;Ws(i,x,m,It(1.2,2.2),"snowpine")}ih(i,9085112,150,!0,14);let a=new Gt;a.position.set(-5.5,0,-10),a.rotation.y=.4,i.add(a),At(a,Kt(9058858),1.6,1.6,1.6,0,.8,0);let o=At(a,tt(16054527,{r:.9}),1.9,.18,1.9,0,1.7,0);At(a,tt(3811866),.5,.9,.05,.3,.45,.81);let c=new Pt(new Cn(.3,20),tt(662058,{r:.05}));c.rotation.x=-ke,c.position.set(3.4,.004,-4.6),i.add(c),z0(t,[-12,12,0,9,-22,3],1800,1.2);let l=0,h=d=>()=>new mh(e,d),u=.5;return{floor:0,ground:"icefloor",mu:.05,env:{top:9087176,bot:14477552,sun:n,sunCol:15791359},exposure:.95,focus:Ot(0,.75,-8),halfW:2.3,dists:[5,8,11],slots:[{make:h([[-u,0,0,u,u,u],[0,0,0,u,u,u],[u,0,0,u,u,u],[-u/2,u,0,u,u,u],[u/2,u,0,u,u,u],[0,2*u,0,u,u,u]]),pos:Ot(0,0,-8)},{make:h([[0,0,0,.45,.6,.45],[0,.6,0,.4,.4,.4]]),pos:Ot(-2.3,0,-6.8),rot:.3},{make:h([[0,0,0,.7,.35,.5],[0,.35,0,.35,.35,.35]]),pos:Ot(2.3,0,-9.2),rot:-.25}],props:[],ambient:[{name:"Wind2",vol:.55}],update(d,f){Ie.uStrength.value=1.3+.8*Math.max(0,Math.sin(f*.11+1)),(l-=d)<0&&(l=.06,Math.sin(f*.11+1)>.3&&t.puffs.emit(Ot(It(-10,-4),.05,It(-14,1)),1,{color:[16777215,15660287],size:[.3,.7],dir:Ot(1,.05,0),spread:.15,speed:[2.5,4.5],drag:.2,life:[2,3],alpha:.35,grow:1.5}))}}}},{id:"temple",name:"Temple Gong",emoji:"\u{1F514}",blurb:"Blossom, lanterns and a huge bronze gong",card:["#e87a5a","#6a2a4a"],build(i,t,e){let n=Ot(-.5,.18,-.8);Zr(i,4872858,16758912,n,16754784),i.fog=new ci(15247504,22,120),i.add(new Qn(16763056,5914704,1.15)),$r(i,Ot(-.6,.55,-.4),16756864,2.4,-8,10);let s=$s("stonetiles",512,512,(d,f,g)=>{d.fillStyle="#7a746c",d.fillRect(0,0,f,g);for(let x=0;x<4;x++)for(let m=0;m<4;m++){let p=x%2?64:0;d.fillStyle=`rgb(${120+It(-18,18)},${114+It(-18,18)},${106+It(-18,18)})`,d.fillRect(m*128+p+3,x*128+3,122,122),d.fillRect(m*128+p+3-512,x*128+3,122,122)}vh(d,f,g,9e3,.2,["#000","#fff","#5a6a4a"])},[40,40]);Jr(i,s,160,.8),qs(t,{area:[-16,16,-28,4],count:6e3,h:[.08,.2],skip:(d,f)=>Math.abs(d)<7&&f>-18,clump:8,colors:[5929530,6982202]});let r=new Gt;r.position.set(0,0,-8),i.add(r);let a=tt(12068394,{r:.45}),o=tt(1709076,{r:.6}),c=Fe(14198848,.3);for(let d of[-1,1])bt(r,a,.11,.13,3.4,d*1.25,1.7,0,0,0,0,12),bt(r,o,.2,.22,.25,d*1.25,.12,0,0,0,0,12),Pn(r,c,.12,.02,d*1.25,3,0,ke,0,0);At(r,a,3.1,.2,.2,0,3.12,0),At(r,o,3.6,.14,.42,0,3.4,0),At(r,a,2.6,.1,.12,0,.55,0);let l=new Pt(new Un(.01,.3,3.8,4,1),o);l.rotation.set(0,Ln/4,ke),l.scale.set(1,1,.4),l.position.y=3.55,r.add(l);let h=new Ys(e,r,[{type:"box",round:"y",c:Ot(-1.25,1.7,0),h:Ot(.12,1.7,.12),surface:"wood"},{type:"box",round:"y",c:Ot(1.25,1.7,0),h:Ot(.12,1.7,.12),surface:"wood"},{type:"box",c:Ot(0,3.12,0),h:Ot(1.55,.1,.1),surface:"wood"}]);bt(i,Kt(5913122),.05,.05,1,1.8,.5,-7.6,0,0,.15,8),ze(i,tt(15259832,{r:.9}),.13,1.88,1.02,-7.6);let u=[[-4.2,-9,1.7],[4.5,-10,1.8],[-6.5,-4,1.5],[6.8,-5,1.4],[-3,-16,2],[3.5,-17,2.1]];for(let[d,f,g]of u)Ws(i,d,f,g,"blossom");Sd(t,{box:[-9,9,1,5,-20,2],count:260,sources:u.map(([d,f,g])=>Ot(d,3.2*g,f))});for(let[d,f]of[[-2.4,-6],[2.4,-6],[-2.4,-11],[2.4,-11]]){let g=tt(9078400,{r:.95});At(i,g,.5,.15,.5,d,.075,f),bt(i,g,.09,.11,.7,d,.5,f,0,0,0,8),At(i,g,.4,.08,.4,d,.88,f),At(i,tt(16767120,{e:16756816,ei:1.6}),.26,.26,.26,d,1.05,f),Qe(i,g,.38,.28,d,1.32,f,0,Ln/4,0,4);let x=new ui(16752720,1.6,4,1.6);x.position.set(d,1.05,f),i.add(x)}for(let[d,f]of[[-4.5,2.9],[-3.2,2.7],[3.2,2.7],[4.5,2.9]]){let g=new Gt;g.position.set(d,f+.6,-6.6),i.add(g),bt(g,tt(2236962),.005,.005,.5,0,-.25,0,0,0,0,4);let x=ze(g,tt(16734778,{e:16728096,ei:1.1,r:.8}),.2,0,-.75,0,1,1.3,1,14);x.castShadow=!1,bt(g,tt(1710618),.08,.08,.05,0,-.48,0,0,0,0,10),bt(g,tt(1710618),.08,.08,.05,0,-1.02,0,0,0,0,10),W0(t,g,.12,1.5)}bt(i,tt(2761760),.008,.008,9.2,0,3.55,-6.6,0,0,ke,4),md(i,-22),md(i,-30);for(let d=0;d<5;d++)At(i,tt(9077880,{r:.95}),8-d*.4,.18,.5,0,.09+d*.18,-19-d*.5);return ih(i,6969978,130,!0,12),bo(t,9,30,16763056),So(t,{x:0,z:-50,y:25,radius:30,count:5,scale:.6}),{floor:0,ground:"stone",mu:.45,env:{top:4872858,bot:16758912,sun:n,sunCol:16754784},focus:Ot(0,1.75,-8),halfW:1,dists:[5,8,11],slots:[{make:()=>new gh(e),pos:Ot(0,3,-8)}],props:[h],ambient:[{name:"Wind2",vol:.22},{name:"Bird",vol:.1}],update(d,f){Ie.uStrength.value=.9+.4*Math.sin(f*.17)}}}},{id:"desert",name:"Desert Range",emoji:"\u{1F335}",blurb:"Steel poppers that ping and fall",card:["#e8a85a","#8a4a2a"],build(i,t,e){let n=Ot(.3,.8,-.4);Zr(i,3832536,16309424,n,16773312),i.fog=new ci(15782056,40,220),i.add(new Qn(13624575,13144160,1.05)),$r(i,Ot(.4,.9,.3),16773328,3,-9,11);let s=Ai("sand",14200954,13146722,50),r=new Sn(300,300,120,120),a=r.attributes.position;for(let p=0;p<a.count;p++){let _=a.getX(p),M=a.getY(p),v=Math.hypot(_,M+8);a.setZ(p,Math.max(0,v-22)*.04*(Math.sin(_*.08)*.6+Math.sin(M*.11+_*.03)*.8+1))}r.computeVertexNormals();let o=new Pt(r,new ce({map:s,roughness:1}));o.rotation.x=-ke,o.receiveShadow=!0,i.add(o);let c=tt(12084282,{r:1,flat:!0}),l=tt(10111530,{r:1,flat:!0});for(let[p,_,M,v]of[[-60,-120,40,28],[20,-150,60,36],[80,-110,30,22],[-110,-90,30,18]])bt(i,c,M*.45,M*.55,v,p,v/2,_,0,It(0,3),0,7),bt(i,l,M*.56,M*.75,v*.25,p,v*.12,_,0,It(0,3),0,7);for(let[p,_,M]of[[-6,-14,1.3],[7,-12,1.1],[-9,-5,.9],[10,-20,1.5],[-12,-22,1.4],[5,-3,.7]])Ws(i,p,_,M,"cactus");for(let p=0;p<14;p++){let _=It(3,14)*(p%2?1:-1);R0(i,_,It(-30,-3),It(.3,.9),11040842)}for(let p=0;p<18;p++){let _=new Gt;_.position.set(It(-14,14),0,It(-28,2)),i.add(_);for(let M=0;M<6;M++)Qe(_,tt(10127946,{r:1,wind:4}),.02,It(.2,.45),It(-.1,.1),.12,It(-.1,.1),It(-.5,.5),0,It(-.5,.5),4)}let h=tt(12098152,{r:1});for(let p=0;p<3;p++)for(let _=-9;_<=9;_++){let M=ze(i,h,.3,_*.52+p%2*.26,.17+p*.26,-11.5+p*.05,1,.45,.75,8);M.rotation.y=It(-.1,.1)}let u=new Gt;u.position.set(-3.6,0,-2.5),u.rotation.y=.5,i.add(u);for(let p of[-.4,.4])bt(u,Kt(9071170),.04,.04,1.6,p,.8,0,0,0,0,6);let d=xs(256,128,(p,_,M)=>{p.fillStyle="#d8b880",p.fillRect(0,0,_,M),p.fillStyle="#5a2a1a",p.font="bold 40px Georgia, serif",p.textAlign="center",p.fillText("RANGE",_/2,52),p.font="24px Georgia, serif",p.fillText("steel only",_/2,92),vh(p,_,M,900,.25,["#000","#fff"])});At(u,new ce({map:d,roughness:1}),1,.5,.04,0,1.35,0);for(let p of[-5,-7,-9,-11])bt(i,Kt(14209216),.025,.025,.5,3.6,.25,p,0,0,0,6),At(i,tt(14165551),.06,.08,.055,3.6,.46,p);V0(t,{count:3,x0:-16,x1:16,z0:-14,z1:-2}),So(t,{x:0,z:-30,y:18,radius:14,count:3,color:1709076,scale:1.3,glide:!0}),bo(t,5,40);let f=!1,g=0,x=[],m=(p,_)=>()=>{let M=new xh(e,p,_);return x.push(M),M};return{floor:0,ground:"sand",mu:.75,env:{top:3832536,bot:16309424,sun:n,sunCol:16773312},exposure:.95,focus:Ot(0,.7,-8),halfW:2,dists:[4.5,7,10],slots:[{make:m(1.25,15921126),pos:Ot(-1.9,0,-6.5)},{make:m(1,16742954),pos:Ot(-.95,0,-8)},{make:m(1.45,15921126),pos:Ot(0,0,-9.5)},{make:m(1,16742954),pos:Ot(.95,0,-8)},{make:m(1.25,15921126),pos:Ot(1.9,0,-6.5)}],props:[],ambient:[{name:"Wind2",vol:.38}],update(p,_){Ie.uStrength.value=1+.5*Math.sin(_*.15);let M=x.filter(w=>e.alive(w)),v=M.length>=5&&M.every(w=>w.state==="down"||w.state==="falling");v&&!f&&(e.score(50,Ot(0,1.4,-9),"CLEAN SWEEP!","great"),e.synth("cheer",1),e.slowmo(.4,.5),M.forEach(w=>{w.hold=!0}),g=1.6),g>0&&(g-=p)<=0&&M.forEach(w=>{w.hold=!1,w.t=3.2}),f=v}}}},{id:"circus",name:"Circus Act",emoji:"\u{1F3AA}",blurb:"Knife board. Do NOT hit the assistant",card:["#d8262f","#2a1250"],build(i,t,e){i.background=new Bt(656914),i.fog=new ci(656914,14,40);let n=$s("stripes",512,64,(x,m,p)=>{for(let _=0;_<16;_++)x.fillStyle=_%2?"#e8e0d0":"#b81e28",x.fillRect(_*32,0,32,p);vh(x,m,p,1500,.15,["#000"])},[3,1]),s=new ce({map:n,roughness:.9,side:qe}),r=new Pt(new Un(12,12,5,48,1,!0),s);r.position.set(0,2.5,-4),r.receiveShadow=!0,i.add(r);let a=new Pt(new Gi(12,7,48,1,!0),s);a.position.set(0,8.5,-4),i.add(a);for(let x of[-2.5,2.5])bt(i,tt(14200896,{m:.6,r:.4}),.1,.12,12,x,6,-9,0,0,0,10);let o=Ai("sand",13148778,11043402,20);Jr(i,o,40,1);let c=new Pt(new Cn(6.5,64),new ce({map:Ai("sand",14200954,12095584,8),roughness:1}));c.rotation.x=-ke,c.position.set(0,.003,-4.5),c.receiveShadow=!0,i.add(c);let l=new Pt(new Is(6.6,.18,10,72),tt(12066344,{r:.5}));l.rotation.x=ke,l.position.set(0,.12,-4.5),i.add(l);for(let x=0;x<36;x++){let m=x/36*Io;ze(i,tt(16767050,{e:16756736,ei:.6}),.06,Math.cos(m)*6.6,.3,-4.5+Math.sin(m)*6.6)}for(let x=0;x<4;x++)for(let m=-Ln*.95;m<-Ln*.05;m+=.16){let p=8.2+x*.8,_=Math.cos(m)*p,M=Math.sin(m)*p-4;if(!(M<-11)&&(At(i,Kt(3811904),1.3,.4+x*.45,.7,_,(.4+x*.45)/2,M,0,-m-ke,0),Math.random()<.7)){let v=rh({face:!1});v.position.set(_,.4+x*.45,M),v.rotation.y=Math.atan2(-_,-4-M),v.scale.setScalar(.95),i.add(v),e.crowd.push(v),v.userData.idle=It(0,9)}}i.add(new Qn(6970010,2759194,.55));let h=new Ls(16773848,90,18,.32,.45,1.2);h.position.set(0,9,-1),h.target.position.set(0,1.4,-5.6),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-4e-4,i.add(h,h.target);for(let[x,m]of[[-4,16738976],[4,6992127]]){let p=new Ls(m,40,20,.35,.6,1.2);p.position.set(x,8,-2),p.target.position.set(x*.2,0,-5),i.add(p,p.target)}Eo(i,0,9,-1,.15,1.9,8.4,16773848,.06,-.55,0);let u=Eo(i,-4,8,-2,.12,1.5,8.5,16738976,.05,-.38,-.4),d=Eo(i,4,8,-2,.12,1.5,8.5,6992127,.05,-.38,.4);Md(t,[-2.5,2.5,.5,6,-7,-1],320,16773328);let f=new Gt;i.add(f);for(let x=0;x<4;x++){let m=x/4*Ln+.3;for(let p=0;p<18;p++){let _=p/17,M=Math.cos(m)*(-9+18*_),v=Math.sin(m)*(-9+18*_)-4,w=7.2-Math.sin(_*Ln)*1.5;ze(f,tt([16769162,16747114,9101567,10551178][p%4],{e:[16769162,16747114,9101567,10551178][p%4],ei:2.5}),.07,M,w,v,1,1,1,6).castShadow=!1}}bt(i,tt(14165551,{r:.4}),.45,.45,.5,3.4,.25,-3,0,0,0,20),bt(i,tt(16052456,{r:.6}),.44,.44,.02,3.4,.51,-3,0,0,0,20);for(let x=0;x<8;x++){let m=x/8*Io;bt(i,Fe(14200896,.3),.008,.008,.52,3.4+Math.cos(m)*.45,.25,-3+Math.sin(m)*.45,0,0,.3*(x%2?1:-1),4)}let g=bt(i,tt(3811978,{r:.5}),.5,.6,.45,-3.6,.22,-3.2,0,0,0,20);return Pn(i,Fe(14200896,.3),.55,.03,-3.6,.45,-3.2,ke,0,0),{floor:0,ground:"sawdust",mu:.7,env:"room",exposure:1,focus:Ot(0,1.45,-5.6),halfW:1.15,dists:[3.5,5,7],slots:[{make:()=>new _h(e),pos:Ot(0,0,-5.6)}],props:[],ambient:[],update(x,m){f.rotation.y=Math.sin(m*.2)*.02,u.rotation.z=-.4+Math.sin(m*.5)*.12,d.rotation.z=.4+Math.sin(m*.45+1)*.12}}}}];var de=null,Ri=null,yh=null,Mh=!0,Cd=null,Ld=new Map,fn=i=>[0,1,2,3,4].map(t=>`${i}_00${t}`),im={whoosh:["sword1","sword2","sword3","Whoosh","Whoosh2"],chop:["chop"],woodHeavy:fn("impactWood_heavy"),woodMed:fn("impactWood_medium"),woodLight:fn("impactWood_light"),plank:fn("impactPlank_medium"),metalHeavy:[...fn("impactMetal_heavy"),"swordMetal1","swordMetal2","swordMetal3"],metalMed:fn("impactMetal_medium"),metalLight:[...fn("impactMetal_light"),...fn("impactTin_medium")],bell:fn("impactBell_heavy"),bellLong:["impactBell_heavy_000","impactBell_heavy_001"],pot:["metalPot1","metalPot2","metalPot3"],helmet:["hitHelmet1","hitHelmet2","hitHelmet3"],glassHeavy:fn("impactGlass_heavy"),glassMed:fn("impactGlass_medium"),glassLight:fn("impactGlass_light"),crack:[...fn("impactMining"),"swordStone1","swordStone2"],softHeavy:fn("impactSoft_heavy"),softLight:fn("impactSoft_medium"),cloth:["cloth1","cloth2","cloth3","cloth4","dropLeather"],punch:fn("impactPunch_heavy"),punchMed:fn("impactPunch_medium"),slice:["knifeSlice","knifeSlice2"],draw:["drawKnife1","drawKnife2","drawKnife3"],voice:["Voice1","Voice2","Voice3","Voice4","Voice5"],bird:["Bird"]},pM=["Rain","Rain2","Wind2","Fire"];function Dd(i){Mh=i,Ri&&(Ri.gain.value=i?.9:0)}var Do=null;function Sh(){if(!de)try{de=new(window.AudioContext||window.webkitAudioContext);let i=de.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=4,i.connect(de.destination),Ri=de.createGain(),Ri.gain.value=Mh?.9:0,Ri.connect(i),yh=de.createGain(),yh.gain.value=1,yh.connect(Ri);let t=de.sampleRate*2;Cd=de.createBuffer(1,t,de.sampleRate);let e=Cd.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1;mM()}catch{de=null}de&&de.state==="suspended"&&de.resume()}function mM(){if(Do)return Do;let i=new Set([...Object.values(im).flat(),...pM]);return Do=Promise.all([...i].map(t=>fetch(`sfx/${t}.mp3`).then(e=>e.arrayBuffer()).then(e=>new Promise(n=>de.decodeAudioData(e,s=>{Ld.set(t,s),n()},()=>n()))).catch(()=>{}))),Do.then(()=>{Id&&bh(Id)}),Do}var Uo={x:0,y:1.6,z:0},nm=new Map;function pn(i,t={}){if(!de||!Mh)return;let e=im[i]||[i],n=e[Math.random()*e.length|0];e.length>1&&n===nm.get(i)&&(n=e[(e.indexOf(n)+1)%e.length]),nm.set(i,n);let s=Ld.get(n);if(!s)return;let r=de.currentTime+(t.delay||0),a=de.createBufferSource();a.buffer=s,a.playbackRate.value=(t.rate||1)*(1+(Math.random()-.5)*(t.var??.1));let o=de.createGain(),c=t.vol??1,l=0;if(t.pos){let u=t.pos.x-Uo.x,d=t.pos.z-Uo.z,f=Math.hypot(u,d);c*=1/(1+Math.max(0,f-3)*.07),l=Math.max(-.8,Math.min(.8,u/Math.max(2,f)*1.5))}o.gain.value=c;let h=a;if(t.lowpass){let u=de.createBiquadFilter();u.type="lowpass",u.frequency.value=t.lowpass,h.connect(u),h=u}if(h.connect(o),de.createStereoPanner){let u=de.createStereoPanner();u.pan.value=l,o.connect(u),u.connect(Ri)}else o.connect(Ri);a.start(r)}function sm(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function No(i,t,e,n,s,r=0,a=.004){let o=de.currentTime+r,c=de.createOscillator(),l=de.createGain();c.type=i,c.frequency.setValueAtTime(t,o),e!==t&&c.frequency.exponentialRampToValueAtTime(e,o+n),sm(l,o,a,s,n),c.connect(l),l.connect(Ri),c.start(o),c.stop(o+n+a+.05)}function Kr(i,t,e,n,s,r=1,a=0,o=.003){let c=de.currentTime+a,l=de.createBufferSource(),h=de.createBiquadFilter(),u=de.createGain();l.buffer=Cd,h.type=e,h.Q.value=r,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(s,c+i),sm(u,c,o,t,i),l.connect(h),h.connect(u),u.connect(Ri),l.start(c,Math.random()),l.stop(c+i+o+.05)}function ni(i,t=1,e=1){if(!(!de||!Mh))try{if(i==="whoosh")Kr(.28,.18*t,"bandpass",300,1800+t*1500,1.4,0,.07);else if(i==="gongHum"){for(let[n,s,r]of[[92,.3,5.5],[131,.13,4.5],[187,.1,3.8],[254,.07,3],[341,.05,2.4],[469,.035,1.8],[612,.02,1.2]])No("sine",n*t,n*t*.982,r*(.6+.4*e),s*e,0,.01);Kr(.6,.1*e,"lowpass",1400,200,1)}else if(i==="ping")for(let n of[1,2.71,5.1])No("sine",1500*t*n,1490*t*n,.7/n,.08*e/n);else if(i==="cheer")for(let n=0;n<3;n++)Kr(1.1,.05*t,"bandpass",800+n*400,1300+n*300,2,n*.06,.2);else i==="gasp"?Kr(.5,.06*t,"bandpass",1200,700,3,0,.05):i==="click"?No("sine",900,600,.05,.1):i==="thwop"?(No("sine",300,120,.12,.35),Kr(.06,.2,"lowpass",800,300)):i==="snow"?Kr(.22,.35*t,"lowpass",2500,500,.7,0,.002):i==="streak"&&[784,988,1175].forEach((n,s)=>No("triangle",n*t,n*t,.12,.05,s*.05))}catch{}}var Pd=[],Id=null;function bh(i){if(Eh(),Id=i,!!de)for(let t of i){let e=Ld.get(t.name);if(!e)continue;let n=de.createBufferSource();n.buffer=e,n.loop=!0,n.playbackRate.value=t.rate||1;let s=de.createGain();s.gain.setValueAtTime(1e-4,de.currentTime),s.gain.exponentialRampToValueAtTime(t.vol,de.currentTime+1.5);let r=n;if(t.lowpass){let a=de.createBiquadFilter();a.type="lowpass",a.frequency.value=t.lowpass,n.connect(a),r=a}r.connect(s),s.connect(yh),n.start(0,Math.random()*e.duration),Pd.push({s:n,g:s})}}function Eh(){if(de)for(let i of Pd)try{i.g.gain.setTargetAtTime(1e-4,de.currentTime,.3),i.s.stop(de.currentTime+1.5)}catch{}Pd=[]}function rm(i){Uo.x=i.x,Uo.y=i.y,Uo.z=i.z}var tn=i=>document.querySelector(i),ia=Math.PI,Wd=ia/2,mn=(i,t,e)=>Math.max(t,Math.min(e,i)),Xd=(i,t,e)=>i+(t-i)*e,Oe=(i,t)=>i+Math.random()*(t-i),Nd=()=>(Math.random()+Math.random()+Math.random()-1.5)/.75,ye=(i=0,t=0,e=0)=>new R(i,t,e),xm="throwdown-save-v2",sa=null;try{localStorage.setItem("__t","1"),localStorage.removeItem("__t"),sa=localStorage}catch{sa=null}var am=()=>({item:"chefknife",map:0,best:{},hi:{},dist:{},settings:{sound:!0,vibe:!0,guide:!0,quality:"high"},seenHint:!1}),se=(()=>{try{let i=sa&&JSON.parse(sa.getItem(xm));if(i){let t=am();return{...t,...i,settings:{...t.settings,...i.settings||{}}}}}catch{}return am()})();Gs[se.item]||(se.item="chefknife");var Ki=()=>{try{sa&&sa.setItem(xm,JSON.stringify(se))}catch{}};Dd(se.settings.sound);var na=i=>{if(se.settings.vibe&&navigator.vibrate)try{navigator.vibrate(i)}catch{}},ra=tn("#c"),ii=new go({canvas:ra,antialias:!0,powerPreference:"high-performance"});ii.outputColorSpace=rn;ii.toneMapping=zr;ii.shadowMap.enabled=!0;ii.shadowMap.type=Ns;var We=new an(50,1,.03,900),_m=new ks(ii),xM=_m.fromScene(new _o,.04).texture,Ud=new Map,P={mode:"menu",scene:null,fx:null,map:null,mapIndex:-1,info:null,targets:[],props:[],projs:[],stuck:[],time:0,score:0,streak:0,held:null,heldTimer:0,origin:ye(),focus:ye(),baseYaw:0,playerZ:0,distIdx:1,stop:0,slowT:0,slowScale:1,trauma:0,camQ:new Je,camPos:ye(),crowd:[],cheer:0,sinking:[],throwId:0,throws:new Map,menuT:0,cur:null};function qd(){let i=se.settings.quality==="high";ii.setPixelRatio(Math.min(window.devicePixelRatio||1,i?2:1.25)),ii.shadowMap.enabled=i,ii.shadowMap.needsUpdate=!0,vm()}function vm(){let i=window.innerWidth,t=window.innerHeight;ii.setSize(i,t,!1),We.aspect=i/t,P.info?Sm():We.updateProjectionMatrix()}window.addEventListener("resize",()=>vm());var Ks={get fx(){return P.fx},get scene(){return P.scene},get crowd(){return P.crowd},score(i,t,e,n){P.cur&&i>0&&(P.cur.scored=!0),P.score=Math.max(0,P.score+i),(i||e)&&Qs(t,(i>0?"+"+i:i<0?""+i:"")+(e?(i?"  ":"")+e:""),n);let s=tn("#hscore");s.textContent=P.score,i>0&&(s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump")),P.map&&P.score>(se.hi[P.map.id]||0)&&(se.hi[P.map.id]=P.score),n==="great"&&(P.cheer=1.4)},snd:(i,t)=>pn(i,t),synth:(i,t,e)=>ni(i,t,e),shake(i){P.trauma=Math.min(1,P.trauma+i)},hitstop(i){P.stop=Math.max(P.stop,i)},slowmo(i,t){P.slowScale=Math.min(P.slowScale,i),P.slowT=Math.max(P.slowT,t)},vibe:na,say:(...i)=>SM(...i),impact:(...i)=>Bo(...i),land:(...i)=>vM(...i),burst:(...i)=>yM(...i),release:i=>MM(i),streakBreak:()=>Lm(),alive:i=>P.targets.includes(i)},_M=[14200954,13146722,11041354,15255696,9068600],Hd={wood:{chips:{colors:_M,shape:[.16,.16,1],size:[.02,.055],spin:25},puff:[13150328,12097640],decal:"chip"},plank:{chips:{colors:[12095578,2771640,14200954,16767050,15255696],shape:[.18,.18,1],size:[.02,.05],spin:25},puff:[13150328],decal:"chip"},sisal:{chips:{colors:[14205072,12099696,1710618,13116970,1542716],shape:[.12,.12,1],size:[.01,.03]},puff:[13154448,11049072],decal:"hole"},straw:{chips:{colors:[15782e3,14200912,13148224,16773280],shape:[.06,.06,1],size:[.05,.1],flutter:4,drag:2.2,g:.6},puff:[14205056,13152368],decal:"straw"},sack:{chips:{colors:[15782e3,14200912,12096858,16773280],shape:[.06,.06,1],size:[.05,.1],flutter:4,drag:2.2,g:.6},puff:[13150320,14205056],decal:"straw"},ice:{shards:!0,puff:[16777215,15267071],decal:"frost"},metal:{sparks:!0,decal:"dent"},paint:{sparks:!0,decal:"paint"}},Ah=i=>i.mat==="steel";function Bo(i,t,e,n){let s=t.it,r=mn(t.pw/9,.2,1.3),a=mn(.35+r*.6,.3,1.1),o=e.point,c=Ah(s),l=s.kind==="heavy"||s.wt>=4,h=(x,m={})=>pn(x,{pos:o,...m});if(s.kind==="snow"){ni("snow",r),h("softLight",{vol:.5,rate:1.3});return}if(s.kind==="suction"&&n==="stick"){ni("thwop"),h("softLight",{vol:.3,rate:1.6});return}switch(i){case"wood":case"plank":n==="stick"?l&&s.kind!=="point"?(h("chop",{vol:a}),h("woodHeavy",{vol:a*.8,rate:.95})):s.kind==="point"?h(s.wt>=4?"woodHeavy":"woodLight",{vol:a,rate:s.wt>=4?1.1:1.35}):h("woodMed",{vol:a,rate:1.12}):n==="break"?(h("woodHeavy",{vol:1}),h("plank",{vol:.8,delay:.03}),l&&h("chop",{vol:.7})):(h(c?"woodMed":"plank",{vol:a*.8,rate:1.2}),c&&h("metalLight",{vol:.22,rate:1.4}));break;case"sisal":n==="stick"?s.id==="dart"?(h("woodLight",{vol:.5,rate:1.8}),h("softLight",{vol:.45,rate:1.5})):(h("softHeavy",{vol:a,rate:1.1}),h("woodLight",{vol:.45,rate:1.4})):n==="break"?(h("softHeavy",{vol:1,rate:.9}),h("cloth",{vol:.7}),h("woodMed",{vol:.5,rate:1.2})):(h("softLight",{vol:.6,rate:1.3}),c&&h("metalLight",{vol:.35,rate:1.7}));break;case"straw":case"sack":n==="break"?(h("softHeavy",{vol:1,rate:.8}),h("cloth",{vol:.8})):(h(n==="stick"||l?"softHeavy":"softLight",{vol:a,rate:1.05}),h("cloth",{vol:.45}),l&&i==="sack"&&h("punchMed",{vol:.35,rate:.8}));break;case"ice":n==="stick"?(h("glassMed",{vol:a}),h("crack",{vol:.5,rate:1.1})):(h("glassLight",{vol:a,rate:c?1.15:.9}),c&&h("metalLight",{vol:.25,rate:1.5}),l&&h("crack",{vol:.5}));break;case"metal":case"paint":h(c?"metalMed":"woodLight",{vol:a,rate:1.2});break;case"stuck":c?(h("swordMetal1",{vol:.7,rate:Oe(1.1,1.3)}),h("metalLight",{vol:.4,rate:1.4})):h("woodLight",{vol:.6,rate:1.4});break}let u=Hd[i];if(!u)return;let d=Math.round((n==="break"?14:5)+t.pw*(l?1.8:1.1)),f=e.normal.clone().multiplyScalar(.8).addScaledVector(t.dir,-.3).normalize();u.chips&&P.fx.chips.emit(o,f,d,{...u.chips,speed:[1.2,3+t.pw*.35],spread:.75}),u.shards&&P.fx.shards.emit(o,f,d,{colors:[15268095,16777215,13167871],size:[.006,.022],speed:[1.2,4],bounce:.3,fric:.95}),u.puff&&P.fx.puffs.emit(o,3+Math.round(t.pw*.5),{color:u.puff,size:[.06,.16],speed:[.3,1.2],dir:f,spread:.6,life:[.5,1.2],alpha:.45,grow:2.2}),u.sparks&&c&&P.fx.sparks.emit(o,f,Math.round(6+t.pw*2));let g=e.c&&e.c.obj;g&&!g.userData.dead&&n!=="break"&&(n==="bounce"&&u.decal?P.fx.decal(g,o,e.normal,u.decal,.03+t.pw*.004):n==="stick"&&(i==="wood"||i==="plank")&&P.fx.decal(g,o,e.normal,"chip",.03+t.pw*.005))}function vM(i,t,e){let n=mn(t/6,.08,.9);i==="ice"?pn("glassLight",{pos:e,vol:n,rate:Oe(1,1.35)}):i==="wood"||i==="plank"?pn(t>4?"woodMed":"woodLight",{pos:e,vol:n,rate:Oe(.95,1.2)}):i==="metal"?pn("metalLight",{pos:e,vol:n,rate:1.2}):pn("softLight",{pos:e,vol:n,rate:Oe(.8,1)}),t>2.5&&zo(e,3)}function yM(i,t,e,n=1){let s=Hd[i]||Hd.wood,r=Math.round(14*n);s.chips&&P.fx.chips.emit(t,ye(0,1,0).addScaledVector(e,.6).normalize(),r,{...s.chips,speed:[1,3.5],spread:1,size:[s.chips.size[0]*1.2,s.chips.size[1]*1.4]}),s.puff&&P.fx.puffs.emit(t,Math.round(8*n),{color:s.puff,size:[.12,.3],speed:[.3,1.5],life:[.8,1.6],alpha:.5,grow:2.5})}function zo(i,t){let e=P.info.ground,n={grass:[9075280,8030800],mud:[5917242,4864554],dirt:[12097640,11044952],sand:[14729360,13676672],icefloor:[16777215,15267071],stone:[12103840],floor:[9075306],sawdust:[14203008,13150320]}[e]||[11575440];P.fx.puffs.emit(ye(i.x,P.info.floor+.04,i.z),t,{color:n,size:[.12,.28],speed:[.3,1.2],life:[.7,1.5],alpha:.4,grow:2})}function Fd(i,t,e,n){let s=P.info.ground,r=mn(t/14,.15,.8),a=Ah(i);if(i.kind==="snow"){ni("snow",.8);return}let o=(c,l)=>pn(c,{pos:e,...l});switch(s){case"grass":o(n?"softHeavy":"softLight",{vol:r*.8,rate:n?1.2:.75}),a&&!n&&o("metalLight",{vol:.12,rate:1.5});break;case"mud":o("softHeavy",{vol:r,rate:.7}),o("cloth",{vol:r*.5,rate:.7});break;case"dirt":case"sawdust":o("softLight",{vol:r,rate:.9});break;case"sand":o("softLight",{vol:r,rate:.8});break;case"icefloor":a?(o("metalLight",{vol:r*.7,rate:1.25}),o("glassLight",{vol:r*.5,rate:.8})):o("woodLight",{vol:r,rate:1.3});break;case"stone":a?o(t>6?"swordStone1":"metalLight",{vol:r,rate:1.2}):o("woodLight",{vol:r,rate:1.2});break;case"floor":n?o("woodLight",{vol:r,rate:1.4}):(o(a?"metalLight":"plank",{vol:r*.7,rate:1.3}),o("woodLight",{vol:r*.6}));break}}function MM(i){for(let t of P.projs)t.state==="stuck"&&t.host===i&&Yd(t,ye(Oe(-.5,.5),Oe(0,1),Oe(-.5,.5)))}function Yd(i,t){P.scene.attach(i.mesh),i.state="drop",i.pos.copy(i.mesh.getWorldPosition(ye())),i.vel.copy(t),i.tumbleAxis.set(Oe(-1,1),Oe(-1,1),Oe(-1,1)).normalize(),i.host=null,i.col=null}function SM(i,t,e="#fff",n="#e23b2f"){let s=P0(i,e,n);s.position.copy(t),P.scene.add(s),P.sinking.push({sprite:s,t:0})}function bM(i){i&&i.traverse(t=>{t.geometry&&!t.geometry.userData.cached&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let n of e)n.userData.cached||(n.map&&!n.map.userData.cached&&n.map.dispose(),n.dispose())})}function Rh(i){Eh(),P.held&&(P.held.removeFromParent(),P.held=null),bM(P.scene);let t=Lo[i],e=new zi,n=new lh(e,{quality:se.settings.quality});P.scene=e,P.fx=n,P.map=t,P.mapIndex=i,P.crowd=[],P.targets=[],P.props=[],P.projs=[],P.stuck=[],P.sinking=[],P.throws.clear(),Ie.uStrength.value=1;let s=t.build(e,n,Ks);if(P.info=s,n.floor=s.floor??0,ii.toneMappingExposure=s.exposure??1,s.env==="room")e.environment=xM,e.environmentIntensity=.35;else{if(!Ud.has(t.id)){let r=new zi;r.add(th(s.env.top,s.env.bot,s.env.sun,s.env.sunCol)),Ud.set(t.id,_m.fromScene(r,0).texture)}e.environment=Ud.get(t.id),e.environmentIntensity=.8}for(let r of s.props)ym(r,null);for(let r of s.slots)Zd(r,!1);e.add(We),TM(e),Ch(se.dist[t.id]??1),bh(s.ambient||[]),e.updateMatrixWorld(!0)}function ym(i,t){return i.group.parent||P.scene.add(i.group),i.slot=t,i.prop?P.props.push(i):P.targets.push(i),i}function Zd(i,t){let e=i.make();return e.group.position.copy(i.pos),i.rot&&(e.group.rotation.y+=i.rot),ym(e,i),e.base=i.pos.clone(),t&&(e.introT=0,Mm(e,0)),e}function Mm(i,t){let e=i.introT===0;i.introT+=t;let n=i.introT,s=i.group,r=i.base;if(i.intro==="rise"){let a=mn(n/.9,0,1),o=1+2.2*Math.pow(a-1,3)+1.2*Math.pow(a-1,2);s.position.y=r.y-2.2*(1-o),e&&(zo(r,10),pn("softHeavy",{pos:r,vol:.6,rate:.7}))}else if(i.intro==="drop")e&&(i.vy=0,s.position.y=r.y+3),i.vy-=9.8*t,s.position.y=Math.max(r.y,s.position.y+i.vy*t),s.position.y<=r.y&&i.vy<-1&&(pn("glassLight",{pos:r,vol:.6,rate:.8}),pn("crack",{pos:r,vol:.3}),zo(r,8),i.vy=-i.vy*.15);else if(i.intro==="lower"){let a=mn(n/1.6,0,1);s.position.y=r.y+2.8*Math.pow(1-a,2),Math.floor(n*8)!==Math.floor((n-t)*8)&&a<1&&pn("metalLight",{vol:.15,rate:Oe(1.4,1.8)})}else{let a=mn(n/.45,0,1),o=a===1?1:1-Math.pow(2,-10*a)*Math.cos(a*10);s.scale.setScalar(Math.max(.01,o)),e&&pn("woodLight",{vol:.4,rate:.8})}i.introT>1.8&&(i.introT=null,s.position.y=r.y,s.scale.setScalar(1))}function Ch(i){let t=P.info;i=mn(i,0,t.dists.length-1),P.distIdx=i,se.dist[P.map.id]=i,Ki(),P.playerZ=t.focus.z+t.dists[i],tn("#hdist").textContent=Math.round(t.dists[i]*10)/10+"m",Sm(),rm(ye(0,1.6,P.playerZ))}function Sm(){let i=P.info;if(!i)return;let t=i.focus,e=P.playerZ-t.z,n=Math.max(i.halfW*1.25+.25,.3+e*.07),s=Math.atan(n/e);We.fov=mn(2*Math.atan(Math.tan(s)/We.aspect)*180/ia,30,72),P.camPos.set(0,1.6,P.playerZ+.2),We.position.copy(P.camPos),We.lookAt(t.x*.5,Xd(1.6,t.y,.7)+(e>10?.25:0),t.z),We.updateProjectionMatrix(),P.camQ.copy(We.quaternion),P.origin.set(.14,1.42,P.playerZ-.15),P.baseYaw=Math.atan2(t.x-P.origin.x,-(t.z-P.origin.z)),P.focus.copy(t),vd.value=ii.getDrawingBufferSize(new nt).y/(2*Math.tan(We.fov*ia/360))}function EM(){for(let i of P.projs)i.mesh.parent&&i.mesh.removeFromParent();P.projs=[],P.stuck=[],P.throws.clear();for(let i of[...P.targets])i.collapse(),bm(i);P.targets=[];for(let i of P.info.slots)Zd(i,!0);P.score=0,P.streak=0,Ph(),js()}function bm(i){P.targets=P.targets.filter(t=>t!==i),P.sinking.push({group:i.group,t:0});for(let t of P.projs)t.state==="stuck"&&wM(t.mesh,i.group)&&(t.state="gone")}function wM(i,t){for(let e=i;e;e=e.parent)if(e===t)return!0;return!1}function js(){if(P.held&&(P.held.removeFromParent(),P.held=null),P.mode!=="play")return;let i=eh(se.item),t=Gs[se.item],e=mn(.32/i.userData.size,.35,1.2);i.scale.setScalar(e),We.add(i),P.held=i,P.heldTimer=0,i.userData.flight=t.flight,Em(0,0)}function Em(i,t){let e=P.held;if(!e)return;let n=e.userData.flight,s=mn(P.heldTimer*5,0,1);e.position.set(.11+t*.04,-.2-(1-s)*.2-i*.05,-.42-i*.02),n==="flat"?e.rotation.set(.5+i*.3,.3,.2):n==="tumble"?e.rotation.set(P.time*.6,P.time*.8,0):e.rotation.set(.25+i*.9,-.15+t*.3,-.25)}var be={active:!1,x0:0,y0:0,p:0,ang:0},Dn=null;function TM(i){Dn=new Nn(new Si(1,8,6),new ki({color:16777215,transparent:!0,opacity:.75}),48),Dn.frustumCulled=!1,Dn.count=0,i.add(Dn)}function wm(){let i=Gs[se.item],t=fd(i),e=be.p;return{yaw:P.baseYaw+be.ang*.34,pitch:Xd(-.03,.62,e*e)+.02,speed:t*(.28+.72*e),it:i}}var Tm=i=>i.flight==="flat"&&i.wt<=2?.8:1,Am=(i,t)=>ye(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),om=new me;function AM(){if(!Dn)return;if(!be.active||!se.settings.guide||be.p<.02){Dn.count=0;return}let i=wm(),t=i.it,e=P.origin.clone(),n=Am(i.yaw,i.pitch).multiplyScalar(i.speed),s=9.8*Tm(t),r=1/240,a=(P.playerZ-P.focus.z)*.6,o=Math.max(.12,a/40),c=0,l=0;for(let h=0;h<2e3&&c<48&&(n.y-=s*r,e.addScaledVector(n,r),l+=n.length()*r,!(e.y<0||P.playerZ-e.z>a));h++)if(l>=o){l=0;let u=.0042*e.distanceTo(We.position)*(1-.5*c/48);om.makeScale(u,u,u).setPosition(e),Dn.setMatrixAt(c++,om)}Dn.count=c,Dn.instanceMatrix.needsUpdate=!0}ra.addEventListener("pointerdown",i=>{if(Sh(),!(P.mode!=="play"||!P.held||P.heldTimer<.12)){be.active=!0,be.x0=i.clientX,be.y0=i.clientY,be.p=0,be.ang=0,be.id=i.pointerId;try{ra.setPointerCapture(i.pointerId)}catch{}}});ra.addEventListener("pointermove",i=>{if(!be.active||i.pointerId!==be.id)return;let t=i.clientX-be.x0,e=i.clientY-be.y0;be.p=mn(-e/(window.innerHeight*.34),0,1),be.ang=mn(Math.atan2(t,Math.max(30,-e)),-1,1),Kd()});ra.addEventListener("pointerup",i=>{!be.active||i.pointerId!==be.id||(be.active=!1,Kd(),be.p>.04?Rm():Dn&&(Dn.count=0))});ra.addEventListener("pointercancel",()=>{be.active=!1,Kd()});function Rm(){let i=wm(),t=i.it,e=t.special==="triple"?3:1,n=(10-t.acc)*.0021,s=++P.throwId;P.throws.set(s,{left:e,scored:!1});for(let r=0;r<e;r++){let a=i.yaw+(r-(e-1)/2)*.035+Nd()*n,o=i.pitch+Nd()*n*.8,c=i.speed*(1+Nd()*(10-t.acc)*.004),l=eh(t.id);P.scene.add(l);let h={it:t,mesh:l,pos:P.origin.clone().add(ye((r-(e-1)/2)*.06,0,0)),vel:Am(a,o).multiplyScalar(c),age:0,state:"fly",id:s,spin:(t.flight==="flat"?14:5)+t.spin*(t.flight==="flat"?2.4:1.25),ang:Oe(0,.5),yaw:a,restT:0,skip:new Set,tumbleAxis:ye(Oe(-1,1),Oe(-1,1),Oe(-1,1)).normalize(),lastWhoosh:0,scored:!1};l.position.copy(h.pos),Cm(h,0),P.projs.push(h)}pn("whoosh",{vol:.35+be.p*.45,rate:(t.wt>=4?.8:1.05)*(.9+be.p*.2)}),ni("whoosh",.4+be.p*.6),na(10),P.held&&(P.held.removeFromParent(),P.held=null),P.heldTimer=-.35,Dn&&(Dn.count=0),se.seenHint||(se.seenHint=!0,Ki(),tn("#hint").classList.remove("show"))}var ta=ye(),$d=ye(0,1,0),Gd=ye(0,0,-1),Pi=new Je,RM=ye(),ea=new Je,ko=new yn;function Cm(i,t){let e=i.it.flight,n=i.mesh;i.ang+=i.spin*t,e==="point"?(ta.copy(i.vel).normalize(),n.quaternion.setFromUnitVectors(Gd,ta)):e==="flip"?(ea.setFromEuler(ko.set(0,-i.yaw,0)),Pi.setFromAxisAngle(RM.set(1,0,0),-i.ang-.3),n.quaternion.copy(ea).multiply(Pi)):e==="flat"?(ea.setFromEuler(ko.set(.12,-i.yaw,.08)),Pi.setFromAxisAngle($d,i.ang),n.quaternion.copy(ea).multiply(Pi)):(Pi.setFromAxisAngle(i.tumbleAxis,i.spin*.6*t),n.quaternion.premultiply(Pi))}var Od=new me,Js=ye(),lm=ye(),Ci=ye(),Fo=ye(),cm=ye(),hm=ye(),jr=ye();function CM(i,t,e,n){let s=i.obj;Od.copy(s.matrixWorld).invert(),Js.copy(t).applyMatrix4(Od),lm.copy(e).applyMatrix4(Od);let r=n/s.matrixWorld.getMaxScaleOnAxis();Ci.subVectors(lm,Js);let a=null;if(i.type==="sphere"){let c=i.r+r;Fo.subVectors(Js,i.c);let l=Ci.dot(Ci),h=2*Fo.dot(Ci),u=Fo.dot(Fo)-c*c;if(u<0)a=0,jr.copy(Ci).normalize().negate();else{let d=h*h-4*l*u;if(d>=0&&l>1e-12){let f=(-h-Math.sqrt(d))/(2*l);f>=0&&f<=1&&(a=f,jr.copy(Js).addScaledVector(Ci,f).sub(i.c).normalize())}}}else{cm.copy(i.c).sub(i.h).subScalar(r),hm.copy(i.c).add(i.h).addScalar(r);let c=0,l=1,h=-1,u=0,d=!0;for(let f=0;f<3&&d;f++){let g=Js.getComponent(f),x=Ci.getComponent(f),m=cm.getComponent(f),p=hm.getComponent(f);if(Math.abs(x)<1e-12){(g<m||g>p)&&(d=!1);continue}let _=(m-g)/x,M=(p-g)/x,v=-1;if(_>M){let w=_;_=M,M=w,v=1}_>c&&(c=_,h=f,u=v),M<l&&(l=M),c>l&&(d=!1)}if(d){let f=Fo.copy(Js).addScaledVector(Ci,c);i.round==="z"&&Math.hypot(f.x-i.c.x,f.y-i.c.y)>i.h.x+r&&(d=!1),i.round==="y"&&Math.hypot(f.x-i.c.x,f.z-i.c.z)>i.h.x+r&&(d=!1),d&&(a=c,h<0?jr.copy(Ci).normalize().negate():(jr.set(0,0,0),jr.setComponent(h,u)))}}if(a===null)return null;let o=Js.clone().addScaledVector(Ci,a);return i.test&&!i.test(o)?null:{t:a,c:i,local:o,normal:jr.clone().transformDirection(s.matrixWorld),point:t.clone().lerp(e,a)}}function PM(i){for(let t=i;t;t=t.parent){if(t.userData.dead)return!0;if(t===P.scene)return!1}return!0}function IM(i,t,e,n){let s=null,r=a=>{if(n.has(a)||PM(a.obj))return;let o=CM(a,i,t,e);o&&(!s||o.t<s.t)&&(s=o)};for(let a of P.targets)for(let o of a.colliders)r(o);for(let a of P.props)for(let o of a.colliders)r(o);for(let a of P.stuck)a.state==="stuck"&&a.col&&r(a.col);return s}function LM(i){let t=i.vel.length(),e=fd(i.it);return i.it.pow*mn(t/(e*.7),.5,1.25)+i.it.wt*.15}var DM={point:.45,blade:.9,heavy:1.6,flat:.45,star:.7,snow:.25,suction:.15};function NM(i,t){let e=i.it,n=LM(i),s=i.vel.clone().normalize(),r=ye(0,0,-1).applyQuaternion(i.mesh.quaternion),a={it:e,pw:n,dmg:n*(DM[e.kind]??.6)*(e.id==="dart"?.7:1),dir:s,speed:i.vel.length(),align:r.dot(s),p:i};if(t.c.stuckItem){Bo("stuck",a,t,"bounce");let d=t.c.owner;Ah(e)&&d&&Ah(d.it)&&P.fx.sparks.emit(t.point,t.normal,14),d&&n>6&&Math.random()<.4?(Yd(d,s.clone().multiplyScalar(1.5).add(ye(0,1,0))),Qs(t.point,"KNOCKED OUT!","")):Qs(t.point,"CLINK!","miss"),um(i,t,.3);return}let o=t.c.target;P.lastHit=t;let c=o&&o.hit(i,t,a)||{action:"bounce"},l=t.c.surface,h=!c.quiet&&!(o&&o.selfFx)&&l!=="flesh";switch(c.action){case"stick":Im(i,t,c.attach||t.c.obj),h&&Bo(l,a,t,"stick");break;case"pass":i.skip.add(t.c),i.vel.multiplyScalar(c.slow??.6),h&&Bo(l,a,t,"bounce");break;case"splat":Pm(i,t,a);break;default:um(i,t,c.k??.3),h&&Bo(l,a,t,"bounce")}let u=mn(n/10,0,1.3);c.action==="stick"&&e.kind==="heavy"?(Ks.hitstop(.045),Ks.shake(.12+u*.1),na(28)):c.action==="stick"?(Ks.hitstop(.02),na(14),Ks.shake(.04+u*.05)):c.action==="pass"&&(Ks.hitstop(.06),Ks.shake(.2+u*.15),na([20,15,35]))}function Pm(i,t,e){let n=t.point;t.c&&t.c.obj&&t.c.obj!==P.scene&&!t.c.obj.userData.dead?P.fx.decal(t.c.obj,n,t.normal,"snow",.12+e.pw*.01):t.ground&&P.fx.decal(P.scene,n,t.normal,"snow",.2),P.fx.puffs.emit(n,16,{color:[16777215,15660287],size:[.08,.2],speed:[.5,2.2],dir:t.normal,spread:.9,life:[.5,1.2],alpha:.75,grow:1.8,g:.1}),P.fx.chips.emit(n,t.normal,16,{colors:[16777215,15791871],size:[.015,.04],speed:[1,3.2],spread:.9,bounce:.1,fric:.4}),ni("snow",mn(e.pw/6,.4,1.2)),pn("softLight",{pos:n,vol:.55,rate:1.35}),i.state="gone",i.mesh.removeFromParent(),Go(i)}function Im(i,t,e){let n=i.mesh,s=i.it,r=n.userData.tip;i.state="stuck",ta.copy(i.vel).normalize(),s.flight==="flat"?(ea.setFromEuler(ko.set(Oe(-.15,.15),-i.yaw,Oe(-.2,.2))),n.quaternion.copy(ea).multiply(Pi.setFromAxisAngle($d,i.ang))):(s.flight==="flip"&&ta.add(ye(Oe(-.25,.25),-Oe(.25,.5),0)).normalize(),n.quaternion.setFromUnitVectors(Gd,ta),n.quaternion.multiply(Pi.setFromAxisAngle(Gd,Oe(-.4,.4)+(s.flight==="flip"?Wd:0))));let a=s.kind==="suction"?.005:Math.min(.06,r*(s.kind==="point"?.3:.22));if(n.position.copy(t.point).addScaledVector(ta,-(r-a)),n.updateMatrixWorld(),e&&(e.attach(n),i.host=e),i.col={type:"sphere",c:ye(0,0,r*.45),r:Math.max(.025,s.r*.8),obj:n,stuckItem:!0,owner:i},P.stuck.push(i),P.stuck.length>30){let o=P.stuck.shift();o.state==="stuck"&&Yd(o,ye(0,0,.5))}Go(i)}function um(i,t,e=.3){if(i.state="drop",t&&t.normal){let n=i.vel.dot(t.normal);n<0&&i.vel.addScaledVector(t.normal,-2*n)}i.vel.multiplyScalar(e),i.vel.x+=Oe(-.5,.5),i.vel.y+=Oe(0,.8),t&&i.pos.copy(t.point).addScaledVector(t.normal||$d,.03),i.tumbleAxis.set(Oe(-1,1),Oe(-1,1),Oe(-1,1)).normalize(),Go(i)}function Go(i){if(i.resolved)return;i.resolved=!0;let t=P.throws.get(i.id);t&&(t.left--,i.scored&&(t.scored=!0),!(t.left>0)&&(P.throws.delete(i.id),t.scored?(P.streak++,P.streak>(se.best[P.map.id]||0)&&(se.best[P.map.id]=P.streak),P.streak%5===0&&(Qs(P.focus.clone().add(ye(0,.7,0)),P.streak+" IN A ROW!","big"),ni("streak",1+Math.min(.5,P.streak/40)),na([15,30,15])),Ki()):Lm(),Ph()))}function Lm(){P.streak>=3&&Qs(P.focus.clone().add(ye(0,.6,0)),"Streak over","miss"),P.streak=0,Ph()}var dm=ye();function UM(i,t){if(i.state==="stuck"||i.state==="gone")return;i.age+=t;let e=i.it,n=P.info.floor;if(i.state==="rest"){i.restT+=t;return}let s=Math.max(1,Math.ceil(i.vel.length()*t/.04)),r=t/s;for(let a=0;a<s;a++){if(dm.copy(i.pos),i.vel.y-=9.8*(i.state==="fly"?Tm(e):1)*r,i.vel.multiplyScalar(1-.03*r),i.pos.addScaledVector(i.vel,r),i.state==="fly"){P.cur=i;let o=IM(dm,i.pos,e.r,i.skip);if(o&&NM(i,o),P.cur=null,i.state==="stuck"||i.state==="gone")return}if(i.pos.y<n+.02&&FM(i),i.state==="rest"||i.state==="gone")break}if(i.state!=="gone"){if(i.state==="fly"&&(i.pos.z<P.focus.z-30||Math.abs(i.pos.x)>30||i.age>6)){i.state="gone",i.mesh.removeFromParent(),Go(i);return}i.state==="fly"&&e.flight==="flip"&&e.wt>=3&&i.ang-i.lastWhoosh>ia*2&&(i.lastWhoosh=i.ang,pn("whoosh",{pos:i.pos,vol:.18,rate:.75})),i.mesh.position.copy(i.pos),i.state==="fly"?Cm(i,t):i.state==="drop"&&(Pi.setFromAxisAngle(i.tumbleAxis,t*Math.min(10,i.vel.length()*3)),i.mesh.quaternion.premultiply(Pi))}}function FM(i){let t=i.it,e=P.info.floor,n=P.info.ground,s=i.vel.length();if(i.state==="fly"){if(t.kind==="snow"){i.pos.y=e+.005,P.cur=i,Pm(i,{point:i.pos.clone(),normal:ye(0,1,0),ground:!0},{pw:4}),P.cur=null,i.scored||Qs(i.pos,"Miss","miss");return}let a=["grass","mud","dirt","sand","sawdust","floor"].includes(n),o=t.kind==="point"||t.kind==="blade"||t.kind==="heavy"||t.kind==="star";if(i.scored||Qs(i.pos,"Miss","miss"),a&&o&&s>6&&(n!=="floor"||t.kind==="point")&&Math.random()<t.stick*.85){i.pos.y=e+.01,Fd(t,s,i.pos,!0),zo(i.pos,4),Im(i,{point:i.pos.clone(),normal:ye(0,1,0)},null);return}Fd(t,s,i.pos,!1),zo(i.pos,3),Go(i)}else Math.abs(i.vel.y)>1.5&&Fd(t,Math.abs(i.vel.y)*2,i.pos,!1);i.pos.y=e+.02,i.state="drop";let r=P.info.mu;i.vel.y=Math.abs(i.vel.y)*(r<.2?.15:.25),i.vel.x*=1-r*.6,i.vel.z*=1-r*.6,i.vel.length()<.5&&(i.state="rest",i.vel.set(0,0,0),OM(i))}function OM(i){let t=i.mesh;ko.setFromQuaternion(t.quaternion,"YXZ"),i.it.flight!=="tumble"&&t.rotation.set(0,ko.y,i.it.flight==="flat"?0:Wd*0),t.position.y=P.info.floor+.015,i.pos.y=t.position.y;let e=P.projs.filter(n=>n.state==="rest");if(e.length>20){let n=e[0];n.state="gone",P.sinking.push({group:n.mesh,t:0,fast:!0})}}var BM=tn("#fx"),vs=[];function Qs(i,t,e){i||(i=P.focus);let n=document.createElement("div");n.className="pop "+(e||""),n.textContent=t,BM.appendChild(n),vs.push({el:n,p:i.clone(),t:0}),vs.length>12&&vs.shift().el.remove()}var Oo=ye();function zM(i){for(let t=vs.length-1;t>=0;t--){let e=vs[t];e.t+=i,Oo.copy(e.p),Oo.y+=e.t*.4,Oo.project(We);let n=(Oo.x*.5+.5)*window.innerWidth,s=(-Oo.y*.5+.5)*window.innerHeight;e.el.style.transform=`translate(${n}px, ${s-e.t*40}px) translate(-50%,-50%) scale(${Math.min(1,e.t*6)*(1+Math.max(0,.15-e.t))})`,e.el.style.opacity=e.t>1.1?Math.max(0,1-(e.t-1.1)/.4):1,e.t>1.5&&(e.el.remove(),vs.splice(t,1))}}function Dm(){vs.forEach(i=>i.el.remove()),vs.length=0}var fm=performance.now(),Bd=0,pm=0,Vd=!1;function Nm(i){let t=i;if(P.stop>0)P.stop-=i,t=0;else if(P.slowT>0){P.slowT-=i;let n=P.slowT>.25?P.slowScale:Xd(1,P.slowScale,P.slowT/.25);t=i*n,P.slowT<=0&&(P.slowScale=1)}P.time+=t,Ie.uTime.value+=t;let e=P.info;e.update&&e.update(t,P.time);for(let n of P.targets)n.introT!=null&&Mm(n,t),n.update(t,P.time);P.scene.updateMatrixWorld();for(let n of P.projs)UM(n,t);P.projs=P.projs.filter(n=>n.state!=="gone"),P.stuck=P.stuck.filter(n=>n.state==="stuck"),P.fx.update(t,P.time);for(let n of[...P.targets])!n.slot||!n.done()||(n.respawnAt==null?n.respawnAt=P.time+1.8:P.time>n.respawnAt&&(n.collapse(),bm(n),Zd(n.slot,!0)));for(let n=P.sinking.length-1;n>=0;n--){let s=P.sinking[n];if(s.t+=i,s.sprite){s.sprite.position.y+=i*.3,s.sprite.material.opacity=Math.max(0,1-Math.max(0,s.t-.9)/.4),s.t>1.3&&(s.sprite.removeFromParent(),P.sinking.splice(n,1));continue}if(s.fast){s.group.scale.multiplyScalar(Math.max(0,1-i*4)),s.t>1&&(s.group.removeFromParent(),P.sinking.splice(n,1));continue}s.group.position.y-=i*(s.t>.4?3:.3),s.t>1.2&&(s.group.removeFromParent(),P.sinking.splice(n,1))}P.cheer=Math.max(0,P.cheer-t);for(let n of P.crowd){let s=n.userData,r=P.cheer>0;s.body.position.y=r?Math.abs(Math.sin(P.time*10+s.idle))*.1:Math.sin(P.time*2+s.idle)*.01,s.arms.forEach((a,o)=>{a.rotation.z=r?(o?-1:1)*-2.6+Math.sin(P.time*12+s.idle)*.3:(o?1:-1)*-.12})}}function Um(i){requestAnimationFrame(Um);let t=Math.min(.05,(i-fm)/1e3);if(fm=i,!!P.scene){if(Nm(t),P.mode==="play"){if(P.heldTimer<0?(P.heldTimer+=t,P.heldTimer>=0&&js()):P.held&&(P.heldTimer+=t,Em(be.active?be.p:0,be.active?be.ang:0)),AM(),P.trauma=Math.max(0,P.trauma-t*1.6),We.quaternion.copy(P.camQ),We.position.copy(P.camPos),P.trauma>0){let e=P.trauma*P.trauma*.035,n=i*.001;We.rotateX(Math.sin(n*47)*e),We.rotateY(Math.sin(n*39+1)*e),We.rotateZ(Math.sin(n*31+2)*e*.6)}!Vd&&P.time>2&&(Bd+=t,pm++,Bd>3&&(Vd=!0,pm/Bd<36&&se.settings.quality==="high"&&(se.settings.quality="low",Ki(),qd(),Rh(P.mapIndex),js())))}else{P.menuT+=t;let e=P.info.focus,n=Math.sin(P.menuT*.12)*.35,s=P.info.dists[1]+1.2;We.position.set(e.x+Math.sin(n)*s,1.8,e.z+Math.cos(n)*s),We.lookAt(e.x,e.y*.8+.2,e.z),We.fov=52,We.updateProjectionMatrix()}zM(t),ii.render(P.scene,We)}}var _s=null,Qr=null,wh=null,zd=new Map;function Fm(i){if(zd.has(i))return zd.get(i);if(!_s){let r=document.createElement("canvas");r.width=r.height=128,_s=new go({canvas:r,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),_s.setSize(128,128,!1),_s.outputColorSpace=rn,_s.toneMapping=zr,Qr=new zi;let a=new ks(_s);Qr.environment=a.fromScene(new _o,.04).texture;let o=new Ds(16777215,2);o.position.set(1,2,3),Qr.add(o,new no(16777215,.4)),wh=new an(30,1,.01,50)}let t=Gs[i],e=eh(i);t.flight==="flat"?e.rotation.set(1,0,.3):t.flight==="tumble"?e.rotation.set(.4,-.8,0):(e.rotation.set(0,-Wd,0),e.rotateOnWorldAxis(ye(0,0,1),ia/4),e.rotateOnWorldAxis(ye(1,0,0),.35)),Qr.add(e),e.updateMatrixWorld(!0);let n=new Mn().setFromObject(e).getBoundingSphere(new Kn);wh.position.copy(n.center).add(ye(0,0,n.radius/Math.sin(15*ia/180)*.95)),wh.lookAt(n.center),_s.render(Qr,wh);let s=_s.domElement.toDataURL("image/png");return Qr.remove(e),zd.set(i,s),s}var Ho=tn("#ui"),Om=tn("#hud");function Bm(i,t=""){Ho.innerHTML=`<div class="screen ${t}">${i}</div>`,Ho.classList.add("on")}function kM(){Ho.innerHTML="",Ho.classList.remove("on")}Ho.addEventListener("click",i=>{let t=i.target.closest("[data-act]");if(!t)return;Sh(),ni("click");let[e,n]=t.dataset.act.split(":");mm[e]&&mm[e](n)});var mm={map:i=>zm(+i),settings:()=>Th(),home:()=>Jd(),toggle:i=>{se.settings[i]=!se.settings[i],i==="sound"&&Dd(se.settings.sound),Ki(),Th()},quality:()=>{se.settings.quality=se.settings.quality==="high"?"low":"high",Vd=!0,Ki(),qd(),Rh(P.mapIndex),Th()},wipe:()=>{confirm("Clear your best scores and streaks?")&&(se.best={},se.hi={},Ki(),Th())}};function Jd(){P.mode="menu",Om.classList.remove("on"),Dm(),P.held&&(P.held.removeFromParent(),P.held=null),be.active=!1,Dn&&(Dn.count=0);let i=Lo.map((t,e)=>{let n=se.best[t.id],s=se.hi[t.id];return`<button class="map ${e===se.map?"last":""}" data-act="map:${e}" style="background:linear-gradient(150deg, ${t.card[0]}, ${t.card[1]})">
      <div class="em">${t.emoji}</div><div class="nm">${t.name}</div><div class="bl sys">${t.blurb}</div>${n||s?`<div class="bs">\u{1F525} ${n||0}  \xB7  \u2605 ${s||0}</div>`:""}</button>`}).join("");Bm(`<div class="title"><span>THROW</span><span>DOWN</span></div><div class="sub">Pick a place to throw</div><div class="maps">${i}</div>
    <div class="foot"><button class="mid" data-act="settings">\u2699\uFE0F Settings</button></div>`,"home")}function Th(){let i=se.settings,t=e=>`<button class="${i[e]?"on":""}" data-act="toggle:${e}">${i[e]?"On":"Off"}</button>`;Bm(`<div class="hdr"><button class="back" data-act="home">\u2039</button><h2>Settings</h2></div>
    <div class="set">\u{1F50A} Sound ${t("sound")}</div>
    <div class="set">\u{1F4F3} Vibration ${t("vibe")}</div>
    <div class="set">\u{1F3AF} Aim guide ${t("guide")}</div>
    <div class="set">\u2728 Graphics <button data-act="quality">${i.quality==="high"?"High":"Low"}</button></div>
    <div class="set">\u{1F5D1}\uFE0F Best scores <button class="danger" data-act="wipe">Clear</button></div>
    <div class="note sys">Sounds: Kenney (CC0) and Ninja Adventure (CC0). Low graphics means less grass and rain, and no shadows.</div>`,"settings")}function zm(i){i!==P.mapIndex&&Rh(i),se.map=i,Ki(),kM(),Dm(),P.mode="play",P.score=0,P.streak=0,P.trauma=0,Ch(se.dist[P.map.id]??1),Om.classList.add("on"),tn("#hname").textContent=P.map.emoji+" "+P.map.name,HM(),Ph(),js(),se.seenHint||tn("#hint").classList.add("show")}function Ph(){tn("#hscore").textContent=P.score;let i=tn("#hstreak");P.streak>=2?(i.textContent=`\u{1F525} ${P.streak} in a row`,i.classList.add("on")):i.classList.remove("on")}function Kd(){tn("#power").style.opacity=be.active?1:0,tn("#powerfill").style.height=be.p*100+"%"}function HM(){let i=tn("#bar");i.innerHTML=Xr.map(e=>`<button class="it ${e.id===se.item?"sel":""}" data-item="${e.id}"><img src="${Fm(e.id)}" alt="${e.name}"></button>`).join("");let t=i.querySelector(".sel");t&&t.scrollIntoView({inline:"center",block:"nearest"})}var gm=0;tn("#bar").addEventListener("click",i=>{let t=i.target.closest("[data-item]");if(!t||(Sh(),se.item===t.dataset.item))return;se.item=t.dataset.item,Ki(),document.querySelectorAll("#bar .it").forEach(n=>n.classList.toggle("sel",n===t)),P.heldTimer>=0&&js(),pn(Gs[se.item].mat==="steel"?"draw":"cloth",{vol:.5});let e=tn("#iname");e.textContent=Gs[se.item].name,e.classList.add("on"),clearTimeout(gm),gm=setTimeout(()=>e.classList.remove("on"),1100)});tn("#hback").addEventListener("click",()=>{ni("click"),Jd()});tn("#hreset").addEventListener("click",()=>{ni("click"),EM()});tn("#hdist").addEventListener("click",()=>{ni("click"),Ch((P.distIdx+1)%P.info.dists.length)});document.addEventListener("visibilitychange",()=>{document.hidden?Eh():P.info&&bh(P.info.ambient||[])});qd();Rh(mn(se.map,0,Lo.length-1));Jd();requestAnimationFrame(Um);var kd=0;(function i(){for(let t=0;t<3&&kd<Xr.length;t++)Fm(Xr[kd++].id);kd<Xr.length&&setTimeout(i,50)})();window.__G=P;window.__data=()=>se;window.__MAPS=Lo;window.__start=i=>zm(i);window.__item=i=>{se.item=i,js()};window.__throw=(i,t=0)=>{be.p=i,be.ang=t,Rm()};window.__step=(i=1,t=1/60)=>{for(let e=0;e<i;e++)Nm(t),P.heldTimer<0&&(P.heldTimer+=t,P.heldTimer>=0&&js())};window.__dist=i=>Ch(i);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
