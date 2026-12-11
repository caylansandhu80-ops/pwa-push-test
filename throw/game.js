(()=>{var Vd=0,Th=1,Wd=2;var bs=1,Xd=2,fr=3,ns=0,je=1,Vn=2,Es=0,pr=1,Ah=2,Rh=3,Ch=4,qd=5;var ws=100,Yd=101,$d=102,Zd=103,Jd=104,Kd=200,jd=201,Qd=202,tf=203,Ph=204,Ih=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Yo=0,$o=1,Zo=2,Qs=3,Jo=4,Ko=5,jo=6,Qo=7,Cl=0,uf=1,df=2,ci=0,Lh=1,Dh=2,Nh=3,mr=4,Uh=5,Fh=6,Oh=7;var Bh=300,Ts=301,gr=302,Pl=303,Il=304,tr=1e3,ri=1001,tl=1002,ln=1003,ff=1004;var Na=1005;var vn=1006,Ll=1007;var Di=1008;var Rn=1009,kh=1010,zh=1011,xr=1012,Dl=1013,Qn=1014,Wn=1015,ti=1016,Nl=1017,Ul=1018,As=1020,Hh=35902,Gh=35899,Vh=1021,Wh=1022,ei=1023,Ti=1026,Ni=1027,Fl=1028,Ol=1029,is=1030,Bl=1031;var kl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,zl=35840,Hl=35841,Gl=35842,Vl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,$l=37489,ka=37490,Zl=37491,Jl=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,dc=36495,fc=36283,pc=36284,za=36285,mc=36286;var Zr=2300,el=2301,Xo=2302,dh=2303,fh=2400,ph=2401,mh=2402;var pf=3200;var Ha=0,mf=1,Ui="",an="srgb",Jr="srgb-linear",Kr="linear",Ce="srgb";var qo=7680;var gf=519,xf=512,_f=513,vf=514,Xh=515,yf=516,Mf=517,qh=518,Yh=519,$h=35044,Zh=35048;var Jh="300 es",Hn=2e3,er=2001;function fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=jr("canvas");return n.style.display="block",n}var od={},nr=null;function Qr(...n){let t="THREE."+n.shift();nr?nr("log",t,...n):console.log(t,...n)}function bf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=bf(n);let t="THREE."+n.shift();if(nr)nr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=bf(n);let t="THREE."+n.shift();if(nr)nr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function qr(...n){let t=n.join(" ");t in od||(od[t]=!0,Zt(...n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wf={[Yo]:Yo,[Zo]:jo,[Jo]:Jo,[Qs]:Ko,[$o]:$o,[jo]:Zo,[Qo]:Qo,[Ko]:Qs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,ta=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function mp(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function Tf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(n,t){if(t.constructor===Float32Array)return n;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var ot=nu,En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var P=iu,Gc=new P,ld=new En,su=class su{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],E=s[4],M=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*p+o*E+l*w,r[6]=a*m+o*M+l*x,r[1]=c*v+h*y+u*R,r[4]=c*p+h*E+u*w,r[7]=c*m+h*M+u*x,r[2]=d*v+f*y+g*R,r[5]=d*p+f*E+g*w,r[8]=d*m+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var jt=su,Vc=new jt,cd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let n={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jr]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var ve=gp();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ns===void 0&&(Ns=jr("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xp=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var _p=0,Xc=new P,yn=class n extends ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=vn,a=Di,o=ei,l=Rn,c=n.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ss(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Bh;yn.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,R=(m+1)/2,w=(h+d)/4,x=(u+v)/4,b=(g+p)/4;return E>M&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var Oe=ru,il=class extends ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rl=class Rl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,yp)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Vi.crossVectors(i,Pn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Vi.crossVectors(i,Pn)),Vi.normalize(),xo.crossVectors(Pn,Vi),s[0]=Vi.x,s[4]=xo.x,s[8]=Pn.x,s[1]=Vi.y,s[5]=xo.y,s[9]=Pn.y,s[2]=Vi.z,s[6]=xo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],E=i[7],M=i[11],R=i[15],w=s[0],x=s[4],b=s[8],O=s[12],I=s[1],F=s[5],B=s[9],Y=s[13],D=s[2],V=s[6],Z=s[10],W=s[14],at=s[3],$=s[7],it=s[11],rt=s[15];return r[0]=a*w+o*I+l*D+c*at,r[4]=a*x+o*F+l*V+c*$,r[8]=a*b+o*B+l*Z+c*it,r[12]=a*O+o*Y+l*W+c*rt,r[1]=h*w+u*I+d*D+f*at,r[5]=h*x+u*F+d*V+f*$,r[9]=h*b+u*B+d*Z+f*it,r[13]=h*O+u*Y+d*W+f*rt,r[2]=g*w+v*I+p*D+m*at,r[6]=g*x+v*F+p*V+m*$,r[10]=g*b+v*B+p*Z+m*it,r[14]=g*O+v*Y+p*W+m*rt,r[3]=y*w+E*I+M*D+R*at,r[7]=y*x+E*F+M*V+R*$,r[11]=y*b+E*B+M*Z+R*it,r[15]=y*O+E*Y+M*W+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15],y=l*f-c*d,E=o*f-c*u,M=o*d-l*u,R=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return e*(v*y-p*E+m*M)-i*(g*y-p*R+m*w)+s*(g*E-v*R+m*x)-r*(g*M-v*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=e*o-i*a,E=e*l-s*a,M=e*c-r*a,R=i*l-s*o,w=i*c-r*o,x=s*c-r*l,b=h*v-u*g,O=h*p-d*g,I=h*m-f*g,F=u*p-d*v,B=u*m-f*v,Y=d*m-f*p,D=y*Y-E*B+M*F+R*I-w*O+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*Y-l*B+c*F)*V,t[1]=(s*B-i*Y-r*F)*V,t[2]=(v*x-p*w+m*R)*V,t[3]=(d*w-u*x-f*R)*V,t[4]=(l*I-a*Y-c*O)*V,t[5]=(e*Y-s*I+r*O)*V,t[6]=(p*M-g*x-m*E)*V,t[7]=(h*x-d*M+f*E)*V,t[8]=(a*B-o*I+c*b)*V,t[9]=(i*I-e*B-r*b)*V,t[10]=(g*w-v*M+m*y)*V,t[11]=(u*M-h*w-f*y)*V,t[12]=(o*O-a*F-l*b)*V,t[13]=(e*F-i*O+s*b)*V,t[14]=(v*E-g*R-p*y)*V,t[15]=(h*R-u*E+d*y)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,p=a*u,m=o*u,y=l*c,E=l*h,M=l*u,R=i.x,w=i.y,x=i.z;return s[0]=(1-(v+m))*R,s[1]=(f+M)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+E)*x,s[9]=(p-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,u=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Hn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Rl.prototype.isMatrix4=!0;var be=Rl,Us=new P,Yn=new be,vp=new P(0,0,0),yp=new P(1,1,1),Vi=new P,xo=new P,Pn=new P,ud=new be,dd=new En,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dd.setFromEuler(this),this.setFromQuaternion(dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,fd=new P,Fs=new En,vi=new be,_o=new P,Fr=new P,Sp=new P,bp=new En,pd=new P(1,0,0),md=new P(0,1,0),gd=new P(0,0,1),xd={type:"added"},Ep={type:"removed"},Os={type:"childadded",child:null},qc={type:"childremoved",child:null},Be=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new wn,i=new En,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new jt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Fr,_o,this.up):vi.lookAt(_o,Fr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(vi),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),Os.child=t,this.dispatchEvent(Os),Os.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new P(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=mp(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=Cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ve.workingToColorSpace(pn.copy(this),t),Math.round(he(pn.r*255,0,255))*65536+Math.round(he(pn.g*255,0,255))*256+Math.round(he(pn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=an){ve.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(vo);let i=Hc(Wi.h,vo.h,e),s=Hc(Wi.s,vo.s,e),r=Hc(Wi.l,vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new $t;$t.NAMES=Cf;var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ai=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new P,yi=new P,$c=new P,Mi=new P,Bs=new P,ks=new P,_d=new P,Zc=new P,Jc=new P,Kc=new P,jc=new Oe,Qc=new Oe,th=new Oe,Ei=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),yi.subVectors(i,e),$c.subVectors(t,e);let a=$n.dot($n),o=$n.dot(yi),l=$n.dot($c),c=yi.dot(yi),h=yi.dot($c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return jc.setScalar(0),Qc.setScalar(0),th.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,i),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),yi.subVectors(t,e),$n.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),ks.subVectors(r,i),Zc.subVectors(t,i);let l=Bs.dot(Zc),c=ks.dot(Zc);if(l<=0&&c<=0)return e.copy(i);Jc.subVectors(t,s);let h=Bs.dot(Jc),u=ks.dot(Jc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Bs,a);Kc.subVectors(t,r);let f=Bs.dot(Kc),g=ks.dot(Kc);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ks,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return _d.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_d,o);let m=1/(p+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(Bs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Mo.subVectors(this.max,Or),zs.subVectors(t.a,Or),Hs.subVectors(t.b,Or),Gs.subVectors(t.c,Or),Xi.subVectors(Hs,zs),qi.subVectors(Gs,Hs),gs.subVectors(zs,Gs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-gs.z,gs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,gs.z,0,-gs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-gs.y,gs.x,0];return!eh(e,zs,Hs,Gs,Mo)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,zs,Hs,Gs,Mo))?!1:(So.crossVectors(Xi,qi),e=[So.x,So.y,So.z],eh(e,zs,Hs,Gs,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,yo=new Tn,zs=new P,Hs=new P,Gs=new P,Xi=new P,qi=new P,gs=new P,Or=new P,Mo=new P,So=new P,xs=new P;function eh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new P,bo=new ot,Tp=0,bn=class extends ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$h,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var sa=class extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ap=new Tn,Br=new P,nh=new P,Kn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ap.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(nh)),this.expandByPoint(Br.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,zn=new be,ih=new Be,Vs=new P,In=new Tn,kr=new Tn,rn=new P,Ke=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(In.min,kr.min),In.expandByPoint(rn),rn.addVectors(In.max,kr.max),In.expandByPoint(rn)):(In.expandByPoint(kr.min),In.expandByPoint(kr.max))}In.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),rn.add(Vs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new P,l[O]=new P;let h=new P,u=new P,d=new P,f=new ot,g=new ot,v=new ot,p=new P,m=new P;function y(O,I,F){c[O]=c[I]=c[F]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let B=1/(g.x*v.y-v.x*g.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(B),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(B),o[O].add(p),o[I].add(p),o[F].add(p),l[O].add(m),l[I].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,I=E.length;O<I;++O){let F=E[O],B=F.start,Y=F.count;for(let D=B,V=B+Y;D<V;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new P,R=new P,w=new P,x=new P;function b(O){w.fromBufferAttribute(s,O),x.copy(w);let I=o[O];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),R.crossVectors(x,I);let B=R.dot(l[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,B)}for(let O=0,I=i.count;O<I;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new bn(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function vd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ss()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _n=new P,aa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},sh=new P,Cp=new P,Pp=new jt,Jn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sh.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ip=0,jn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=pr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rr=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,zr=new P,Xs=new P,qs=new P,Ys=new ot,Hr=new ot,Pf=new be,Eo=new P,Gr=new P,wo=new P,yd=new ot,rh=new ot,Md=new ot,oa=class extends Be{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rl(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new aa(i,3,0,!1)),Ws.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;To(Eo.set(-.5,-.5,0),qs,a,Xs,s,r),To(Gr.set(.5,-.5,0),qs,a,Xs,s,r),To(wo.set(.5,.5,0),qs,a,Xs,s,r),yd.set(0,0),rh.set(1,0),Md.set(1,1);let o=t.ray.intersectTriangle(Eo,Gr,wo,!1,zr);if(o===null&&(To(Gr.set(-.5,.5,0),qs,a,Xs,s,r),rh.set(0,1),o=t.ray.intersectTriangle(Eo,wo,Gr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Ei.getInterpolation(zr,Eo,Gr,wo,yd,rh,Md,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function To(n,t,e,i,s,r){Ys.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hr.x=r*Ys.x-s*Ys.y,Hr.y=s*Ys.x+r*Ys.y):Hr.copy(Ys),n.copy(t),n.x+=Hr.x,n.y+=Hr.y,n.applyMatrix4(Pf)}var bi=new P,ah=new P,Ao=new P,Ro=new P,la=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ah.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=Ro.dot(this.direction),l=-Ro.dot(Ao),c=Ro.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(Ao,d),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,E=i.z-a.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,b,O,I,F,B,Y,D,V,Z,W,at;if(M>=R&&M>=w?(O=l,B=u,V=g,at=m,l>=0?(x=c,b=h,I=d,F=f,Y=v,D=p,Z=y,W=E):(x=h,b=c,I=f,F=d,Y=p,D=v,Z=E,W=y)):R>=w?(O=c,B=d,V=v,at=y,c>=0?(x=h,b=l,I=f,F=u,Y=p,D=g,Z=E,W=m):(x=l,b=h,I=u,F=f,Y=g,D=p,Z=m,W=E)):(O=h,B=f,V=p,at=E,h>=0?(x=l,b=c,I=u,F=d,Y=g,D=v,Z=m,W=y):(x=c,b=l,I=d,F=u,Y=v,D=g,Z=y,W=m)),O===0)return null;let $=x/O,it=b/O,rt=1/O,Lt=I-$*B,Xt=F-it*B,j=Y-$*V,Et=D-it*V,Dt=Z-$*at,Ht=W-it*at,wt=Dt*Et-Ht*j,Gt=Lt*Ht-Xt*Dt,Ne=j*Xt-Et*Lt;if(s){if(wt<0||Gt<0||Ne<0)return null}else if((wt<0||Gt<0||Ne<0)&&(wt>0||Gt>0||Ne>0))return null;let Yt=wt+Gt+Ne;if(Yt===0)return null;let oe=rt*(wt*B+Gt*V+Ne*at);return(Yt>0?oe<0:oe>0)?null:this.at(oe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ar=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sd=new be,_s=new la,Co=new Kn,bd=new P,Po=new P,Io=new P,Lo=new P,oh=new P,Do=new P,Ed=new P,No=new P,pe=class extends Be{constructor(t=new Ke,e=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Do.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(oh.fromBufferAttribute(u,t),a?Do.addScaledVector(oh,h):Do.addScaledVector(oh.sub(e),h))}e.add(Do)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Co.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Co,bd)===null||_s.origin.distanceToSquared(bd)>(t.far-t.near)**2))&&(Sd.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Sd),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,R=E;M<R;M+=3){let w=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Uo(this,m,t,i,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=Uo(this,a,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,R=E;M<R;M+=3){let w=M,x=M+1,b=M+2;s=Uo(this,m,t,i,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,E=p+1,M=p+2;s=Uo(this,a,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Lp(n,t,e,i,s,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;No.copy(o),No.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:n}}function Uo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Po),n.getVertexPosition(l,Io),n.getVertexPosition(c,Lo);let h=Lp(n,t,e,i,Po,Io,Lo,Ed);if(h){let u=new P;Ei.getBarycoord(Ed,Po,Io,Lo,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ei.getNormal(Po,Io,Lo,d.normal),h.face=d,h.barycoord=u}return h}var ca=class extends yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ln,h=ln,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new be,wd=new be,Fo=[],Td=new Tn,Dp=new be,Vr=new pe,Wr=new Kn,Ri=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Td.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Wr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),wd.multiplyMatrices(i,$s),Vr.matrixWorld=wd,Vr.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Fl,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new Kn,Np=new ot(.5,.5),Oo=new P,$i=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-y).normalize(),s[1].setComponents(c+a,f+h,m+g,R+y).normalize(),s[2].setComponents(c+o,f+u,m+v,R+E).normalize(),s[3].setComponents(c-o,f-u,m-v,R-E).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,R-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,R-M).normalize(),e===Hn)s[5].setComponents(c+l,f+d,m+p,R+M).normalize();else if(e===er)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Np.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new be,al=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var or=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rd=new be,gh=new la,Bo=new Kn,ko=new P,ua=class extends Be{constructor(t=new Ke,e=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Rd.copy(s).invert(),gh.copy(t.ray).applyMatrix4(Rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let p=c.getX(g);ko.fromBufferAttribute(u,p),Cd(ko,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ko.fromBufferAttribute(u,g),Cd(ko,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cd(n,t,e,i,s,r,a){let o=gh.distanceSqToPoint(n);if(o<e){let l=new P;gh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var da=class extends yn{constructor(t=[],e=Ts,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fa=class extends yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends yn{constructor(t,e,i=Qn,s,r,a,o=ln,l=ln,c,h=Ti,u=1){if(h!==Ti&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Ci{constructor(t,e=Qn,i=Ts,s,r,a=ln,o=ln,l,c=Ti){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oi=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2));function g(v,p,m,y,E,M,R,w,x,b,O){let I=M/x,F=R/b,B=M/2,Y=R/2,D=w/2,V=x+1,Z=b+1,W=0,at=0,$=new P;for(let it=0;it<Z;it++){let rt=it*F-Y;for(let Lt=0;Lt<V;Lt++){let Xt=Lt*I-B;$[v]=Xt*y,$[p]=rt*E,$[m]=D,c.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(Lt/x),u.push(1-it/b),W+=1}}for(let it=0;it<b;it++)for(let rt=0;rt<x;rt++){let Lt=d+rt+V*it,Xt=d+rt+V*(it+1),j=d+(rt+1)+V*(it+1),Et=d+(rt+1)+V*it;l.push(Lt,Xt,Et),l.push(Xt,j,Et),at+=6}o.addGroup(f,at,O),f+=at,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class n extends Ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],p=i/2,m=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2));function y(){let M=new P,R=new P,w=0,x=(e-t)/i;for(let b=0;b<=r;b++){let O=[],I=b/r,F=I*(e-t)+t;for(let B=0;B<=s;B++){let Y=B/s,D=Y*l+o,V=Math.sin(D),Z=Math.cos(D);R.x=F*V,R.y=-I*i+p,R.z=F*Z,u.push(R.x,R.y,R.z),M.set(V,x,Z).normalize(),d.push(M.x,M.y,M.z),f.push(Y,1-I),O.push(g++)}v.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let I=v[O][b],F=v[O+1][b],B=v[O+1][b+1],Y=v[O][b+1];(t>0||O!==0)&&(h.push(I,F,Y),w+=3),(e>0||O!==r-1)&&(h.push(F,B,Y),w+=3)}c.addGroup(m,w,0),m+=w}function E(M){let R=g,w=new ot,x=new P,b=0,O=M===!0?t:e,I=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let D=B/s*l+o,V=Math.cos(D),Z=Math.sin(D);x.x=O*Z,x.y=p*I,x.z=O*V,u.push(x.x,x.y,x.z),d.push(0,I,0),w.x=V*.5+.5,w.y=Z*.5*I+.5,f.push(w.x,w.y),g++}for(let B=0;B<s;B++){let Y=R+B,D=F+B;M===!0?h.push(D,D+1,Y):h.push(D+1,D,Y),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class n extends li{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class n extends Ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new P,M=new P,R=new P;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],M),f(e[w+2],R),l(E,M,R,y)}function l(y,E,M,R){let w=R+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let O=y.clone().lerp(M,b/w),I=E.clone().lerp(M,b/w),F=w-b;for(let B=0;B<=F;B++)B===0&&b===w?x[b][B]=O:x[b][B]=O.clone().lerp(I,B/F)}for(let b=0;b<w;b++)for(let O=0;O<2*(w-b)-1;O++){let I=Math.floor(O/2);O%2===0?(d(x[b][I+1]),d(x[b+1][I]),d(x[b][I])):(d(x[b][I+1]),d(x[b+1][I+1]),d(x[b+1][I]))}}function c(y){let E=new P;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new P;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(M,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],R=a[y+4],w=Math.max(E,M,R),x=Math.min(E,M,R);w>.9&&x<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,E){let M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let y=new P,E=new P,M=new P,R=new P,w=new ot,x=new ot,b=new ot;for(let O=0,I=0;O<r.length;O+=9,I+=6){y.set(r[O+0],r[O+1],r[O+2]),E.set(r[O+3],r[O+4],r[O+5]),M.set(r[O+6],r[O+7],r[O+8]),w.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),R.copy(y).add(E).add(M).divideScalar(3);let F=p(R);v(w,I+0,y,F),v(x,I+2,E,F),v(b,I+4,M,F)}}function v(y,E,M,R){R<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new be;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends lr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Pd=new P,Id=new P,lh=new Kh,ch=new Kh,hh=new Kh,cl=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Id.subVectors(s[0],s[1]).add(s[0]),c=Id);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),lh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),ch.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),hh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ch.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(lh.calc(l),ch.calc(l),hh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ld(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Up(n,t){let e=1-n;return e*e*t}function Fp(n,t){return 2*(1-n)*n*t}function Op(n,t){return n*n*t}function Yr(n,t,e,i){return Up(n,t)+Fp(n,e)+Op(n,i)}function Bp(n,t){let e=1-n;return e*e*e*t}function kp(n,t){let e=1-n;return 3*e*e*n*t}function zp(n,t){return 3*(1-n)*n*n*t}function Hp(n,t){return n*n*n*t}function $r(n,t,e,i,s){return Bp(n,t)+kp(n,e)+zp(n,i)+Hp(n,s)}var xa=class extends Dn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Dn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y),$r(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Dn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Dn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Dn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Dn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y),Yr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ld(o,l.x,c.x,h.x,u.x),Ld(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:cl,CubicBezierCurve:xa,CubicBezierCurve3:hl,EllipseCurve:lr,LineCurve:_a,LineCurve3:ul,QuadraticBezierCurve:va,QuadraticBezierCurve3:dl,SplineCurve:ya}),fl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _a(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new va(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new xa(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new lr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cr=class extends Ma{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function Gp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=If(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Yp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Sa(r,a,e,o,l,c,0),a}function If(n,t,e,i,s){let r;if(s===sm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Dd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Dd(a/i|0,n[a],n[a+1],r);return r&&hr(r,r.next)&&(Ea(r),r=r.next),r}function Ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hr(e,e.next)||ze(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&jp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Wp(n,i,s,r):Vp(n)){t.push(l.i,n.i,c.i),Ea(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Xp(Ms(n),t),Sa(n,t,e,i,s,r,2)):a===2&&qp(n,t,e,i,s,r):Sa(Ms(n),t,e,i,s,r,1);break}}}function Vp(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Xr(s,o,r,l,a,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),m=_h(f,g,t,e,i),y=_h(v,p,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=m&&M&&M.z<=y;){if(E.x>=f&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Xr(o,h,l,u,c,d,E.x,E.y)&&ze(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Xr(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Xr(o,h,l,u,c,d,E.x,E.y)&&ze(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Xr(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!hr(i,s)&&Df(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),Ea(e),Ea(e.next),e=n=s),e=e.next}while(e!==n);return Ms(e)}function qp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let l=Nf(a,o);a=Ms(a,a.next),l=Ms(l,l.next),Sa(a,t,e,i,s,r,0),Sa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Yp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=If(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(tm(c))}s.sort($p);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function $p(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Zp(n,t){let e=Jp(n,t);if(!e)return t;let i=Nf(e,n);return Ms(i,i.next),Ms(e,e.next)}function Jp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(hr(n,e))return e;do{if(hr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Kp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Kp(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function jp(n,t,e,i){let s=n;do s.z===0&&(s.z=_h(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function _h(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Xr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Lf(n,t,e,i,s,r,a,o)}function em(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!nm(n,t)&&(ba(n,t)&&ba(t,n)&&im(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||hr(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hr(n,t){return n.x===t.x&&n.y===t.y}function Df(n,t,e,i){let s=Ho(ze(n,t,e)),r=Ho(ze(n,t,i)),a=Ho(ze(e,i,n)),o=Ho(ze(e,i,t));return!!(s!==r&&a!==o||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||a===0&&zo(e,n,i)||o===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function nm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function im(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nf(n,t){let e=vh(n.i,n.x,n.y),i=vh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Dd(n,t,e,i){let s=vh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var yh=class{static triangulate(t,e,i=2){return Gp(t,e,i)}},ys=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nd(t),Ud(i,t);let a=t.length;e.forEach(Nd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ud(i,e[l]);let o=yh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var wa=class n extends Ke{constructor(t=new cr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:rm,E,M=!1,R,w,x,b;if(m){E=m.getSpacedPoints(h),M=!0,d=!1;let st=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,st),w=new P,x=new P,b=new P}d||(p=0,f=0,g=0,v=0);let O=o.extractPoints(c),I=O.shape,F=O.holes;if(!ys.isClockWise(I)){I=I.reverse();for(let st=0,gt=F.length;st<gt;st++){let ft=F[st];ys.isClockWise(ft)&&(F[st]=ft.reverse())}}function Y(st){let ft=10000000000000001e-36,Pt=st[0];for(let bt=1;bt<=st.length;bt++){let ee=bt%st.length,Bt=st[ee],fe=Bt.x-Pt.x,ge=Bt.y-Pt.y,Ee=fe*fe+ge*ge,U=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),qe=ft*U*U;if(Ee<=qe){st.splice(ee,1),bt--;continue}Pt=Bt}}Y(I),F.forEach(Y);let D=F.length,V=I;for(let st=0;st<D;st++){let gt=F[st];I=I.concat(gt)}function Z(st,gt,ft){return gt||Jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(gt,ft)}let W=I.length;function at(st,gt,ft){let Pt,bt,ee,Bt=st.x-gt.x,fe=st.y-gt.y,ge=ft.x-st.x,Ee=ft.y-st.y,U=Bt*Bt+fe*fe,qe=Bt*Ee-fe*ge;if(Math.abs(qe)>Number.EPSILON){let ce=Math.sqrt(U),Ie=Math.sqrt(ge*ge+Ee*Ee),yt=gt.x-fe/ce,Ve=gt.y+Bt/ce,Vt=ft.x-Ee/Ie,Kt=ft.y+ge/Ie,A=((Vt-yt)*Ee-(Kt-Ve)*ge)/(Bt*Ee-fe*ge);Pt=yt+Bt*A-st.x,bt=Ve+fe*A-st.y;let _=Pt*Pt+bt*bt;if(_<=2)return new ot(Pt,bt);ee=Math.sqrt(_/2)}else{let ce=!1;Bt>Number.EPSILON?ge>Number.EPSILON&&(ce=!0):Bt<-Number.EPSILON?ge<-Number.EPSILON&&(ce=!0):Math.sign(fe)===Math.sign(Ee)&&(ce=!0),ce?(Pt=-fe,bt=Bt,ee=Math.sqrt(U)):(Pt=Bt,bt=fe,ee=Math.sqrt(U/2))}return new ot(Pt/ee,bt/ee)}let $=[];for(let st=0,gt=V.length,ft=gt-1,Pt=st+1;st<gt;st++,ft++,Pt++)ft===gt&&(ft=0),Pt===gt&&(Pt=0),$[st]=at(V[st],V[ft],V[Pt]);let it=[],rt,Lt=$.concat();for(let st=0,gt=D;st<gt;st++){let ft=F[st];rt=[];for(let Pt=0,bt=ft.length,ee=bt-1,Bt=Pt+1;Pt<bt;Pt++,ee++,Bt++)ee===bt&&(ee=0),Bt===bt&&(Bt=0),rt[Pt]=at(ft[Pt],ft[ee],ft[Bt]);it.push(rt),Lt=Lt.concat(rt)}let Xt;if(p===0)Xt=ys.triangulateShape(V,F);else{let st=[],gt=[];for(let ft=0;ft<p;ft++){let Pt=ft/p,bt=f*Math.cos(Pt*Math.PI/2),ee=g*Math.sin(Pt*Math.PI/2)+v;for(let Bt=0,fe=V.length;Bt<fe;Bt++){let ge=Z(V[Bt],$[Bt],ee);Gt(ge.x,ge.y,-bt),Pt===0&&st.push(ge)}for(let Bt=0,fe=D;Bt<fe;Bt++){let ge=F[Bt];rt=it[Bt];let Ee=[];for(let U=0,qe=ge.length;U<qe;U++){let ce=Z(ge[U],rt[U],ee);Gt(ce.x,ce.y,-bt),Pt===0&&Ee.push(ce)}Pt===0&&gt.push(Ee)}}Xt=ys.triangulateShape(st,gt)}let j=Xt.length,Et=g+v;for(let st=0;st<W;st++){let gt=d?Z(I[st],Lt[st],Et):I[st];M?(x.copy(R.normals[0]).multiplyScalar(gt.x),w.copy(R.binormals[0]).multiplyScalar(gt.y),b.copy(E[0]).add(x).add(w),Gt(b.x,b.y,b.z)):Gt(gt.x,gt.y,0)}for(let st=1;st<=h;st++)for(let gt=0;gt<W;gt++){let ft=d?Z(I[gt],Lt[gt],Et):I[gt];M?(x.copy(R.normals[st]).multiplyScalar(ft.x),w.copy(R.binormals[st]).multiplyScalar(ft.y),b.copy(E[st]).add(x).add(w),Gt(b.x,b.y,b.z)):Gt(ft.x,ft.y,u/h*st)}for(let st=p-1;st>=0;st--){let gt=st/p,ft=f*Math.cos(gt*Math.PI/2),Pt=g*Math.sin(gt*Math.PI/2)+v;for(let bt=0,ee=V.length;bt<ee;bt++){let Bt=Z(V[bt],$[bt],Pt);Gt(Bt.x,Bt.y,u+ft)}for(let bt=0,ee=F.length;bt<ee;bt++){let Bt=F[bt];rt=it[bt];for(let fe=0,ge=Bt.length;fe<ge;fe++){let Ee=Z(Bt[fe],rt[fe],Pt);M?Gt(Ee.x,Ee.y+E[h-1].y,E[h-1].x+ft):Gt(Ee.x,Ee.y,u+ft)}}}Dt(),Ht();function Dt(){let st=s.length/3;if(d){let gt=0,ft=W*gt;for(let Pt=0;Pt<j;Pt++){let bt=Xt[Pt];Ne(bt[2]+ft,bt[1]+ft,bt[0]+ft)}gt=h+p*2,ft=W*gt;for(let Pt=0;Pt<j;Pt++){let bt=Xt[Pt];Ne(bt[0]+ft,bt[1]+ft,bt[2]+ft)}}else{for(let gt=0;gt<j;gt++){let ft=Xt[gt];Ne(ft[2],ft[1],ft[0])}for(let gt=0;gt<j;gt++){let ft=Xt[gt];Ne(ft[0]+W*h,ft[1]+W*h,ft[2]+W*h)}}i.addGroup(st,s.length/3-st,0)}function Ht(){let st=s.length/3,gt=0;wt(V,gt),gt+=V.length;for(let ft=0,Pt=F.length;ft<Pt;ft++){let bt=F[ft];wt(bt,gt),gt+=bt.length}i.addGroup(st,s.length/3-st,1)}function wt(st,gt){let ft=st.length;for(;--ft>=0;){let Pt=ft,bt=ft-1;bt<0&&(bt=st.length-1);for(let ee=0,Bt=h+p*2;ee<Bt;ee++){let fe=W*ee,ge=W*(ee+1),Ee=gt+Pt+fe,U=gt+bt+fe,qe=gt+bt+ge,ce=gt+Pt+ge;Yt(Ee,U,qe,ce)}}}function Gt(st,gt,ft){l.push(st),l.push(gt),l.push(ft)}function Ne(st,gt,ft){oe(st),oe(gt),oe(ft);let Pt=s.length/3,bt=y.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);de(bt[0]),de(bt[1]),de(bt[2])}function Yt(st,gt,ft,Pt){oe(st),oe(gt),oe(Pt),oe(gt),oe(ft),oe(Pt);let bt=s.length/3,ee=y.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);de(ee[0]),de(ee[1]),de(ee[3]),de(ee[1]),de(ee[2]),de(ee[3])}function oe(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function de(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return am(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xh[s.type]().fromJSON(s)),new n(i,t.options)}},rm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(d,1-g),new ot(v,1-m)]:[new ot(o,1-l),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function am(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ta=class n extends Ke{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new ot,f=new P,g=new P,v=new P,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){let E=i+y*h*s,M=Math.sin(E),R=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*R,a.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),o.push(d.x,d.y);let x=l[3*w+0]*M,b=l[3*w+1],O=l[3*w+0]*R;c.push(x,b,O)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let M=E+y*t.length,R=M,w=M+t.length,x=M+t.length+1,b=M+1;r.push(R,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var An=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*d-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-y,0),v.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let E=y+c*m,M=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;f.push(E,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zi=class n extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let y=[],E=m/i,M=a+E*o,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let O=b/e,I=s+O*r;u.x=-w*Math.cos(I),u.y=R,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(O+x,1-E),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let E=h[m][y+1],M=h[m][y],R=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(E,M,w),(m!==i-1||l<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Aa=class n extends ol{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ra=class n extends Ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,g=new P;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,y,M),l.push(y,E,M)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function om(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Uf={clone:Rs,merge:mn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ca=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ml=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Go(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ji=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=t,o=2*e-i;break;case mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*i-e;break;case mh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-f)*p+(1.5+f)*v+.5*g,M=f*p-f*v;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+E*a[l+R]+M*a[u+R];return r}},_l=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends Ji{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*d+g*2,y=u[m],E=u[m+1],M=t*d+g*2,R=h[M],w=h[M+1],x=um(i,e,y,R,s);r[g]=Ff(x,v,E,w,p)}return r}};function Ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function hm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function um(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ff(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=hm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Go(t.settings)&&(i.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Go(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Go(this.settings)&&(Bd(this.settings.inTangents,t),Bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=el;var Ki=class extends Nn{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Zr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Nn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Zr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new wl,Tl=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ts=class extends Qi{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new be,kd=new P,zd=new P,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new P,Wo=new En,si=new P,Ia=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vo,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new P,Hd=new ot,Gd=new ot,on=class extends Ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Gd),e.subVectors(Gd,Hd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mh=class extends ur{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ta*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},es=class extends Qi{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Sh=class extends ur{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Qi{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},La=class extends Ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends ur{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Da=class extends Qi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Js=-90,Ks=1,dr=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new on(Js,Ks,t,e);r.layers=this.layers,this.add(r);let a=new on(Js,Ks,t,e);a.layers=this.layers,this.add(a);let o=new on(Js,Ks,t,e);o.layers=this.layers,this.add(o);let l=new on(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new on(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Al=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",dm=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",fm="[^"+Qh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",tu),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),_m=new RegExp("^"+pm+mm+gm+xm+"$"),vm=["material","materials","bones","map"],Eh=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Eh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t1=new Float32Array(1);var au=class au{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};au.prototype.isMatrix2=!0;var wh=au;function eu(n,t,e,i){let s=ym(i);switch(e){case Vh:return n*t;case Fl:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case Bl:return n*t*2/s.components*s.byteLength;case Wh:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case kl:return n*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ql:case ka:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case za:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(n){switch(n){case Rn:case kh:return{byteLength:1,components:1};case xr:case zh:case ti:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case Qn:case Dl:case Wn:return{byteLength:4,components:1};case Hh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function r0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Sm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Hm,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:$m,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:kg,normal_fragment_begin:zg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:_x,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:Mx,background_vert:Sx,background_frag:bx,backgroundCube_vert:Ex,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Px,distance_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:zx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:$x,meshtoon_frag:Zx,points_vert:Jx,points_frag:Kx,shadow_vert:jx,shadow_frag:Qx,sprite_vert:t_,sprite_frag:e_},At={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ui={basic:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:mn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:mn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:mn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:mn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:mn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:mn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:mn([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:mn([At.lights,At.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ui.physical={uniforms:mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var xc={r:0,b:0,g:0},n_=new be,a0=new jt;a0.set(-1,0,0,0,1,0,0,0,1);function i_(n,t,e,i,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function g(y){let E=!1,M=f(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new pe(new oi(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Rs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ce,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pe(new An(2,2),new Gn({name:"BackgroundMaterial",uniforms:Rs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(xc,jh(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function s_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,B,Y,D,V){let Z=!1,W=u(F,D,Y,B);r!==W&&(r=W,c(r.object)),Z=f(F,D,Y,V),Z&&g(F,D,Y,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(F,B,Y,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,B,Y,D){let V=D.wireframe===!0,Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);let W=F.isInstancedMesh===!0?F.id:0,at=Z[W];at===void 0&&(at={},Z[W]=at);let $=at[Y.id];$===void 0&&($={},at[Y.id]=$);let it=$[V];return it===void 0&&(it=d(l()),$[V]=it),it}function d(F){let B=[],Y=[],D=[];for(let V=0;V<e;V++)B[V]=0,Y[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,B,Y,D){let V=r.attributes,Z=B.attributes,W=0,at=Y.getAttributes();for(let $ in at)if(at[$].location>=0){let rt=V[$],Lt=Z[$];if(Lt===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Lt=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Lt=F.instanceColor)),rt===void 0||rt.attribute!==Lt||Lt&&rt.data!==Lt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(F,B,Y,D){let V={},Z=B.attributes,W=0,at=Y.getAttributes();for(let $ in at)if(at[$].location>=0){let rt=Z[$];rt===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor));let Lt={};Lt.attribute=rt,rt&&rt.data&&(Lt.data=rt.data),V[$]=Lt,W++}r.attributes=V,r.attributesNum=W,r.index=D}function v(){let F=r.newAttributes;for(let B=0,Y=F.length;B<Y;B++)F[B]=0}function p(F){m(F,0)}function m(F,B){let Y=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;Y[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),V[F]!==B&&(n.vertexAttribDivisor(F,B),V[F]=B)}function y(){let F=r.newAttributes,B=r.enabledAttributes;for(let Y=0,D=B.length;Y<D;Y++)B[Y]!==F[Y]&&(n.disableVertexAttribArray(Y),B[Y]=0)}function E(F,B,Y,D,V,Z,W){W===!0?n.vertexAttribIPointer(F,B,Y,V,Z):n.vertexAttribPointer(F,B,Y,D,V,Z)}function M(F,B,Y,D){v();let V=D.attributes,Z=Y.getAttributes(),W=B.defaultAttributeValues;for(let at in Z){let $=Z[at];if($.location>=0){let it=V[at];if(it===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(it=F.instanceColor)),it!==void 0){let rt=it.normalized,Lt=it.itemSize,Xt=t.get(it);if(Xt===void 0)continue;let j=Xt.buffer,Et=Xt.type,Dt=Xt.bytesPerElement,Ht=Et===n.INT||Et===n.UNSIGNED_INT||it.gpuType===Dl;if(it.isInterleavedBufferAttribute){let wt=it.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Ne=it.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Yt=0;Yt<$.locationSize;Yt++)m($.location+Yt,wt.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Yt=0;Yt<$.locationSize;Yt++)p($.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Yt=0;Yt<$.locationSize;Yt++)E($.location+Yt,Lt/$.locationSize,Et,rt,Gt*Dt,(Ne+Lt/$.locationSize*Yt)*Dt,Ht)}else{if(it.isInstancedBufferAttribute){for(let wt=0;wt<$.locationSize;wt++)m($.location+wt,it.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<$.locationSize;wt++)p($.location+wt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let wt=0;wt<$.locationSize;wt++)E($.location+wt,Lt/$.locationSize,Et,rt,Lt*Dt,Lt/$.locationSize*wt*Dt,Ht)}}else if(W!==void 0){let rt=W[at];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv($.location,rt);break;case 3:n.vertexAttrib3fv($.location,rt);break;case 4:n.vertexAttrib4fv($.location,rt);break;default:n.vertexAttrib1fv($.location,rt)}}}}y()}function R(){O();for(let F in i){let B=i[F];for(let Y in B){let D=B[Y];for(let V in D){let Z=D[V];for(let W in Z)h(Z[W].object),delete Z[W];delete D[V]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let B=i[F.id];for(let Y in B){let D=B[Y];for(let V in D){let Z=D[V];for(let W in Z)h(Z[W].object),delete Z[W];delete D[V]}}delete i[F.id]}function x(F){for(let B in i){let Y=i[B];for(let D in Y){let V=Y[D];if(V[F.id]===void 0)continue;let Z=V[F.id];for(let W in Z)h(Z[W].object),delete Z[W];delete V[F.id]}}}function b(F){for(let B in i){let Y=i[B],D=F.isInstancedMesh===!0?F.id:0,V=Y[D];if(V!==void 0){for(let Z in V){let W=V[Z];for(let at in W)h(W[at].object),delete W[at];delete V[Z]}delete Y[D],Object.keys(Y).length===0&&delete i[B]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function r_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==Wn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:w}}function o_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Jn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,E=y*4,M=m.clippingState||null;l.value=M,M=h(g,d,E,f);for(let R=0;R!==E;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,M=f;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Wa=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Es});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=vn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Bf=256,l_=3,c_=20,o0=256,l0=16,h_=3,u_=new P,d_=new $t,Cs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new pe(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=u_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(d_));let p=new dr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Tf(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===gr?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),i=Math.log2(t)-l_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=p_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/l0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-h_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function kf(n,t,e){return new Wa(n,{minFilter:Di,generateMipmaps:t,type:ti,colorSpace:Jr,depthBuffer:e})}function qa(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:je,blending:Es,depthTest:!1,depthWrite:!1})}function f_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function p_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function m_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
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
	`)}function zf(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Pl||f===Il)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Wa(g.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Pl||f===Il,v=f===Ts||f===gr;if(g||v){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Cs(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Cs(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Pl?d.mapping=Ts:f===Il&&(d.mapping=gr),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function x_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qr("WebGLRenderer: "+i+" extension not supported."),s}}}function __(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?ra:sa,M=new E(Math.ceil(y/3)*6,1),R=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,O=0;b<y;b+=3){let I=x[b+0],F=x[b+1],B=x[b+2];R[O++]=I,R[O++]=F,R[O++]=F,R[O++]=B,R[O++]=B,R[O++]=I}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let O=x+0,I=x+1,F=x+2;R[b++]=O,R[b++]=I,R[b++]=I,R[b++]=F,R[b++]=F,R[b++]=O}}M.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function v_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,t,e){let i=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*u),x=new ea(w,M,R,u);x.type=Wn,x.needsUpdate=!0;let b=E*4;for(let I=0;I<u;I++){let F=p[I],B=m[I],Y=y[I],D=M*R*4*I;for(let V=0;V<F.count;V++){let Z=V*b;f===!0&&(s.fromBufferAttribute(F,V),w[D+Z+0]=s.x,w[D+Z+1]=s.y,w[D+Z+2]=s.z,w[D+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,V),w[D+Z+4]=s.x,w[D+Z+5]=s.y,w[D+Z+6]=s.z,w[D+Z+7]=0),v===!0&&(s.fromBufferAttribute(Y,V),w[D+Z+8]=s.x,w[D+Z+9]=s.y,w[D+Z+10]=s.z,w[D+Z+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ot(M,R)},i.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function S_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var b_={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[mr]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function E_(n,t,e,i,s,r){let a=new Ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,u),f=new La(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,E=[],M=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,x=a.height;E.length>0&&o===null&&(o=new Ln(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ci(w,x),r===!0&&(c.format=Ni,c.type=As)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<E.length;O++){let I=E[O];I.setSize&&I.setSize(w,x),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,w){if(p||R.toneMapping===ci&&E.length===0)return!1;if(y=w,w!==null){let x=w.width,b=w.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(R,w){R.toneMapping=m,p=!0;let x=a,b=o;for(let O=0;O<E.length;O++){let I=E[O];I.enabled!==!1&&(I.render(R,b,x,w),I.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},ve.getTransfer(g)===Ce&&(u.defines.SRGB_TRANSFER="");let O=b_[v];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var c0=new yn,h0=new Ci(1,1),u0=new pa(1),d0=new ea,f0=new sl,p0=new da,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vc(n,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),tn(e,i)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),tn(e,i)}}function I_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),tn(e,i)}}function L_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function F_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function yc(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yc(h0):r=c0,e.setTexture2D(t||r,s)}function H_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||f0,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yc(u0):r=p0,e.setTextureCube(t||r,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||d0,s)}function W_(n){switch(n){case 5126:return w_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(n,t){n.uniform1fv(this.addr,t)}function q_(n,t){let e=vr(t,this.size,2);n.uniform2fv(this.addr,e)}function Y_(n,t){let e=vr(t,this.size,3);n.uniform3fv(this.addr,e)}function $_(n,t){let e=vr(t,this.size,4);n.uniform4fv(this.addr,e)}function Z_(n,t){let e=vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function J_(n,t){let e=vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function K_(n,t){let e=vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j_(n,t){n.uniform1iv(this.addr,t)}function Q_(n,t){n.uniform2iv(this.addr,t)}function tv(n,t){n.uniform3iv(this.addr,t)}function ev(n,t){n.uniform4iv(this.addr,t)}function nv(n,t){n.uniform1uiv(this.addr,t)}function iv(n,t){n.uniform2uiv(this.addr,t)}function sv(n,t){n.uniform3uiv(this.addr,t)}function rv(n,t){n.uniform4uiv(this.addr,t)}function av(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yc(h0):a=c0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ov(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||f0,r[a])}function lv(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yc(u0):a=p0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cv(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||d0,r[a])}function hv(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Yf(n,t){n.seq.push(t),n.map[t.id]=t}function uv(n,t,e){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(e,c===void 0?new cu(o,n,t):new hu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new uu(o),Yf(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);uv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function $f(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dv=37297,fv=0;function pv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zf=new jt;function mv(n){ve._getMatrix(Zf,ve.workingColorSpace,n);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pv(n.getShaderSource(t),o)}else return r}function gv(n,t){let e=mv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[mr]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};function _v(n,t){let e=xv[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new P;function vv(){ve.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Va(n){return n!==""}function Kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(bv,Ev)}function Ev(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(wv,Tv)}function Tv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Av={[bs]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Rv(n){return Av[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[gr]:"ENVMAP_MODE_REFRACTION"};function Pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iv={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function Lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[n.combine]||"ENVMAP_BLENDING_NONE"}function Dv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pv(e),u=Lv(e),d=yv(e),f=Mv(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(v=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?re.tonemapping_pars_fragment:"",e.toneMapping!==ci?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=du(a),a=Kf(a,e),a=jf(a,e),o=du(o),o=Kf(o,e),o=jf(o,e),a=Qf(a),o=Qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,E=m+p+o,M=$f(s,s.VERTEX_SHADER,y),R=$f(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",Y=s.getShaderInfoLog(R)||"",D=F.trim(),V=B.trim(),Z=Y.trim(),W=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{let $=Jf(s,M,"vertex"),it=Jf(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+$+`
`+it)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(V===""||Z==="")&&(at=!1);at&&(I.diagnostics={runnable:W,programLog:D,vertexShader:{log:V,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(M),s.deleteShader(R),x=new _r(s,g),b=Sv(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,dv)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var Nv=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=Nv++,this.code=t,this.usedTimes=0}};function Uv(n){return n===is||n===ka||n===za}function Fv(n,t,e,i,s,r){let a=new na,o=new fu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,O,I,F,B){let Y=I.fog,D=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||V,Z),at=d[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=it!==void 0?it.length:0,Lt=0;D.morphAttributes.position!==void 0&&(Lt=1),D.morphAttributes.normal!==void 0&&(Lt=2),D.morphAttributes.color!==void 0&&(Lt=3);let Xt,j,Et,Dt;if(at){let Tt=ui[at];Xt=Tt.vertexShader,j=Tt.fragmentShader}else{Xt=x.vertexShader,j=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Pe=o.getFragmentShaderStage(x);o.update(x,Tt,Pe),Et=Tt.id,Dt=Pe.id}let Ht=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Gt=F.isInstancedMesh===!0,Ne=F.isBatchedMesh===!0,Yt=!!x.map,oe=!!x.matcap,de=!!W,st=de&&W.isPMREMTexture===!0,gt=!!x.aoMap,ft=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,ee=!!x.displacementMap,Bt=!!x.emissiveMap,fe=!!x.metalnessMap,ge=!!x.roughnessMap,Ee=x.anisotropy>0,U=x.clearcoat>0,qe=x.diffuseRoughness>0,ce=x.dispersion>0,Ie=x.retroreflectivity>0,yt=x.iridescence>0,Ve=x.sheen>0,Vt=x.transmission>0,Kt=Ee&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,_=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,ct=qe&&!!x.diffuseRoughnessMap,nt=yt&&!!x.iridescenceMap,pt=yt&&!!x.iridescenceThicknessMap,Mt=Ve&&!!x.sheenColorMap,Q=Ve&&!!x.sheenRoughnessMap,tt=!!x.specularMap,xt=!!x.specularColorMap,L=!!x.specularIntensityMap,et=Vt&&!!x.transmissionMap,J=Vt&&!!x.thicknessMap,_t=!!x.gradientMap,ut=!!x.alphaMap,mt=x.alphaTest>0,kt=!!x.alphaHash,se=!!x.extensions,ht=ci;x.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ht=n.toneMapping);let zt=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ie={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:j,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:Dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ne,batchingColor:Ne&&F._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&F.instanceColor!==null,instancingMorph:Gt&&F.morphTexture!==null,outputColorSpace:Ht===null?n.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:oe,envMap:de,envMapMode:de&&W.mapping,envMapPMREM:st,envMapMaxLod:st?zt.length-1:null,envMapSize:st?zt[0].width:null,aoMap:gt,lightMap:ft,bumpMap:Pt,normalMap:bt,displacementMap:ee,emissiveMap:Bt,normalMapObjectSpace:bt&&x.normalMapType===mf,normalMapTangentSpace:bt&&x.normalMapType===Ha,packedNormalMap:bt&&x.normalMapType===Ha&&Uv(x.normalMap.format),metalnessMap:fe,roughnessMap:ge,anisotropy:Ee,anisotropyMap:Kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:H,diffuseRoughness:qe,diffuseRoughnessMap:ct,dispersion:ce,retroreflection:Ie,iridescence:yt,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:Ve,sheenColorMap:Mt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:L,transmission:Vt,transmissionMap:et,thicknessMap:J,gradientMap:_t,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:mt,alphaHash:kt,combine:x.combine,mapUv:Yt&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:ft&&f(x.lightMap.channel),bumpMapUv:Pt&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:ee&&f(x.displacementMap.channel),emissiveMapUv:Bt&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:ge&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ut&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||Ee),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Yt||ut),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vn,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],O;if(b){let I=ui[b];O=Uf.clone(I.uniforms)}else O=x.uniforms;return O}function E(x,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new Dv(n,b,x,s),c.push(O),h.set(b,O)),O}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function Ov(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Bv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function e0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function n0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let E=o(d,f,g,v,p,m);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,f,g,v,p,m){let y=o(d,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Bv),i.length>1&&i.sort(f||e0),s.length>1&&s.sort(f||e0)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new n0,n.set(i,[a])):s>=r.length?(a=new n0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function zv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new $t};break;case"SpotLight":e={position:new P,direction:new P,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gv=0;function Vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wv(n){let t=new zv,e=Hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new be,a=new be;function o(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,E=0,M=0,R=0,w=0,x=0,b=0,O=0,I=0;c.sort(Vv);for(let B=0,Y=c.length;B<Y;B++){let D=c[B],V=D.color,Z=D.intensity,W=D.distance,at=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===is?at=D.shadow.map.texture:at=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*Z,u+=V.g*Z,d+=V.b*Z;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],Z);I++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[g]=rt,i.sunShadowMap[g]=at;let Lt=it.getViewportCount();for(let Xt=0;Xt<Lt;Xt++)i.sunShadowMatrix[v+Xt]=it.getMatrix(Xt),i.sunShadowCascade[v+Xt]=it._cascadeData[Xt];v+=Lt,g++}i.sun[f]=$,f++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,i.directionalShadow[p]=rt,i.directionalShadowMap[p]=at,i.directionalShadowMatrix[p]=D.shadow.matrix,R++}i.directional[p]=$,p++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(V).multiplyScalar(Z),$.distance=W,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[y]=$;let it=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,it.updateMatrices(D),D.castShadow&&O++),i.spotLightMatrix[y]=it.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,i.spotShadow[y]=rt,i.spotShadowMap[y]=at,x++}y++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(V).multiplyScalar(Z),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=$,E++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,rt.shadowCameraNear=it.camera.near,rt.shadowCameraFar=it.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=at,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=$,m++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(Z),$.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[M]=$,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==E||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==R||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=I,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=y,F.rectAreaLength=E,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=R,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=I,i.version=Gv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function i0(n){let t=new Wv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new i0(n),t.set(s,[o])):r>=a.length?(o=new i0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,$v=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Zv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],s0=new be,Ga=new P,lu=new P;function Jv(n,t,e){let i=new $i,s=new ot,r=new ot,a=new Oe,o=new ml,l=new gl,c={},h=e.maxTextureSize,u={[ns]:je,[je]:ns,[Vn]:Vn},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let m=this.type;this.render=function(w,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Xd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let O=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Es),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Y=m!==this.type;Y&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=w.length;D<V;D++){let Z=w[D],W=Z.shadow;if(W===void 0){Zt("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let at=W.getFrameExtents();s.multiply(at),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,W.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||Y===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===fr){if(Z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ln(s.x,s.y,{format:is,type:ti,minFilter:vn,magFilter:vn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new Ci(s.x,s.y,Wn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Ti,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln}else Z.isPointLight?(W.map=new Wa(s.x),W.map.depthTexture=new pa(s.x,Qn)):(W.map=new Ln(s.x,s.y),W.map.depthTexture=new Ci(s.x,s.y,Qn)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Ti,this.type===bs?(W.map.depthTexture.compareFunction=$?qh:Xh,W.map.depthTexture.minFilter=vn,W.map.depthTexture.magFilter=vn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let it=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,b);let rt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Lt=0;Lt<it;Lt++){let Xt=W.getCamera(Lt);if(Z.isPointLight){let j=W.camera,Et=W.matrix,Dt=Z.distance||j.far;Dt!==j.far&&(j.far=Dt,j.updateProjectionMatrix()),Ga.setFromMatrixPosition(Z.matrixWorld),j.position.copy(Ga),lu.copy(j.position),lu.add($v[Lt]),j.up.copy(Zv[Lt]),j.lookAt(lu),j.updateMatrixWorld(),Et.makeTranslation(-Ga.x,-Ga.y,-Ga.z),s0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(s0,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Lt),n.clear();else{Lt===0&&(n.setRenderTarget(W.map),n.clear());let j=W.getViewport(Lt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}i=W.getFrustum(Lt),M(x,b,Xt,Z,rt,this.type)}W.isPointLightShadow!==!0&&this.type===fr&&y(W,b),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,I,F)};function y(w,x){let b=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(s.x,s.y,{format:is,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,f,v,null)}function E(w,x,b,O){let I=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,Y=x.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let V=D[Y];V===void 0&&(V=I.clone(),D[Y]=V,x.addEventListener("dispose",R)),I=V}if(I.visible=x.visible,I.wireframe=x.wireframe,O===fr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=b}return I}function M(w,x,b,O,I,F){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===fr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=t.update(w),V=w.material;if(Array.isArray(V)){let Z=D.groups;for(let W=0,at=Z.length;W<at;W++){let $=Z[W],it=V[$.materialIndex];if(it&&it.visible){let rt=E(w,it,O,F);w.onBeforeShadow(n,w,x,b,D,rt,$),n.renderBufferDirect(b,null,D,rt,w,$),w.onAfterShadow(n,w,x,b,D,rt,$)}}}else if(V.visible){let Z=E(w,V,O,F);w.onBeforeShadow(n,w,x,b,D,Z,null),n.renderBufferDirect(b,null,D,Z,w,null),w.onAfterShadow(n,w,x,b,D,Z,null)}}let Y=w.children;for(let D=0,V=Y.length;D<V;D++)M(Y[D],x,b,O,I,F)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let O=c[b],I=w.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function Kv(n,t){function e(){let L=!1,et=new Oe,J=null,_t=new Oe(0,0,0,0);return{setMask:function(ut){J!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),J=ut)},setLocked:function(ut){L=ut},setClear:function(ut,mt,kt,se,ht){ht===!0&&(ut*=se,mt*=se,kt*=se),et.set(ut,mt,kt,se),_t.equals(et)===!1&&(n.clearColor(ut,mt,kt,se),_t.copy(et))},reset:function(){L=!1,J=null,_t.set(-1,0,0,0)}}}function i(){let L=!1,et=!1,J=null,_t=null,ut=null;return{setReversed:function(mt){if(et!==mt){let kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),et=mt;let se=ut;ut=null,this.setClear(se)}},getReversed:function(){return et},setTest:function(mt){mt?wt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(mt){J!==mt&&!L&&(n.depthMask(mt),J=mt)},setFunc:function(mt){if(et&&(mt=wf[mt]),_t!==mt){switch(mt){case Yo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=mt}},setLocked:function(mt){L=mt},setClear:function(mt){ut!==mt&&(ut=mt,et&&(mt=1-mt),n.clearDepth(mt))},reset:function(){L=!1,J=null,_t=null,ut=null,et=!1}}}function s(){let L=!1,et=null,J=null,_t=null,ut=null,mt=null,kt=null,se=null,ht=null;return{setTest:function(zt){L||(zt?wt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(zt){et!==zt&&!L&&(n.stencilMask(zt),et=zt)},setFunc:function(zt,ie,Tt){(J!==zt||_t!==ie||ut!==Tt)&&(n.stencilFunc(zt,ie,Tt),J=zt,_t=ie,ut=Tt)},setOp:function(zt,ie,Tt){(mt!==zt||kt!==ie||se!==Tt)&&(n.stencilOp(zt,ie,Tt),mt=zt,kt=ie,se=Tt)},setLocked:function(zt){L=zt},setClear:function(zt){ht!==zt&&(n.clearStencil(zt),ht=zt)},reset:function(){L=!1,et=null,J=null,_t=null,ut=null,mt=null,kt=null,se=null,ht=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,M=null,R=null,w=null,x=null,b=new $t(0,0,0),O=0,I=!1,F=null,B=null,Y=null,D=null,V=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,at=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),W=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=at>=2);let it=null,rt={},Lt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),j=new Oe().fromArray(Lt),Et=new Oe().fromArray(Xt);function Dt(L,et,J,_t){let ut=new Uint8Array(4),mt=n.createTexture();n.bindTexture(L,mt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<J;kt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(et+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return mt}let Ht={};Ht[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(Qs),Pt(!1),bt(Th),wt(n.CULL_FACE),gt(Es);function wt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Gt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ne(L,et){return d[L]!==et?(n.bindFramebuffer(L,et),d[L]=et,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Yt(L,et){let J=g,_t=!1;if(L){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let ut=L.textures;if(J.length!==ut.length||J[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,kt=ut.length;mt<kt;mt++)J[mt]=n.COLOR_ATTACHMENT0+mt;J.length=ut.length,_t=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_t=!0);_t&&n.drawBuffers(J)}function oe(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let de={[ws]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[$d]:n.FUNC_REVERSE_SUBTRACT};de[Zd]=n.MIN,de[Jd]=n.MAX;let st={[Kd]:n.ZERO,[jd]:n.ONE,[Qd]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[Ih]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(L,et,J,_t,ut,mt,kt,se,ht,zt){if(L===Es){p===!0&&(Gt(n.BLEND),p=!1);return}if(p===!1&&(wt(n.BLEND),p=!0),L!==qd){if(L!==m||zt!==I){if((y!==ws||R!==ws)&&(n.blendEquation(n.FUNC_ADD),y=ws,R=ws),zt)switch(L){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}E=null,M=null,w=null,x=null,b.set(0,0,0),O=0,m=L,I=zt}return}ut=ut||et,mt=mt||J,kt=kt||_t,(et!==y||ut!==R)&&(n.blendEquationSeparate(de[et],de[ut]),y=et,R=ut),(J!==E||_t!==M||mt!==w||kt!==x)&&(n.blendFuncSeparate(st[J],st[_t],st[mt],st[kt]),E=J,M=_t,w=mt,x=kt),(se.equals(b)===!1||ht!==O)&&(n.blendColor(se.r,se.g,se.b,ht),b.copy(se),O=ht),m=L,I=!1}function ft(L,et){L.side===Vn?Gt(n.CULL_FACE):wt(n.CULL_FACE);let J=L.side===je;et&&(J=!J),Pt(J),L.blending===pr&&L.transparent===!1?gt(Es):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let _t=L.stencilWrite;o.setTest(_t),_t&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function bt(L){L!==Vd?(wt(n.CULL_FACE),L!==B&&(L===Th?n.cullFace(n.BACK):L===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),B=L}function ee(L){L!==Y&&(W&&n.lineWidth(L),Y=L)}function Bt(L,et,J){L?(wt(n.POLYGON_OFFSET_FILL),(D!==et||V!==J)&&(D=et,V=J,a.getReversed()&&(et=-et,J=-J),n.polygonOffset(et,J))):Gt(n.POLYGON_OFFSET_FILL)}function fe(L){L?wt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ge(L){L===void 0&&(L=n.TEXTURE0+Z-1),it!==L&&(n.activeTexture(L),it=L)}function Ee(L,et,J){J===void 0&&(it===null?J=n.TEXTURE0+Z-1:J=it);let _t=rt[J];_t===void 0&&(_t={type:void 0,texture:void 0},rt[J]=_t),(_t.type!==L||_t.texture!==et)&&(it!==J&&(n.activeTexture(J),it=J),n.bindTexture(L,et||Ht[L]),_t.type=L,_t.texture=et)}function U(){let L=rt[it];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function qe(){try{n.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function yt(){try{n.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Kt(){try{n.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function _(){try{n.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function H(){try{n.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ct(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function nt(L,et){u[L]!==et&&(n.pixelStorei(L,et),u[L]=et)}function pt(L){j.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Mt(L){Et.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Et.copy(L))}function Q(L,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let _t=J.get(L);_t===void 0&&(_t=n.getUniformBlockIndex(et,L.name),n.uniformBlockBinding(et,_t,_t),J.set(L,_t))}function tt(L,et,J){let ut=c.get(et).get(L);l[ut]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,J),l[ut]=J)}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,rt={},d={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,M=null,R=null,w=null,x=null,b=new $t(0,0,0),O=0,I=!1,F=null,B=null,Y=null,D=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:Ne,drawBuffers:Yt,useProgram:oe,setBlending:gt,setMaterial:ft,setFlipSided:Pt,setCullFace:bt,setLineWidth:ee,setPolygonOffset:Bt,setScissorTest:fe,activeTexture:ge,bindTexture:Ee,unbindTexture:U,compressedTexImage2D:qe,compressedTexImage3D:ce,texImage2D:_,texImage3D:H,pixelStorei:nt,getParameter:ct,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Kt,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:yt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Vt,scissor:pt,viewport:Mt,reset:xt}}function jv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,_){return p?new OffscreenCanvas(A,_):jr("canvas")}function y(A,_,H){let ct=1,nt=Kt(A);if((nt.width>H||nt.height>H)&&(ct=H/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pt=Math.floor(ct*nt.width),Mt=Math.floor(ct*nt.height);d===void 0&&(d=m(pt,Mt));let Q=_?m(pt,Mt):d;return Q.width=pt,Q.height=Mt,Q.getContext("2d").drawImage(A,0,0,pt,Mt),Zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+Mt+")."),Q}else return"data"in A&&Zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,_,H,ct,nt,pt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&Mt&&(Q=Mt.R16_EXT),H===n.SHORT&&Mt&&(Q=Mt.R16_SNORM_EXT)),_===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),_===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&Mt&&(Q=Mt.RG16_EXT),H===n.SHORT&&Mt&&(Q=Mt.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(H===n.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGB16_EXT),H===n.SHORT&&Mt&&(Q=Mt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let tt=pt?Kr:ve.getTransfer(nt);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=tt===Ce?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGBA16_EXT),H===n.SHORT&&Mt&&(Q=Mt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,_){let H;return A?_===null||_===Qn||_===As?H=n.DEPTH24_STENCIL8:_===Wn?H=n.DEPTH32F_STENCIL8:_===xr&&(H=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===As?H=n.DEPTH_COMPONENT24:_===Wn?H=n.DEPTH_COMPONENT32F:_===xr&&(H=n.DEPTH_COMPONENT16),H}function b(A,_){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==vn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function O(A){let _=new WeakRef(A);i.get(A).__ref=_,g.add(_),v.register(A,_,_)}function I(A){let _=i.get(A).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function F(A){Y(A.target)}function B(A){D(A.target)}function Y(A){A.removeEventListener("dispose",F),I(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function D(A){A.removeEventListener("dispose",B),I(A),at(A)}function V(){for(let A of g){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?D(_):Y(_))}g.clear(),u.clear()}function Z(A){let _=i.get(A);if(_.__webglInit===void 0)return;let H=A.source,ct=f.get(H);if(ct){let nt=ct[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&W(A),Object.keys(ct).length===0&&f.delete(H)}i.remove(A)}function W(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let H=A.source,ct=f.get(H);delete ct[_.__cacheKey],a.memory.textures--}function at(A){let _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&Y(H),A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(_.__webglFramebuffer[nt]))for(let pt=0;pt<_.__webglFramebuffer[nt].length;pt++)n.deleteFramebuffer(_.__webglFramebuffer[nt][pt]);else n.deleteFramebuffer(_.__webglFramebuffer[nt]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[nt])}else{if(Array.isArray(_.__webglFramebuffer))for(let nt=0;nt<_.__webglFramebuffer.length;nt++)n.deleteFramebuffer(_.__webglFramebuffer[nt]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let nt=0;nt<_.__webglColorRenderbuffer.length;nt++)_.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[nt]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ct=A.textures;for(let nt=0,pt=ct.length;nt<pt;nt++){let Mt=i.get(ct[nt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(ct[nt])}i.remove(A)}let $=0;function it(){$=0}function rt(){return $}function Lt(A){$=A}function Xt(){let A=$;return A>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function j(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function Et(A,_){let H=i.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ct=A.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(H,A,_);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+_)}function Dt(A,_){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ft(H,A,_);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+_)}function Ht(A,_){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ft(H,A,_);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+_)}function wt(A,_){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Pt(H,A,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+_)}let Gt={[tr]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},Ne={[ln]:n.NEAREST,[ff]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Ll]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},Yt={[xf]:n.NEVER,[Yh]:n.ALWAYS,[_f]:n.LESS,[Xh]:n.LEQUAL,[vf]:n.EQUAL,[qh]:n.GEQUAL,[yf]:n.GREATER,[Mf]:n.NOTEQUAL};function oe(A,_){if(_.type===Wn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===vn||_.magFilter===Ll||_.magFilter===Na||_.magFilter===Di||_.minFilter===vn||_.minFilter===Ll||_.minFilter===Na||_.minFilter===Di)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Gt[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Gt[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Gt[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ne[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ne[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==Na&&_.minFilter!==Di||_.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function de(A,_){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",F),O(_));let ct=_.source,nt=f.get(ct);nt===void 0&&(nt={},f.set(ct,nt));let pt=j(_);if(pt!==A.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[pt].usedTimes++;let Mt=nt[A.__cacheKey];Mt!==void 0&&(nt[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&W(_)),A.__cacheKey=pt,A.__webglTexture=nt[pt].texture}return H}function st(A,_,H){return Math.floor(Math.floor(A/H)/_)}function gt(A,_,H,ct){let pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,H,ct,_.data);else{pt.sort((L,et)=>L.start-et.start);let Mt=0;for(let L=1;L<pt.length;L++){let et=pt[Mt],J=pt[L],_t=et.start+et.count,ut=st(J.start,_.width,4),mt=st(et.start,_.width,4);J.start<=_t+1&&ut===mt&&st(J.start+J.count-1,_.width,4)===ut?et.count=Math.max(et.count,J.start+J.count-et.start):(++Mt,pt[Mt]=J)}pt.length=Mt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let L=0,et=pt.length;L<et;L++){let J=pt[L],_t=Math.floor(J.start/4),ut=Math.ceil(J.count/4),mt=_t%_.width,kt=Math.floor(_t/_.width),se=ut,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,mt,kt,se,ht,H,ct,_.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ft(A,_,H){let ct=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ct=n.TEXTURE_3D);let nt=de(A,_),pt=_.source;e.bindTexture(ct,A.__webglTexture,n.TEXTURE0+H);let Mt=i.get(pt);if(pt.version!==Mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ht=ve.getPrimaries(ve.workingColorSpace),zt=_.colorSpace===Ui?null:ve.getPrimaries(_.colorSpace),ie=_.colorSpace===Ui||ht===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let tt=y(_.image,!1,s.maxTextureSize);tt=Vt(_,tt);let xt=r.convert(_.format,_.colorSpace),L=r.convert(_.type),et=w(_.internalFormat,xt,L,_.normalized,_.colorSpace,_.isVideoTexture);oe(ct,_);let J,_t=_.mipmaps,ut=_.isVideoTexture!==!0,mt=Mt.__version===void 0||nt===!0,kt=pt.dataReady,se=b(_,tt);if(_.isDepthTexture)et=x(_.format===Ni,_.type),mt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,xt,L,null));else if(_.isDataTexture)if(_t.length>0){ut&&mt&&e.texStorage2D(n.TEXTURE_2D,se,et,_t[0].width,_t[0].height);for(let ht=0,zt=_t.length;ht<zt;ht++)J=_t[ht],ut?kt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,xt,L,J.data):e.texImage2D(n.TEXTURE_2D,ht,et,J.width,J.height,0,xt,L,J.data);_.generateMipmaps=!1}else ut?(mt&&e.texStorage2D(n.TEXTURE_2D,se,et,tt.width,tt.height),kt&&gt(_,tt,xt,L)):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,xt,L,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ut&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,et,_t[0].width,_t[0].height,tt.depth);for(let ht=0,zt=_t.length;ht<zt;ht++)if(J=_t[ht],_.format!==ei)if(xt!==null)if(ut){if(kt)if(_.layerUpdates.size>0){let ie=eu(J.width,J.height,_.format,_.type);for(let Tt of _.layerUpdates){let Pe=J.data.subarray(Tt*ie/J.data.BYTES_PER_ELEMENT,(Tt+1)*ie/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,Tt,J.width,J.height,1,xt,Pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,tt.depth,xt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,et,J.width,J.height,tt.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,tt.depth,xt,L,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,et,J.width,J.height,tt.depth,0,xt,L,J.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ut&&mt&&e.texStorage2D(n.TEXTURE_2D,se,et,_t[0].width,_t[0].height);for(let ht=0,zt=_t.length;ht<zt;ht++)J=_t[ht],_.format!==ei?xt!==null?ut?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,xt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,et,J.width,J.height,0,J.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?kt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,xt,L,J.data):e.texImage2D(n.TEXTURE_2D,ht,et,J.width,J.height,0,xt,L,J.data)}else if(_.isDataArrayTexture)if(ut){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,et,tt.width,tt.height,tt.depth),kt)if(_.layerUpdates.size>0){let ht=eu(tt.width,tt.height,_.format,_.type);for(let zt of _.layerUpdates){let ie=tt.data.subarray(zt*ht/tt.data.BYTES_PER_ELEMENT,(zt+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,tt.width,tt.height,1,xt,L,ie)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,L,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,xt,L,tt.data);else if(_.isData3DTexture)ut?(mt&&e.texStorage3D(n.TEXTURE_3D,se,et,tt.width,tt.height,tt.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,L,tt.data)):e.texImage3D(n.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,xt,L,tt.data);else if(_.isFramebufferTexture){if(mt)if(ut)e.texStorage2D(n.TEXTURE_2D,se,et,tt.width,tt.height);else{let ht=tt.width,zt=tt.height;for(let ie=0;ie<se;ie++)e.texImage2D(n.TEXTURE_2D,ie,et,ht,zt,0,xt,L,null),ht>>=1,zt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ht=n.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),tt.parentNode!==ht){ht.appendChild(tt),u.add(_),ht.onpaint=zt=>{let ie=zt.changedElements;for(let Tt of u)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},ht.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let ie=n.RGBA,Tt=n.RGBA,Pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,Tt,Pe,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ut&&mt){let ht=Kt(_t[0]);e.texStorage2D(n.TEXTURE_2D,se,et,ht.width,ht.height)}for(let ht=0,zt=_t.length;ht<zt;ht++)J=_t[ht],ut?kt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,xt,L,J):e.texImage2D(n.TEXTURE_2D,ht,et,xt,L,J);_.generateMipmaps=!1}else if(ut){if(mt){let ht=Kt(tt);e.texStorage2D(n.TEXTURE_2D,se,et,ht.width,ht.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,L,tt)}else e.texImage2D(n.TEXTURE_2D,0,et,xt,L,tt);E(_)&&_.mipmapsAutoUpdate===!0&&M(ct),Mt.__version=pt.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Pt(A,_,H){if(_.image.length!==6)return;let ct=de(A,_),nt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let pt=i.get(nt);if(nt.version!==pt.__version||ct===!0){e.activeTexture(n.TEXTURE0+H);let Mt=ve.getPrimaries(ve.workingColorSpace),Q=_.colorSpace===Ui?null:ve.getPrimaries(_.colorSpace),tt=_.colorSpace===Ui||Mt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,et=[];for(let Tt=0;Tt<6;Tt++)!xt&&!L?et[Tt]=y(_.image[Tt],!0,s.maxCubemapSize):et[Tt]=L?_.image[Tt].image:_.image[Tt],et[Tt]=Vt(_,et[Tt]);let J=et[0],_t=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),mt=w(_.internalFormat,_t,ut,_.normalized,_.colorSpace),kt=_.isVideoTexture!==!0,se=pt.__version===void 0||ct===!0,ht=nt.dataReady,zt=b(_,J);oe(n.TEXTURE_CUBE_MAP,_);let ie;if(_.isDepthTexture){if(mt=x(_.format===Ni,_.type),se)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,J.width,J.height,0,_t,ut,null)}else if(xt){kt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,J.width,J.height);for(let Tt=0;Tt<6;Tt++){ie=et[Tt].mipmaps;for(let Pe=0;Pe<ie.length;Pe++){let nn=ie[Pe];_.format!==ei?_t!==null?kt?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,0,0,nn.width,nn.height,_t,nn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,mt,nn.width,nn.height,0,nn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,0,0,nn.width,nn.height,_t,ut,nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,mt,nn.width,nn.height,0,_t,ut,nn.data)}}}else{if(ie=_.mipmaps,kt&&se){ie.length>0&&zt++;let Tt=Kt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(L){kt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,et[Tt].width,et[Tt].height,_t,ut,et[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,et[Tt].width,et[Tt].height,0,_t,ut,et[Tt].data);for(let Pe=0;Pe<ie.length;Pe++){let Hi=ie[Pe].image[Tt].image;kt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,0,0,Hi.width,Hi.height,_t,ut,Hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,mt,Hi.width,Hi.height,0,_t,ut,Hi.data)}}else{kt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,_t,ut,et[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,_t,ut,et[Tt]);for(let Pe=0;Pe<ie.length;Pe++){let nn=ie[Pe];kt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,0,0,_t,ut,nn.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,mt,_t,ut,nn.image[Tt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=nt.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function bt(A,_,H,ct,nt,pt){let Mt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),tt=w(H.internalFormat,Mt,Q,H.normalized,H.colorSpace),xt=i.get(_),L=i.get(H);if(L.__renderTarget=_,!xt.__hasExternalTextures){let et=Math.max(1,_.width>>pt),J=Math.max(1,_.height>>pt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,tt,et,J,_.depth,0,Mt,Q,null):e.texImage2D(nt,pt,tt,et,J,0,Mt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),yt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,nt,L.__webglTexture,0,Ie(_)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,nt,L.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,_,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let ct=_.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,pt=x(_.stencilBuffer,nt),Mt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(_),pt,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(_),pt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,pt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,A)}else{let ct=_.textures;for(let nt=0;nt<ct.length;nt++){let pt=ct[nt],Mt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),tt=w(pt.internalFormat,Mt,Q,pt.normalized,pt.colorSpace);yt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(_),tt,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(_),tt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,tt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(A,_,H){let ct=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(_.depthTexture);nt.__renderTarget=_;let pt=ct?_.depthTexture.image[0]:_.depthTexture.image;(!nt.__webglTexture||pt.width!==_.width||pt.height!==_.height)&&(pt.width=_.width,pt.height=_.height,_.depthTexture.needsUpdate=!0),ct?wt(_.depthTexture,0):Et(_.depthTexture,0);let Mt=nt.__webglTexture,Q=Ie(_),tt=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,xt=_.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ti)yt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,Mt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,Mt,0);else if(_.depthTexture.format===Ni)yt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,Mt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(A){let _=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ct){let nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=ct}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)Bt(_.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?Bt(_.__webglFramebuffer[0],A,0):Bt(_.__webglFramebuffer,A,0);else if(H){_.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ct]),_.__webglDepthbuffer[ct]===void 0)_.__webglDepthbuffer[ct]=n.createRenderbuffer(),ee(_.__webglDepthbuffer[ct],A,!1);else{let nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=_.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ee(_.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(A,_,H){let ct=i.get(A);_!==void 0&&bt(ct.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&fe(A)}function Ee(A){let _=A.texture,H=i.get(A),ct=i.get(_);A.addEventListener("dispose",B),O(A);let nt=A.textures,pt=A.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=_.version,a.memory.textures++),pt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let tt=0;tt<_.mipmaps.length;tt++)H.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let Q=0,tt=nt.length;Q<tt;Q++){let xt=i.get(nt[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&yt(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let xt=r.convert(tt.format,tt.colorSpace),L=r.convert(tt.type),et=w(tt.internalFormat,xt,L,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),J=Ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),oe(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)bt(H.__webglFramebuffer[Q][tt],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else bt(H.__webglFramebuffer[Q],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let Q=0,tt=nt.length;Q<tt;Q++){let xt=nt[Q],L=i.get(xt),et=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(et=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,L.__webglTexture),oe(et,xt),bt(H.__webglFramebuffer,A,xt,n.COLOR_ATTACHMENT0+Q,et,0),E(xt)&&M(et)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,ct.__webglTexture),oe(Q,_),_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)bt(H.__webglFramebuffer[tt],A,_,n.COLOR_ATTACHMENT0,Q,tt);else bt(H.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,Q,0);E(_)?M(Q):_.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&fe(A)}function U(A){let _=A.textures;for(let H=0,ct=_.length;H<ct;H++){let nt=_[H];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let pt=R(A),Mt=i.get(nt).__webglTexture;e.bindTexture(pt,Mt),M(pt),e.unbindTexture()}}}let qe=[];function ce(A){if(A.samples>0){if(yt(A)===!1){let _=A.textures,H=A.width,ct=A.height,nt=n.COLOR_BUFFER_BIT,pt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(A),Q=_.length>1;if(Q)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let L=i.get(_[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,H,ct,0,0,H,ct,nt,n.NEAREST),l===!0&&(qe.length=0,qe.push(n.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qe.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let L=i.get(_[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function yt(A){let _=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ve(A){let _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Vt(A,_){let H=A.colorSpace,ct=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Jr&&H!==Ui&&(ve.getTransfer(H)===Ce?(ct!==ei||nt!==Rn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",H)),_}function Kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=it,this.getTextureUnits=rt,this.setTextureUnits=Lt,this.setTexture2D=Et,this.setTexture2DArray=Dt,this.setTexture3D=Ht,this.setTextureCube=wt,this.rebindTextures=ge,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=yt,this.dispose=V}function Qv(n,t){function e(i,s=Ui){let r,a=ve.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return n.BYTE;if(i===zh)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Wh)return n.RGB;if(i===ei)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===is)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===Ua||i===Fa||i===Oa||i===Ba)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Hl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===ka||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===Xl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===pc||i===za||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ai{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new mu,m={},y=e.getContextAttributes(),E=null,M=null,R=[],w=[],x=new ot,b=null,O=null,I=new on;I.viewport=new Oe;let F=new on;F.viewport=new Oe;let B=[I,F],Y=new Al,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Et=R[j];return Et===void 0&&(Et=new sr,R[j]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(j){let Et=R[j];return Et===void 0&&(Et=new sr,R[j]=Et),Et.getGripSpace()},this.getHand=function(j){let Et=R[j];return Et===void 0&&(Et=new sr,R[j]=Et),Et.getHandSpace()};function Z(j){let Et=w.indexOf(j.inputSource);if(Et===-1)return;let Dt=R[Et];Dt!==void 0&&(Dt.update(j.inputSource,j.frame,c||a),Dt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",at);for(let j=0;j<R.length;j++){let Et=w[j];Et!==null&&(w[j]=null,R[j].disconnect(Et))}D=null,V=null,p.reset();for(let j in m)delete m[j];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,M=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),O!==null){let j=O.camera;j.fov=O.fov,j.zoom=O.zoom,j.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Ht=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=y.stencil?Ni:Ti,Ht=y.stencil?As:Qn);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:ei,type:Rn,depthTexture:new Ci(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(j){for(let Et=0;Et<j.removed.length;Et++){let Dt=j.removed[Et],Ht=w.indexOf(Dt);Ht>=0&&(w[Ht]=null,R[Ht].disconnect(Dt))}for(let Et=0;Et<j.added.length;Et++){let Dt=j.added[Et],Ht=w.indexOf(Dt);if(Ht===-1){for(let Gt=0;Gt<R.length;Gt++)if(Gt>=w.length){w.push(Dt),Ht=Gt;break}else if(w[Gt]===null){w[Gt]=Dt,Ht=Gt;break}if(Ht===-1)break}let wt=R[Ht];wt&&wt.connect(Dt)}}function $(j,Et){Et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Et=j.near,Dt=j.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),Y.near=F.near=I.near=Et,Y.far=F.far=I.far=Dt,(D!==Y.near||V!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),D=Y.near,V=Y.far),Y.layers.mask=j.layers.mask|6,I.layers.mask=Y.layers.mask&-5,F.layers.mask=Y.layers.mask&-3;let Ht=j.parent,wt=Y.cameras;$(Y,Ht);for(let Gt=0;Gt<wt.length;Gt++)$(wt[Gt],Ht);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&j.isPerspectiveCamera&&(O={camera:j,fov:j.fov,zoom:j.zoom}),it(j,Y,Ht)};function it(j,Et,Dt){Dt===null?j.matrix.copy(Et.matrixWorld):(j.matrix.copy(Dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Et.projectionMatrix),j.projectionMatrixInverse.copy(Et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ta*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(j){return m[j]};let rt=null;function Lt(j,Et){if(h=Et.getViewerPose(c||a),g=Et,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ht=!1;Dt.length!==Y.cameras.length&&(Y.cameras.length=0,Ht=!0);for(let Yt=0;Yt<Dt.length;Yt++){let oe=Dt[Yt],de=null;if(f!==null)de=f.getViewport(oe);else{let gt=u.getViewSubImage(d,oe);de=gt.viewport,Yt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let st=B[Yt];st===void 0&&(st=new on,st.layers.enable(Yt),st.viewport=new Oe,B[Yt]=st),st.matrix.fromArray(oe.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(oe.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(de.x,de.y,de.width,de.height),Yt===0&&(Y.matrix.copy(st.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ht===!0&&Y.cameras.push(st)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Yt=u.getDepthInformation(Dt[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Yt=0;Yt<Dt.length;Yt++){let oe=Dt[Yt].camera;if(oe){let de=m[oe];de||(de=new ma,m[oe]=de);let st=u.getCameraImage(oe);de.sourceTexture=st}}}}for(let Dt=0;Dt<R.length;Dt++){let Ht=w[Dt],wt=R[Dt];Ht!==null&&wt!==void 0&&wt.update(Ht,Et,c||a)}rt&&rt(j,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),g=null}let Xt=new r0;Xt.setAnimationLoop(Lt),this.setAnimationLoop=function(j){rt=j},this.dispose=function(){}}},ny=new be,m0=new jt;m0.set(-1,0,0,0,1,0,0,0,1);function iy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(m0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,t,e,i){let s={},r={};function a(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let R=E.program;i.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=n.createBuffer(),M=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,x=M.length;w<x;w++){let b=M[w];if(Array.isArray(b))for(let O=0,I=b.length;O<I;O++)h(b[O],w,O,R);else h(b,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,M,R){if(d(y,E,M,R)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let I=x[O],F=v(I,!0);u(I,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,R){let w=y.value,x=E+"_"+M;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let b=R[x],O=!1;for(let I=0;I<w.length;I++)f(w[I],b,I)===!0&&(O=!0);return O}return f(w,R,x)}function f(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let R=E[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let E=y.uniforms,M=0,R=16;for(let x=0,b=E.length;x<b;x++){let O=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,F=O.length;I<F;I++){let B=O[I],Y=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(E[x])||Array.isArray(B.value),V=M;for(let W=0,at=Y.length;W<at;W++){let $=Y[W],it=v($,D),rt=M%R,Lt=rt%it.boundary,Xt=rt+Lt;M+=Lt,Xt!==0&&R-Xt<it.storage&&(M+=R-Xt),W===0&&(V=M),M+=it.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((M-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let w=M%R;return w>0&&(M+=R-w),y.__size=M,y.__cache={},this}function v(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function ay(){return hi===null&&(hi=new ca(ry,16,16,is,ti),hi.name="DFG_LUT",hi.minFilter=vn,hi.magFilter=vn,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Xa=class{constructor(t={}){let{canvas:e=Sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,p=new Set([kl,Bl,Ol]),m=new Set([Rn,Qn,xr,As,Nl,Ul]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,w=null,x=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,Y=null,D=null,V=null;this._outputColorSpace=an;let Z=0,W=0,at=null,$=-1,it=null,rt=new Oe,Lt=new Oe,Xt=null,j=new $t(0),Et=0,Dt=e.width,Ht=e.height,wt=1,Gt=null,Ne=null,Yt=new Oe(0,0,Dt,Ht),oe=new Oe(0,0,Dt,Ht),de=!1,st=new $i,gt=new al,ft=!1,Pt=!1,bt=new be,ee=new P,Bt=new Oe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ee(){return at===null?wt:1}let U=i;function qe(S,N){return e.getContext(S,N)}let ce,Ie,yt,Ve,Vt,Kt,A,_,H,ct,nt,pt,Mt,Q,tt,xt,L,et,J,_t,ut,mt,kt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let N="webgl2";if(U=qe(N,S),U===null)throw qe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(S){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Jt("WebGLRenderer: "+S.message),S}function se(){ce=new x_(U),ce.init(),ut=new Qv(U,ce),Ie=new a_(U,ce,t,ut),yt=new Kv(U,ce),Ie.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),Y=U.createFramebuffer(),D=U.createFramebuffer(),V=U.createFramebuffer(),Ve=new y_(U),Vt=new Ov,Kt=new jv(U,ce,yt,Vt,Ie,ut,Ve),A=new g_(I),_=new Sm(U),mt=new s_(U,_),H=new __(U,_,Ve,mt),ct=new S_(U,H,_,mt,Ve),et=new M_(U,Ie,Kt),tt=new o_(Vt),nt=new Fv(I,A,ce,Ie,mt,tt),pt=new iy(I,Vt),Mt=new kv,Q=new Xv(ce),L=new i_(I,A,yt,ct,g,l),xt=new Jv(I,ct,Ie),kt=new sy(U,Ve,Ie,yt),J=new r_(U,ce,Ve),_t=new v_(U,ce,Ve),Ve.programs=nt.programs,I.capabilities=Ie,I.extensions=ce,I.properties=Vt,I.renderLists=Mt,I.shadowMap=xt,I.state=yt,I.info=Ve}v!==Rn&&(O=new E_(v,e.width,e.height,o,s,r));let ht=new gu(I,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=ce.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ce.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(S){S!==void 0&&(wt=S,this.setSize(Dt,Ht,!1))},this.getSize=function(S){return S.set(Dt,Ht)},this.setSize=function(S,N,X=!0){if(ht.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=S,Ht=N,e.width=Math.floor(S*wt),e.height=Math.floor(N*wt),X===!0&&(e.style.width=S+"px",e.style.height=N+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Dt*wt,Ht*wt).floor()},this.setDrawingBufferSize=function(S,N,X){Dt=S,Ht=N,wt=X,e.width=Math.floor(S*X),e.height=Math.floor(N*X),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===Rn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(Yt)},this.setViewport=function(S,N,X,z){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,N,X,z),yt.viewport(rt.copy(Yt).multiplyScalar(Ee()).round())},this.getScissor=function(S){return S.copy(oe)},this.setScissor=function(S,N,X,z){S.isVector4?oe.set(S.x,S.y,S.z,S.w):oe.set(S,N,X,z),yt.scissor(Lt.copy(oe).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){yt.setScissorTest(de=S)},this.setOpaqueSort=function(S){Gt=S},this.setTransparentSort=function(S){Ne=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,X=!0){let z=0;if(S){let G=!1;if(at!==null){let St=at.texture.format;G=p.has(St)}if(G){let St=at.texture.type,Nt=m.has(St),vt=L.getClearColor(),Rt=L.getClearAlpha(),Ot=vt.r,te=vt.g,xe=vt.b;Nt?(y[0]=Ot,y[1]=te,y[2]=xe,y[3]=Rt,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=Ot,E[1]=te,E[2]=xe,E[3]=Rt,U.clearBufferiv(U.COLOR,0,E))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L.dispose(),Mt.dispose(),Q.dispose(),Kt.dispose(),Vt.dispose(),A.dispose(),ct.dispose(),H.dispose(),mt.dispose(),kt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ku),ht.removeEventListener("sessionend",ju),fs.stop()};function zt(S){S.preventDefault(),Qr("WebGLRenderer: Context Lost."),F=!0}function ie(){Qr("WebGLRenderer: Context Restored."),F=!1;let S=Ve.autoReset,N=xt.enabled,X=xt.autoUpdate,z=xt.needsUpdate,G=xt.type;se(),Ve.autoReset=S,xt.enabled=N,xt.autoUpdate=X,xt.needsUpdate=z,xt.type=G}function Tt(S){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Pe(S){let N=S.target;N.removeEventListener("dispose",Pe),nn(N)}function nn(S){Hi(S),Vt.remove(S)}function Hi(S){let N=Vt.get(S).programs;N!==void 0&&(N.forEach(function(X){nt.releaseProgram(X)}),S.isShaderMaterial&&nt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,X,z,G,St){N===null&&(N=fe);let Nt=G.isMesh&&G.matrixWorld.determinantAffine()<0,vt=hp(S,N,X,z,G);yt.setMaterial(z,Nt);let Rt=X.index,Ot=1;if(z.wireframe===!0){if(Rt=H.getWireframeAttribute(X),Rt===void 0)return;Ot=2}let te=X.drawRange,xe=X.attributes.position,Ut=te.start*Ot,_e=(te.start+te.count)*Ot;St!==null&&(Ut=Math.max(Ut,St.start*Ot),_e=Math.min(_e,(St.start+St.count)*Ot)),Rt!==null?(Ut=Math.max(Ut,0),_e=Math.min(_e,Rt.count)):xe!=null&&(Ut=Math.max(Ut,0),_e=Math.min(_e,xe.count));let Ye=_e-Ut;if(Ye<0||Ye===1/0)return;mt.setup(G,z,vt,X,Rt);let De,Le=J;if(Rt!==null&&(De=_.get(Rt),Le=_t,Le.setIndex(De)),G.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*Ee()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(G.isLine){let un=z.linewidth;un===void 0&&(un=1),yt.setLineWidth(un*Ee()),G.isLineSegments?Le.setMode(U.LINES):G.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else G.isPoints?Le.setMode(U.POINTS):G.isSprite&&Le.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let un=G._multiDrawStarts,Ft=G._multiDrawCounts,xn=G._multiDrawCount,Te=Rt?_.get(Rt).bytesPerElement:1,ps=Vt.get(z).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)ps.setValue(U,"_gl_DrawID",dn),Le.render(un[dn]/Te,Ft[dn])}else if(G.isInstancedMesh)Le.renderInstances(Ut,Ye,G.count);else if(X.isInstancedBufferGeometry){let un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,un);Le.renderInstances(Ut,Ye,Ft)}else Le.render(Ut,Ye)};function Ju(S,N,X,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),ft===!0&&tt.setState(S,X,!1),S.transparent===!0&&S.side===Vn&&S.forceSinglePass===!1?(S.side=je,S.needsUpdate=!0,Ur(S,N,z),S.side=ns,S.needsUpdate=!0,Ur(S,N,z),S.side=Vn):Ur(S,N,z)}this.compile=function(S,N,X=null){X===null&&(X=S),B!==null&&B.renderStart(S,N,X),w=Q.get(X),w.init(N),b.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Pt),ft===!0&&tt.setGlobalState(this.clippingPlanes,N),B!==null&&xt.render(w.state.shadowsArray,X,N);let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let St=G.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let vt=St[Nt];Ju(vt,X,N,G),z.add(vt)}else Ju(St,X,N,G),z.add(St)}),w=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,N,X=null){let z=this.compile(S,N,X);return new Promise(G=>{function St(){if(z.forEach(function(Nt){let Rt=Vt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&z.delete(Nt)}),z.size===0){G(S);return}setTimeout(St,10)}ce.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Bc=null;function lp(S){Bc&&Bc(S)}function Ku(){fs.stop()}function ju(){fs.start()}let fs=new r0;fs.setAnimationLoop(lp),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(S){Bc=S,ht.setAnimationLoop(S),S===null?fs.stop():fs.start()},ht.addEventListener("sessionstart",Ku),ht.addEventListener("sessionend",ju),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(S,N);let X=ht.enabled===!0&&ht.isPresenting===!0,z=O!==null&&(at===null||X)&&O.begin(I,at);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(N),N=ht.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,at),w=Q.get(S,b.length),w.init(N),w.state.textureUnits=Kt.getTextureUnits(),b.push(w),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?gt.setFromArrayCamera(N):st.setFromProjectionMatrix(bt,Hn,N.reversedDepth),Pt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Pt),R=Mt.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&kc(Nt,N,-1/0,I.sortObjects)}kc(S,N,0,I.sortObjects),R.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(Gt,Ne),ge=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ge&&L.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ft===!0&&tt.beginShadows();let G=w.state.shadowsArray;if(xt.render(G,S,N),ft===!0&&tt.endShadows(),(z&&O.hasRenderPass())===!1){let Nt=R.opaque,vt=R.transmissive;if(w.setupLights(),N.isArrayCamera){let Rt=N.cameras;if(vt.length>0)for(let Ot=0,te=Rt.length;Ot<te;Ot++){let xe=Rt[Ot];td(Nt,vt,S,xe)}ge&&L.render(S);for(let Ot=0,te=Rt.length;Ot<te;Ot++){let xe=Rt[Ot];Qu(R,S,xe,xe.viewport)}}else vt.length>0&&td(Nt,vt,S,N),ge&&L.render(S),Qu(R,S,N)}at!==null&&W===0&&(Kt.updateMultisampleRenderTarget(at),Kt.updateRenderTargetMipmap(at)),z&&O.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),mt.resetDefaultState(),$=-1,it=null,b.pop(),b.length>0?(w=b[b.length-1],Kt.setTextureUnits(w.state.textureUnits),ft===!0&&tt.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function kc(S,N,X,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Nt=N.isArrayCamera?gt:st;if(!S.frustumCulled||S.intersectsFrustum(Nt)){z&&Bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(bt);let vt=ct.update(S),Rt=S.material;Rt.visible&&R.push(S,vt,Rt,X,Bt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Nt=N.isArrayCamera?gt:st;if(!S.frustumCulled||S.intersectsFrustum(Nt)){let vt=ct.update(S),Rt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Bt.copy(S.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Bt.copy(vt.boundingSphere.center)),Bt.applyMatrix4(S.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){let Ot=vt.groups;for(let te=0,xe=Ot.length;te<xe;te++){let Ut=Ot[te],_e=Rt[Ut.materialIndex];_e&&_e.visible&&R.push(S,vt,_e,X,Bt.z,Ut,N)}}else Rt.visible&&R.push(S,vt,Rt,X,Bt.z,null,N)}}}let St=S.children;for(let Nt=0,vt=St.length;Nt<vt;Nt++)kc(St[Nt],N,X,z)}function Qu(S,N,X,z){let{opaque:G,transmissive:St,transparent:Nt}=S;w.setupLightsView(X),ft===!0&&tt.setGlobalState(I.clippingPlanes,X),z&&yt.viewport(rt.copy(z)),G.length>0&&mo(G,N,X),St.length>0&&mo(St,N,X),Nt.length>0&&mo(Nt,N,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function td(S,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ut=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Ln(1,1,{generateMipmaps:!0,type:Ut?ti:Rn,minFilter:Di,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let St=w.state.transmissionRenderTarget[z.id],Nt=z.viewport||rt;St.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let vt=I.getRenderTarget(),Rt=I.getActiveCubeFace(),Ot=I.getActiveMipmapLevel();I.setRenderTarget(St),I.getClearColor(j),Et=I.getClearAlpha(),Et<1&&I.setClearColor(16777215,.5),I.clear(),ge&&L.render(X);let te=I.toneMapping;I.toneMapping=ci;let xe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ft===!0&&tt.setGlobalState(I.clippingPlanes,z),mo(S,X,z),Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let _e=0,Ye=N.length;_e<Ye;_e++){let De=N[_e],{object:Le,geometry:un,material:Ft,group:xn}=De;if(Ft.side===Vn&&Le.layers.test(z.layers)){let Te=Ft.side;Ft.side=je,Ft.needsUpdate=!0,ed(Le,X,z,un,Ft,xn),Ft.side=Te,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St))}I.setRenderTarget(vt,Rt,Ot),I.setClearColor(j,Et),xe!==void 0&&(z.viewport=xe),I.toneMapping=te}function mo(S,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,St=S.length;G<St;G++){let Nt=S[G],{object:vt,geometry:Rt,group:Ot}=Nt,te=Nt.material;te.allowOverride===!0&&z!==null&&(te=z),vt.layers.test(X.layers)&&ed(vt,N,X,Rt,te,Ot)}}function ed(S,N,X,z,G,St){B!==null&&G.isNodeMaterial&&B.setObject(S,G),S.onBeforeRender(I,N,X,z,G,St),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(I,N,X,z,S,St),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=je,G.needsUpdate=!0,I.renderBufferDirect(X,N,z,G,S,St),G.side=ns,G.needsUpdate=!0,I.renderBufferDirect(X,N,z,G,S,St),G.side=Vn):I.renderBufferDirect(X,N,z,G,S,St),S.onAfterRender(I,N,X,z,G,St)}function nd(S){let N=0;for(let X of S)X.texture!==null&&N++;return N}function Ur(S,N,X){N.isScene!==!0&&(N=fe);let z=Vt.get(S),G=w.state.lights,St=w.state.shadowsArray,Nt=G.state.version,vt=nt.getParameters(S,G.state,St,N,X,w.state.lightProbeGridArray),Rt=nt.getProgramCacheKey(vt),Ot=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let te=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,te),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",Pe),Ot=new Map,z.programs=Ot,z.programVariants=new Map);let xe=Ot.get(Rt);if(xe!==void 0){if(z.currentProgram===xe&&z.lightsStateVersion===Nt)return sd(S,vt),xe}else vt.uniforms=nt.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,X,vt),S.onBeforeCompile(vt,I),xe=nt.acquireProgram(vt,Rt),Ot.set(Rt,xe),z.uniforms=vt.uniforms;let Ut=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=tt.uniform),sd(S,vt),z.needsLights=dp(S),z.lightsStateVersion=Nt,z.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.sunLights.value=G.state.sun,Ut.sunLightShadows.value=G.state.sunShadow,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.sunShadowMatrix.value=G.state.sunShadowMatrix,Ut.sunShadowCascade.value=G.state.sunShadowCascade,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=nd(w.state.lightProbeGridArray),z.currentProgram=xe,z.uniformsList=null,xe}function cp(S,N,X,z,G){let St=Vt.get(S),Nt=St.currentProgram.id+","+z+","+G,vt=St.programVariants.get(Nt);return vt===void 0?(vt=Ur(S,N,X),St.programVariants.set(Nt,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=z,St.toneMapping=G),vt}function id(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=_r.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function sd(S,N){let X=Vt.get(S);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function hp(S,N,X,z,G){N.isScene!==!0&&(N=fe),Kt.resetTextureUnits();let St=N.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,vt=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ve.workingColorSpace,Rt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ot=A.get(z.envMap||Nt,Rt),te=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,xe=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!X.morphAttributes.position,_e=!!X.morphAttributes.normal,Ye=!!X.morphAttributes.color,De=ci;z.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=I.toneMapping);let Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=Le!==void 0?Le.length:0,Ft=Vt.get(z),xn=w.state.lights;if(ft===!0&&(Pt===!0||S!==it)){let ke=S===it&&z.id===$;tt.setState(z,S,ke)}let Te=!1,ps=!1;z.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==xn.state.version||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==Ot||z.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==tt.numPlanes||Ft.numIntersection!==tt.numIntersection)||Ft.vertexAlphas!==te||Ft.vertexTangents!==xe||Ft.morphTargets!==Ut||Ft.morphNormals!==_e||Ft.morphColors!==Ye||Ft.morphTargetsCount!==un||Ft.numLightProbeGrids!==nd(w.state.lightProbeGridArray)?Te=!0:(Ft.outputColorSpace!==vt||Ft.toneMapping!==De)&&(ps=!0):(Te=!0,Ft.__version=z.version);let dn=Ft.currentProgram;(Te===!0||ps===!0)&&(dn=ps===!0?cp(z,N,G,vt,De):Ur(z,N,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,dn,Ft));let go=!1,Gi=!1,ms=!1,Se=dn.getUniforms(),cn=Ft.uniforms;if(yt.useProgram(dn.program)&&(go=!0,Gi=!0,ms=!0),z.id!==$&&($=z.id,Gi=!0),go||it!==S){yt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",S.projectionMatrix),Se.setValue(U,"viewMatrix",S.matrixWorldInverse);let sn=Se.map.cameraPosition;sn!==void 0&&sn.setValue(U,ee.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Se.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),it!==S&&(it=S,Gi=!0,ms=!0)}if(Ft.needsLights&&(xn.state.sunShadowMap.length>0&&Se.setValue(U,"sunShadowMap",xn.state.sunShadowMap,Kt),xn.state.directionalShadowMap.length>0&&Se.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,Kt),xn.state.spotShadowMap.length>0&&Se.setValue(U,"spotShadowMap",xn.state.spotShadowMap,Kt),xn.state.pointShadowMap.length>0&&Se.setValue(U,"pointShadowMap",xn.state.pointShadowMap,Kt)),G.isSkinnedMesh){Se.setOptional(U,G,"bindMatrix"),Se.setOptional(U,G,"bindMatrixInverse");let ke=G.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Se.setValue(U,"boneTexture",ke.boneTexture,Kt))}G.isBatchedMesh&&(Se.setOptional(U,G,"batchingTexture"),Se.setValue(U,"batchingTexture",G._matricesTexture,Kt),Se.setOptional(U,G,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",G._indirectTexture,Kt),Se.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",G._colorsTexture,Kt));let qn=X.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&et.update(G,X,dn),(Gi||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,Se.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(cn.envMapIntensity.value=N.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=ay()),Gi){if(Se.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ft.needsLights&&up(cn,ms),St&&z.fog===!0&&pt.refreshFogUniforms(cn,St),pt.refreshMaterialUniforms(cn,z,wt,Ht,w.state.transmissionRenderTarget[S.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ke=M,sn=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(ke.textures[sn]=_i.texture,ke.min[sn]=_i.boundingBox.min,ke.max[sn]=_i.boundingBox.max,ke.resolution[sn]=_i.resolution,sn++);for(let _i in ke)ke[_i].length=sn;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution}_r.upload(U,id(Ft),cn,Kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(U,id(Ft),cn,Kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Se.setValue(U,"center",G.center),Se.setValue(U,"modelViewMatrix",G.modelViewMatrix),Se.setValue(U,"normalMatrix",G.normalMatrix),Se.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let ke=z.uniformsGroups;for(let sn=0,_i=ke.length;sn<_i;sn++){let ad=ke[sn];kt.update(ad,dn),kt.bind(ad,dn)}}return dn}function up(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function dp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(S,N,X){let z=Vt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Vt.get(S.texture).__webglTexture=N,Vt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let X=Vt.get(S);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,X=0){at=S,Z=N,W=X;let z=null,G=!1,St=!1;if(S){let vt=Vt.get(S);if(vt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),rt.copy(S.viewport),Lt.copy(S.scissor),Xt=S.scissorTest,yt.viewport(rt),yt.scissor(Lt),yt.setScissorTest(Xt),$=-1;return}else if(vt.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if(vt.__hasExternalTextures)Kt.rebindTextures(S,Vt.get(S.texture).__webglTexture,Vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let te=S.depthTexture;if(vt.__boundDepthTexture!==te){if(te!==null&&Vt.has(te)&&(S.width!==te.image.width||S.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(St=!0);let Ot=Vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?z=Ot[N][X]:z=Ot[N],G=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?z=Vt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[X]:z=Ot,rt.copy(S.viewport),Lt.copy(S.scissor),Xt=S.scissorTest}else rt.copy(Yt).multiplyScalar(wt).floor(),Lt.copy(oe).multiplyScalar(wt).floor(),Xt=de;if(X!==0&&(z=Y),yt.bindFramebuffer(U.FRAMEBUFFER,z)&&yt.drawBuffers(S,z),yt.viewport(rt),yt.scissor(Lt),yt.setScissorTest(Xt),G){let vt=Vt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,X)}else if(St){let vt=N;for(let Rt=0;Rt<S.textures.length;Rt++){let Ot=Vt.get(S.textures[Rt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Rt,Ot.__webglTexture,X,vt)}}else if(S!==null&&X!==0){let vt=Vt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,X)}$=-1};function rd(S){let N=Vt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Ie.textureFormatReadable(S.format),N.__typeReadable=Ie.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,X,z,G,St,Nt,vt=0){if(!(S&&S.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){yt.bindFramebuffer(U.FRAMEBUFFER,Rt);try{let Ot=S.textures[vt],te=Ot.format,xe=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Ut=rd(Ot);if(Ut.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&X>=0&&X<=S.height-G&&U.readPixels(N,X,z,G,ut.convert(te),ut.convert(xe),St)}finally{let Ot=at!==null?Vt.get(at).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,N,X,z,G,St,Nt,vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(N>=0&&N<=S.width-z&&X>=0&&X<=S.height-G){yt.bindFramebuffer(U.FRAMEBUFFER,Rt);let Ot=S.textures[vt],te=Ot.format,xe=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Ut=rd(Ot);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),U.readPixels(N,X,z,G,ut.convert(te),ut.convert(xe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ye=at!==null?Vt.get(at).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ye);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ef(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(De),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,X=0){let z=Math.pow(2,-X),G=Math.floor(S.image.width*z),St=Math.floor(S.image.height*z),Nt=N!==null?N.x:0,vt=N!==null?N.y:0;Kt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Nt,vt,G,St),yt.unbindTexture()},this.copyTextureToTexture=function(S,N,X=null,z=null,G=0,St=0){let Nt,vt,Rt,Ot,te,xe,Ut,_e,Ye,De=S.isCompressedTexture?S.mipmaps[St]:S.image;if(X!==null)Nt=X.max.x-X.min.x,vt=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,te=X.min.y,xe=X.isBox3?X.min.z:0;else{let Se=Math.pow(2,-G);Nt=Math.floor(De.width*Se),vt=Math.floor(De.height*Se),S.isDataArrayTexture?Rt=De.depth:S.isData3DTexture?Rt=Math.floor(De.depth*Se):Rt=1,Ot=0,te=0,xe=0}z!==null?(Ut=z.x,_e=z.y,Ye=z.z):(Ut=0,_e=0,Ye=0);let Le=ut.convert(N.format),un=ut.convert(N.type),Ft;N.isData3DTexture?(Kt.setTexture3D(N,0),Ft=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Ft=U.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Ft=U.TEXTURE_2D),yt.activeTexture(U.TEXTURE0),yt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),yt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),yt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let xn=yt.getParameter(U.UNPACK_ROW_LENGTH),Te=yt.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=yt.getParameter(U.UNPACK_SKIP_PIXELS),dn=yt.getParameter(U.UNPACK_SKIP_ROWS),go=yt.getParameter(U.UNPACK_SKIP_IMAGES);yt.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),yt.pixelStorei(U.UNPACK_SKIP_ROWS,te),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let Gi=S.isDataArrayTexture||S.isData3DTexture,ms=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Se=Vt.get(S),cn=Vt.get(N),qn=Vt.get(Se.__renderTarget),ke=Vt.get(cn.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,qn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let sn=0;sn<Rt;sn++)Gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(S).__webglTexture,G,xe+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(N).__webglTexture,St,Ye+sn)),U.blitFramebuffer(Ot,te,Ot+Nt,te+vt,Ut,_e,Ut+Nt,_e+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Vt.has(S)){let Se=Vt.get(S),cn=Vt.get(N);yt.bindFramebuffer(U.READ_FRAMEBUFFER,D),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let qn=0;qn<Rt;qn++)Gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,G,xe+qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,G),ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,St,Ye+qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,St),G!==0?U.blitFramebuffer(Ot,te,Ot+Nt,te+vt,Ut,_e,Ut+Nt,_e+vt,U.COLOR_BUFFER_BIT,U.NEAREST):ms?U.copyTexSubImage3D(Ft,St,Ut,_e,Ye+qn,Ot,te,Nt,vt):U.copyTexSubImage2D(Ft,St,Ut,_e,Ot,te,Nt,vt);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ms?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ft,St,Ut,_e,Ye,Nt,vt,Rt,Le,un,De.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,St,Ut,_e,Ye,Nt,vt,Rt,Le,De.data):U.texSubImage3D(Ft,St,Ut,_e,Ye,Nt,vt,Rt,Le,un,De):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Ut,_e,Nt,vt,Le,un,De.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Ut,_e,De.width,De.height,Le,De.data):U.texSubImage2D(U.TEXTURE_2D,St,Ut,_e,Nt,vt,Le,un,De);yt.pixelStorei(U.UNPACK_ROW_LENGTH,xn),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),yt.pixelStorei(U.UNPACK_SKIP_ROWS,dn),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,go),St===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ft),yt.unbindTexture()},this.initRenderTarget=function(S){Vt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),yt.unbindTexture()},this.resetState=function(){Z=0,W=0,at=null,yt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var $a=class extends Ai{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new oi;t.deleteAttribute("uv");let e=new Ii({side:je}),i=new Ii,s=new Ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ri(t,i,6),o=new Be;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pe(t,yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new pe(t,yr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new pe(t,yr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new pe(t,yr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new pe(t,yr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new pe(t,yr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function yr(n){return new Ca({color:0,emissive:16777215,emissiveIntensity:n})}var xu=new Map;function T(n,t={}){let e=n+JSON.stringify(t);if(!xu.has(e)){let i=new Ii({color:n,roughness:t.r??.7,metalness:t.m??0,...t.extra||{}});t.e&&(i.emissive=new $t(t.e),i.emissiveIntensity=t.ei??1),t.t!=null&&(i.transparent=!0,i.opacity=t.t,i.depthWrite=t.t>.8),t.ds&&(i.side=Vn),t.flat&&(i.flatShading=!0),xu.set(e,i)}return xu.get(e)}var Wt=(n=13159634,t=.3)=>T(n,{m:.9,r:t}),dt=(n=10119740)=>T(n,{r:.85}),di=n=>T(n,{r:.45}),Mr=(n=10475712,t=.55)=>T(n,{r:.08,m:.1,t}),_u=new Map;function rs(n,t){return _u.has(n)||_u.set(n,t()),_u.get(n)}function as(n,t,e,i=0,s=0,r=0,a=0,o=0,l=0){let c=new pe(t,e);return c.position.set(i,s,r),c.rotation.set(a,o,l),c.castShadow=!0,c.receiveShadow=!0,n.add(c),c}function k(n,t,e,i,s,r,a,o,l,c,h){let u=as(n,rs("box",()=>new oi(1,1,1)),t,r,a,o,l,c,h);return u.scale.set(e,i,s),u}function K(n,t,e,i,s,r,a,o,l,c,h,u=16){return as(n,rs(`c${e},${i},${s},${u}`,()=>new li(e,i,s,u)),t,r,a,o,l,c,h)}function Ct(n,t,e,i,s,r,a=1,o=1,l=1,c=16){let h=as(n,rs(`s${e},${c}`,()=>new Zi(e,c,Math.max(6,c*.75|0))),t,i,s,r);return h.scale.set(a,o,l),h}function ne(n,t,e,i,s,r,a,o,l,c,h=12){return as(n,rs(`k${e},${i},${h}`,()=>new ga(e,i,h)),t,s,r,a,o,l,c)}function We(n,t,e,i,s,r,a,o,l,c,h=Math.PI*2,u=24){return as(n,rs(`t${e},${i},${h},${u}`,()=>new Ra(e,i,8,u,h)),t,s,r,a,o,l,c)}function gn(n,t,e,i,s,r,a=20){let o="l"+e.join(",")+a;return as(n,rs(o,()=>new Ta(e.map(l=>new ot(l[0],l[1])),a)),t,i,s,r)}function Me(n,t,e,i,s,r,a,o,l,c,h=0){let u="x"+e.join(",")+i+h,d=rs(u,()=>{let f=new cr(e.map(v=>new ot(v[0],v[1]))),g=new wa(f,{depth:i,bevelEnabled:h>0,bevelThickness:h,bevelSize:h,bevelSegments:1,curveSegments:6});return g.translate(0,0,-i/2),g});return as(n,d,t,s,r,a,o,l,c)}function Un(n,t,e,i,s,r,a,o=0,l=0,c=0){let h=as(n,rs(`p${e},${i}`,()=>new An(e,i)),t,s,r,a,o,l,c);return h.castShadow=!1,h}function oy(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new fa(s);return r.colorSpace=an,r.anisotropy=4,i&&(r.wrapS=r.wrapT=tr,r.repeat.set(i[0],i[1])),r}var vu=new Map;function Fi(n,t,e,i,s){return vu.has(n)||vu.set(n,oy(t,e,i,s)),vu.get(n)}function ly(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Sr(n,t,e,i=20){return Fi("g"+n+t+e+i,256,256,(s,r,a)=>{let o=ly(n.length*99+t);s.fillStyle="#"+t.toString(16).padStart(6,"0"),s.fillRect(0,0,r,a);let l="#"+e.toString(16).padStart(6,"0");if(n==="planks"||n==="floor"){for(let c=0;c<8;c++)s.fillStyle=c%2?l:"rgba(0,0,0,0.05)",s.globalAlpha=.35,s.fillRect(0,c*32,r,32),s.globalAlpha=.5,s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(0,c*32,r,2),s.fillRect(o()*r|0,c*32,2,32);s.globalAlpha=.12;for(let c=0;c<300;c++)s.fillStyle=o()>.5?"#000":"#fff",s.fillRect(o()*r,o()*a,18*o(),1)}else if(n==="tiles"){s.strokeStyle=l,s.lineWidth=3;for(let c=0;c<=4;c++)s.beginPath(),s.moveTo(c*64,0),s.lineTo(c*64,a),s.moveTo(0,c*64),s.lineTo(r,c*64),s.stroke();s.globalAlpha=.08;for(let c=0;c<600;c++)s.fillStyle=o()>.5?"#000":"#fff",s.fillRect(o()*r,o()*a,2,2)}else if(n==="bricks"){for(let c=0;c<8;c++)for(let h=-1;h<5;h++){let u=c%2?32:0;s.fillStyle=l,s.globalAlpha=.25+o()*.35,s.fillRect(h*64+u+2,c*32+2,60,28)}s.globalAlpha=1}else{for(let c=0;c<2600;c++){s.globalAlpha=.08+o()*.25,s.fillStyle=o()>.5?l:o()>.5?"rgba(0,0,0,1)":"rgba(255,255,255,1)";let h=n==="grass"?1+o()*2:1+o()*3;n==="grass"?s.fillRect(o()*r,o()*a,1.2,h*3):s.fillRect(o()*r,o()*a,h,h)}for(let c=0;c<14;c++)s.globalAlpha=.06,s.fillStyle=l,s.beginPath(),s.arc(o()*r,o()*a,20+o()*40,0,7),s.fill()}s.globalAlpha=1},[i,i])}function yu(n,t,e,i=16773832,s=!1){let r=new Gn({side:je,depthWrite:!1,fog:!1,uniforms:{top:{value:new $t(n)},bot:{value:new $t(t)},sun:{value:e.clone().normalize()},sunCol:{value:new $t(i)},stars:{value:s?1:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sun; uniform vec3 sunCol; uniform float stars; varying vec3 vP;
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
      }`}),a=new pe(new Zi(400,32,16),r);return a.frustumCulled=!1,a.renderOrder=-10,a}var Za=class{constructor(t,e=400){let i=new Aa(1);this.mesh=new Ri(i,new Ii({roughness:.5,flatShading:!0}),e),this.mesh.instanceMatrix.setUsage(Zh),this.mesh.frustumCulled=!1,this.n=e,this.p=[],this.i=0;for(let s=0;s<e;s++)this.p.push({life:0,pos:new P,v:new P,s:0,r:new wn,rv:0}),this.mesh.setColorAt(s,new $t(1,1,1));this.dummy=new Be,this.col=new $t,t.add(this.mesh),this.hide()}hide(){this.dummy.scale.setScalar(0),this.dummy.updateMatrix();for(let t=0;t<this.n;t++)this.mesh.setMatrixAt(t,this.dummy.matrix);this.mesh.instanceMatrix.needsUpdate=!0}burst(t,e,i=16,s=3,r=.04,a=2,o=1){let l=Array.isArray(e)?e:[e];for(let c=0;c<i;c++){let h=this.p[this.i],u=this.i;this.i=(this.i+1)%this.n,h.life=1.2+Math.random()*.8,h.max=h.life,h.g=o,h.pos.copy(t),h.v.set((Math.random()-.5)*2,Math.random()*.8+.1,(Math.random()-.5)*2).normalize().multiplyScalar(s*(.4+Math.random()*.8)),h.v.y+=a,h.s=r*(.5+Math.random()),h.r.set(Math.random()*6,Math.random()*6,0),h.rv=(Math.random()-.5)*20,this.mesh.setColorAt(u,this.col.set(l[c%l.length]))}this.mesh.instanceColor.needsUpdate=!0}update(t){let e=this.dummy;for(let i=0;i<this.n;i++){let s=this.p[i];s.life<=0||(s.life-=t,s.v.y-=9.8*s.g*t,s.v.multiplyScalar(1-t*.6),s.pos.addScaledVector(s.v,t),s.pos.y<.01&&(s.pos.y=.01,s.v.y*=-.3,s.v.x*=.6,s.v.z*=.6),s.r.x+=s.rv*t,s.r.y+=s.rv*t*.7,e.position.copy(s.pos),e.rotation.copy(s.r),e.scale.setScalar(s.life<=0?0:s.s*Math.min(1,s.life/.4)),e.updateMatrix(),this.mesh.setMatrixAt(i,e.matrix))}this.mesh.instanceMatrix.needsUpdate=!0}};var Ps=Math.PI,lt=Ps/2,_0=["Desk drawer","Toolbox","Kitchen","Sports","Outdoors","Pro thrower","Legendary & silly"],cy=[["pencil","Pencil",0,0,2,4,6,1,"stick","flip",.7,.03,"A trusty HB. Sticks most of the time."],["biro","Biro",0,40,2,5,6,1,"stick","flip",.75,.03,"Clicky pen with a sharp nib."],["eraser","Eraser",0,80,2,5,3,1,"knock","tumble",0,.04,"Bounces off things. Good for knocking cans."],["ruler","Ruler",0,130,3,4,8,1,"slice","flat",.2,.05,"Spins flat and slices through small targets."],["plane","Paper plane",0,180,1,6,1,1,"stick","glide",.5,.05,"Floats gently. The wind loves it."],["stapler","Stapler",0,240,4,4,3,3,"knock","tumble",0,.06,"Heavy for a desk item. Knocks things flying."],["cd","CD",0,300,3,6,9,1,"slice","flat",.3,.06,"Old album, new purpose. Slices fruit."],["nail","Nail",1,450,2,7,2,1,"stick","point",.85,.03,"Flies straight, point first."],["screwdriver","Screwdriver",1,600,3,5,6,2,"stick","flip",.75,.035,"Flat-head with a rubber grip."],["chisel","Chisel",1,780,4,5,6,2,"stick","flip",.8,.035,"Sharp wood chisel. Bites deep."],["spanner","Spanner",1,950,5,4,7,3,"knock","flip",0,.05,"Heavy steel. Clangs off everything."],["hammer","Hammer",1,1150,6,5,6,4,"knock","flip",0,.06,"Spins end over end. Big knock power."],["tape","Tape measure",1,1350,5,4,4,3,"knock","tumble",0,.05,"Chunky and solid."],["fork","Fork",2,1600,3,5,6,1,"stick","flip",.7,.035,"Four prongs of fury."],["butterknife","Butter knife",2,1850,3,6,6,1,"stick","flip",.35,.035,"Blunt. Sticks if you are lucky."],["chefknife","Chef's knife",2,2200,5,6,7,2,"stick","flip",.85,.04,"Razor sharp and well balanced."],["pizzacutter","Pizza cutter",2,2550,4,5,9,2,"slice","flip",.3,.045,"The wheel slices through fruit."],["cleaver","Cleaver",2,2900,6,5,6,4,"stick","flip",.85,.05,"Heavy blade. Chops and sticks."],["rollingpin","Rolling pin",2,3300,6,5,6,4,"knock","flip",0,.05,"Spins like a log. Knocks things down."],["pan","Frying pan",2,3700,7,4,6,5,"knock","flip",0,.09,"BONG. Wide and heavy."],["darts","Darts",3,4200,3,10,2,1,"stick","point",.98,.03,"Proper pub darts. Pin-point accurate."],["tennis","Tennis ball",3,4500,3,6,4,1,"knock","tumble",0,.045,"Fuzzy and bouncy."],["baseball","Baseball",3,5e3,5,7,5,2,"knock","tumble",0,.05,"A fast, straight fastball."],["frisbee","Frisbee",3,5600,3,7,9,1,"slice","flat",0,.12,"Glides on air. Wide hit area."],["boomerang","Boomerang",3,6200,4,6,9,2,"return","flat",0,.1,"Comes back if it misses. Free throw!"],["discus","Discus",3,6800,6,6,8,5,"slice","flat",0,.1,"Olympic weight. Powers through."],["javelin","Javelin",3,7500,7,8,1,4,"stick","point",.95,.04,"Long range, flies true."],["shotput","Shot put",3,8200,9,5,2,8,"knock","tumble",0,.07,"A heavy iron ball. Flattens things."],["bowling","Bowling ball",3,9e3,10,4,3,9,"knock","tumble",0,.11,"Strike! Nothing stays standing."],["hatchet","Hatchet",4,1e4,7,6,6,4,"stick","flip",.9,.06,"Camp axe. Thunk."],["machete","Machete",4,11500,7,6,7,3,"slice","flip",.85,.06,"Slices through, then sticks."],["tomahawk","Tomahawk",4,13e3,7,7,7,3,"stick","flip",.92,.06,"Built for throwing."],["pole","Sharpened pole",4,14500,8,8,1,5,"stick","point",.95,.05,"A long stick with a very pointy end."],["pitchfork","Pitchfork",4,16e3,8,7,1,6,"stick","point",.9,.13,"Three prongs means a wider hit."],["spear","Spear",4,18e3,8,9,1,4,"stick","point",.97,.045,"Ancient and deadly accurate."],["tknives","Throwing knives",5,2e4,6,9,8,2,"stick","flip",.97,.04,"Throws two at once.","double"],["taxe","Throwing axe",5,22500,9,8,6,5,"stick","flip",.96,.07,"Competition axe. Huge thunk."],["kunai","Kunai",5,25e3,6,10,7,1,"stick","flip",.98,.035,"Ninja steel. Perfect aim."],["shuriken","Shuriken",5,28e3,5,8,10,1,"slice","flat",.95,.06,"Throws three stars at once.","triple"],["chakram","Chakram",5,31e3,7,8,10,3,"return","flat",0,.1,"Slices through and flies back."],["plunger","Toilet plunger",6,12e3,4,6,2,2,"stick","point",1,.07,"Sticks to ANYTHING. Thwop.","suction"],["chicken","Rubber chicken",6,15e3,4,5,5,2,"knock","tumble",0,.07,"Squeaks on impact.","squeak"],["banana","Banana",6,18e3,3,6,8,1,"return","flat",0,.07,"Curves back like a boomerang."],["fish","Frozen fish",6,21e3,7,5,6,5,"knock","flip",0,.07,"Rock-hard mackerel. Thwack."],["sink","Kitchen sink",6,3e4,10,4,3,10,"knock","tumble",0,.16,"Everything AND the kitchen sink."],["anvil","Anvil",6,34e3,10,5,2,10,"knock","tumble",0,.13,"Smashes anything it touches."],["katana","Katana",6,38e3,9,9,8,4,"slice","flip",.95,.05,"Slices through everything, sticks clean."],["trident","Trident",6,42e3,10,9,1,6,"stick","point",1,.13,"Wide, powerful, never misses its grip."],["goldaxe","Golden axe",6,5e4,10,9,7,6,"stick","flip",1,.07,"Earns double coins.","gold"]],fi=cy.map(([n,t,e,i,s,r,a,o,l,c,h,u,d,f])=>({id:n,name:t,tier:e,price:i,pow:s,acc:r,spin:a,wt:o,behave:l,flight:c,stick:h,r:u,desc:d,special:f||null})),os=Object.fromEntries(fi.map(n=>[n.id,n]));function Mu(n){return 21+n.pow*1.2-Math.max(0,n.wt-5)*.6}var Fe=()=>Wt(14080992,.22),g0=()=>T(2763310,{r:.6});function x0(n,t,e,i=0,s=0,r=0,a=Fe(),o=.004){return Me(n,a,[[0,0],[t*.85,0],[t,e*.15],[t*.15,e],[0,e]],o,i,s,r,0,lt,0)}var hy={pencil(n){K(n,T(16171803,{r:.5}),.0075,.0075,.15,0,0,.01,lt,0,0,6),ne(n,T(15320986),.0075,.022,0,0,-.076,-lt,0,0,6),ne(n,g0(),.0028,.008,0,0,-.084,-lt,0,0,6),K(n,Wt(12568009),.008,.008,.014,0,0,.092,lt,0,0,10),K(n,T(15764128),.0075,.0075,.014,0,0,.105,lt,0,0,10)},biro(n){K(n,T(15265524,{r:.2,t:.75}),.0065,.0065,.13,0,0,0,lt,0,0,6),K(n,T(2250188),.0018,.0018,.12,0,0,0,lt,0,0,6),ne(n,di(2250188),.0065,.02,0,0,-.075,-lt,0,0,10),ne(n,Wt(14540253),.0015,.006,0,0,-.087,-lt),K(n,di(2250188),.0066,.0066,.012,0,0,.07,lt,0,0,10)},eraser(n){k(n,T(15967158,{r:.9}),.035,.018,.06,0,0,.01),k(n,T(4885984,{r:.9}),.036,.019,.03,0,0,-.02)},ruler(n){k(n,T(15983272,{r:.4}),.035,.003,.3,0,0,0);for(let t=0;t<15;t++)k(n,g0(),.012+(t%5===0?.01:0),.0035,.0015,-.012,0,-.14+t*.02)},plane(n){Me(n,T(16777215,{r:.9,ds:!0}),[[0,-.12],[.11,.08],[.012,.05],[0,.07],[-.012,.05],[-.11,.08]],.002,0,0,0,-lt,0,0),Me(n,T(15263976,{r:.9,ds:!0}),[[0,-.12],[.03,.08],[-.03,.08]],.002,0,-.015,0,0,lt,lt)},stapler(n){k(n,T(2764083,{r:.4}),.04,.012,.15,0,-.016,0),k(n,T(14165551,{r:.35}),.038,.02,.145,0,.006,.002,-.06,0,0),k(n,Fe(),.03,.004,.02,0,-.008,-.066)},cd(n){let t=T(15265012,{m:1,r:.08,e:4202602,ei:.2});gn(n,t,[[.0075,-7e-4],[.06,-7e-4],[.06,7e-4],[.0075,7e-4],[.0075,-7e-4]],0,0,0,40),K(n,T(14606046,{t:.6}),.018,.018,.0016,0,0,0,0,0,0,24)},nail(n){K(n,Fe(),.003,.003,.09,0,0,0,lt,0,0,8),ne(n,Fe(),.003,.01,0,0,-.05,-lt,0,0,8),K(n,Fe(),.008,.008,.003,0,0,.046,lt,0,0,14)},screwdriver(n){K(n,Fe(),.0035,.0035,.11,0,0,-.045,lt,0,0,8),k(n,Fe(),.009,.002,.012,0,0,-.103),K(n,di(14826287),.013,.011,.1,0,0,.055,lt,0,0,8),K(n,T(2236962),.0135,.0135,.02,0,0,.03,lt,0,0,8)},chisel(n){k(n,Fe(),.02,.005,.1,0,0,-.04),Me(n,Fe(),[[0,0],[.02,0],[.02,.005]],.02,0,0,-.09,0,lt,0),K(n,dt(12091454),.013,.016,.1,0,0,.06,lt,0,0,10),K(n,Wt(13015610),.014,.014,.01,0,0,.012,lt,0,0,10)},spanner(n){let t=Fe();k(n,t,.018,.006,.16,0,0,0),We(n,t,.017,.006,0,0,-.09,lt,0,0,Ps*1.5),We(n,t,.015,.006,0,0,.088,lt,0,0)},hammer(n){K(n,dt(12749388),.011,.013,.24,0,0,.02,lt,0,0,10),k(n,Wt(5593439,.35),.03,.03,.06,0,0,-.11,0,0,0),k(n,Wt(5593439,.35),.026,.07,.026,0,-.03,-.11),Me(n,Wt(5593439,.35),[[0,0],[.05,.01],[.05,.016],[0,.026]],.024,0,.022,-.11,lt,0,lt)},tape(n){k(n,di(16763921),.06,.035,.065,0,0,0),K(n,T(2236962),.022,.022,.037,0,0,0,0,0,lt),k(n,Wt(15980138),.02,.003,.02,0,-.012,-.04),k(n,T(3355443),.012,.03,.02,0,0,.037)},fork(n){let t=Fe();k(n,t,.012,.004,.11,0,0,.04),k(n,t,.024,.004,.025,0,.002,-.025,.15,0,0);for(let e=0;e<4;e++)ne(n,t,.0025,.05,-.009+e*.006,.006,-.06,-lt,0,0,6)},butterknife(n){k(n,Fe(),.016,.003,.09,0,0,-.04),K(n,Fe(),.008,.008,.003,0,0,-.085,0,0,0),k(n,Wt(12567752,.4),.014,.009,.09,0,0,.05)},chefknife(n){x0(n,.18,.04,0,-.022,0),k(n,T(1907999,{r:.4}),.014,.024,.11,0,-.008,.055);for(let t of[.03,.06,.09])K(n,Fe(),.003,.003,.016,0,-.008,t,0,0,lt,6)},pizzacutter(n){K(n,Fe(),.038,.038,.003,0,0,-.075,0,0,lt,28),k(n,Fe(),.01,.012,.05,0,0,-.05),K(n,di(14830122),.012,.012,.11,0,0,.03,lt,0,0,10)},cleaver(n){k(n,Fe(),.004,.08,.15,0,-.03,-.06),K(n,T(1118481),.008,.008,.005,0,0,-.11,0,0,lt,10),k(n,dt(5913122),.015,.025,.11,0,0,.07)},rollingpin(n){K(n,dt(14857338),.03,.03,.22,0,0,0,lt,0,0,16),K(n,dt(13145176),.011,.014,.07,0,0,-.14,lt,0,0,10),K(n,dt(13145176),.014,.011,.07,0,0,.14,lt,0,0,10)},pan(n){gn(n,T(2829102,{r:.35,m:.6}),[[0,0],[.1,0],[.12,.04],[.112,.04],[.093,.008],[0,.008]],0,-.02,-.06,28),k(n,T(1710618),.02,.012,.16,0,.005,.12,-.1,0,0)},darts(n){ne(n,Fe(),.002,.04,0,0,-.07,-lt,0,0,6),K(n,Wt(10133672,.2),.0055,.004,.05,0,0,-.03,lt,0,0,10),K(n,di(2236962),.002,.002,.04,0,0,.012,lt,0,0,6);for(let t=0;t<4;t++)Me(n,T(13904426,{ds:!0}),[[0,0],[.018,.012],[.018,.04],[0,.03]],.001,0,0,.065,-lt,0,t*lt).rotation.set(-lt,0,t*lt)},tennis(n){Ct(n,T(14151732,{r:.95}),.033,0,0,0),We(n,T(16777215),.033,.002,0,0,0,.6,0,0)},baseball(n){Ct(n,T(16184042,{r:.7}),.037,0,0,0),We(n,T(13119536),.036,.0018,0,0,0,1.2,.3,0),We(n,T(13119536),.036,.0018,0,0,0,-1.2,.3,0)},frisbee(n){gn(n,di(16738842),[[0,.012],[.1,.008],[.135,-.004],[.13,-.018],[.12,-.016],[.122,-.002],[0,.004]],0,0,0,32)},boomerang(n){let t=[[-.17,-.08],[-.13,-.1],[0,.02],[.13,-.1],[.17,-.08],[.02,.07],[-.02,.07]];Me(n,dt(13136954),t,.012,0,0,0,lt,0,0),Me(n,T(16769162),[[-.14,-.08],[-.12,-.09],[-.03,-0],[-.05,.01]],.013,0,0,0,lt,0,0)},discus(n){gn(n,Wt(13225168,.25),[[0,.022],[.04,.02],[.1,.005],[.11,0],[.1,-.005],[.04,-.02],[0,-.022]],0,0,0,32),K(n,T(1785760,{r:.4}),.075,.075,.03,0,0,0,0,0,0,28)},javelin(n){K(n,Wt(14212578,.3),.009,.007,1.5,0,0,.05,lt,0,0,8),ne(n,Fe(),.009,.16,0,0,-.78,-lt,0,0,8),K(n,T(1907997,{r:.9}),.0115,.0115,.16,0,0,-.1,lt,0,0,8)},shotput(n){Ct(n,Wt(4079940,.45),.06,0,0,0,1,1,1,20)},bowling(n){Ct(n,T(2246088,{r:.15,m:.1}),.108,0,0,0,1,1,1,24);for(let[t,e]of[[-.018,.09],[.018,.09],[0,.065]])K(n,T(723723),.01,.01,.03,t,e,-.035,.6,0,0,10)},hatchet(n){K(n,dt(11565634),.013,.015,.34,0,0,.06,lt,0,0,10),Me(n,Fe(),[[0,0],[.05,-.03],[.1,-.035],[.1,.035],[.05,.03],[0,.02]],.014,0,-.02,-.12,lt,-lt,0),k(n,Wt(2763306),.03,.04,.05,0,0,-.12)},machete(n){Me(n,Fe(),[[0,0],[.38,0],[.45,.03],[.42,.06],[0,.045]],.004,0,-.03,.05,0,lt,0),k(n,T(2236962,{r:.6}),.016,.03,.13,0,-.01,.12)},tomahawk(n){K(n,dt(9067058),.012,.014,.4,0,0,.08,lt,0,0,10);for(let t of[.18,.22])K(n,T(13120042),.0145,.0145,.012,0,0,t,lt,0,0,10);Me(n,Wt(11581116,.3),[[0,0],[.04,-.02],[.085,-.05],[.09,.03],[.04,.02],[0,.015]],.01,0,-.025,-.1,lt,-lt,0);for(let t=0;t<3;t++)ne(n,T(16118246,{ds:!0}),.008,.06,0,-.02-t*.008,.2,Ps,0,0,4)},pole(n){K(n,dt(10187080),.02,.022,1.6,0,0,.1,lt,0,0,8),ne(n,dt(14201994),.02,.2,0,0,-.8,-lt,0,0,8);for(let t of[.3,.5])K(n,T(7031338),.023,.023,.04,0,0,t,lt,0,0,8)},pitchfork(n){K(n,dt(10516286),.015,.017,1.3,0,0,.45,lt,0,0,8),k(n,Wt(5593439,.4),.2,.014,.02,0,0,-.21);for(let t of[-.09,0,.09])K(n,Wt(8027780,.35),.006,.006,.22,t,0,-.32,lt,0,0,6),ne(n,Wt(8027780,.35),.006,.04,t,0,-.45,-lt,0,0,6)},spear(n){K(n,dt(8016434),.014,.016,1.5,0,0,.12,lt,0,0,8),Me(n,Wt(12633804,.25),[[0,-.03],[.2,0],[0,.03]],.008,0,0,-.73,0,lt,0),K(n,T(3811866),.018,.018,.06,0,0,-.62,lt,0,0,8)},tknives(n){x0(n,.16,.026,0,-.012,-.03),k(n,T(1118481,{r:.5}),.008,.02,.09,0,-.002,.08),K(n,Fe(),.008,.008,.01,0,-.002,.13,0,0,lt,12)},taxe(n){K(n,dt(7029798),.014,.016,.42,0,0,.08,lt,0,0,10),Me(n,Wt(10134186,.25),[[0,0],[.06,-.04],[.13,-.07],[.13,.07],[.06,.04],[0,.025]],.012,0,-.04,-.12,lt,-lt,0),k(n,T(2236962),.03,.06,.05,0,0,-.12)},kunai(n){Me(n,T(3882821,{m:.8,r:.3}),[[0,-.022],[.1,0],[0,.022],[-.01,0]],.005,0,0,-.06,0,lt,0),K(n,T(8004130,{r:.9}),.007,.007,.08,0,0,0,lt,0,0,8),We(n,T(3882821,{m:.8,r:.3}),.014,.004,0,0,.055,0,lt,0)},shuriken(n){let t=[];for(let e=0;e<8;e++){let i=e*Ps/4,s=e%2?.02:.07;t.push([Math.cos(i)*s,Math.sin(i)*s])}Me(n,T(3422270,{m:.85,r:.25}),t,.004,0,0,0,lt,0,0),K(n,T(1118481),.008,.008,.006,0,0,0,0,0,0,12)},chakram(n){We(n,Wt(14200906,.25),.12,.012,0,0,0,lt,0,0,Ps*2,36),We(n,Fe(),.132,.004,0,0,0,lt,0,0,Ps*2,36)},plunger(n){gn(n,T(11867674,{r:.4}),[[0,0],[.03,.005],[.06,.03],[.065,.06],[.06,.062],[.012,.01],[0,.01]],0,0,-.17,20).rotation.x=lt,K(n,dt(12159578),.012,.012,.38,0,0,.05,lt,0,0,10)},chicken(n){let t=T(16244010,{r:.5});Ct(n,t,.04,0,0,.04,1,.8,1.6),K(n,t,.014,.02,.09,0,0,-.06,lt,0,0,10),Ct(n,t,.028,0,.005,-.12),ne(n,T(15895066),.01,.03,0,0,-.155,-lt,0,0,8),k(n,T(14692394),.004,.025,.03,0,.03,-.115);for(let e of[-.015,.015])K(n,T(15895066),.004,.004,.08,e,-.05,.08,.6,0,0,6)},banana(n){let t=[];for(let i=0;i<=10;i++){let s=-.9+1.8*i/10;t.push([Math.sin(s)*.12,Math.cos(s)*.12-.1])}for(let i=10;i>=0;i--){let s=-.9+1.8*i/10,r=.08-Math.abs(s)*.02;t.push([Math.sin(s)*(.12-r*.4),Math.cos(s)*(.12-r*.4)-.1])}Me(n,T(16110394,{r:.6}),t,.03,0,0,0,lt,0,0,.006),K(n,T(4864538),.005,.005,.015,.095,0,-.03,lt,0,0,6)},fish(n){let t=T(11061468,{r:.15,m:.3});Ct(n,t,.04,0,0,0,.6,1,3.2),Me(n,t,[[0,0],[.05,.04],[.05,-.04]],.006,0,0,.12,0,-lt,0),Ct(n,T(1118481),.007,.016,.012,-.09),Ct(n,T(1118481),.007,-.016,.012,-.09)},sink(n){k(n,Wt(14212578,.2),.42,.03,.32,0,-.08,0);for(let[t,e,i,s]of[[.42,.01,0,-.16],[.42,.01,0,.16],[.01,.32,-.21,0],[.01,.32,.21,0]])k(n,Wt(14212578,.2),t,.16,e,i,0,s);K(n,Fe(),.012,.012,.15,0,.12,.13,0,0,0,8),K(n,Fe(),.01,.01,.12,0,.19,.08,lt,0,0,8)},anvil(n){let t=T(2895667,{m:.8,r:.45});k(n,t,.16,.06,.14,0,-.08,0),k(n,t,.08,.08,.1,0,-.02,0),k(n,t,.14,.05,.26,0,.045,.02),ne(n,t,.035,.12,0,.045,-.17,-lt,0,0,8)},katana(n){Me(n,Wt(15265266,.12),[[0,0],[.68,.03],[.72,.022],[.68,0],[0,-.028]],.004,0,0,-.18,0,lt,0),K(n,Wt(12884538,.3),.035,.035,.008,0,0,.17,lt,0,0,16),K(n,T(1381658,{r:.8}),.014,.014,.26,0,0,.31,lt,0,0,8);for(let t=0;t<6;t++)k(n,T(13158616),.03,.03,.006,0,0,.2+t*.04,0,0,Ps/4)},trident(n){K(n,Wt(13214266,.25),.014,.014,1.4,0,0,.45,lt,0,0,10);let t=Wt(14727242,.2);k(n,t,.22,.02,.03,0,0,-.24);for(let e of[-.1,0,.1])K(n,t,.008,.008,.18,e,0,-.33,lt,0,0,6),ne(n,t,.02,.06,e,0,-.45,-lt,0,0,4)},goldaxe(n){K(n,T(3810324,{r:.5}),.015,.017,.46,0,0,.08,lt,0,0,10);let t=Wt(15975744,.18);Me(n,t,[[0,0],[.07,-.05],[.14,-.09],[.15,.09],[.07,.05],[0,.025]],.014,0,-.045,-.13,lt,-lt,0),Me(n,t,[[0,0],[.05,-.04],[.09,-.06],[.09,.06],[.05,.04],[0,.025]],.012,0,.04,-.13,-lt,-lt,0),Ct(n,T(2277631,{e:1149183,ei:.6}),.012,0,0,-.13)}},uy=1.6;function br(n){let t=new Ae,e=new Ae;hy[n](e),e.scale.setScalar(uy),t.add(e);let i=new Tn().setFromObject(t);return t.userData.tip=-i.min.z,t.userData.size=i.getSize(new P).length(),t}var Fn=Math.PI,Mn=Fn/2,dy=()=>new P;function v0(n,t,e){return Fi(n,512,512,(i,s)=>{let r=s/2;for(let[a,o]of t)i.fillStyle=o,i.beginPath(),i.arc(r,r,a*r,0,7),i.fill();e&&e(i,s,r)})}var Ja={dart:()=>v0("dart",[[1,"#111"],[.78,"#111"]],(n,t,e)=>{let i=e*.78,s=[];for(let a=0;a<20;a++){let o=(a-.5)*Fn/10-Mn,l=o+Fn/10,c=(u,d,f)=>{n.fillStyle=f,n.beginPath(),n.arc(e,e,d*i,o,l),n.arc(e,e,u*i,l,o,!0),n.fill()},h=a%2===0;c(.1,1,h?"#1b1b1b":"#f2e6c8"),c(.94,1,h?"#d42a2a":"#1f8f45"),c(.58,.64,h?"#d42a2a":"#1f8f45")}n.fillStyle="#1f8f45",n.beginPath(),n.arc(e,e,.1*i,0,7),n.fill(),n.fillStyle="#d42a2a",n.beginPath(),n.arc(e,e,.045*i,0,7),n.fill(),n.strokeStyle="#c8c8c8",n.lineWidth=1.5;for(let a of[.1,.58,.64,.94,1])n.beginPath(),n.arc(e,e,a*i,0,7),n.stroke();let r=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];n.fillStyle="#fff",n.font="bold 30px sans-serif",n.textAlign="center",n.textBaseline="middle",r.forEach((a,o)=>{let l=o*Fn/10-Mn;n.fillText(a,e+Math.cos(l)*e*.89,e+Math.sin(l)*e*.89)})}),archery:()=>v0("arch",[[1,"#f4f4f4"],[.8,"#202020"],[.6,"#2f7fe0"],[.4,"#e2312b"],[.2,"#f7d11e"]],(n,t,e)=>{n.strokeStyle="rgba(0,0,0,0.35)",n.lineWidth=2;for(let i=1;i<=10;i++)n.beginPath(),n.arc(e,e,i*.1*e,0,7),n.stroke()}),log:()=>Fi("logface",512,512,(n,t)=>{let e=t/2;for(let i=24;i>0;i--)n.fillStyle=i%2?"#d9a868":"#c8935a",n.beginPath(),n.arc(e+Math.sin(i)*3,e,i/24*e,0,7),n.fill();n.strokeStyle="rgba(200,30,30,0.9)",n.lineWidth=12;for(let i of[.2,.5,.8])n.beginPath(),n.arc(e,e,i*e,0,7),n.stroke();n.fillStyle="#c81e1e",n.beginPath(),n.arc(e,e,.1*e,0,7),n.fill(),n.fillStyle="rgba(60,30,10,0.4)";for(let i=0;i<9;i++)n.save(),n.translate(e,e),n.rotate(i*.7),n.fillRect(0,-1,e*.95,3),n.restore()}),paper:()=>Fi("paper",256,384,(n,t,e)=>{n.fillStyle="#f2efe6",n.fillRect(0,0,t,e),n.fillStyle="#20262e",n.beginPath(),n.arc(t/2,95,50,0,7),n.fill(),n.beginPath(),n.moveTo(40,e),n.quadraticCurveTo(30,170,t/2,160),n.quadraticCurveTo(t-30,170,t-40,e),n.fill(),n.strokeStyle="#f2efe6",n.lineWidth=3;for(let i of[25,55,85,115])n.beginPath(),n.arc(t/2,220,i,0,7),n.stroke();n.beginPath(),n.arc(t/2,95,22,0,7),n.stroke(),n.fillStyle="#f2efe6",n.font="bold 18px sans-serif",n.textAlign="center",n.fillText("X",t/2,226),n.fillText("5",t/2,290),n.fillText("4",t/2,320)}),gong:()=>Fi("gong",512,512,(n,t)=>{let e=t/2,i=n.createRadialGradient(e*.8,e*.8,10,e,e,e);i.addColorStop(0,"#ffe9a0"),i.addColorStop(.5,"#d9a63a"),i.addColorStop(1,"#8a5d1a"),n.fillStyle=i,n.beginPath(),n.arc(e,e,e,0,7),n.fill(),n.strokeStyle="rgba(80,40,0,0.5)",n.lineWidth=4;for(let s of[.25,.6,.92])n.beginPath(),n.arc(e,e,s*e,0,7),n.stroke();n.fillStyle="#7a1a10",n.font="bold 120px serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u9F8D",e,e+6)})},fy=[15911333,14262394,11039050,8014380,16768188],py=[14960443,3898852,3126122,15906354,9063392,15790320,2238513,16743094,2733768],my=[2759184,6961690,14725200,1118481,11553312,8947848];function bu(n={}){let t=Math.random,e=f=>f[t()*f.length|0],i=new Ae,s=new Ae;i.add(s);let r=T(n.skin??e(fy)),a=T(n.shirt??e(py),{r:.8}),o=T(n.legs??e([2964058,3815994,5917242,1911364]),{r:.8}),l=[],c=[];for(let f of[-1,1]){let g=new Ae;g.position.set(f*.09,.82,0),s.add(g),K(g,o,.065,.055,.78,0,-.39,0,0,0,0,10),k(g,T(2236962),.11,.07,.2,0,-.78,-.03),l.push(g);let v=new Ae;v.position.set(f*.24,1.38,0),s.add(v),K(v,a,.05,.045,.32,0,-.16,0,0,0,0,8),K(v,r,.042,.038,.28,0,-.44,0,0,0,0,8),Ct(v,r,.05,0,-.6,0),v.rotation.z=f*.12,c.push(v)}gn(s,a,[[0,.78],[.2,.8],[.23,1.05],[.25,1.3],[.2,1.42],[.06,1.46],[0,1.46]],0,0,0,14);let h=new Ae;h.position.y=1.62,s.add(h),K(h,r,.05,.05,.12,0,-.1,0,0,0,0,8),Ct(h,r,.13,0,.02,0,.95,1.05,1);let u=T(n.hair??e(my),{r:.9});Ct(h,u,.135,0,.06,.015,1,.75,1);for(let f of[-1,1])Ct(h,T(16777215),.026,f*.045,.03,-.118),Ct(h,T(1118481),.013,f*.045,.03,-.138);let d=k(h,T(8006186),.05,.012,.01,0,-.04,-.125);return n.hat&&n.hat(h),n.face!==!1&&(i.rotation.y=Fn),i.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),i.userData={body:s,head:h,legs:l,arms:c,mouth:d},i}var Ka={bottle(n,t=3115594){let e=Mr(t,.75);return gn(n,e,[[0,0],[.04,0],[.042,.02],[.042,.17],[.03,.21],[.014,.25],[.013,.3],[0,.3]],0,0,0,16),k(n,T(16051404),.002,.07,.06,0,.1,.042,0,Mn,0),{c:[0,.14,0],h:[.045,.15,.045],col:[t,15269872]}},can(n,t=14168618){return K(n,T(t,{r:.4,m:.4}),.045,.045,.13,0,.065,0,0,0,0,16),K(n,Wt(13685976,.3),.044,.044,.004,0,.131,0,0,0,0,16),K(n,T(16777215,{r:.4}),.0455,.0455,.04,0,.065,0,0,0,0,16),{c:[0,.065,0],h:[.047,.067,.047],col:[t,13421772]}},melon(n){Ct(n,T(3046706,{r:.5}),.17,0,.15,0,1.15,.9,1,20);for(let t=0;t<8;t++)Ct(n,T(1793568,{r:.5}),.171,0,.15,0,.12,.9,1,20).rotation.y=t*Fn/8;return{c:[0,.15,0],r:.17,col:[15022389,3046706,16764370]}},balloon(n,t){return t=t??[16726858,3906559,16765499,3920239,12999679,16747067][Math.random()*6|0],Ct(n,T(t,{r:.2,m:.05}),.15,0,.2,0,1,1.2,1),ne(n,T(t),.02,.03,0,.025,0,Fn),K(n,T(16777215),.002,.002,.5,0,-.23,0,0,0,0,4),{c:[0,.2,0],r:.16,col:[t]}},pumpkin(n){for(let t=0;t<6;t++)Ct(n,T(15759890,{r:.6}),.17,Math.cos(t*Fn/3)*.05,.14,Math.sin(t*Fn/3)*.05,.75,.85,1.1).rotation.y=t*Fn/3;return K(n,T(4876826),.018,.025,.08,0,.3,0,.2,0,0,6),Me(n,T(2757120,{e:16752672,ei:.5}),[[0,0],[.04,0],[.02,.04]],.02,-.06,.18,-.2),Me(n,T(2757120,{e:16752672,ei:.5}),[[0,0],[.04,0],[.02,.04]],.02,.03,.18,-.2),Me(n,T(2757120,{e:16752672,ei:.5}),[[0,0],[.12,0],[.1,-.03],[.02,-.03]],.02,-.06,.12,-.2),{c:[0,.14,0],r:.2,col:[15759890,16765066]}},plate(n){return gn(n,T(16448250,{r:.25}),[[0,0],[.09,0],[.13,.025],[.125,.028],[.085,.006],[0,.006]],0,0,0,24),We(n,T(2779864),.11,.004,0,.012,0,Mn,0,0),{c:[0,.012,0],h:[.13,.03,.13],col:[16777215,2779864]}},pane(n){k(n,Mr(12577023,.35),.8,.8,.012,0,.4,0);for(let[t,e,i,s]of[[.84,.04,0,.82],[.84,.04,0,-.02],[.04,.84,-.42,.4],[.04,.84,.42,.4]])k(n,dt(15790314),t,e,.04,i,s,0);return{c:[0,.4,0],h:[.42,.42,.03],col:[14677247,12577023,16777215]}},ice(n){return k(n,T(8044784,{r:.08,t:.82,m:.2}),.4,.4,.4,0,.2,0),k(n,T(16777215,{t:.35}),.3,.3,.3,0,.2,0),{c:[0,.2,0],h:[.21,.21,.21],col:[14677247,16777215,10475775]}},duck(n){let t=T(16765482,{r:.4});return Ct(n,t,.09,0,.1,0,1.3,.9,.8),Ct(n,t,.06,-.08,.2,0),ne(n,T(15759890),.02,.05,-.14,.2,0,0,0,Mn),Ct(n,T(1118481),.012,-.11,.22,-.04),k(n,T(9067050),.2,.02,.06,0,0,0),{c:[0,.13,0],r:.13,col:[16765482,15759890,16777215]}},waterbottle(n){return gn(n,T(8046847,{r:.05,t:.55}),[[0,0],[.035,0],[.037,.02],[.035,.05],[.037,.08],[.035,.15],[.02,.19],[.014,.2],[0,.2]],0,0,0,16),K(n,di(1727184),.015,.015,.02,0,.21,0),K(n,T(4892927,{t:.5}),.033,.033,.12,0,.065,0),K(n,T(16777215),.0365,.0365,.04,0,.11,0),{c:[0,.11,0],h:[.04,.11,.04],col:[8046847,16777215,4892927]}},coconut(n){Ct(n,T(5913118,{r:.95}),.09,0,.09,0,1,1.05,1);for(let t=0;t<3;t++)Ct(n,T(2759178),.012,Math.cos(t*2.1)*.025,.17,Math.sin(t*2.1)*.025-.02);return{c:[0,.09,0],r:.095,col:[5913118,16777215]}},apple(n){return Ct(n,T(14231068,{r:.35}),.05,0,.05,0,1,.9,1),K(n,T(4860432),.004,.004,.03,0,.105,0),k(n,T(3840554),.03,.003,.015,.015,.1,0,0,0,.4),{c:[0,.05,0],r:.055,col:[14231068,16773824]}},popper(n){let t=Wt(15263976,.5);return K(n,t,.15,.15,.015,0,.45,0,Mn,0,0,24),k(n,t,.06,.3,.015,0,.18,0),k(n,Wt(5592405,.5),.2,.04,.1,0,.02,0),{c:[0,.45,0],h:[.15,.15,.02],round:"z",col:[15263976]}},coin(n){return K(n,Wt(15975744,.2),.03,.03,.005,0,.03,0,Mn,0,0,20),{c:[0,.03,0],h:[.032,.032,.01],col:[15975744,16772778]}},snowhead(n){Ct(n,T(16777215,{r:.9}),.2,0,.2,0),ne(n,T(15759890),.03,.18,0,.2,.26,Mn);for(let t of[-1,1])Ct(n,T(1118481),.02,t*.07,.27,.18);return K(n,T(2236962),.14,.14,.02,0,.36,0,0,0,0,16),K(n,T(2236962),.1,.1,.2,0,.46,0,0,0,0,16),K(n,T(13117994),.102,.102,.04,0,.39,0,0,0,0,16),{c:[0,.22,0],r:.21,col:[16777215,2236962,15759890]}},pinata(n){let t=[16730784,4903167,16764970,7012170,16742954];for(let e=0;e<6;e++)K(n,T(t[e%5],{r:.9}),.17,.17,.07,0,0,.21-e*.07,Mn,0,0,12);for(let e=0;e<4;e++)K(n,T(t[(e+2)%5],{r:.9}),.06,.06,.08,e%2?.1:-.1,-.2,e<2?.15:-.15,0,0,0,8);K(n,T(t[1],{r:.9}),.07,.07,.3,0,.2,-.22,0,0,0,10),Ct(n,T(t[3],{r:.9}),.1,0,.38,-.26,1,1,1.3);for(let e of[-1,1])ne(n,T(t[0]),.03,.12,e*.05,.5,-.24);return Ct(n,T(1118481),.02,.06,.4,-.34),Ct(n,T(1118481),.02,-.06,.4,-.34),{c:[0,.05,-.05],h:[.2,.32,.36],col:t}},weak(n){return Ct(n,T(16722474,{e:16719904,ei:1.6}),.14,0,0,0),We(n,Wt(3355443,.4),.15,.03,0,0,0,0,0,0),{c:[0,0,0],r:.16,col:[16730666,16764970,3355443]}},bell(n){return gn(n,Wt(14263866,.2),[[0,.3],[.08,.29],[.12,.22],[.14,.08],[.2,0],[.19,-.01],[0,-.01]].map(([t,e])=>[t,e]),0,-.3,0,24),Ct(n,Wt(8018458),.04,0,-.32,0),We(n,Wt(8018458),.04,.012,0,.02,0,0,0,0),{c:[0,-.16,0],r:.2,col:[14263866]}}},Is=class{constructor(t){Object.assign(this,{kind:"break",mat:"soft",goal:!1,hp:1,need:0,done:!1,score:0,stuck:[]},t),this.holder=new Ae,this.root=new Ae,this.holder.add(this.root),this.colliders=[],this.t=Math.random()*10,this.anim=null,this.base=new P}addCollider(t){return t.obj=t.obj||this.root,this.colliders.push(t),t}};function ls(n,t){let e=new Is({kind:"board",mat:n==="gong"?"metal":"wood",goal:!1,type:n}),i=e.root,s=t;if(n==="dart"){K(i,T(1710618,{r:.8}),s*1.08,s*1.08,.04,0,0,0,Mn,0,0,40);let a=new pe(new Pi(s*1.06,48),T(16777215,{extra:{map:Ja.dart()},r:.9}));a.position.z=.0205,i.add(a),e.faceZ=.022,e.ringR=s*1.06*.78,e.rings=gy}else if(n==="archery"){K(i,T(14206090,{r:1}),s*1.1,s*1.1,.18,0,0,0,Mn,0,0,32);let a=new pe(new Pi(s,48),T(16777215,{extra:{map:Ja.archery()},r:.9}));a.position.z=.091,i.add(a),e.faceZ=.092;for(let o of[-1,1])K(i,dt(8018490),.03,.03,s*3.4,o*s*.7,-s*1.1,-.3,.25,0,o*-.18,6);e.ringR=s,e.rings=Su}else if(n==="paper"){let a=s*1.3,o=s*2,l=new pe(new An(a,o),T(16777215,{extra:{map:Ja.paper()},r:1,ds:!0}));return i.add(l),k(i,T(3355443),a*1.05,.02,.02,0,o/2,0),K(i,T(3355443),.004,.004,3,0,o/2+1.5,0,0,0,0,4),e.ringR=s*.9,e.center=new P(0,-s*.15,0),e.rings=xy,e.addCollider({type:"box",c:dy(),h:new P(a/2,o/2,.01),face:!0}),e.mat="soft",e}else if(n==="log"||n==="spinlog"){let a=n==="spinlog"?s*.9:.5;K(i,T(7029795,{r:1}),s,s,a,0,0,-a/2+.02,Mn,0,0,28);let o=new pe(new Pi(s*.97,40),T(16777215,{extra:{map:Ja.log()},r:.9}));o.position.z=.021,i.add(o),e.faceZ=.022,e.ringR=s,e.rings=Su}else if(n==="gong"){let a=new pe(new li(s,s,.03,40),T(16777215,{extra:{map:Ja.gong()},m:.85,r:.3}));a.rotation.x=Mn,a.rotation.y=0,i.add(a),a.geometry.rotateY(Fn/2),We(i,Wt(10119706,.3),s,.03,0,0,0,0,0,0,Fn*2,40),e.ringR=s,e.rings=Su}let r=e.faceZ||.02;return e.addCollider({type:"box",c:new P(0,0,r/2),h:new P(s*1.06,s*1.06,r/2+.015),round:"z",face:!0}),e}var gy=[[.045,100,"BULLSEYE!"],[.1,50,"BULL!"],[.58,20],[.64,40,"TRIPLE!"],[.94,15],[1,30,"DOUBLE!"],[1.36,5]],Su=[[.1,100,"BULLSEYE!"],[.2,60,"GOLD!"],[.4,40],[.6,25],[.8,15],[1,10],[1.1,5]],xy=[[.12,100,"X-RING!"],[.32,50],[.55,30],[.8,15],[1.2,5]];function y0(n,t){let e=n.center||new P,i=Math.hypot(t.x-e.x,t.y-e.y)/n.ringR;if(n.type==="paper"){let s=n.ringR/.9*.53;if(Math.hypot(t.x,t.y-s)/n.ringR<.28)return{pts:80,txt:"HEADSHOT!"}}for(let[s,r,a]of n.rings)if(i<=s)return{pts:r,txt:a};return{pts:2}}function Ze(n,t,e={},...i){let s=new Is({kind:t,goal:!0,...e}),r=Ka[n](s.root,...i);s.model=n,s.cols=r.col;let a=new P(...r.c);return r.r?s.addCollider({type:"sphere",c:a,r:r.r}):s.addCollider({type:"box",c:a,h:new P(...r.h),round:r.round}),s}function Mc(n={}){let t=new Is({kind:"person",mat:"person",goal:!1}),e=bu(n);return t.root.add(e),t.person=e,t.addCollider({type:"box",c:new P(0,.95,0),h:new P(.26,.85,.15),obj:e}),t.addCollider({type:"sphere",c:new P(0,1.64,0),r:.16,obj:e}),t}function Eu(n="dummy"){let t=new Is({kind:"knock",mat:"wood",goal:!0,need:1,topple:!0,stickable:!0}),e=t.root;if(n==="dummy"){let i=T(13149290,{r:1});K(e,dt(7031338),.04,.04,.9,0,.45,0,0,0,0,8),K(e,i,.2,.18,.7,0,1.15,0,0,0,0,14),Ct(e,i,.15,0,1.65,0),K(e,dt(7031338),.03,.03,.8,0,1.3,0,0,0,Mn,6);for(let s of[.95,1.35])We(e,T(5913114),.2,.01,0,s,0,Mn,0,0);Un(e,T(14826287,{ds:!0}),.16,.16,0,1.2,.205),Un(e,T(16777215,{ds:!0}),.08,.08,0,1.2,.207)}else{let i=T(15921126,{r:1});Me(e,i,[[-.25,0],[.25,0],[.28,1.2],[.15,1.42],[-.15,1.42],[-.28,1.2]],.03,0,0,0,0,Fn,0),Ct(e,i,.15,0,1.6,0,1,1,.2),Un(e,T(2106926,{ds:!0}),.4,.9,0,.75,.02);for(let s of[.07,.15])We(e,T(14826287),s,.012,0,.95,.025,0,0,0);k(e,T(5592405),.5,.05,.3,0,0,0)}return t.addCollider({type:"box",c:new P(0,1.1,0),h:new P(.26,.6,.2)}),t.addCollider({type:"sphere",c:new P(0,1.62,0),r:.17,head:!0}),t}function hn(n,t,e="wood"){let i=new Is({kind:"obstacle",mat:e,goal:!1});n(i.root);for(let s of t)i.addCollider(s);return i}function M0(n,t="#fff",e="#e23b2f"){let i=Fi("sp"+n+t+e,256,128,(r,a,o)=>{r.fillStyle=e,r.beginPath(),r.roundRect(8,8,a-16,o-36,30),r.fill(),r.beginPath(),r.moveTo(a/2-14,o-30),r.lineTo(a/2,o-4),r.lineTo(a/2+14,o-30),r.fill(),r.fillStyle=t,r.font="bold 56px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(n,a/2,(o-28)/2+6)}),s=new oa(new rr({map:i,depthTest:!1}));return s.scale.set(.8,.4,1),s.renderOrder=10,s}var le=Math.PI,Re=le/2,q=(n,t)=>n+Math.random()*(t-n),It=(n,t,e)=>n+(t-n)*e,Qt=(n,t,e)=>new P(n,t,e);function Xe(n,t,e,i,s=300,r=60){let a=new pe(new An(s,s),T(16777215,{extra:{map:Sr(t,e,i,r)},r:.95}));return a.rotation.x=-Re,a.receiveShadow=!0,n.add(a),a}function Xn(n,t,e,i=1,s="round"){let r=new Ae;if(r.position.set(t,0,e),r.scale.setScalar(i),n.add(r),K(r,dt(7031342),.12,.18,1.6,0,.8,0,0,0,0,7),s==="pine"||s==="snowpine"){let a=T(s==="snowpine"?3103300:3107386,{r:.9,flat:!0});for(let o=0;o<3;o++)ne(r,a,1.3-o*.3,1.6,0,1.6+o*.9,0,0,0,0,8);if(s==="snowpine")for(let o=0;o<3;o++)ne(r,T(16777215,{r:.9,flat:!0}),.7-o*.18,.6,0,2.1+o*.9,0,0,0,0,8)}else if(s==="palm"){for(let a=0;a<6;a++)K(r,dt(9071166),.14-a*.012,.15-a*.012,1,Math.sin(a*.25)*.5,.5+a*.95,0,0,0,-.1-a*.03,7);for(let a=0;a<7;a++)Me(r,T(3840570,{ds:!0,r:.8}),[[0,0],[1.2,.25],[2.2,-.3],[1.1,-.05]],.02,1.6,5.8,0,-Re,a*.9,0).rotation.set(-.4,a*.9,-.3)}else if(s==="cactus"){r.children[0].visible=!1;let a=T(4885050,{r:.8});K(r,a,.22,.25,2.6,0,1.3,0,0,0,0,10),Ct(r,a,.22,0,2.6,0),K(r,a,.13,.13,.9,.45,1.7,0,0,0,0,8),K(r,a,.13,.13,.4,.28,1.25,0,0,0,Re,8),Ct(r,a,.13,.45,2.15,0)}else if(s==="dead")for(let a=0;a<4;a++)K(r,dt(3811874),.04,.07,1.2,Math.cos(a*1.6)*.4,1.9,Math.sin(a*1.6)*.4,Math.sin(a*1.6)*.6,0,-Math.cos(a*1.6)*.6,5);else{let a=T([4165434,5020220,3111476][(t*7+e*3&3)%3],{r:.9,flat:!0});Ct(r,a,1.1,0,2.3,0,1,.9,1,8),Ct(r,a,.8,.6,2,.3,1,1,1,7),Ct(r,a,.8,-.5,2.6,-.2,1,1,1,7)}return r}function _y(n,t,e,i=1,s=4164154){Ct(n,T(s,{r:.9,flat:!0}),.5*i,t,.3*i,e,1.3,.8,1,7)}function S0(n,t,e,i=1,s=9079430){let r=Ct(n,T(s,{r:.95,flat:!0}),.5*i,t,.15*i,e,1.3,.7,1,5);return r.rotation.y=t,r}function Er(n,t=8229800,e=160,i=!0,s=14){for(let r=0;r<s;r++){let a=-le*.95+r/(s-1)*le*.9-Re*.1,o=q(25,60),l=Math.cos(a-Re)*e,c=Math.sin(a-Re)*e;ne(n,T(t,{r:1,flat:!0}),q(30,50),o,l,o/2-2,c,0,q(0,3),0,6),i&&ne(n,T(16777215,{r:1,flat:!0}),12,o*.25,l,o*.88-2,c,0,0,0,6)}}function Sc(n,t,e=10,i=90){for(let s=0;s<e;s++){let r=q(-120,120),a=-i-q(0,60);Ct(n,T(t,{r:1,flat:!0}),q(15,30),r,-5,a,1.6,.6,1,8)}}function bc(n,t,e,i,s=1,r=15921126,a=!0){let o=dt(r);k(n,o,e-t,.08,.04,(t+e)/2,s*.75,i),k(n,o,e-t,.08,.04,(t+e)/2,s*.3,i);for(let l=t;l<=e;l+=a?.3:2)k(n,o,a?.1:.12,s,.04,l,s/2,i+.03)}function wu(n,t,e,i,s,r,a,o=11063536,l=null){k(n,T(a,{r:.85}),i,s,r,t,s/2,e);let c=T(o,{r:.1,m:.3,e:o,ei:.08});for(let h=1.6;h<s-.6;h+=2.2)for(let u=-i/2+1;u<i/2-.4;u+=1.6)k(n,c,.8,1.1,.06,t+u+.3,h,e+r/2+.01);l&&ne(n,T(l,{r:.9,flat:!0}),Math.max(i,r)*.75,2.2,t,s+1.1,e,0,le/4,0,4).scale.set(i/Math.max(i,r)*1.1,1,r/Math.max(i,r)*1.1)}function Ec(n,t,e,i,s,r,a=3814964,o){let l=new pe(new An(t,i+6),T(16777215,{extra:{map:r},r:.8}));l.rotation.x=-Re,l.position.z=-i/2+3,l.receiveShadow=!0,n.add(l);let c=T(s,{r:.9});Un(n,c,i+6,e,-t/2,e/2,-i/2+3,0,Re,0).receiveShadow=!0,Un(n,c,i+6,e,t/2,e/2,-i/2+3,0,-Re,0).receiveShadow=!0,Un(n,T(o??s,{r:.9}),t,e,0,e/2,-i,0,0,0).receiveShadow=!0,Un(n,T(s,{r:.9}),t,e,0,e/2,3,0,le,0),Un(n,T(a,{r:.9}),t,i+6,0,e,-i/2+3,Re,0,0)}function Sn(n,t,e,i,s=16773320,r=6,a=12){let o=new Ss(s,r,a,1.6);return o.position.set(t,e,i),n.add(o),Ct(n,T(s,{e:s,ei:2}),.07,t,e-.05,i),ne(n,T(2763306,{r:.6,m:.5}),.18,.14,t,e+.02,i,0,0,0,14),o}function b0(n,t,e,i,s,r=.5){let a=[14960443,15906354,3898852,3126122,16777215],o=Math.max(4,Math.round((e-t)/.5));for(let l=0;l<o;l++){let c=l/(o-1),h=It(t,e,c),u=i-Math.sin(c*le)*r;Me(n,T(a[l%5],{ds:!0}),[[-.15,0],[.15,0],[0,-.3]],.005,h,u,s)}K(n,T(4473924),.006,.006,e-t,(t+e)/2,i-r*.6,s,0,0,Re,3)}function E0(n,t,e,i,s,r=.4){let a=Math.max(5,Math.round((e-t)/.8)),o=[16769162,16747114,9101567,10551178];for(let l=0;l<a;l++){let c=l/(a-1);Ct(n,T(o[l%4],{e:o[l%4],ei:2}),.06,It(t,e,c),i-Math.sin(c*le)*r,s,1,1,1,6)}}function Tu(n,t,e,i=9067050){K(n,dt(i),.32,.32,.9,t,.45,e,0,0,0,12);for(let s of[.15,.75])We(n,Wt(3355443,.5),.325,.015,t,s,e,Re,0,0)}function w0(n,t,e,i=0){k(n,T(14729312,{r:1}),1.1,.5,.6,t,.25,e,0,i,0)}function ja(n,t,e,i,s,r){k(n,dt(15921126),i,1,.6,t,.5,e);for(let a of[-1,1])k(n,dt(15921126),.1,2.6,.1,t+a*(i/2-.05),1.3,e);for(let a=0;a<8;a++)k(n,T(a%2?s:r,{r:.8}),i/8,.05,1.2,t-i/2+i/16+a*i/8,2.6,e-.2,-.25,0,0)}function Oi(n,t,e,i,s=-8,r=8){for(let a=0;a<t;a++){let o=bu({face:!0});o.position.set(q(s,r),0,q(e,i)),o.scale.setScalar(q(.9,1.08)),o.userData.idle=q(0,9),n.add(o),n.userData.crowd=(n.userData.crowd||[]).concat(o)}}function T0(n,t,e=0){let i=T(13120042,{r:.6});for(let s of[-1,1])K(n,i,.2,.22,5,e+s*2.2,2.5,t,0,0,0,10);k(n,T(2236962),6.4,.35,.5,e,5.1,t),k(n,i,5.4,.3,.4,e,4.3,t)}function A0(n,t,e,i,s=16734778){K(n,T(s,{e:s,ei:.9,r:.8}),.18,.18,.4,t,e,i,0,0,0,10),K(n,T(2236962),.12,.12,.05,t,e+.22,i)}function R0(n,t,e,i=1){let s=T(16777215,{r:.9});Ct(n,s,.4*i,t,.35*i,e),Ct(n,s,.3*i,t,.9*i,e),Ct(n,s,.2*i,t,1.3*i,e)}function vy(n,t,e){let i=k(n,T(9079440,{r:1}),.5,.8,.15,t,.35,e,q(-.15,.1),q(-.2,.2),q(-.1,.1));return Ct(n,T(9079440,{r:1}),.25,t,.75,e,1,1,.3),i}function Au(n,t,e,i,s,r){for(let a=0;a<12;a++)ne(n,T(a%2?s:r,{r:.8}),3*i,3*i,t,3.3*i,e,0,a/12*le*2,0,12).scale.set(1,1,1);K(n,T(yy(s)),3*i,3*i,2*i,t,1*i,e,0,0,0,24)}var yy=n=>n;function cs(n,t=8,e=30){for(let i=0;i<t;i++){let s=q(-120,120),r=q(-200,-60),a=T(16777215,{r:1,flat:!0});for(let o=0;o<4;o++)Ct(n,a,q(3,6),s+o*4-6,e+q(-1,2),r,1.4,.7,1,7).castShadow=!1}}function wc(n,t,e,i,s,r,a=16767120){k(n,T(a,{e:a,ei:1.2}),s,r,.05,t,e,i)}var On=(n,t)=>Array.from({length:n},(e,i)=>n===1?0:-t/2+t*i/(n-1));function me(n,t,e,i,s=1){return n.holder.position.set(t,e,i),n.root.scale.setScalar(s),n}var Bn=[{id:"pub",name:"The Dartboard",place:"Pub wall",emoji:"\u{1F3AF}",dist:[2.4,4.5],fov:50,sky:[2759700,2759700],light:"indoor",ambient:.7,build(n,t){Ec(n,6,3.2,t.dist+.2,8007202,Sr("planks",6964262,4860438,6),2760216,3824186);for(let i=-3;i<=3;i+=1.2)k(n,dt(4860438),.12,.12,t.dist+6,i,3.1,-t.dist/2+3);let e=new Ae;e.position.set(-2.4,0,-t.dist*.4),n.add(e),k(e,dt(5911064),.8,1.1,3,0,.55,0),k(e,dt(8014376),1,.08,3.1,0,1.12,0);for(let i=0;i<5;i++)gn(e,Mr([9058842,2779690,13672496][i%3],.8),[[0,0],[.04,0],[.04,.2],[.015,.28],[0,.3]],-.3+i%2*.2,1.16,-1.2+i*.5,10);Sn(n,0,3,-t.dist+1.2,16767136,8,6),Sn(n,0,3,-.5,16767136,4,6),k(n,T(1911330),.9,.6,.03,1.6,1.8,-t.dist+.02),k(n,dt(5911064),1,.7,.02,1.6,1.8,-t.dist+.01),wc(n,-1.9,1.9,-t.dist+.02,.9,1.1,10146047),k(n,dt(3810324),6,1,.05,0,.5,-t.dist+.03),t.crowdBack&&Oi(n,0,0,0)},level(n){let t=ls("dart",.225);return me(t,0,1.73,-this.distAt(n)+.02),n>.6&&(t.motion={type:"slide",amp:.25*(n-.5),speed:1}),{targets:[t],goal:{type:"score",n:Math.round(It(120,220,n))},throws:3+(n>.5?1:0),backdrop:t}}},{id:"archery",name:"Archery Target",place:"Grassy archery range",emoji:"\u{1F3F9}",dist:[6,20],sky:[4886744,13625589],sun:Qt(.4,.7,-.6),build(n,t){Xe(n,"grass",5941308,3111460);for(let e=0;e<4;e++)k(n,T(16053492),.08,.01,t.dist+10,-4+e*2.7,.005,-t.dist/2);for(let e=0;e<18;e++)Xn(n,q(-30,30),-t.dist-q(6,30),q(.9,1.5));for(let e=0;e<10;e++)Xn(n,(e%2?1:-1)*q(9,16),-q(0,t.dist+5),q(.9,1.4));Sc(n,6989898),cs(n);for(let e of[-4.5,4.5]){let i=ls("archery",.6);i.holder.position.set(e,1.2,-t.dist-.5),n.add(i.holder)}for(let e=-6;e<=6;e+=3)k(n,dt(15921906),.08,.6,.08,e,.3,-1)},level(n){let t=ls("archery",It(.6,.45,n));return me(t,n>.7?q(-1.5,1.5):0,1.25,-this.distAt(n)),n>.5&&(t.motion={type:"slide",amp:It(.4,1.5,n),speed:It(.5,1,n)}),{targets:[t],goal:{type:"score",n:Math.round(It(100,160,n))},throws:3,wind:n>.75?1:0}}},{id:"range",name:"Paper Targets",place:"Indoor shooting range",emoji:"\u{1F4C4}",dist:[5,14],fov:46,sky:[1711136,1711136],light:"indoor",ambient:.8,build(n,t){Ec(n,7,3.2,t.dist+2,5922920,Sr("tiles",5921372,3815996,12),2763824,3817028);for(let e=-3;e<=3;e+=1.75)k(n,T(2763824),.08,2.4,1.2,e,1.2,-.2);k(n,T(3816512),7,.9,.4,0,.45,-.6),k(n,T(5593180),7,.05,.5,0,.92,-.6);for(let e=-2;e>-t.dist-2;e-=4)Sn(n,0,3,e,15266047,5,9);for(let e=-2.6;e<=2.6;e+=1.75)K(n,Wt(7829367),.01,.01,t.dist+2,e,3.1,-t.dist/2,Re,0,0,4);for(let e=0;e<8;e++)k(n,T(2763306,{r:1}),.9,2.4,.1,-3+e*.9,1.2,-t.dist-1.9,0,0,0)},level(n){let t=n>.45?2:1,e=[];for(let i of On(t,2.6)){let s=ls("paper",It(.38,.3,n));me(s,i,1.6,-this.distAt(n)+q(-.5,.5)*(t-1)),s.motion={type:"sway",amp:It(.05,.3,n),speed:q(.8,1.4)},e.push(s)}return{targets:e,goal:{type:"score",n:Math.round(It(90,150,n)*(t===2?1.3:1))},throws:3+t-1}}},{id:"fair",name:"Tin Can Alley",place:"Fairground stall",emoji:"\u{1F96B}",dist:[3.5,9],sky:[2366026,14711386],sun:Qt(-.6,.15,-.8),sunCol:16756848,light:"dusk",build(n,t){Xe(n,"dirt",9071178,5917234);let e=-t.dist;ja(n,0,e-.2,3.4,14960443,16777215),k(n,dt(2767482),3.4,2.4,.1,0,1.4,e-.6),E0(n,-1.7,1.7,2.6,e+.12,.2),ja(n,-5,e-1,3,3898852,16777215),ja(n,5,e-1.5,3,3126122,16765499);for(let[s,r]of[[-12,1.2],[12,1]])Au(n,s,e-8,r,14960443,16777215);let i=new Ae;i.position.set(-10,10,e-30),n.add(i),n.userData.spin=i,We(i,T(16777215,{e:16765152,ei:.4}),8,.15,0,0,0,0,0,0,le*2,40);for(let s=0;s<12;s++)k(i,T(16777215),.12,16,.12,0,0,0,0,0,s*le/12),Ct(i,T([14960443,3898852,15906354][s%3],{e:16777130,ei:.2}),.6,Math.cos(s*le/6)*8,Math.sin(s*le/6)*8,0);for(let s of[-1,1])K(n,T(14540253),.2,.2,14,-10+s*3,5,e-30,0,0,s*.22);Oi(n,6,e-4,e-10,-9,9)},level(n){let t=n<.3?2:n<.7?3:4,e=[],i=-this.distAt(n),s=[14168618,2779864,3123274,15906354],r=hn(o=>k(o,dt(13148272),1.4,.06,.4,0,0,0),[{type:"box",c:Qt(0,0,0),h:Qt(.7,.03,.2)}]);me(r,0,1,i),e.push(r);let a=[];for(let o=0;o<t;o++){let l=t-o;a.push([]);for(let c=0;c<l;c++){let h=Ze("can","knock",{need:1,fly:!0,mat:"metal"},s[(o+c)%4]);me(h,(c-(l-1)/2)*.1,1.03+o*.132,i),e.push(h),a[o].push(h)}}for(let o=1;o<t;o++)a[o].forEach((l,c)=>{l.restsOn=[a[o-1][c],a[o-1][c+1]]});return n>.6&&e.push(...Ru(i*.5,2+Math.round(n*2))),{targets:e,goal:{type:"clear"},throws:Math.ceil(t*.9)+2}}},{id:"garden",name:"Bottles on a Fence",place:"Back garden",emoji:"\u{1F37E}",dist:[4,11],sky:[5939424,14216437],sun:Qt(-.4,.8,-.3),build(n,t){Xe(n,"grass",6991946,3836458);let e=-t.dist-.15;bc(n,-6,6,e,1.1,10121288,!1);for(let i=-6;i<=6;i+=.25)k(n,dt(9068600),.22,1.6,.03,i,.8,e-.12);for(let i=0;i<6;i++)Xn(n,q(-12,12),e-q(4,10),q(1,1.4));wu(n,-9,-t.dist/2,5,5,6,15259840,11063536,10504762),wu(n,0,e-16,10,6,6,13678752,11063536,8010282);for(let i=0;i<6;i++)_y(n,q(-5,5),e+.5,q(.6,1),4889146);for(let i=0;i<26;i++)Ct(n,T([16734842,16765499,16777215,11819775][i%4]),.06,q(-5.5,5.5),.25,e+q(.3,1),1,1,1,6);cs(n)},level(n){let t=Math.round(It(3,6,n)),e=-this.distAt(n),i=[],s=[3115594,9062938,3828432,3115594];return On(t,Math.min(4.5,t*.65)).forEach((r,a)=>{let o=Ze("bottle","break",{mat:"glass"},s[a%4]);me(o,r+q(-.08,.08),1.16,e-.15,It(1.1,.85,n)),i.push(o)}),n>.7&&i.forEach((r,a)=>{a%2&&(r.motion={type:"popup",amp:.4,speed:.8})}),{targets:i,goal:{type:"clear"},throws:t+2,wind:n>.5?.6:0}}},{id:"farm",name:"Watermelon Smash",place:"Farm",emoji:"\u{1F349}",dist:[5,14],sky:[6992112,15790288],sun:Qt(.5,.6,-.5),build(n,t){Xe(n,"dirt",10123850,6969898);for(let s=0;s<14;s++)for(let r=0;r<30;r++)ne(n,T(14729280,{r:1}),.12,.9,-40+s*6+q(-.2,.2),.45,-t.dist-12-r*2.5,0,0,0,4);let e=-t.dist-10;k(n,T(12071466,{r:.9}),8,5,6,12,2.5,e),ne(n,T(5909018,{flat:!0}),6,3,12,6.5,e,0,le/4,0,4).scale.set(1,1,.8),k(n,dt(16777215),2.4,3,.1,12,1.5,e+3.02),k(n,T(6953490),2,2.6,.05,12,1.4,e+3.08),K(n,Wt(11581632,.5),2,2,10,18,5,e-3,0,0,0,20),Ct(n,Wt(11581632,.5),2,18,10,e-3),bc(n,-10,10,-t.dist-2,1.1,15921126);for(let s=0;s<5;s++)w0(n,q(-8,-3),-t.dist-q(-1,3),q(0,3));Sc(n,8040522),cs(n);let i=new Ae;i.position.set(-14,7,e-10),n.add(i),n.userData.spin=i;for(let s=0;s<4;s++){let r=s*Re,a=k(i,dt(15921126),.6,6,.08,Math.sin(r)*3,Math.cos(r)*3,.9);a.rotation.z=-r}K(n,dt(14209216),1.2,2,9,-14,2.5,e-11,0,0,0,8)},level(n){let t=Math.round(It(2,5,n)),e=-this.distAt(n),i=[];return On(t,Math.min(5,t*1.1)).forEach((s,r)=>{let a=hn(h=>K(h,dt(9071170),.08,.09,1,0,.5,0,0,0,0,8),[{type:"box",c:Qt(0,.5,0),h:Qt(.08,.5,.08),round:"y"}]),o=s,l=e+r%2*q(-1.5,0)*n;me(a,o,0,l),i.push(a);let c=Ze("melon","break",{mat:"fruit",sliceBonus:!0});me(c,o,1,l,It(1,.75,n)),i.push(c)}),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"lumber",name:"Log Target",place:"Lumberjack camp",emoji:"\u{1FAB5}",dist:[4,12],sky:[8042720,14741232],sun:Qt(.3,.7,-.5),build(n,t){Xe(n,"dirt",8022594,4872746);for(let i=0;i<40;i++)Xn(n,(i%2?1:-1)*q(5,30),-q(-2,t.dist+30),q(1,1.8),"pine");for(let i=0;i<8;i++)K(n,dt(9067058),.3,.3,4,-4+q(-.5,.5),.3+i%3*.55,-t.dist/2-1+(i/3|0)*.6,0,0,Re,10);for(let i=0;i<4;i++)K(n,dt(10119738),.35,.35,.6,q(3,5),.3,-q(1,t.dist),0,0,0,12);let e=-t.dist-6;for(let i=0;i<8;i++)K(n,dt(8014376),.2,.2,6,0,.2+i*.38,e,0,0,Re,8);k(n,dt(6963236),6.4,.2,4.5,0,3.5,e,.25,0,0),wc(n,1.5,1.5,e+.25,.8,.7),k(n,dt(4860436),1,1.9,.1,-1.2,.95,e+.22),Er(n,6982304);for(let i=0;i<6;i++)K(n,dt(5913114),.05,.05,.6,-3+Math.cos(i)*.2,.1,-3+Math.sin(i)*.2,.3,i,Re);ne(n,T(16747050,{e:16738842,ei:2}),.25,.6,-3,.35,-3),Sn(n,-3,.8,-3,16747066,4,6)},level(n){let t=ls("log",It(.45,.32,n));me(t,0,1.4,-this.distAt(n));let e=hn(i=>{K(i,dt(7029795),.12,.14,1.4,0,-.7,.2,0,0,0,8),k(i,dt(7029795),.6,.12,.12,0,-1.35,.3)},[]);return e.holder.position.copy(t.holder.position),n>.6&&(t.motion={type:"slide",amp:It(.3,1.1,n),speed:.8},e.motion=t.motion,e.t=t.t),{targets:[t,e],goal:{type:"score",n:Math.round(It(110,170,n))},throws:3}}},{id:"yard",name:"Knock-Down Dummies",place:"Training yard",emoji:"\u{1F94B}",dist:[5,14],sky:[9089232,15261904],sun:Qt(-.5,.55,-.4),build(n,t){Xe(n,"sand",13152392,10127978);let e=-t.dist-4;for(let i=-12;i<=12;i+=2)k(n,T(10127994,{r:1}),2,3.2,.6,i,1.6,e,0,0,0),k(n,T(9075306,{r:1}),.6,.5,.7,i+.5,3.4,e);for(let i of[-7,7])k(n,T(9075306),3,6,3,i,3,e-1),k(n,T(8022618),3.4,.5,3.4,i,6.2,e-1);for(let i=0;i<6;i++){let s=new Ae;n.add(s),K(s,dt(5913114),.04,.04,3,-8+i*3.2,1.5,e+.8),Me(s,T(i%2?13120042:2771656,{ds:!0}),[[0,0],[.8,-.2],[0,-.5]],.01,-8+i*3.2,2.9,e+.8,0,0,0)}for(let i=0;i<4;i++)Tu(n,q(-6,-4),-q(2,t.dist),8015920);for(let i=0;i<6;i++){let s=Eu(i%2?"dummy":"flat");s.holder.position.set(q(-9,9),0,e+1.5),s.holder.rotation.y=q(-.4,.4),n.add(s.holder)}Er(n,9083562,170,!1)},level(n){let t=Math.round(It(1,4,n)),e=-this.distAt(n),i=[];return On(t,Math.min(5,t*1.4)).forEach((s,r)=>{let a=Eu(r%2?"dummy":"flat");a.need=n>.5?2:1,me(a,s,0,e-r%2*2*n,It(1,.8,n)),n>.5&&r%2===0&&(a.motion={type:"slide",amp:.8,speed:q(.6,1)}),i.push(a)}),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"carnival",name:"Balloon Pop",place:"Carnival",emoji:"\u{1F388}",dist:[5,13],sky:[921648,4860522],sun:Qt(.3,.5,-.8),light:"night",stars:!0,build(n,t){Xe(n,"dirt",6969930,3815994);let e=-t.dist-1;k(n,dt(2759242),6,3,.2,0,1.5,e);for(let s=0;s<40;s++)Ct(n,T(16769162,{e:16769162,ei:2}),.05,-3+s%20*.32,s<20?3:.02,e+.12,1,1,1,6);ja(n,-5,e-1,3,16730784,16777215),ja(n,5,e-1,3,4903167,16777215);for(let s=-4;s<=4;s+=4)E0(n,s-2,s+2,4,-t.dist/2,.3);Sn(n,0,3.5,e+2,16765168,10,10),Sn(n,-5,3,e,16744640,5,8),Sn(n,5,3,e,8442111,5,8),Au(n,-10,e-8,1.4,16730784,16777215),Au(n,10,e-9,1.2,4877055,16769098);let i=new Ae;i.position.set(0,0,e-14),n.add(i),n.userData.spinY=i,K(i,T(16769162,{e:16765056,ei:.3}),4,4,.4,0,.2,0,0,0,0,24),ne(i,T(16730730),4.5,2,0,4.5,0,0,0,0,16);for(let s=0;s<8;s++){let r=s*le/4;K(i,Wt(15782016,.3),.04,.04,3.4,Math.cos(r)*3,2,Math.sin(r)*3),k(i,T([16777215,9067066][s%2]),.3,.5,.9,Math.cos(r)*3,1.3,Math.sin(r)*3,0,-r,0)}Oi(n,8,e-3,e-10,-9,9)},level(n){let t=Math.round(It(4,8,n)),e=-this.distAt(n),i=[];for(let s=0;s<t;s++){let r=Ze("balloon","break",{mat:"soft"});me(r,-2.4+s%6*.95+q(-.15,.15),1.4+(s/6|0)*.9+q(-.2,.2),e+.1,It(1,.75,n)),r.motion={type:"bob",amp:It(.05,.35,n),speed:q(.8,1.6)},i.push(r)}return n>.45&&i.push(...Ru(e*.55,2+Math.round(n*3))),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"gallery",name:"Clay Ducks",place:"Shooting gallery",emoji:"\u{1F986}",dist:[4,10],sky:[1707530,1707530],light:"indoor",ambient:.5,build(n,t){Ec(n,7,3.6,t.dist+1.5,9054762,Sr("planks",6961690,3807754,8),2757648,1718906);let e=-t.dist-1.4;for(let i=0;i<3;i++)k(n,T([3836632,2779832,1723032][i]),7,.25,.15,0,.6+i*.25,e+.8,0,0,0);for(let i=0;i<14;i++)Ct(n,T(2779832),.25,-3.5+i*.55,1.4,e+.85,1,.6,.5,8);for(let i=0;i<12;i++)Ct(n,T(16773296,{e:16765056,ei:2}),.06,-3.3+i*.6,3.3,e+1.3,1,1,1,6);for(let i=0;i<8;i++)k(n,T(i%2?14168618:16777215),7/8,.6,.05,-3.5+7/16+i*7/8,3.3,e+1.4);for(let i of[-1,1])for(let s=0;s<3;s++)Me(n,T(15906354,{e:15906354,ei:.3}),Array.from({length:10},(r,a)=>{let o=a*le/5-Re,l=a%2?.08:.2;return[Math.cos(o)*l,Math.sin(o)*l]}),.02,i*2.8,2+s*.4,e+.1);Sn(n,0,3.2,e+2.5,16769200,12,8),Sn(n,0,3.2,-1,16769200,3,6),k(n,dt(5911064),7,1,.5,0,.5,-.8),k(n,T(14168618),7,.08,.55,0,1.02,-.8)},level(n){let t=n<.4?1:2,e=Math.round(It(4,7,n)),i=-this.distAt(n),s=[];for(let r=0;r<t;r++)for(let a=0;a<Math.ceil(e/t);a++){let o=Ze("duck","break",{mat:"soft"});me(o,-3+a*(6/Math.ceil(e/t)),1.1+r*.6,i-.3*r,It(1.2,.9,n)),o.motion={type:"conveyor",amp:3.4,speed:It(.5,1.4,n)*(r%2?-1:1)},r%2&&(o.root.rotation.y=le),s.push(o)}return{targets:s,goal:{type:"clear"},throws:s.length+3}}},{id:"halloween",name:"Pumpkin Patch",place:"Halloween patch",emoji:"\u{1F383}",dist:[5,15],sky:[657954,3807802],sun:Qt(-.3,.4,-.8),sunCol:13689087,light:"night",stars:!0,build(n,t){Xe(n,"dirt",3813410,1710608),Ct(n,T(16775392,{e:16775392,ei:1.5}),8,-40,50,-180);for(let i=0;i<12;i++)Xn(n,q(-25,25),-t.dist-q(3,25),q(1.2,2),"dead");for(let i=0;i<10;i++)vy(n,q(-8,8),-t.dist-q(1.5,6));bc(n,-10,10,-t.dist-7,1.2,2763306,!1);for(let i=0;i<18;i++){let s=new Ae;Ka.pumpkin(s),s.position.set(q(-10,10),0,-q(1,t.dist+6)),s.scale.setScalar(q(.6,1.4)),s.rotation.y=q(-1,1)+le,n.add(s)}let e=-t.dist-24;k(n,T(2761266,{r:1}),10,8,6,0,4,e),ne(n,T(1709088,{flat:!0}),8,5,0,10.5,e,0,le/4,0,4),k(n,T(2761266),2.5,13,2.5,4,6.5,e+1),ne(n,T(1709088,{flat:!0}),2.2,4,4,15,e+1,0,le/4,0,4);for(let[i,s]of[[-3,2],[-1,5],[2,2],[4,9],[-3,5]])wc(n,i,s,e+3.02,.9,1.2,16752704);Sn(n,0,4,-t.dist-2,16747066,8,12),Sn(n,0,4,-2,9075455,4,10)},level(n){let t=Math.round(It(3,6,n)),e=-this.distAt(n),i=[];for(let s=0;s<t;s++){let r=s%2===0,a=-2.5+5/Math.max(1,t-1)*s,o=e-s%3*1.2*n;if(r){let c=hn(h=>k(h,T(13148224,{r:1}),.9,.5,.6,0,.25,0),[{type:"box",c:Qt(0,.25,0),h:Qt(.45,.25,.3)}],"soft");me(c,a,0,o),i.push(c)}let l=Ze("pumpkin","break",{mat:"fruit"});me(l,a,r?.5:0,o,It(1.2,.8,n)),l.root.rotation.y=le,i.push(l),n>.6&&s%2&&(l.motion={type:"popup",amp:.6,speed:.7})}return{targets:i,goal:{type:"clear"},throws:t+2,fog:.6}}},{id:"beach",name:"Coconut Shy",place:"Beach",emoji:"\u{1F965}",dist:[5,13],sky:[2792168,14218495],sun:Qt(.5,.5,-.7),build(n,t){Xe(n,"sand",15784096,14203e3);let e=new pe(new An(400,200),T(1739472,{r:.15,m:.2}));e.rotation.x=-Re,e.position.set(0,.05,-t.dist-108),n.add(e);let i=new pe(new An(400,1.2),T(16777215,{r:.6}));i.rotation.x=-Re,i.position.set(0,.06,-t.dist-8),n.add(i);for(let r=0;r<8;r++)Xn(n,(r%2?1:-1)*q(5,14),-q(0,t.dist+4),q(.9,1.3),"palm");k(n,dt(3846344),3,2.5,2.5,8,1.25,-t.dist+1),ne(n,T(14729328,{flat:!0}),2.6,1.4,8,3.2,-t.dist+1,0,le/4,0,4);for(let[r,a,o]of[[-6,-3,14960443],[-4,-t.dist+2,15906354],[5,-t.dist/2,3898852]])K(n,T(16777215),.03,.03,2.4,r,1.2,a),ne(n,T(o,{ds:!0}),1.3,.5,r,2.4,a,0,0,0,10);let s=-t.dist-.6;k(n,dt(14205080),4,.1,1,0,.05,s),k(n,T(14960443),4,2.4,.08,0,1.2,s-.5);for(let r=0;r<5;r++)k(n,T(r%2?16777215:14960443),.8,.3,1.2,-1.6+r*.8,2.6,s,-.2,0,0);for(let r of[-2,2])k(n,dt(14205080),.1,2.7,.1,r,1.35,s+.5);Ct(n,T(3836474,{flat:!0}),14,60,-6,-160,1.5,.6,1,8),cs(n,6)},level(n){let t=Math.round(It(3,5,n)),e=-this.distAt(n),i=[];return On(t,Math.min(3.4,t*.8)).forEach((s,r)=>{let a=hn(l=>{K(l,T(14960443),.025,.025,1.3,0,.65,0,0,0,0,6),gn(l,T(15921126),[[0,0],[.04,0],[.09,.08],[.085,.085],[0,.03]],0,1.3,0,12)},[{type:"box",c:Qt(0,.65,0),h:Qt(.03,.65,.03),round:"y"}]);me(a,s,0,e),i.push(a);let o=Ze("coconut","knock",{need:It(1.5,4,n),fly:!0,mat:"wood"});me(o,s,1.36,e),i.push(o)}),{targets:i,goal:{type:"clear"},throws:t+2,wind:n>.3?.8:0}}},{id:"party",name:"Pi\xF1ata",place:"Party garden",emoji:"\u{1FA85}",dist:[4,11],sky:[5945584,16771312],sun:Qt(.2,.7,-.6),build(n,t){Xe(n,"grass",6993994,3840554);let e=-t.dist;Xn(n,-2.2,e-.3,1.6),k(n,dt(7031342),3.4,.14,.14,-.6,3.6,e-.3);for(let i of[-6,6])for(let s=0;s<3;s++)b0(n,i-3,i+3,3.2-s*.2,e-2-s*2,.4);b0(n,-4,4,3.6,e-1,.5),k(n,T(16777215),2.4,.06,1,4,.8,e+2);for(let[i,s]of[[3,1.6],[5,1.6],[3,2.4],[5,2.4]])k(n,T(16777215),.05,.8,.05,i,.4,e+s);gn(n,T(16756944),[[0,0],[.35,0],[.35,.3],[0,.3]],4,.83,e+2,16);for(let i=0;i<5;i++)K(n,T(16777215,{e:16765056,ei:.5}),.01,.01,.1,3.8+i*.1,1.18,e+2);for(let i=0;i<10;i++){let s=new Ae;Ka.balloon(s),s.position.set(q(-6,6),q(2.5,3.5),e-q(1,4)),n.add(s)}wu(n,0,e-10,12,6,6,15786184,11063536,9058858),bc(n,-12,12,e-5,1.6,15921126),cs(n),Oi(n,5,e-2,e-4,-6,6)},level(n){let t=-this.distAt(n),e=n>.6?2:1,i=[];for(let s=0;s<e;s++){let r=Ze("pinata","break",{mat:"soft",hp:Math.round(It(2,4,n)),pinata:!0});me(r,e===1?0:s?1.4:-1.4,2.4,t,1),r.root.rotation.y=le/2*(s?-1:1),r.motion={type:"swing",amp:It(.15,.45,n),speed:q(1,1.5),rope:1.2},i.push(r)}return{targets:i,goal:{type:"clear"},throws:i.reduce((s,r)=>s+r.hp,0)+3}}},{id:"snow",name:"Snowman Heads",place:"Snowy village",emoji:"\u26C4",dist:[5,14],sky:[10139864,15266040],sun:Qt(-.4,.4,-.7),sunCol:16771280,build(n,t){Xe(n,"snow",16054524,13162728);for(let i=0;i<30;i++)Xn(n,(i%2?1:-1)*q(5,30),-q(0,t.dist+30),q(1,1.8),"snowpine");let e=-t.dist-8;for(let[i,s]of[[-9,12077626],[-2,4876984],[6,5933642],[12,13148256]]){k(n,T(s,{r:.9}),4,3,4,i,1.5,e-q(0,4));let r=ne(n,T(16777215,{flat:!0}),3.3,2,i,4,n.children.at(-1).position.z,0,le/4,0,4);wc(n,i-.8,1.5,n.children.at(-2).position.z+2.02,.7,.7)}for(let i=0;i<4;i++)R0(n,q(-8,8),-t.dist-q(2,5),q(.8,1.2));Er(n,12110040,160,!0),n.userData.snowfall=!0,Sn(n,-3,2.5,-t.dist-2,16767120,3,8)},level(n){let t=Math.round(It(2,4,n)),e=-this.distAt(n),i=[];return On(t,Math.min(5,t*1.5)).forEach((s,r)=>{let a=It(1,.8,n),o=e-r%2*1.5*n,l=hn(h=>{let u=T(16777215,{r:.9});Ct(h,u,.42,0,.38,0),Ct(h,u,.32,0,.98,0);for(let d=0;d<3;d++)Ct(h,T(2236962),.03,0,.9+d*.12,.31);for(let d of[-1,1])K(h,dt(5913114),.02,.02,.6,d*.45,1.1,0,0,0,d*1,5)},[{type:"sphere",c:Qt(0,.38,0),r:.42},{type:"sphere",c:Qt(0,.98,0),r:.32}],"soft");me(l,s,0,o,a),i.push(l);let c=Ze("snowhead","knock",{need:1,fly:!0,mat:"soft"});me(c,s,1.26*a,o,a),i.push(c)}),{targets:i,goal:{type:"clear"},throws:t+2,wind:n>.4?.8:0}}},{id:"circus",name:"Spinning Plates",place:"Circus ring",emoji:"\u{1F37D}\uFE0F",dist:[5,12],sky:[1706522,2755114],light:"indoor",ambient:.45,build(n,t){Xe(n,"sand",13146720,10517064,120,30);let e=-t.dist;We(n,T(14168618),7,.3,0,.3,e,Re,0,0,le*2,48);for(let i=0;i<24;i++){let s=i/24*le*2;k(n,T(i%2?14168618:16052456,{r:.9}),4.4,14,.2,Math.cos(s)*16,7,e+Math.sin(s)*16,0,-s+Re,0)}K(n,Wt(12632256),.2,.2,18,7,9,e-6);for(let i=0;i<4;i++){let s=new es([16769184,16752832,10539263,16777215][i],60,30,.35,.5,1.2);s.position.set(Math.cos(i*1.6)*6,12,e+Math.sin(i*1.6)*6),s.target.position.set(0,0,e),n.add(s,s.target)}Oi(n,14,e-8,e-11,-10,10);for(let i=0;i<3;i++)k(n,dt(5913130),22,.5,1.2,0,.25+i*.6,e-8.5-i*1.2);for(let i=0;i<6;i++){let s=new Ae;Ka.balloon(s),s.position.set(q(-6,6),q(5,9),e-q(2,6)),n.add(s)}},level(n){let t=Math.round(It(3,6,n)),e=-this.distAt(n),i=[];return On(t,Math.min(5,t*.9)).forEach((s,r)=>{let a=It(1.2,1.9,r%3/2),o=hn(c=>K(c,Wt(14540253,.3),.012,.012,a,0,a/2,0,0,0,0,6),[]);me(o,s,0,e),i.push(o);let l=Ze("plate","break",{mat:"glass"});me(l,s,a,e,It(1.2,.9,n)),l.motion={type:"wobble",amp:It(.05,.25,n),speed:q(4,7)},i.push(l)}),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"dojo",name:"Spinning Log",place:"Dojo",emoji:"\u{1F962}",dist:[3.5,7],fov:50,sky:[2759184,2759184],light:"indoor",ambient:.8,build(n,t){Ec(n,8,4,t.dist+1.5,15260864,Sr("planks",12094032,9071162,8),5913120,15260864);let e=-t.dist-1.45;for(let i=-4;i<=4;i+=1)k(n,dt(4860436),.12,4,.12,i,2,e);for(let i=.8;i<4;i+=1.1)k(n,dt(4860436),8,.08,.1,0,i,e);k(n,T(16051416,{e:16773312,ei:.15}),7.8,3.8,.05,0,2,e-.05);for(let i of[-1,1])k(n,T(13120042),.7,2.2,.03,i*2.6,2.2,e+.08);for(let i=0;i<5;i++)k(n,T(10135656,{r:1}),1.6,.06,.9,-2+i%3*2,.03,-1-(i/3|0)*2-t.dist*.2);for(let i of[-1,1])A0(n,i*3,3,-t.dist/2,16767120),Sn(n,i*3,2.6,-t.dist/2,16765088,3,6);Sn(n,0,3.4,e+1.5,16773328,6,6),k(n,dt(3810324),1.5,.8,.6,3,.4,-t.dist+.5),K(n,T(3836474,{flat:!0}),.4,.2,.6,3,1.1,-t.dist+.5,0,0,0,6)},level(n){let t=ls("spinlog",.3);t.mat="wood",t.kind="board",t.spinlog=!0,me(t,0,1.6,-this.distAt(n)),t.motion={type:"spin",speed:It(1.2,3.2,n)*(n>.5?-1:1),wobble:n>.6};let e=Math.round(It(4,8,n)),i=hn(s=>{k(s,dt(3810324),.1,1.5,.1,0,-.85,.4),k(s,dt(3810324),.6,.1,.4,0,-1.55,.4)},[]);return i.holder.position.copy(t.holder.position),t.prestuck=Math.round(It(0,3,n)),{targets:[t,i],goal:{type:"stick",n:e},throws:e+2}}},{id:"greenhouse",name:"Glass Panes",place:"Greenhouse",emoji:"\u{1FA9F}",dist:[5,13],sky:[11065584,15794160],sun:Qt(.3,.8,-.3),build(n,t){Xe(n,"tiles",10127994,6969930,300,80);let e=t.dist+5,i=8,s=3.4,r=Mr(14218495,.18);for(let a of[-1,1]){Un(n,r,e,s,a*i/2,s/2,-e/2+2,0,-a*Re,0);for(let o=2;o>-e+2;o-=1.5)k(n,dt(15921898),.08,s,.08,a*i/2,s/2,o)}for(let a of[-1,1]){k(n,r,i/2*1.13,.02,e,a*i/4,s+1,-e/2+2,0,0,-a*.5).castShadow=!1;for(let o=2;o>-e+2;o-=1.5)k(n,dt(15921898),i/2*1.13,.06,.06,a*i/4,s+1,o,0,0,-a*.5)}Un(n,r,i,s,0,s/2,-e+2);for(let a of[-1,1]){k(n,dt(9071170),1.2,.8,e-2,a*3,.4,-e/2+1);for(let o=0;o<14;o++){let l=new Ae;l.position.set(a*3+q(-.4,.4),.8,q(-e+3,0)),n.add(l),K(l,T(12081194),.12,.09,.22,0,.11,0),Ct(l,T([3840570,3115594,5943370][o%3],{flat:!0}),q(.15,.3),0,.35,0,1,1.3,1,6),o%3===0&&Ct(l,T([16734842,16765499,11819775][o%3]),.06,.05,.6,0,1,1,1,6)}}Sc(n,6991946),cs(n)},level(n){let t=Math.round(It(2,5,n)),e=-this.distAt(n),i=[];return On(t,Math.min(4,t*1)).forEach((s,r)=>{let a=Ze("pane","break",{mat:"glass"});me(a,s,.6+r%2*.4*n,e-r%2*n*1.5,It(.8,.5,n)),n>.5&&r%2===0&&(a.motion={type:"slide",amp:.4,speed:.8});let o=hn(l=>{k(l,dt(6965802),.06,.6+r%2*.4*n,.06,0,(.6+r%2*.4*n)/2,0)},[]);me(o,s,0,e-r%2*n*1.5),i.push(a,o)}),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"lake",name:"Ice Blocks",place:"Frozen lake",emoji:"\u{1F9CA}",dist:[6,16],sky:[4881080,12112104],sun:Qt(-.3,.3,-.8),sunCol:16771296,build(n,t){Xe(n,"snow",16054524,13688040);let e=new pe(new Pi(60,40),T(5933744,{r:.12,m:.3}));e.rotation.x=-Re,e.position.set(0,.02,-t.dist-10),n.add(e);for(let i=0;i<30;i++)k(n,T(16777215,{t:.5}),q(1,4),.01,.03,q(-15,15),.03,-q(2,t.dist+30),0,q(0,3),0);for(let i=0;i<30;i++)Xn(n,(i%2?1:-1)*q(30,55),-q(-10,t.dist+50),q(1.4,2.2),"snowpine");Er(n,10137800,150),k(n,T(13120042),2,2,2,-6,1,-t.dist-4),ne(n,T(16777215,{flat:!0}),1.7,1,-6,2.5,-t.dist-4,0,le/4,0,4);for(let i=0;i<3;i++)R0(n,q(5,9),-t.dist-q(0,8));n.userData.snowfall=!0},level(n){let t=Math.round(It(3,6,n)),e=-this.distAt(n),i=[];for(let s=0;s<t;s++){let r=s%3===2,a=Ze("ice","break",{mat:"glass",hp:n>.5?2:1});me(a,-2+4/Math.max(1,t-1)*s,r?.42:0,e-s%2*2*n,It(1,.75,n)),i.push(a),n>.7&&s%2&&(a.motion={type:"slide",amp:1,speed:.5})}return{targets:i,goal:{type:"clear"},throws:i.reduce((s,r)=>s+r.hp,0)+2,wind:n>.3?1.2:0}}},{id:"medieval",name:"Apple on a Head",place:"Medieval village",emoji:"\u{1F34E}",dist:[5,13],people:!0,sky:[8040672,15788240],sun:Qt(.4,.6,-.5),build(n,t){Xe(n,"dirt",9075290,5925434);let e=-t.dist-5;for(let[s,r]of[[-8,e],[8,e-2],[-3,e-8],[4,e-9]]){k(n,T(15788248),4,3,4,s,1.5,r);for(let a=-1;a<=1;a++)k(n,dt(4860436),.15,3,.05,s+a*1.3,1.5,r+2.01);ne(n,T(9067050,{flat:!0}),3.3,2.2,s,4.1,r,0,le/4,0,4)}let i=-t.dist-40;k(n,T(10132114,{r:1}),30,10,4,0,5,i);for(let s of[-15,-5,5,15])K(n,T(9079426,{r:1}),3,3,16,s,8,i,0,0,0,12),ne(n,T(3820170,{flat:!0}),3.5,5,s,18.5,i,0,0,0,12);for(let s=0;s<4;s++)Me(n,T([13120042,2771656][s%2],{ds:!0}),[[0,0],[1.4,-.3],[0,-.7]],.02,-15+s*10,23,i);for(let s=0;s<6;s++)Xn(n,q(-20,20),-t.dist-q(10,25),q(1,1.5));for(let s=0;s<4;s++)w0(n,q(-6,6),-t.dist-q(2,4));Tu(n,-4,-t.dist+1),Tu(n,-4.6,-t.dist+1.6),Oi(n,6,-t.dist-2,-t.dist-4,-7,7),Sc(n,6989898),cs(n)},level(n){let t=n>.6?2:1,e=-this.distAt(n),i=[];return On(t,2.4).forEach(s=>{let r=Mc({hat:l=>{}});me(r,s,0,e),i.push(r);let a=hn(l=>{k(l,dt(6965802),.3,2.2,.15,0,1.1,-.25)},[{type:"box",c:Qt(0,1.1,-.25),h:Qt(.15,1.1,.08)}]);me(a,s,0,e),i.push(a);let o=Ze("apple","knock",{need:0,fly:!0,mat:"fruit",breakAlso:!0});if(me(o,s,0,e,It(1.3,1,n)),o.root.position.y=1.78,i.push(o),n>.4){let l={type:"sway",amp:It(.02,.06,n),speed:1.2};r.motion=l,o.motion={...l},o.t=r.t}}),{targets:i,goal:{type:"clear"},throws:t+2}}},{id:"wheel",name:"Knife-Thrower's Wheel",place:"Circus big top",emoji:"\u{1F3A1}",dist:[4,9],people:!0,sky:[1312794,1312794],light:"indoor",ambient:.5,build(n,t){Xe(n,"planks",5909018,3807754,120,30);let e=-t.dist-2;for(let s=0;s<24;s++){let r=s/24*le*2;k(n,T(s%2?2767544:15913024,{r:.9}),3.2,12,.2,Math.cos(r)*12,6,e+4+Math.sin(r)*12,0,-r+Re,0)}k(n,T(9050666,{r:.9}),8,5,.2,0,2.5,e-.5);for(let s of[-1,1]){let r=k(n,T(12066874,{r:.8}),1.4,5.5,.2,s*4.4,2.7,e-.3)}for(let s=0;s<18;s++)Ct(n,T(16769162,{e:16769162,ei:2}),.05,-4+s*.47,5.1,e-.35,1,1,1,6);let i=new es(16773328,80,25,.3,.5,1.2);i.position.set(0,9,e+6),i.target.position.set(0,1.5,e+1.5),n.add(i,i.target),Sn(n,0,4,-1,16769216,3,8),Oi(n,10,-1.5,-3,-7,-2.5),Oi(n,10,-1.5,-3,2.5,7)},level(n){let t=-this.distAt(n),e=[],i=hn(o=>{K(o,dt(16052456),1.3,1.3,.1,0,0,-.05,Re,0,0,40);for(let l=0;l<16;l++){let c=l*le/8,h=Me(o,T(l%2?14168618:16052456,{r:.8}),[[0,0],[Math.cos(c)*1.29,Math.sin(c)*1.29],[Math.cos(c+le/8)*1.29,Math.sin(c+le/8)*1.29]],.01,0,0,.006)}We(o,Wt(14200896,.3),1.32,.04,0,0,0,0,0,0,le*2,48)},[{type:"box",c:Qt(0,0,-.04),h:Qt(1.3,1.3,.055),round:"z"}],"wood");me(i,0,1.6,t),e.push(i);let s={type:"spin",speed:It(0,1.4,n)*(n>.6?1.3:1)};n>.1&&(i.motion=s);let r=Mc({shirt:15913024,legs:14168618,face:!0});r.person.position.set(0,-.92,.1),r.person.scale.setScalar(.92),r.person.userData.strapped=!0,i.root.add(r.holder),r.holder.position.set(0,0,0),r.parentTarget=i,e.push(r);let a=Math.round(It(4,7,n));for(let o=0;o<a;o++){let l=o/a*le*2+.3,c=Ze("balloon","break",{mat:"soft"});c.root.scale.setScalar(It(1,.75,n)),c.holder.position.set(Math.cos(l)*1,Math.sin(l)*1.05-.15,.2),c.root.children.at(-1).visible=!1,i.root.add(c.holder),c.parentTarget=i,e.push(c)}return{targets:e,goal:{type:"clear"},throws:a+3}}},{id:"rooftop",name:"Water Bottle",place:"Rooftop ledge",emoji:"\u{1F4A7}",dist:[6,18],sky:[2767482,15769712],sun:Qt(.6,.12,-.8),sunCol:16752736,light:"dusk",build(n,t){Xe(n,"tiles",6974064,4868688,120,40);let e=-t.dist;k(n,T(9079440,{r:.9}),14,.9,.5,0,.45,e-.05);for(let[i,s]of[[-5,-3],[4,-t.dist/2]])k(n,Wt(10133672,.5),1.5,1.2,1.5,i,.6,s),K(n,Wt(7829367),.3,.3,.6,i,1.5,s);K(n,dt(8018490),1.2,1.2,2,6,2.6,-t.dist+2,0,0,0,14),ne(n,T(5913130),1.3,.8,6,4,-t.dist+2,0,0,0,14);for(let i of[5.3,6.7])K(n,Wt(4473924),.06,.06,1.6,i,.8,-t.dist+2);for(let i=0;i<70;i++){let s=q(-120,120),r=-t.dist-q(25,140),a=q(8,40),o=q(5,12);k(n,T([2764872,3816026,4868714,3422800][i%4],{r:.8}),o,a,o,s,a/2-30,r);for(let l=0;l<6;l++)k(n,T(16767120,{e:16767120,ei:1}),.8,.6,.05,s+q(-o/2+.5,o/2-.5),q(-28,a-31),r+o/2+.03)}k(n,T(2763322),400,1,400,0,-30,-200);for(let i=0;i<4;i++)K(n,Wt(11579568),.02,.02,3,-6+i*.5,1.5,-1,0,0,0,4)},level(n){let t=Math.round(It(1,4,n)),e=-this.distAt(n),i=[];return On(t,Math.min(5,t*1.4)).forEach((s,r)=>{let a=Ze("waterbottle","knock",{need:0,fly:!0,mat:"soft",breakAlso:!0,splash:!0});me(a,s,.9,e,It(1.1,.8,n)),n>.5&&r%2&&(a.motion={type:"slide",amp:.7,speed:.6}),i.push(a)}),{targets:i,goal:{type:"clear"},throws:t+2,wind:n>.2?It(.6,2,n):0}}},{id:"temple",name:"Metal Gong",place:"Temple courtyard",emoji:"\u{1F514}",dist:[6,18],sky:[14711386,16769200],sun:Qt(-.4,.25,-.8),sunCol:16760960,build(n,t){Xe(n,"tiles",12101768,9075290,300,60);let e=-t.dist;T0(n,-t.dist*.45),T0(n,e-14);for(let i=0;i<4;i++){k(n,T(9054746),7-i*1.4,2,7-i*1.4,0,1+i*2.6,e-24);let s=ne(n,T(2763306,{flat:!0}),(7-i*1.4)*.95,1.2,0,2.5+i*2.6,e-24,0,le/4,0,4)}for(let i of[-1,1])for(let s=0;s<4;s++){let r=-2-s*(t.dist/4);k(n,T(10132114),.4,.8,.4,i*3.5,.4,r),A0(n,i*3.5,1.05,r,16756832)}for(let i=0;i<8;i++)Xn(n,(i%2?1:-1)*q(6,14),-q(0,t.dist+10),q(1,1.4));for(let i=0;i<14;i++)Ct(n,T(16758992,{flat:!0}),q(.8,1.4),(i%2?1:-1)*q(6,14),q(2.4,3.2),-q(0,t.dist+10),1,.8,1,7);Er(n,9075354,170)},level(n){let t=-this.distAt(n),e=[],i=hn(r=>{for(let a of[-1,1])K(r,dt(5904912),.06,.06,2.6,a*.85,-.25,.05,0,0,0,8);k(r,dt(5904912),2,.12,.12,0,1.05,.05)},[]),s=ls("gong",It(.7,.5,n));return me(s,0,1.55,t),i.holder.position.copy(s.holder.position),e.push(s,i),s.motion={type:"swing",amp:0,speed:2,rope:.6},n>.6&&(i.motion={type:"slide",amp:It(.3,1,n),speed:.6},s.motion.slideAmp=i.motion.amp,s.motion.slideSpeed=.6,s.t=i.t),{targets:e,goal:{type:"score",n:Math.round(It(100,170,n))},throws:3,wind:n>.4?.7:0}}},{id:"desert",name:"Steel Poppers",place:"Desert range",emoji:"\u{1F335}",dist:[8,22],sky:[4889312,16312520],sun:Qt(.3,.8,-.4),build(n,t){Xe(n,"sand",14727288,12618320);for(let e=0;e<20;e++)Xn(n,(e%2?1:-1)*q(5,40),-q(0,t.dist+40),q(.8,1.4),"cactus");for(let e=0;e<16;e++)S0(n,q(-30,30),-q(2,t.dist+30),q(.5,2.5),11565642);for(let e=0;e<7;e++){let i=q(-140,140),s=q(15,40),r=q(15,35);k(n,T(12084282,{r:1}),s,r,s*.6,i,r/2,-q(110,170)),k(n,T(13138506,{r:1}),s*1.05,2,s*.65,i,r,n.children.at(-1).position.z)}for(let e=0;e<6;e++){let i=new Ae;i.position.set(q(-5,5),0,-t.dist-.8-q(0,1)),n.add(i);for(let s=0;s<3;s++)k(i,T(13152384,{r:1}),.8,.3,.4,0,.15+s*.3,0)}k(n,T(13148272,{r:1}),30,2.5,3,0,1.25,-t.dist-6);for(let e of[-9,-3.5,3.5,9])k(n,dt(10119738),.14,1,.14,e,.5,-2)},level(n){let t=Math.round(It(3,6,n)),e=-this.distAt(n),i=[];return On(t,Math.min(6,t*1.1)).forEach((s,r)=>{let a=Ze("popper","knock",{need:It(1,3,n),topple:!0,mat:"metal"});me(a,s,0,e-r%2*2*n,It(1.1,.75,n)),i.push(a)}),{targets:i,goal:{type:"clear"},throws:t+2,wind:n>.3?It(.6,1.8,n):0}}},{id:"mountain",name:"Bell on a Pole",place:"Mountain top",emoji:"\u{1F514}",dist:[12,32],sky:[2779856,13691135],sun:Qt(-.5,.5,-.6),build(n,t){Xe(n,"grass",8034922,5925466,400,80);for(let e=0;e<40;e++)S0(n,q(-40,40),-q(0,t.dist+30),q(.5,2.5),9079434);Er(n,6978192,140,!0,18);for(let e=0;e<4;e++){let i=new Ae;n.add(i);for(let s=0;s<10;s++)Me(i,T([14960443,15906354,3898852,3126122,16777215][s%5],{ds:!0}),[[0,0],[.3,0],[.3,-.4],[0,-.4]],.005,-6+e*4+s*.4,3-Math.sin(s/9*le)*.5,-t.dist-3-e)}cs(n,14,8);for(let e=0;e<10;e++){let i=T(16777215,{r:1,t:.85});Ct(n,i,q(6,12),q(-80,80),q(-12,-6),-q(60,140),2,.5,1,8)}for(let e=0;e<5;e++){let i=q(-8,8),s=-q(3,t.dist);for(let r=0;r<4;r++)Ct(n,T(10132122,{flat:!0}),.3-r*.06,i,.2+r*.4*.7,s,1.3,.6,1,5)}},level(n){let t=-this.distAt(n),e=n>.6?2:1,i=[];return On(e,6).forEach(s=>{let r=hn(o=>{K(o,dt(6965802),.08,.1,4.5,0,2.25,0,0,0,0,8),k(o,dt(6965802),.8,.1,.1,.3,4.4,0)},[{type:"box",c:Qt(0,2.25,0),h:Qt(.09,2.25,.09),round:"y"}]);me(r,s,0,t),i.push(r);let a=Ze("bell","bell",{mat:"metal",persist:!0});me(a,s+.6,4.35,t,It(1.6,1.1,n)),a.motion={type:"swing",amp:n>.4?.2:.04,speed:1.3,rope:0},i.push(a)}),{targets:i,goal:{type:"clear"},throws:e+3,wind:n>.2?It(.8,2.4,n):.3}}},{id:"west",name:"Coin on a Post",place:"Wild West town",emoji:"\u{1FA99}",dist:[6,18],people:!0,sky:[5937872,16308392],sun:Qt(.6,.35,-.6),sunCol:16765072,build(n,t){Xe(n,"sand",13148272,10123850);let e=-t.dist,i=["SALOON","BANK","SHERIFF","HOTEL","GENERAL"];for(let s of[-1,1])for(let r=0;r<4;r++){let a=-2-r*7,o=s*7,l=6,c=q(4,6.5),h=[10119738,11565642,9067058,13145178][(r+(s>0))%4];k(n,dt(h),4,c,l,o+s*1,c/2,a),k(n,dt(h),.2,c+1,l,o-s*1.1,(c+1)/2,a),k(n,dt(6963236),1.5,.1,l,o-s*1.9,2.6,a);for(let d of[-1,1])k(n,dt(6963236),.1,2.6,.1,o-s*2.6,1.3,a+d*2.8);let u=Fi("sign"+i[(r*2+(s>0))%5],256,64,(d,f,g)=>{d.fillStyle="#3a2414",d.fillRect(0,0,f,g),d.fillStyle="#f2d8a0",d.font="bold 40px serif",d.textAlign="center",d.fillText(i[(r*2+(s>0))%5],f/2,46)});Un(n,T(16777215,{extra:{map:u}}),3,.75,o-s*1.22,c-.2,a,0,-s*Re,0)}K(n,dt(9067058),1.5,1.5,2.2,3,5.5,e-12,0,0,0,14);for(let[s,r]of[[1.8,1],[4.2,1],[3,-.2],[3,2.2]])k(n,dt(6963236),.15,4.4,.15,s,2.2,e-12+r-1);for(let s=0;s<4;s++)Ct(n,T(10518608,{flat:!0}),.35,q(-4,4),.3,-q(2,t.dist),1,1,1,5);for(let s=0;s<6;s++){let r=q(-140,140),a=q(15,40),o=q(15,35);k(n,T(12084282,{r:1}),a,o,a*.6,r,o/2,-q(110,170))}k(n,dt(9071170),6,1,.2,0,.5,e-.8)},level(n){let t=n>.5?2:1,e=-this.distAt(n),i=[];return On(t,3).forEach(s=>{let r=hn(o=>K(o,dt(8018490),.07,.08,1.3,0,.65,0,0,0,0,8),[{type:"box",c:Qt(0,.65,0),h:Qt(.075,.65,.075),round:"y"}]);me(r,s,0,e),i.push(r);let a=Ze("coin","knock",{need:0,fly:!0,mat:"metal"});me(a,s,1.3,e,It(2.4,1.4,n)),i.push(a),n>.7&&(a.motion={type:"spinY",speed:3})}),n>.3&&i.push(...Ru(e*.5,2+Math.round(n*3),"cowboy")),{targets:i,goal:{type:"clear"},throws:t+3,wind:n>.5?1:0}}},{id:"arena",name:"Giant Robot",place:"Boss arena",emoji:"\u{1F916}",dist:[8,16],sky:[657946,3807786],sun:Qt(.2,.6,-.7),light:"night",stars:!0,build(n,t){Xe(n,"tiles",3816004,2236970,300,60);let e=-t.dist;We(n,T(16726586,{e:16719904,ei:1.5}),9,.08,0,.05,e,Re,0,0,le*2,64);for(let s=0;s<20;s++){let r=le+s/19*le;k(n,T(2763316,{r:.6,m:.4}),4,6+s%3,2,Math.cos(r)*22,3,e+Math.sin(r)*22*.7-2,0,-r+Re,0)}for(let s=0;s<6;s++){let r=new es([16730698,4885247,16777215][s%3],50,40,.3,.6,1.2);r.position.set(-15+s*6,14,e-10),r.target.position.set(0,0,e),n.add(r,r.target),K(n,Wt(5592405),.3,.3,14,-15+s*6,7,e-12,0,0,0,8)}Oi(n,16,e-10,e-13,-14,14);let i=new es(16773344,120,40,.35,.5,1.2);i.position.set(3,7,-2),i.target.position.set(0,2.5,e),n.add(i,i.target)},level(n,t){let e=-this.distAt(n),i=[],s=It(1,1.3,n),r=hn(c=>{let h=T(9082536,{m:.75,r:.35}),u=T(3817032,{m:.6,r:.4}),d=T(15906354,{r:.5});for(let f of[-1,1])k(c,u,.6,1.6,.6,f*.6,.8,0),k(c,h,.8,.3,1,f*.6,.15,-.1);k(c,h,2.2,2,1.2,0,2.6,0),k(c,d,2.24,.2,1.24,0,2,0),k(c,u,1.6,.5,.9,0,1.6,0),k(c,h,1.1,.8,.9,0,4,0),k(c,T(2285823,{e:2285823,ei:2}),.8,.15,.05,0,4.05,-.46),K(c,u,.03,.03,.8,.4,4.7,0,0,0,.2,6),Ct(c,T(16726586,{e:16719904,ei:2}),.07,.48,5.1,0)},[{type:"box",c:Qt(0,2.6,0),h:Qt(1.1,1,.6)},{type:"box",c:Qt(0,4,0),h:Qt(.55,.4,.45)},{type:"box",c:Qt(0,.9,0),h:Qt(.9,.9,.3)}],"metal");me(r,0,0,e,s),r.root.rotation.y=le,r.robot=!0,i.push(r);let a=[];for(let c of[-1,1]){let h=hn(u=>{let d=T(9082536,{m:.75,r:.35});Ct(u,d,.35,0,0,0),k(u,T(3817032,{m:.6}),.4,1.6,.4,0,-.9,0),k(u,d,.6,.5,.6,0,-1.8,0)},[{type:"box",c:Qt(0,-.9,0),h:Qt(.25,1.1,.25)}],"metal");h.holder.position.set(c*1.4,3.3,0),r.root.add(h.holder),h.parentTarget=r,h.motion={type:"armswing",amp:.5,speed:1.3,phase:c},i.push(h),a.push(h)}let o=[[0,2.8,-.62],[0,4,-.48],[-.6,1.2,-.32],[.6,1.2,-.32],[0,-1.8,-.32]],l=Math.round(It(2,5,n));for(let c=0;c<l;c++){let h=Ze("weak","break",{mat:"metal",hp:n>.5?2:1,weak:!0}),[u,d,f]=o[c];c===4?(h.holder.position.set(u,d,f),a[0].root.add(h.holder),h.parentTarget=a[0]):(h.holder.position.set(u,d,f),r.root.add(h.holder),h.parentTarget=r),h.root.scale.setScalar(It(1.2,.85,n)),i.push(h)}return r.motion={type:"slide",amp:It(.5,2.5,n),speed:It(.4,.8,n)},{targets:i,goal:{type:"clear"},throws:i.filter(c=>c.goal).reduce((c,h)=>c+h.hp,0)+3,boss:!0}}}],C0=["pub","archery","range","fair","garden","farm","lumber","yard","carnival","gallery","halloween","beach","party","snow","circus","dojo","greenhouse","lake","medieval","wheel","rooftop","temple","desert","mountain","west","arena"];Bn.sort((n,t)=>C0.indexOf(n.id)-C0.indexOf(t.id));Bn.forEach((n,t)=>{n.index=t,n.distAt=function(e){return It(this.dist[0],this.dist[1],e)},n.starsToUnlock=t===0?0:Math.round(t*6.5)});var Qa=10;function Ru(n,t,e){let i=[];for(let s=0;s<t;s++){let r=Mc(e==="cowboy"?{shirt:[9067058,13148256,5913130][s%3],hat:l=>{K(l,T(5913114),.26,.26,.02,0,.12,0,0,0,0,14),K(l,T(5913114),.12,.14,.14,0,.19,0,0,0,0,12)}}:{}),a=s%2?1:-1,o=n+s%3*.8-.8;r.holder.position.set(0,0,o),r.person.rotation.y=a>0?-Re:Re,r.motion={type:"walk",dir:a,speed:q(.9,1.5),range:6,off:q(0,12)},i.push(r)}return i}var en=null,to=null,P0=!0,Pu=null;function Tc(n){P0=n}function Iu(){if(!en)try{en=new(window.AudioContext||window.webkitAudioContext),to=en.createGain(),to.gain.value=.7,to.connect(en.destination);let n=en.sampleRate*1.5;Pu=en.createBuffer(1,n,en.sampleRate);let t=Pu.getChannelData(0);for(let e=0;e<n;e++)t[e]=Math.random()*2-1}catch{en=null}en&&en.state==="suspended"&&en.resume()}function I0(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function He(n,t,e,i,s=.3,r=0,a=.005){let o=en.currentTime+r,l=en.createOscillator(),c=en.createGain();l.type=n,l.frequency.setValueAtTime(t,o),e!==t&&l.frequency.exponentialRampToValueAtTime(e,o+i),I0(c,o,a,s,i),l.connect(c),c.connect(to),l.start(o),l.stop(o+i+a+.05)}function Bi(n,t,e,i,s,r=1,a=0,o=.003){let l=en.currentTime+a,c=en.createBufferSource(),h=en.createBiquadFilter(),u=en.createGain();c.buffer=Pu,h.type=e,h.Q.value=r,h.frequency.setValueAtTime(i,l),h.frequency.exponentialRampToValueAtTime(s,l+n),I0(u,l,o,t,n),c.connect(h),h.connect(u),u.connect(to),c.start(l,Math.random()),c.stop(l+n+o+.05)}function Cu(n,t,e){for(let i of[1,2.76,5.4,8.93])He("sine",n*i,n*i*.995,t/Math.sqrt(i),e/i)}var My={whoosh(n=1){Bi(.25,.25*n,"bandpass",400,2200+n*1500,1.2,0,.06)},thunk(){He("sine",180,60,.12,.5),Bi(.06,.4,"lowpass",2500,400)},clang(){Cu(620+Math.random()*200,.5,.25),Bi(.05,.3,"highpass",3e3,6e3)},gong(){Cu(110,3.5,.45),He("sine",220,214,2.5,.15),Bi(.08,.3,"lowpass",1500,300)},bell(){Cu(880,2.5,.3),He("sine",1760,1755,1.5,.1)},smash(){Bi(.4,.5,"highpass",3e3,1500,.7);for(let n=0;n<8;n++)He("sine",2500+Math.random()*4e3,2e3,.08,.06,Math.random()*.25)},splat(){Bi(.3,.6,"lowpass",1400,200,2),He("sine",140,50,.2,.3)},pop(){Bi(.08,.6,"bandpass",1500,600,.8),He("square",300,80,.06,.12)},thud(){He("sine",120,45,.18,.5),Bi(.1,.3,"lowpass",900,200)},bonk(){He("triangle",500,900,.08,.25),He("triangle",700,300,.15,.2,.06)},oi(){He("sawtooth",260,420,.12,.12),He("sawtooth",420,220,.25,.12,.12)},squeak(){He("square",900,1800,.08,.1),He("square",1800,1100,.15,.1,.08)},coin(){He("square",988,988,.08,.08),He("square",1319,1319,.25,.08,.08)},star(n=0){He("triangle",523*Math.pow(1.26,n),523*Math.pow(1.26,n),.3,.2),He("sine",1046*Math.pow(1.26,n),1046*Math.pow(1.26,n),.4,.08)},win(){[523,659,784,1046].forEach((n,t)=>He("triangle",n,n,.3,.18,t*.11))},lose(){[392,330,262].forEach((n,t)=>He("triangle",n,n*.98,.35,.16,t*.16))},click(){He("sine",900,600,.05,.12)},buy(){[659,880,1175].forEach((n,t)=>He("square",n,n,.12,.07,t*.07))},tick(){He("sine",1200,1200,.03,.05)},cheer(){for(let n=0;n<3;n++)Bi(.9,.08,"bandpass",900+n*400,1400+n*300,2,n*.05,.15)}};function ae(n,...t){if(!(!P0||!en))try{My[n](...t)}catch{}}var L0="throwdown-save-v1",wr=null;try{localStorage.setItem("__t","__t"),localStorage.removeItem("__t"),wr=localStorage}catch{wr=null}var D0=()=>({coins:0,owned:["pencil"],equipped:"pencil",stars:{},best:{},settings:{sound:!0,vibe:!0,guide:!0,quality:"high"},seenHint:!1});function N0(){let n=null;try{n=wr&&JSON.parse(wr.getItem(L0))}catch{n=null}let t=D0();return n?{...t,...n,settings:{...t.settings,...n.settings||{}}}:t}function Lu(n){try{wr&&wr.setItem(L0,JSON.stringify(n))}catch{}}function U0(){let n=D0();return Lu(n),n}var Je=n=>document.querySelector(n),co=Math.PI,ho=co/2,zi=(n,t,e)=>Math.max(t,Math.min(e,n)),Uc=(n,t,e)=>n+(t-n)*e,ye=(n,t)=>n+Math.random()*(t-n),Du=()=>(Math.random()+Math.random()+Math.random()-1.5)/.75,Cn=()=>new P,qt=N0();Tc(qt.settings.sound);var ki=()=>Lu(qt),gi=n=>{if(qt.settings.vibe&&navigator.vibrate)try{navigator.vibrate(n)}catch{}},Lr=Je("#c"),xi=new Xa({canvas:Lr,antialias:!0,powerPreference:"high-performance"});xi.outputColorSpace=an;xi.toneMapping=mr;xi.toneMappingExposure=1;xi.shadowMap.enabled=!0;xi.shadowMap.type=bs;var Ge=new on(60,1,.03,900),Y0=new Cs(xi),by=Y0.fromScene(new $a,.04).texture,Nu=new Map;function Xu(){let n=qt.settings.quality==="high";xi.setPixelRatio(Math.min(window.devicePixelRatio||1,n?2:1.25)),xi.shadowMap.enabled=n,$0()}function $0(){let n=window.innerWidth,t=window.innerHeight;xi.setSize(n,t,!1),Ge.aspect=n/t,Ge.updateProjectionMatrix()}window.addEventListener("resize",$0);var C={mode:"menu",scene:null,targets:[],projs:[],L:null,lvl:0,d:0,spec:null,throwsLeft:0,throwsUsed:0,score:0,stuck:0,wind:0,ended:!1,time:0,focus:Cn(),origin:Cn(),baseYaw:0,held:null,heldTimer:0,coinsPenalty:0,bonusCoins:0,endTimer:-1,particles:null,sun:null,snow:null,crowd:[],cheer:0,shake:0,hard:!1,menuSpin:0},Ey=new Set(["pub","range","gallery","dojo","wheel","greenhouse","rooftop","temple","arena","lake"]);function Fc(n){return qt.stars[n]||(qt.stars[n]=Array(Qa).fill(0))}function qu(){return Bn.reduce((n,t)=>n+Fc(t.id).reduce((e,i)=>e+i,0),0)}function Dc(n){return qu()>=n.starsToUnlock}function Z0(n,t){let e=new Ai,i=n.distAt(t),s=n.sky,r=(n.sun||new P(.3,.7,.5)).clone().normalize(),a=n.light==="indoor";a?e.background=new $t(s[0]):e.add(yu(s[0],s[1],r,n.sunCol||16773832,!!n.stars)),e.fog=new ia(s[1],a?30:40+i*2,a?80:260);let o,l;n.light==="night"?(o=new ts(8030928,2763322,1.4),l=new Li(11057407,1.2)):n.light==="dusk"?(o=new ts(16767160,5917258,1.3),l=new Li(n.sunCol||16756848,2.2)):a?(o=new ts(16773344,4864554,(n.ambient||.7)*1.4),l=new Li(16773336,1.1)):(o=new ts(s[0],6969920,1),l=new Li(n.sunCol||16773848,2.6)),e.add(o);let c=a?new P(1.5,6,2):r.clone().multiplyScalar(40);c.y<4&&(c.y=4),l.position.set(c.x,c.y,c.z-i/2),l.target.position.set(0,0,-i/2),l.castShadow=!0;let h=Math.max(7,i*.75);if(Object.assign(l.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:.5,far:150}),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.02,e.add(l,l.target),a)e.environment=by;else{if(!Nu.has(n.id)){let u=new Ai;u.add(yu(s[0],s[1],r,n.sunCol||16773832)),Nu.set(n.id,Y0.fromScene(u,0).texture)}e.environment=Nu.get(n.id),e.environmentIntensity=n.light==="night"?.4:.8}return n.build(e,{dist:i}),e.traverse(u=>{u.isMesh&&!u.material.transparent&&(u.receiveShadow=!0)}),e}function wy(n,t){let i=new Ke,s=new Float32Array(900*3);for(let a=0;a<900;a++)s[a*3]=ye(-12,12),s[a*3+1]=ye(0,12),s[a*3+2]=ye(-t-10,2);i.setAttribute("position",new bn(s,3));let r=new ua(i,new or({color:16777215,size:.06,transparent:!0,opacity:.85,depthWrite:!1}));return n.add(r),r}function Pc(n,t){let e=Bn[n],i=t/(Qa-1);ro(),oo(),ue.active=!1,C.L=e,C.lvl=t,C.d=i,C.scene=Z0(e,i);let s=C.scene,r=e.level(i,t);C.spec=r,C.targets=r.targets;for(let u of C.targets){u.parentTarget||s.add(u.holder),u.base.copy(u.holder.position);let d=u.motion;if(d&&d.type==="swing"&&d.rope){u.holder.position.y+=d.rope,u.base.y+=d.rope,u.root.position.y-=d.rope;let f=new pe(new li(.008,.008,d.rope,4),T(14207136));f.position.y=-d.rope/2,u.holder.add(f)}}C.projs=[],C.score=0,C.stuck=0,C.throwsUsed=0,C.coinsPenalty=0,C.bonusCoins=0,C.throwsLeft=r.throws,C.ended=!1,C.endTimer=-1,C.time=0,C.cheer=0,C.goal=r.goal,C.needed=r.goal.type==="clear"?C.targets.filter(u=>u.goal).reduce((u,d)=>u+d.hp,0):r.goal.type==="stick"?r.goal.n:0,C.wind=r.wind?r.wind*(Math.random()<.5?-1:1)*ye(.8,1.2):0,C.hard=Ey.has(e.id),C.crowd=s.userData.crowd||[],C.particles=new Za(s,500),C.snow=s.userData.snowfall?wy(s,e.distAt(i)):null,r.fog&&(s.fog.near=6,s.fog.far=40+e.distAt(i)*2),s.updateMatrixWorld(!0);let a=C.targets.filter(u=>u.goal||u.kind==="board").map(u=>u.colliders[0].obj.localToWorld(u.colliders[0].c.clone()));C.focus.set(0,0,0),a.forEach(u=>C.focus.add(u)),C.focus.divideScalar(Math.max(1,a.length));let o=-C.focus.z,l=C.focus.x*.5,c=.35+o*.1;for(let u of C.targets){if(!(u.goal||u.kind==="board"))continue;let d=u.colliders[0],f=d.obj.localToWorld(d.c.clone()),g=d.obj.matrixWorld.getMaxScaleOnAxis(),v=(d.r||Math.max(d.h.x,d.h.y))*g,p=u.motion&&(u.motion.type==="slide"||u.motion.type==="conveyor")?u.motion.amp:0;c=Math.max(c,Math.abs(f.x-l)+v+p+.2)}let h=Math.atan(c/o);Ge.fov=zi(2*Math.atan(Math.tan(h)/Ge.aspect)*180/co,38,68),Ge.position.set(0,1.6,.2),Ge.lookAt(C.focus.x*.5,Uc(1.6,C.focus.y,.75)+(o>12?.3:0),C.focus.z),Ge.updateProjectionMatrix(),C.camQ=Ge.quaternion.clone(),s.add(Ge),C.origin.set(.14,1.42,-.15),C.baseYaw=Math.atan2(C.focus.x-C.origin.x,-(C.focus.z-C.origin.z));for(let u of C.targets)if(u.prestuck)for(let d=0;d<u.prestuck;d++){let f=d/u.prestuck*co*2+.4,g=.18,v=br("kunai"),p=new P(Math.cos(f)*g,Math.sin(f)*g,.02);v.position.copy(p).add(new P(0,0,v.userData.tip*.7)),u.root.add(v),u.stuck.push(v),u.addCollider({type:"sphere",c:v.position.clone().add(new P(0,0,v.userData.tip*.6)),r:.05,stuckItem:!0,obj:u.root})}Ty(s),po(),C.mode="play",Wu(),Nr(),qt.seenHint||Je("#hint").classList.add("show")}function po(){if(C.held&&(C.held.removeFromParent(),C.held=null),C.throwsLeft<=0)return;let n=br(qt.equipped),t=os[qt.equipped],e=zi(.32/n.userData.size,.35,1.2);n.scale.setScalar(e),n.userData.baseScale=e,Ge.add(n),C.held=n,C.heldTimer=0,n.userData.flight=t.flight,J0(0,0)}function J0(n,t){let e=C.held;if(!e)return;let i=e.userData.flight,s=zi(C.heldTimer*5,0,1);e.position.set(.11+t*.04,-.2-(1-s)*.2-n*.05,-.42-n*.02),i==="flat"?e.rotation.set(.5+n*.3,.3,.2):i==="tumble"?e.rotation.set(C.time*.6,C.time*.8,0):e.rotation.set(.25+n*.9,-.15+t*.3,-.25)}var ue={active:!1,x0:0,y0:0,x:0,y:0,p:0,ang:0,t0:0},kn=null;function Ty(n){kn=new Ri(new Zi(1,8,6),new ar({color:16777215,transparent:!0,opacity:.8,depthTest:!0}),48),kn.frustumCulled=!1,kn.count=0,n.add(kn)}function K0(){let n=os[qt.equipped],t=Mu(n),e=ue.p;return{yaw:C.baseYaw+ue.ang*.34,pitch:Uc(-.03,.62,e*e)+.02,speed:t*(.28+.72*e),it:n}}function j0(n){return n.flight==="glide"?.28:n.id==="frisbee"?.6:n.flight==="flat"&&n.wt<=2?.8:1}function Ay(n){return(n.flight==="glide"?3:n.flight==="flat"?1.4:1)/(.6+n.wt*.25)}function Q0(n,t){return new P(Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t))}var F0=new be,Rr=new En,Pr=new wn;function Ry(){if(!kn)return;if(!ue.active||!qt.settings.guide||ue.p<.02){kn.count=0;return}let n=K0(),t=n.it,e=C.origin.clone(),i=Q0(n.yaw,n.pitch).multiplyScalar(n.speed),s=9.8*j0(t),r=1/240,a=Uc(1,.4,C.d)*(C.L.index>14?.75:1),o=-C.focus.z*a,l=Math.max(.2,o/46),c=0,h=0;for(let u=0;u<2e3&&c<48&&(i.y-=s*r,e.addScaledVector(i,r),h+=i.length()*r,!(e.y<0||-e.z>o));u++)if(h>=l){h=0;let d=.0045*e.distanceTo(Ge.position)*(1-.5*c/48);F0.makeScale(d,d,d).setPosition(e),kn.setMatrixAt(c++,F0)}kn.count=c,kn.instanceMatrix.needsUpdate=!0}Lr.addEventListener("pointerdown",n=>{if(Iu(),!(C.mode!=="play"||C.ended||!C.held||C.heldTimer<.15)){ue.active=!0,ue.x0=ue.x=n.clientX,ue.y0=ue.y=n.clientY,ue.p=0,ue.ang=0,ue.t0=performance.now(),ue.id=n.pointerId;try{Lr.setPointerCapture(n.pointerId)}catch{}}});Lr.addEventListener("pointermove",n=>{if(!ue.active||n.pointerId!==ue.id)return;ue.x=n.clientX,ue.y=n.clientY;let t=ue.x-ue.x0,e=ue.y-ue.y0;ue.p=zi(-e/(window.innerHeight*.34),0,1),ue.ang=zi(Math.atan2(t,Math.max(30,-e)),-1,1),Zu()});var Cy=n=>{!ue.active||n.pointerId!==ue.id||(ue.active=!1,Zu(),ue.p>.04?tp():kn&&(kn.count=0))};Lr.addEventListener("pointerup",Cy);Lr.addEventListener("pointercancel",n=>{ue.active=!1,Zu()});function tp(){let n=K0(),t=n.it,e=t.special==="triple"?3:t.special==="double"?2:1,i=(10-t.acc)*.0021;for(let s=0;s<e;s++){let r=n.yaw+(s-(e-1)/2)*.03+Du()*i,a=n.pitch+Du()*i*.8,o=n.speed*(1+Du()*(10-t.acc)*.004),l=br(t.id);C.scene.add(l);let c=Q0(r,a),h={it:t,mesh:l,pos:C.origin.clone().add(new P((s-(e-1)/2)*.06,0,0)),vel:c.multiplyScalar(o),age:0,state:"fly",spin:(t.flight==="flat"?14:5)+t.spin*(t.flight==="flat"?2.4:1.25),ang:ye(0,.5),yaw:r,scored:!1,returning:!1,outT:-C.focus.z/(o*.9)+.25,tumbleAxis:new P(ye(-1,1),ye(-1,1),ye(-1,1)).normalize(),restT:0,hitAny:!1,n:e};h.mesh.position.copy(h.pos),ep(h,0),C.projs.push(h)}C.throwsLeft--,C.throwsUsed++,ae("whoosh",.5+ue.p*.6),gi(12),C.held&&(C.held.removeFromParent(),C.held=null),C.heldTimer=-.45,kn&&(kn.count=0),qt.seenHint||(qt.seenHint=!0,ki(),Je("#hint").classList.remove("show")),Nr()}var Cr=Cn(),Yu=new P(0,1,0),Hu=new P(0,0,-1),mi=new En,Py=Cn();function ep(n,t){let e=n.it.flight,i=n.mesh;n.ang+=n.spin*t,e==="point"||e==="glide"?(Cr.copy(n.vel).normalize(),i.quaternion.setFromUnitVectors(Hu,Cr)):e==="flip"?(Rr.setFromEuler(Pr.set(0,-n.yaw,0)),mi.setFromAxisAngle(Py.set(1,0,0),-n.ang-.3),i.quaternion.copy(Rr).multiply(mi)):e==="flat"?(Rr.setFromEuler(Pr.set(.12,-n.yaw,n.returning?-.25:.08)),mi.setFromAxisAngle(Yu,n.ang),i.quaternion.copy(Rr).multiply(mi)):(mi.setFromAxisAngle(n.tumbleAxis,n.spin*.6*t),i.quaternion.premultiply(mi))}var Uu=new be,Ls=Cn(),O0=Cn(),pi=Cn(),eo=Cn(),B0=Cn(),k0=Cn(),Tr=Cn();function Iy(n,t,e,i){let s=null;for(let r of C.targets)if(!(r.removed||r.done&&!r.persist||r.ghost)&&!(i&&i.has(r)))for(let a of r.colliders){let o=a.obj;Uu.copy(o.matrixWorld).invert(),Ls.copy(n).applyMatrix4(Uu),O0.copy(t).applyMatrix4(Uu);let l=e/o.matrixWorld.getMaxScaleOnAxis();pi.subVectors(O0,Ls);let c=null;if(a.type==="sphere"){let h=a.r+l;eo.subVectors(Ls,a.c);let u=pi.dot(pi),d=2*eo.dot(pi),f=eo.dot(eo)-h*h;if(f<0)c=0,Tr.copy(pi).normalize().negate();else{let g=d*d-4*u*f;if(g>=0&&u>1e-12){let v=(-d-Math.sqrt(g))/(2*u);v>=0&&v<=1&&(c=v,Tr.copy(Ls).addScaledVector(pi,v).sub(a.c).normalize())}}}else{B0.copy(a.c).sub(a.h).subScalar(l),k0.copy(a.c).add(a.h).addScalar(l);let h=0,u=1,d=-1,f=0,g=!0;for(let v=0;v<3&&g;v++){let p=Ls.getComponent(v),m=pi.getComponent(v),y=B0.getComponent(v),E=k0.getComponent(v);if(Math.abs(m)<1e-12){(p<y||p>E)&&(g=!1);continue}let M=(y-p)/m,R=(E-p)/m,w=-1;if(M>R){let x=M;M=R,R=x,w=1}M>h&&(h=M,d=v,f=w),R<u&&(u=R),h>u&&(g=!1)}if(g){let v=eo.copy(Ls).addScaledVector(pi,h);a.round==="z"&&Math.hypot(v.x-a.c.x,v.y-a.c.y)>a.h.x+l&&(g=!1),a.round==="y"&&Math.hypot(v.x-a.c.x,v.z-a.c.z)>a.h.x+l&&(g=!1),g&&(c=h,d<0?Tr.copy(pi).normalize().negate():(Tr.set(0,0,0),Tr.setComponent(d,f)))}}if(c!==null&&(!s||c<s.t)){let h=Ls.clone().addScaledVector(pi,c);s={t:c,target:r,c:a,local:h,normal:Tr.clone().transformDirection(o.matrixWorld),point:n.clone().lerp(t,c)}}}return s}function np(n){let t=n.vel.length(),e=Mu(n.it);return n.it.pow*zi(t/(e*.7),.5,1.25)+n.it.wt*.15}function $u(n){return n.behave==="stick"||n.behave==="slice"||n.behave==="return"&&n.id==="chakram"}function Fu(n,t){return n.special==="suction"?!0:!$u(n)||n.stick<=0||t==="metal"||t==="glass"||t==="person"?!1:Math.random()<n.stick}function Ly(n,t){let e=t.target,i=n.it,s=np(n);if(n.hitAny=!0,t.c.stuckItem){ae("clang"),ii(t.point,"CLANG!","bad"),gi(40),ni(n,t);return}switch(e.kind){case"board":{let r=y0(e,t.local),a=e.mat==="metal",o=!a&&Fu(i,e.mat),l=r.pts,c=r.txt||"";e.spinlog?o?(C.stuck++,l=25,c="STUCK!",ae("thunk"),so(n,t),Oy(e,n)):(l=0,c="Bounced!",ae("clang"),ni(n,t)):a?(ae("gong"),gi(50),e.motion&&(e.motion.amp=Math.min(.5,(e.motion.amp||0)+.12+s*.02)),ni(n,t,.2),C.shake=.25):o?(l=Math.round(l*1.5),c+=(c?" ":"")+"STUCK \xD71.5",ae("thunk"),so(n,t)):i.behave==="knock"||i.behave==="return"?(ae("thud"),ni(n,t)):(l=Math.round(l*.5),c="Bounced \xBD",ae("thud"),ni(n,t)),!n.scored&&l>0&&(n.scored=!0,Ds(l,t.point,c),l>=60&&Nc()),gi(25);break}case"break":{if(e.hp--,e.hp>0){e.pinata?(ae("thud"),C.particles.burst(t.point,e.cols,10,2,.04),e.motion&&(e.motion.amp=Math.min(.9,e.motion.amp+.25)),ii(t.point,"Again!","")):(ae(e.mat==="metal"||e.mat==="glass"?"clang":"thud"),ii(t.point,"Crack!",""),Dy(e)),Ds(20,null),gi(25),ni(n,t);break}z0(e,t.point,n),i.behave==="slice"||i.behave==="return"&&i.id==="chakram"?n.vel.multiplyScalar(.92):i.behave==="knock"?n.vel.multiplyScalar(.6):n.vel.multiplyScalar(.55),n.skip=n.skip||new Set,n.skip.add(e);break}case"knock":{if(s<e.need){ae(e.mat==="metal"?"clang":"thud"),ii(t.point,"Too light! Try something heavier","bad"),Ny(e),ni(n,t);break}if(e.breakAlso&&$u(i)){z0(e,t.point,n),n.vel.multiplyScalar(.6),n.skip=n.skip||new Set,n.skip.add(e);break}Uy(e,n,t),e.stickable&&Fu(i,"wood")?(ae("thunk"),so(n,t)):i.behave==="knock"||i.behave==="slice"?(n.vel.multiplyScalar(.5),n.skip=n.skip||new Set,n.skip.add(e)):ni(n,t);break}case"bell":{ae("bell"),gi(40),e.motion&&(e.motion.amp=Math.min(.8,e.motion.amp+.4)),e.done||(e.done=!0,Ds(100,t.point,"DING!"),Nc()),ni(n,t,.2);break}case"person":{Fy(e,s),ni(n,t,.25);break}default:{let r=e.mat;Fu(i,r)&&r!=="metal"?(ae("thunk"),so(n,t)):(ae(r==="metal"?"clang":"thud"),ni(n,t)),(e.robot||e.parentTarget&&e.parentTarget.robot)&&ii(t.point,"Hit the red spots!","bad")}}i.special==="squeak"&&ae("squeak"),n.returning===!1&&i.behave==="return"&&n.state==="fly"&&(n.returning=!0)}function Ds(n,t,e){C.score+=n,t&&ii(t,(n>0?"+":"")+n+(e?"  "+e:""),n>=60?"great":n<0?"bad":""),Nr()}function Nc(){C.cheer=1.2,C.crowd.length&&ae("cheer")}function Dy(n){n.flashT=.2}function Ny(n){n.wob=.5}function z0(n,t,e){n.done=!0,n.removed=!0;let i=n.colliders[0],s=i.obj.localToWorld(i.c.clone()),r=n.root.scale.x,a={glass:["smash",34,.035,3.2],fruit:["splat",30,.05,3],soft:["pop",18,.04,2.5],metal:["clang",24,.05,3.5]}[n.mat]||["pop",18,.04,2.5];n.model==="balloon"&&(a[0]="pop"),(n.model==="waterbottle"||n.splash)&&(a[0]="splat"),n.pinata&&(a[0]="pop",a[1]=80),ae(a[0]),gi(30),C.particles.burst(s,n.cols,a[1],a[3],a[2]*r),(n.model==="melon"||n.model==="pumpkin"||n.model==="apple")&&C.particles.burst(s,n.cols.slice(0,2),10,2,.09*r,1.5),n.weak&&(C.particles.burst(s,[16764970,16738842,16777215],40,5,.05),ae("smash"),C.shake=.4),n.holder.removeFromParent();let o=n.pinata?100:50;Ds(o,s,n.pinata?"PI\xD1ATA!":n.weak?"CRITICAL!":n.model==="balloon"?"POP!":"SMASH!"),n.pinata&&(C.bonusCoins+=20,ii(s.clone().add(new P(0,.4,0)),"+20 coins","gold"),ae("coin")),Nc()}function Uy(n,t,e){n.done=!0,n.motion=null;let i=np(t);Ds(50,e.point,n.model==="can"?"KNOCKED!":n.model==="coin"?"BULLSEYE COIN!":n.model==="apple"?"APPLE SHOT!":"DOWN!"),ae(n.mat==="metal"?"clang":"thud"),gi(30),Nc();let s=new P,r=new En;if(n.holder.getWorldPosition(s),n.holder.getWorldQuaternion(r),n.holder.parent!==C.scene&&C.scene.attach(n.holder),n.topple)n.anim={type:"topple",a:0,sp:6+i*.5};else{let a=t.vel.clone().normalize();n.anim={type:"fly",v:a.multiplyScalar(1.5+i*.55).add(new P(ye(-.6,.6),1.6+Math.random(),0)),w:new P(ye(-9,9),ye(-9,9),ye(-9,9))}}for(let a of C.targets)a.restsOn&&a.restsOn.includes(n)&&!a.done&&setTimeout(()=>{a.done||(a.done=!0,a.anim={type:"fly",v:new P(ye(-.8,.8),ye(.3,1.2),ye(-1.5,-.3)),w:new P(ye(-6,6),ye(-6,6),ye(-6,6))},Ds(50,a.holder.getWorldPosition(new P),"COMBO!"),ip(a))},90)}function ip(n){for(let t of C.targets)t.restsOn&&t.restsOn.includes(n)&&!t.done&&setTimeout(()=>{t.done||(t.done=!0,t.anim={type:"fly",v:new P(ye(-.8,.8),ye(.3,1),ye(-1.5,-.3)),w:new P(ye(-6,6),ye(-6,6),ye(-6,6))},Ds(50,null),ip(t))},90)}function Fy(n,t){let e=n.colliders[1].obj.localToWorld(n.colliders[1].c.clone());ae("bonk"),setTimeout(()=>ae("oi"),120),gi([40,30,60]);let i=["OI!","OUCH!","HEY!","WATCH IT!","OW!"],s=M0(i[Math.random()*i.length|0]);s.position.copy(e).add(new P(0,.55,0)),C.scene.add(s),setTimeout(()=>s.removeFromParent(),1300),n.react={t:0,kind:t>6&&!n.person.userData.strapped?"fall":"hop"};let r=C.goal.type==="score"?50:30;C.score=Math.max(0,C.score-(C.goal.type==="score"?r:0)),C.coinsPenalty+=10,ii(e,C.goal.type==="score"?`-${r} points  -10 coins`:"-10 coins  Don't hit people!","bad"),Nr()}function so(n,t){let e=n.mesh,i=n.it,s=e.userData.tip;n.state="stuck",Cr.copy(n.vel).normalize(),i.flight==="flat"?(Rr.setFromEuler(Pr.set(ye(-.15,.15),-n.yaw,ye(-.2,.2))),e.quaternion.copy(Rr).multiply(mi.setFromAxisAngle(Yu,n.ang))):(t.target&&Cr.add(new P(ye(-.3,.3),-ye(.3,.55),0)).normalize(),e.quaternion.setFromUnitVectors(Hu,Cr),e.quaternion.multiply(mi.setFromAxisAngle(Hu,ye(-.4,.4)+(i.flight==="flip"?ho:0))));let r=Math.min(.05,s*.25);e.position.copy(t.point).addScaledVector(Cr,-(s-r));let a=t.target;a&&(a.root.attach(e),a.stuck.push(e)),gi(20)}function Oy(n,t){let i=t.mesh.position.clone();n.addCollider({type:"sphere",c:i,r:.045,stuckItem:!0,obj:n.root})}function ni(n,t,e=.3){if(n.state="drop",t&&t.normal){let i=n.vel.dot(t.normal);i<0&&n.vel.addScaledVector(t.normal,-2*i)}n.vel.multiplyScalar(e),n.vel.x+=ye(-.5,.5),n.vel.y+=ye(0,.8),t&&n.pos.copy(t.point).addScaledVector(t.normal||Yu,.03),n.tumbleAxis.set(ye(-1,1),ye(-1,1),ye(-1,1)).normalize(),n.flightWas=n.it.flight}var H0=Cn(),Ac=Cn();function Gu(n,t){if(n.state==="stuck"||n.state==="gone")return;n.age+=t;let e=n.it;if(n.state==="rest"){n.restT+=t;return}let i=Math.max(1,Math.ceil(n.vel.length()*t/.04)),s=t/i;for(let r=0;r<i;r++){if(H0.copy(n.pos),n.state==="fly"&&e.behave==="return"&&(n.returning||n.age>n.outT)){n.returning=!0,Ac.set(.3,1.3,.3).sub(n.pos);let a=Ac.length(),o=Math.max(10,n.vel.length());if(Ac.normalize().multiplyScalar(o),n.vel.lerp(Ac,zi(s*3.5,0,1)),a<1.2){ky(n);return}}else n.vel.y-=9.8*(n.state==="fly"?j0(e):1)*s,n.state==="fly"&&(n.vel.x+=C.wind*Ay(e)*s),n.vel.multiplyScalar(1-.03*s);if(n.pos.addScaledVector(n.vel,s),n.state==="fly"){let a=Iy(H0,n.pos,e.r,n.skip);if(a&&(Ly(n,a),n.state==="stuck"))return}if(n.pos.y<.02){if(n.state==="fly"&&!C.hard&&$u(e)&&(e.flight==="point"||e.flight==="flip")&&n.vel.length()>6&&Math.random()<e.stick){n.pos.y=.02,ae("thunk"),so(n,{point:n.pos.clone(),target:null});return}n.state==="fly"&&!n.hitAny&&ii(n.pos,"Miss","miss"),n.pos.y=.02,n.state==="fly"&&ae("thud"),n.state="drop",n.vel.y=Math.abs(n.vel.y)*.25,n.vel.x*=.5,n.vel.z*=.5,n.vel.length()<.8&&(n.state="rest",n.vel.set(0,0,0),By(n))}}n.state==="fly"&&(n.pos.z<C.focus.z-25||Math.abs(n.pos.x)>30||n.age>6)&&(n.state="gone",n.mesh.removeFromParent(),n.hitAny||ii(C.focus,"Miss","miss")),n.mesh.position.copy(n.pos),n.state==="fly"?ep(n,t):n.state==="drop"&&(mi.setFromAxisAngle(n.tumbleAxis,t*8),n.mesh.quaternion.premultiply(mi))}function By(n){let t=n.mesh;Pr.setFromQuaternion(t.quaternion,"YXZ"),n.it.flight==="flat"?t.rotation.set(0,Pr.y,0):n.it.flight!=="tumble"&&t.rotation.set(0,Pr.y,ho*(Math.random()<.5?1:-1)*0)}function ky(n){n.state="gone",n.mesh.removeFromParent(),!n.scoredAnything&&!n.hitAny&&C.throwsLeft>=0?(C.throwsLeft++,C.throwsUsed--,ii(C.origin.clone().add(new P(0,.4,-1)),"Caught! Free throw","gold"),ae("coin"),!C.held&&C.heldTimer>0&&po(),Nr()):ae("tick")}function Ic(n){let t=C.time;for(let i of C.targets){if(i.removed)continue;let s=i.motion,r=i.holder;if(s&&!i.anim&&!(i.react&&s.type==="walk")){let a=i.t;switch(s.type){case"slide":r.position.x=i.base.x+Math.sin(t*s.speed+a)*s.amp;break;case"bob":r.position.y=i.base.y+Math.sin(t*s.speed+a)*s.amp;break;case"sway":r.rotation.z=Math.sin(t*s.speed+a)*s.amp;break;case"swing":r.rotation.x=Math.sin(t*s.speed*2+a)*s.amp,r.rotation.z=Math.sin(t*s.speed*1.3+a)*s.amp*.4,s.baseAmp===void 0&&(s.baseAmp=s.amp),s.amp=s.baseAmp+(s.amp-s.baseAmp)*Math.pow(.55,n),s.slideAmp&&(r.position.x=i.base.x+Math.sin(t*s.slideSpeed+a)*s.slideAmp);break;case"spin":r.rotation.z+=n*s.speed*(s.wobble?.6+.6*Math.abs(Math.sin(t*.7)):1);break;case"spinY":i.root.rotation.y+=n*s.speed;break;case"popup":{let o=Math.sin(t*s.speed*2+a);r.position.y=i.base.y-s.amp*zi((o+.2)*1.6,0,1);break}case"conveyor":{let o=s.amp*2,l=i.base.x+t*s.speed;l=((l+s.amp)%o+o)%o-s.amp,r.position.x=l;break}case"wobble":i.root.rotation.x=Math.sin(t*s.speed+a)*s.amp,i.root.rotation.z=Math.cos(t*s.speed+a)*s.amp,i.root.rotation.y+=n*8;break;case"armswing":r.rotation.x=Math.sin(t*s.speed+s.phase*1.5)*s.amp;break;case"walk":{let o=s.range*2,l=s.off+t*s.speed*s.dir;l=((l+s.range)%o+o)%o-s.range,r.position.x=l,zy(i.person,t*s.speed*6+s.off);break}}}if(i.anim){let a=i.anim;a.type==="fly"?(a.v.y-=9.8*n,r.position.addScaledVector(a.v,n),r.rotation.x+=a.w.x*n,r.rotation.y+=a.w.y*n,r.rotation.z+=a.w.z*n,r.position.y<.02&&a.v.y<0&&(r.position.y=.02,a.v.y*=-.3,a.v.x*=.5,a.v.z*=.5,a.w.multiplyScalar(.5),Math.abs(a.v.y)<.4&&(i.anim={type:"rest"}))):a.type==="topple"&&(a.a=Math.min(ho*.97,a.a+n*a.sp),a.sp+=n*12,r.rotation.x=-a.a,a.a>=ho*.97&&(i.anim={type:"rest"},ae("thud"),C.particles.burst(r.position,[11575424,9075290],8,1.5,.04,.5)))}i.wob>0&&(i.wob-=n,i.root.rotation.z=Math.sin(i.wob*40)*i.wob*.15),i.react&&Hy(i,n)}let e=C.scene.userData;e.spin&&(e.spin.rotation.z+=n*.15),e.spinY&&(e.spinY.rotation.y+=n*.4),C.cheer=Math.max(0,C.cheer-n);for(let i of C.crowd){let s=i.userData,r=C.cheer>0;s.body.position.y=r?Math.abs(Math.sin(t*10+s.idle))*.12:Math.sin(t*2+s.idle)*.01,s.arms.forEach((a,o)=>{a.rotation.z=r?(o?-1:1)*-2.6+Math.sin(t*12+s.idle)*.3:(o?1:-1)*-.12})}if(C.snow){let i=C.snow.geometry.attributes.position,s=i.array;for(let r=0;r<s.length;r+=3)s[r+1]-=n*.9,s[r]+=Math.sin(t+r)*n*.2+C.wind*n*.3,s[r+1]<0&&(s[r+1]=12);i.needsUpdate=!0}}function zy(n,t){let e=n.userData;e.legs[0].rotation.x=Math.sin(t)*.5,e.legs[1].rotation.x=-Math.sin(t)*.5,e.arms[0].rotation.x=-Math.sin(t)*.4,e.arms[1].rotation.x=Math.sin(t)*.4,e.body.position.y=Math.abs(Math.cos(t))*.04}function Hy(n,t){let e=n.react,i=n.person.userData;e.t+=t;let s=i.strapped;if(e.kind==="fall"){let r=e.t<.35?e.t/.35:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.6);i.body.rotation.x=-r*1.35,i.body.position.y=r*.1}else i.body.position.y=s?0:Math.abs(Math.sin(e.t*11))*.18*Math.max(0,1-e.t/1.3),i.head.rotation.z=Math.sin(e.t*25)*.2*Math.max(0,1-e.t);i.arms.forEach((r,a)=>{r.rotation.z=(a?-1:1)*-(e.t<1.4?2.4+Math.sin(e.t*20)*.3:.12)}),i.mouth.scale.y=e.t<1.2?4:1,e.t>2.3&&(n.react=null,i.body.rotation.x=0,i.body.position.y=0,i.mouth.scale.y=1,i.arms.forEach((r,a)=>r.rotation.z=(a?1:-1)*-.12))}function sp(){return C.goal.type==="clear"?C.targets.every(n=>!n.goal||n.done):C.goal.type==="stick"?C.stuck>=C.goal.n:!1}function Gy(){return C.projs.every(n=>n.state!=="fly"||n.age>5)}function Vy(n){if(!C.ended){if(C.endTimer>=0){C.endTimer-=n,C.endTimer<0&&Xy();return}if(sp()){C.endTimer=1.3;return}C.throwsLeft<=0&&Gy()&&(C.endTimer=1)}}function Wy(){let n=C.goal;if(n.type==="score"){let e=C.score;return e>=n.n*1.7?3:e>=n.n*1.3?2:e>=n.n?1:0}if(!sp())return 0;let t=C.throwsUsed-C.needed;return t<=0?3:t<=1?2:1}function Xy(){C.ended=!0;let n=Wy(),t=Fc(C.L.id),e=t[C.lvl],i=15+C.L.index*6+C.lvl*2,s=0;n>0?(s=Math.round(e===0?i*(1+n*.5):i*.35*(1+n*.5)),n>e&&e>0&&(s+=Math.round(i*(n-e)*.5))):s=Math.round(i*.1),s+=C.bonusCoins,os[qt.equipped].special==="gold"&&(s*=2),s=Math.max(0,s-C.coinsPenalty),n>e&&(t[C.lvl]=n),qt.coins+=s;let r=C.L.id+C.lvl;C.goal.type==="score"&&(qt.best[r]=Math.max(qt.best[r]||0,C.score)),ki(),Qy(n,s,e)}var qy=Je("#fx"),Ir=[];function ii(n,t,e){let i=document.createElement("div");i.className="pop "+(e||""),i.textContent=t,qy.appendChild(i),Ir.push({el:i,p:n.clone(),t:0})}var no=Cn();function Yy(n){for(let t=Ir.length-1;t>=0;t--){let e=Ir[t];e.t+=n,no.copy(e.p),no.y+=e.t*.5,no.project(Ge);let i=(no.x*.5+.5)*window.innerWidth,s=(-no.y*.5+.5)*window.innerHeight;e.el.style.transform=`translate(${i}px, ${s-e.t*40}px) translate(-50%,-50%) scale(${Math.min(1,e.t*6)*(1+Math.max(0,.15-e.t))})`,e.el.style.opacity=e.t>1.2?Math.max(0,1-(e.t-1.2)/.4):1,e.t>1.6&&(e.el.remove(),Ir.splice(t,1))}}function oo(){Ir.forEach(n=>n.el.remove()),Ir.length=0}var G0=performance.now(),Ou=0,V0=0,W0=!1;function rp(n){requestAnimationFrame(rp);let t=Math.min(.05,(n-G0)/1e3);if(G0=n,C.mode==="paused"&&(t=0),C.time+=t,!!C.scene){if(C.mode==="play"){Ic(t),C.scene.updateMatrixWorld();for(let e of C.projs)Gu(e,t);if(C.particles.update(t),C.heldTimer<0?(C.heldTimer+=t,C.heldTimer>=0&&!C.ended&&po()):C.held&&(C.heldTimer+=t,J0(ue.active?ue.p:0,ue.active?ue.ang:0)),Ry(),Vy(t),C.shake>0){C.shake-=t;let e=C.shake*.02;Ge.quaternion.copy(C.camQ),Ge.rotateX(ye(-e,e)),Ge.rotateY(ye(-e,e))}else C.camQ&&Ge.quaternion.copy(C.camQ);!W0&&C.time>1&&(Ou+=t,V0++,Ou>3&&(W0=!0,V0/Ou<40&&qt.settings.quality==="high"&&(qt.settings.quality="low",ki(),Xu())))}else if(C.mode==="menu"){Ic(t),C.scene.updateMatrixWorld(),C.menuSpin+=t;let e=Math.sin(C.menuSpin*.15)*.25;Ge.position.set(Math.sin(e)*3,1.8,1+Math.cos(e)*.5),Ge.lookAt(C.focus.x,Uc(1.6,C.focus.y,.5),C.focus.z),C.held&&C.held.rotation.set(.3,C.menuSpin*.9,.2)}else if(C.mode==="result"){Ic(t),C.scene.updateMatrixWorld();for(let e of C.projs)Gu(e,t);C.particles.update(t)}Yy(t),xi.render(C.scene,Ge)}}var hs=null,Ar=null,Rc=null,Bu=new Map;function uo(n){if(Bu.has(n))return Bu.get(n);if(!hs){let r=document.createElement("canvas");r.width=r.height=192,hs=new Xa({canvas:r,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),hs.setSize(192,192,!1),hs.outputColorSpace=an,hs.toneMapping=mr,Ar=new Ai;let a=new Cs(hs);Ar.environment=a.fromScene(new $a,.04).texture;let o=new Li(16777215,2);o.position.set(1,2,3),Ar.add(o,new Da(16777215,.4)),Rc=new on(30,1,.01,50)}let t=os[n],e=br(n);t.flight==="flat"?e.rotation.set(1,0,.3):t.flight==="tumble"?e.rotation.set(.4,-.8,0):(e.rotation.set(0,-ho,0),e.rotateOnWorldAxis(new P(0,0,1),co/4),e.rotateOnWorldAxis(new P(1,0,0),.35)),Ar.add(e),e.updateMatrixWorld(!0);let i=new Tn().setFromObject(e).getBoundingSphere(new Kn);Rc.position.copy(i.center).add(new P(0,0,i.radius/Math.sin(15*co/180)*.95)),Rc.lookAt(i.center),hs.render(Ar,Rc);let s=hs.domElement.toDataURL("image/png");return Ar.remove(e),Bu.set(n,s),s}var Dr=Je("#ui"),lo=n=>n.toLocaleString("en-GB");function us(n,t=""){Dr.innerHTML=`<div class="screen ${t}">${n}</div>`,Dr.classList.add("on")}function ro(){Dr.innerHTML="",Dr.classList.remove("on")}function $y(){return`<div class="topbar"><div class="pill">\u2B50 ${qu()}</div><div class="pill gold">\u{1FA99} ${lo(qt.coins)}</div></div>`}function Zy(n){return n.target.closest("[data-act]")}Dr.addEventListener("click",n=>{let t=Zy(n);if(!t)return;Iu(),ae("click");let e=t.dataset.act,i=t.dataset.v;fo[e]&&fo[e](i,t)});var fo={play:()=>X0(),home:()=>Vu(),locker:()=>io(),settings:()=>ku(),loc:n=>{let t=Bn[+n];if(!Dc(t)){ae("lose");return}q0(+n)},level:n=>{let[t,e]=n.split(",").map(Number);Pc(t,e)},pause:()=>{C.mode==="play"&&(C.mode="paused",Ky())},resume:()=>{ro(),C.mode="play",Wu()},retry:()=>{ro(),oo(),Pc(C.L.index,C.lvl)},next:()=>{ro(),oo();let n=C.L.index,t=C.lvl+1;t<Qa?Pc(n,t):X0()},levels:()=>{oo(),q0(C.L.index)},tier:n=>{ao=+n,io()},pick:n=>{Lc=n,io()},buy:n=>{let t=os[n];if(qt.owned.includes(n)){qt.equipped=n,ki(),ae("coin"),io();return}if(qt.coins<t.price){ae("lose");return}qt.coins-=t.price,qt.owned.push(n),qt.equipped=n,ki(),ae("buy"),io()},toggle:n=>{qt.settings[n]=!qt.settings[n],n==="sound"&&Tc(qt.settings.sound),ki(),ku()},quality:()=>{qt.settings.quality=qt.settings.quality==="high"?"low":"high",ki(),Xu(),ku()},reset:(n,t)=>{t.dataset.sure?(qt=U0(),Tc(!0),Vu()):(t.dataset.sure=1,t.textContent="Tap again to wipe everything")},quickpick:()=>jy(),equipq:n=>{qt.equipped=n,ki(),ro(),C.mode="play",po(),Wu(),Nr()},cheat:()=>{}};function Oc(n=0){let t=Bn[n];C.L=t,C.d=.3,C.lvl=0,C.scene=Z0(t,.3);let e=t.level(.3,0);C.targets=e.targets,C.goal=e.goal;for(let a of C.targets)a.parentTarget||C.scene.add(a.holder),a.base.copy(a.holder.position),a.ghost=!0;C.scene.updateMatrixWorld(!0);let i=C.targets.filter(a=>a.goal||a.kind==="board").map(a=>a.colliders[0].obj.localToWorld(a.colliders[0].c.clone()));C.focus.set(0,1.5,-5),i.length&&(C.focus.set(0,0,0),i.forEach(a=>C.focus.add(a)),C.focus.divideScalar(i.length)),C.crowd=C.scene.userData.crowd||[],C.projs=[],C.particles=new Za(C.scene,50),C.snow=null,C.camQ=null,Ge.fov=55,Ge.updateProjectionMatrix(),C.scene.add(Ge),C.held&&C.held.removeFromParent();let s=br(qt.equipped),r=.5/s.userData.size;s.scale.setScalar(r),s.position.set(0,.02,-1.2),Ge.add(s),C.held=s,C.mode="menu"}function Vu(){ds(),oo();let n=Bn.reduce((t,e)=>Dc(e)?e.index:t,0);Oc(n),us(`${$y()}
    <div class="title"><span>THROW</span><span>DOWN</span></div>
    <div class="sub">Holding: <b>${os[qt.equipped].name}</b></div>
    <div class="spacer"></div>
    <button class="big" data-act="play">PLAY</button>
    <div class="row"><button class="mid" data-act="locker">\u{1F5E1}\uFE0F Locker</button><button class="mid" data-act="settings">\u2699\uFE0F Settings</button></div>
    <div class="foot">${fi.filter(t=>qt.owned.includes(t.id)).length} / ${fi.length} items \xB7 ${Bn.filter(Dc).length} / ${Bn.length} places</div>`,"home")}function X0(){ds(),C.mode!=="menu"&&Oc(0);let n=qu(),t=Bn.map((e,i)=>{let s=Fc(e.id).reduce((a,o)=>a+o,0),r=Dc(e);return`<div class="card ${r?"":"locked"}" data-act="loc" data-v="${i}">
      <div class="emoji">${r?e.emoji:"\u{1F512}"}</div>
      <div class="info"><div class="name">${i+1}. ${e.name}</div><div class="place">${e.place}${e.people?" \xB7 \u{1F64B} avoid people":""}</div></div>
      <div class="st">${r?`\u2B50 ${s}/30`:`\u2B50 ${e.starsToUnlock}`}</div></div>`}).join("");us(`<div class="hdr"><button class="back" data-act="home">\u2039</button><h2>Choose a place</h2><div class="pill">\u2B50 ${n}</div></div><div class="list">${t}</div>`,"map")}function q0(n){let t=Bn[n],e=Fc(t.id);ds(),(C.mode!=="menu"||C.L!==t)&&Oc(n);let i=e.map((s,r)=>{let a=r===0||e[r-1]>0;return`<button class="lv ${a?"":"locked"}" ${a?`data-act="level" data-v="${n},${r}"`:""}><b>${a?r+1:"\u{1F512}"}</b><span>${"\u2605".repeat(s)}${"\u2606".repeat(3-s)}</span></button>`}).join("");us(`<div class="hdr"><button class="back" data-act="play">\u2039</button><h2>${t.emoji} ${t.name}</h2><div></div></div>
    <div class="place-big">${t.place}</div>
    <div class="grid">${i}</div>
    <div class="tipbox">${Jy(t)}</div>`,"levels")}function Jy(n){return"\u{1F4A1} "+({pub:"Hit the bullseye for 100. Items that stick score \xD71.5.",archery:"Longer throws. Watch for the wind later on.",range:"Headshots and the X ring score big.",fair:"Knock every can off the shelf. Hit the bottom row for combos.",garden:"Smash every bottle.",farm:"Smash the melons. Blades slice straight through.",lumber:"Axes and knives stick in wood for \xD71.5.",yard:"Knock the dummies down. Later ones need more power.",carnival:"Pop the balloons. Don't hit the visitors!",gallery:"Ducks move along the conveyor. Lead your throw.",halloween:"Smash the pumpkins before they hide.",beach:"Coconuts are heavy. You need a strong item.",party:"The pi\xF1ata takes a few hits and drops bonus coins.",snow:"Knock the snowmen's heads off.",circus:"Smash the spinning plates.",dojo:"Stick items in the spinning log. Don't hit the ones already in it!",greenhouse:"Shatter the glass panes.",lake:"Thick ice can take two hits.",medieval:"Hit the apple, NOT the person.",wheel:"Pop the balloons around the assistant. Careful!",rooftop:"Small bottle, strong wind.",temple:"Ring the gong. The middle scores most.",desert:"Steel plates need a strong hit to fall.",mountain:"A long throw to ring the bell. Mind the wind.",west:"The coin is tiny. Watch out for cowboys walking past.",arena:"Smash the glowing red weak spots on the robot."}[n.id]||"")}var ao=null,Lc=null;function Cc(n,t){return`<div class="stat"><span>${n}</span><div class="bar"><i style="width:${t*10}%"></i></div></div>`}function ap(n){return{stick:"\u{1F3AF} Sticks",knock:"\u{1F4A5} Knocks",slice:"\u{1F300} Slices",return:"\u{1F501} Returns"}[n.behave]+(n.special==="triple"?" \xB7 \xD73 throw":n.special==="double"?" \xB7 \xD72 throw":n.special==="gold"?" \xB7 \xD72 coins":"")}function io(){ds(),C.mode!=="menu"&&Oc(0),Lc||(Lc=qt.equipped);let n=os[Lc];ao=ao??n.tier;let t=qt.owned.includes(n.id),e=qt.equipped===n.id,i=_0.map((o,l)=>`<button class="tab ${l===ao?"on":""}" data-act="tier" data-v="${l}">${l+1}. ${o}</button>`).join(""),s=fi.filter(o=>o.tier===ao).map(o=>{let l=qt.owned.includes(o.id),c=qt.equipped===o.id;return`<div class="item ${o.id===n.id?"sel":""} ${l?"owned":qt.coins>=o.price?"afford":"dear"}" data-act="pick" data-v="${o.id}">
      <img src="${uo(o.id)}" alt=""><div class="iname">${o.name}</div><div class="iprice">${c?"\u2713 Equipped":l?"Owned":"\u{1FA99} "+lo(o.price)}</div></div>`}).join(""),r=e?'<button class="buy dis">Equipped</button>':t?`<button class="buy" data-act="buy" data-v="${n.id}">Equip</button>`:`<button class="buy ${qt.coins>=n.price?"":"dis"}" data-act="buy" data-v="${n.id}">Buy \u{1FA99} ${lo(n.price)}</button>`;us(`<div class="hdr"><button class="back" data-act="home">\u2039</button><h2>Locker</h2><div class="pill gold">\u{1FA99} ${lo(qt.coins)}</div></div>
    <div class="detail"><img src="${uo(n.id)}" alt=""><div class="dinfo"><div class="dname">${n.name}</div><div class="badge">${ap(n)}</div><div class="desc">${n.desc}</div>
      ${Cc("Power",n.pow)}${Cc("Accuracy",n.acc)}${Cc("Spin",n.spin)}${Cc("Weight",n.wt)}
      ${n.behave==="stick"||n.behave==="slice"?`<div class="grip">Grip: ${n.stick>=.95?"Perfect":n.stick>=.85?"Great":n.stick>=.7?"Good":n.stick>.3?"Poor":"Bad"}</div>`:""}
      ${r}</div></div>
    <div class="tabs">${i}</div><div class="items">${s}</div>`,"locker");let a=Dr.querySelector(".tab.on");a&&a.scrollIntoView({inline:"center",block:"nearest"})}function ku(){ds();let n=qt.settings,t=e=>e?"On":"Off";us(`<div class="hdr"><button class="back" data-act="home">\u2039</button><h2>Settings</h2><div></div></div>
    <div class="set"><span>Sound</span><button data-act="toggle" data-v="sound">${t(n.sound)}</button></div>
    <div class="set"><span>Vibration</span><button data-act="toggle" data-v="vibe">${t(n.vibe)}</button></div>
    <div class="set"><span>Aim guide</span><button data-act="toggle" data-v="guide">${t(n.guide)}</button></div>
    <div class="set"><span>Graphics</span><button data-act="quality">${n.quality==="high"?"High":"Low (faster)"}</button></div>
    <div class="spacer"></div>
    <div class="set"><span>Reset progress</span><button class="danger" data-act="reset">Reset</button></div>
    <div class="foot">How to play: put your thumb down, drag UP and let go. Drag further for more power. Drag left or right to aim.</div>`,"settings")}function Ky(){ds(),us(`<div class="panel"><h2>Paused</h2>
    <button class="mid" data-act="resume">Resume</button><button class="mid" data-act="retry">Restart</button><button class="mid" data-act="levels">Levels</button></div>`,"pause")}function jy(){if(C.mode!=="play"||C.throwsUsed>0)return;C.mode="paused",ds();let n=fi.filter(t=>qt.owned.includes(t.id)).map(t=>`<div class="item ${t.id===qt.equipped?"sel":""} owned" data-act="equipq" data-v="${t.id}"><img src="${uo(t.id)}" alt=""><div class="iname">${t.name}</div><div class="iprice">${ap(t).split(" \xB7 ")[0]}</div></div>`).join("");us(`<div class="panel wide"><h2>Pick your item</h2><div class="items">${n}</div><button class="mid" data-act="resume">Cancel</button></div>`,"pause")}function Qy(n,t,e){C.mode="result",ds();let i=n>0,s=C.goal,r=s.type==="score"?`Score ${C.score} / ${s.n}`:s.type==="stick"?`Stuck ${C.stuck} / ${s.n}`:i?`Used ${C.throwsUsed} throw${C.throwsUsed===1?"":"s"}`:"Targets left standing",a=i&&C.lvl+1<Qa;if(us(`<div class="panel result ${i?"win":"lose"}"><h2>${i?n===3?"PERFECT!":"LEVEL COMPLETE":"OUT OF THROWS"}</h2>
    <div class="stars">${[0,1,2].map(o=>`<span class="s ${o<n?"on":""}" style="animation-delay:${.25+o*.3}s">\u2605</span>`).join("")}</div>
    <div class="rline">${r}</div>
    ${C.coinsPenalty?`<div class="rline bad">-${C.coinsPenalty} coins for hitting people</div>`:""}
    <div class="coins">+\u{1FA99} ${lo(t)}</div>
    ${i&&!a?'<div class="rline">Place finished! \u{1F389}</div>':""}
    <div class="row">${a?'<button class="mid go" data-act="next">Next \u203A</button>':""}<button class="mid" data-act="retry">Retry</button></div>
    <button class="mid ghost" data-act="levels">Levels</button></div>`,"pause"),i){ae("win");for(let o=0;o<n;o++)setTimeout(()=>ae("star",o),300+o*300);setTimeout(()=>ae("coin"),1200)}else ae("lose")}var op=Je("#hud");function Wu(){op.classList.add("on")}function ds(){op.classList.remove("on"),Je("#hint").classList.remove("show")}function Nr(){if(!C.L)return;let n=C.goal;Je("#hlevel").textContent=`${C.L.name} \xB7 ${C.lvl+1}`;let t="",e=0;if(n.type==="score")t=`Score ${C.score} / ${n.n}`,e=C.score/(n.n*1.7);else if(n.type==="stick")t=`Stick ${C.stuck} / ${n.n}`,e=C.stuck/n.n;else{let r=C.targets.filter(o=>o.goal).length,a=C.targets.filter(o=>o.goal&&o.done).length;t=`${C.L.id==="wheel"||C.L.id==="carnival"?"Pop":"Hit"} ${a} / ${r}`,e=a/Math.max(1,r)}Je("#hgoal").textContent=t,Je("#hprog").style.width=zi(e*100,0,100)+"%",n.type==="score"?Je("#hmarks").innerHTML=[1,1.3,1.7].map(r=>`<i style="left:${r/1.7*100}%"></i>`).join(""):Je("#hmarks").innerHTML="";let i=Math.max(0,C.throwsLeft);Je("#hthrows").innerHTML=`<img src="${uo(qt.equipped)}" alt=""> \xD7${i}`;let s=C.wind;Je("#hwind").style.display=Math.abs(s)>.05?"flex":"none",Je("#hwind").innerHTML=`<span style="transform:scaleX(${s<0?-1:1})">\u279C</span> Wind ${Math.abs(s).toFixed(1)}`,Je("#hitem").style.display=C.throwsUsed===0&&qt.owned.length>1?"block":"none"}function Zu(){let n=Je("#power");n.style.opacity=ue.active?1:0,Je("#powerfill").style.height=ue.p*100+"%"}Je("#hpause").addEventListener("click",()=>{ae("click"),fo.pause()});Je("#hitem").addEventListener("click",()=>{ae("click"),fo.quickpick()});Xu();document.fonts&&document.fonts.ready.then(()=>{});Vu();requestAnimationFrame(rp);var zu=0;(function n(){for(let t=0;t<3&&zu<fi.length;t++)uo(fi[zu++].id);zu<fi.length&&setTimeout(n,60)})();document.addEventListener("visibilitychange",()=>{document.hidden&&C.mode==="play"&&fo.pause()});window.__G=C;window.__start=Pc;window.__data=()=>qt;window.__LOCS=Bn;window.__throw=(n,t)=>{C.held||(C.heldTimer=0,po()),ue.p=n,ue.ang=t||0,tp()};window.__give=n=>{qt.coins+=n,qt.owned=fi.map(t=>t.id),ki()};window.__step=(n,t=1/60)=>{for(let e=0;e<n;e++){C.time+=t,Ic(t),C.scene.updateMatrixWorld();for(let i of C.projs)Gu(i,t)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
