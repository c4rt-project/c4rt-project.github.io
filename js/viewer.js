(()=>{var Bu=0,_c=1,Vu=2;var Pr=1,Hu=2,Vs=3,Vi=0,Qe=1,pn=2,as=0,Hs=1,xc=2,yc=3,Mc=4,Gu=5;var os=100,Wu=101,Xu=102,qu=103,Yu=104,Zu=200,Ku=201,Ju=202,$u=203,Sc=204,bc=205,ju=206,Qu=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,Fa=0,Ua=1,Oa=2,Ds=3,ka=4,za=5,Ba=6,Va=7,wc=0,lf=1,cf=2,$n=0,Ac=1,Tc=2,Ec=3,Cc=4,Rc=5,Pc=6,Ic=7;var Lc=300,ls=301,Gs=302,xo=303,yo=304,Ha=1e3,Zn=1001,Ga=1002,Ue=1003,hf=1004;var Ir=1005;var je=1006,Mo=1007;var mi=1008;var mn=1009,Nc=1010,Dc=1011,Ws=1012,So=1013,Dn=1014,Fn=1015,Un=1016,bo=1017,wo=1018,cs=1020,Fc=35902,Uc=35899,Oc=1021,kc=1022,On=1023,fi=1026,gi=1027,zc=1028,Ao=1029,Hi=1030,To=1031;var Eo=1033,Lr=33776,Nr=33777,Dr=33778,Fr=33779,Co=35840,Ro=35841,Po=35842,Io=35843,Lo=36196,No=37492,Do=37496,Fo=37488,Uo=37489,Ur=37490,Oo=37491,ko=37808,zo=37809,Bo=37810,Vo=37811,Ho=37812,Go=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Zo=37818,Ko=37819,Jo=37820,$o=37821,jo=36492,Qo=36494,tl=36495,el=36283,nl=36284,Or=36285,il=36286;var mr=2300,Wa=2301,Na=2302,uc=2303,fc=2400,dc=2401,pc=2402;var uf=3200;var Bc=0,ff=1,vi="",Xe="srgb",gr="srgb-linear",vr="linear",_e="srgb";var Da=7680;var df=519,pf=512,mf=513,gf=514,Vc=515,vf=516,_f=517,Hc=518,Gc=519,xf=35044,Xs=35048;var Wc="300 es",Sn=2e3,_r=2001;function im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yf(){let n=xr("canvas");return n.style.display="block",n}var du={},Fs=null;function Xc(...n){let t="THREE."+n.shift();Fs?Fs("log",t,...n):console.log(t,...n)}function Mf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Mf(n);let t="THREE."+n.shift();if(Fs)Fs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=Mf(n);let t="THREE."+n.shift();if(Fs)Fs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function pr(...n){let t=n.join(" ");t in du||(du[t]=!0,jt(...n))}function Sf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bf={[Fa]:Fa,[Oa]:Ba,[ka]:ka,[Ds]:za,[Ua]:Ua,[Ba]:Oa,[Va]:Va,[za]:Ds},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Xa=180/Math.PI;function kr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function rm(n,t){return(n%t+t)%t}function Wl(n,t,e){return(1-e)*n+e*t}function wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function am(n,t){if(t.constructor===Float32Array)return n;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function om(n,t){if(t.constructor===Float32Array)return n;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var he=$c,Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jc=class jc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jc.prototype.isVector3=!0;var q=jc,Xl=new q,pu=new Jn,Qc=class Qc{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],A=s[4],M=s[7],C=s[2],T=s[5],v=s[8];return r[0]=a*_+o*y+c*C,r[3]=a*g+o*A+c*T,r[6]=a*m+o*M+c*v,r[1]=l*_+h*y+u*C,r[4]=l*g+h*A+u*T,r[7]=l*m+h*M+u*v,r[2]=f*_+d*y+p*C,r[5]=f*g+d*A+p*T,r[8]=f*m+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var te=Qc,ql=new te,mu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let n={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gr]:{primaries:t,whitePoint:i,transfer:vr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var oe=lm();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ys,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ys===void 0&&(ys=xr("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var hm=0,Zl=new q,an=class n extends Kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=je,a=mi,o=On,c=mn,l=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=kr(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Lc;an.DEFAULT_ANISOTROPY=1;var th=class th{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,M=(d+1)/2,C=(m+1)/2,T=(h+f)/4,v=(u+_)/4,b=(p+g)/4;return A>M&&A>C?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=v/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=v/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};th.prototype.isVector4=!0;var ye=th,Ya=class extends Kn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _o=class _o{constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ci.crossVectors(i,cn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ci.crossVectors(i,cn)),Ci.normalize(),ca.crossVectors(cn,Ci),s[0]=Ci.x,s[4]=ca.x,s[8]=cn.x,s[1]=Ci.y,s[5]=ca.y,s[9]=cn.y,s[2]=Ci.z,s[6]=ca.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],A=i[7],M=i[11],C=i[15],T=s[0],v=s[4],b=s[8],z=s[12],N=s[1],O=s[5],V=s[9],j=s[13],U=s[2],X=s[6],tt=s[10],Z=s[14],pt=s[3],W=s[7],ht=s[11],nt=s[15];return r[0]=a*T+o*N+c*U+l*pt,r[4]=a*v+o*O+c*X+l*W,r[8]=a*b+o*V+c*tt+l*ht,r[12]=a*z+o*j+c*Z+l*nt,r[1]=h*T+u*N+f*U+d*pt,r[5]=h*v+u*O+f*X+d*W,r[9]=h*b+u*V+f*tt+d*ht,r[13]=h*z+u*j+f*Z+d*nt,r[2]=p*T+_*N+g*U+m*pt,r[6]=p*v+_*O+g*X+m*W,r[10]=p*b+_*V+g*tt+m*ht,r[14]=p*z+_*j+g*Z+m*nt,r[3]=y*T+A*N+M*U+C*pt,r[7]=y*v+A*O+M*X+C*W,r[11]=y*b+A*V+M*tt+C*ht,r[15]=y*z+A*j+M*Z+C*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],y=c*d-l*f,A=o*d-l*u,M=o*f-c*u,C=a*d-l*h,T=a*f-c*h,v=a*u-o*h;return e*(_*y-g*A+m*M)-i*(p*y-g*C+m*T)+s*(p*A-_*C+m*v)-r*(p*M-_*T+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=e*o-i*a,A=e*c-s*a,M=e*l-r*a,C=i*c-s*o,T=i*l-r*o,v=s*l-r*c,b=h*_-u*p,z=h*g-f*p,N=h*m-d*p,O=u*g-f*_,V=u*m-d*_,j=f*m-d*g,U=y*j-A*V+M*O+C*N-T*z+v*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/U;return t[0]=(o*j-c*V+l*O)*X,t[1]=(s*V-i*j-r*O)*X,t[2]=(_*v-g*T+m*C)*X,t[3]=(f*T-u*v-d*C)*X,t[4]=(c*N-a*j-l*z)*X,t[5]=(e*j-s*N+r*z)*X,t[6]=(g*M-p*v-m*A)*X,t[7]=(h*v-f*M+d*A)*X,t[8]=(a*V-o*N+l*b)*X,t[9]=(i*N-e*V-r*b)*X,t[10]=(p*T-_*M+m*y)*X,t[11]=(u*M-h*T-d*y)*X,t[12]=(o*z-a*O-c*b)*X,t[13]=(e*O-i*z+s*b)*X,t[14]=(_*A-p*C-g*y)*X,t[15]=(h*C-u*A+f*y)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,y=c*l,A=c*h,M=c*u,C=i.x,T=i.y,v=i.z;return s[0]=(1-(_+m))*C,s[1]=(d+M)*C,s[2]=(p-A)*C,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+A)*v,s[9]=(g-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),c=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let l=1/a,h=1/o,u=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Sn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Sn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_r)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Sn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Sn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===_r)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};_o.prototype.isMatrix4=!0;var Se=_o,Ms=new q,Rn=new Se,um=new q(0,0,0),fm=new q(1,1,1),Ci=new q,ca=new q,cn=new q,vu=new Se,_u=new Jn,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,xu=new q,Ss=new Jn,ai=new Se,ha=new q,cr=new q,pm=new q,mm=new Jn,yu=new q(1,0,0),Mu=new q(0,1,0),Su=new q(0,0,1),bu={type:"added"},gm={type:"removed"},bs={type:"childadded",child:null},Kl={type:"childremoved",child:null},on=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new Di,i=new Jn,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new te}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(cr,ha,this.up):ai.lookAt(ha,cr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ai),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new q(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=rm(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return oe.workingToColorSpace(We.copy(this),t),Math.round(ce(We.r*255,0,255))*65536+Math.round(ce(We.g*255,0,255))*256+Math.round(ce(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){oe.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ua);let i=Wl(Ri.h,ua.h,e),s=Wl(Ri.s,ua.s,e),r=Wl(Ri.l,ua.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new ie;ie.NAMES=Af;var is=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new q,oi=new q,$l=new q,li=new q,ws=new q,As=new q,wu=new q,jl=new q,Ql=new q,tc=new q,ec=new ye,nc=new ye,ic=new ye,Ni=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),oi.subVectors(i,e),$l.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(oi),c=Pn.dot($l),l=oi.dot(oi),h=oi.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),oi.subVectors(t,e),Pn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Pn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,i),As.subVectors(r,i),jl.subVectors(t,i);let c=ws.dot(jl),l=As.dot(jl);if(c<=0&&l<=0)return e.copy(i);Ql.subVectors(t,s);let h=ws.dot(Ql),u=As.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ws,a);tc.subVectors(t,r);let d=ws.dot(tc),p=As.dot(tc);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(As,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return wu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(wu,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(i).addScaledVector(ws,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),da.subVectors(this.max,hr),Ts.subVectors(t.a,hr),Es.subVectors(t.b,hr),Cs.subVectors(t.c,hr),Pi.subVectors(Es,Ts),Ii.subVectors(Cs,Es),Qi.subVectors(Ts,Cs);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return!sc(e,Ts,Es,Cs,da)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Ts,Es,Cs,da))?!1:(pa.crossVectors(Pi,Ii),e=[pa.x,pa.y,pa.z],sc(e,Ts,Es,Cs,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new q,new q,new q,new q,new q,new q,new q,new q],In=new q,fa=new Fi,Ts=new q,Es=new q,Cs=new q,Pi=new q,Ii=new q,Qi=new q,hr=new q,da=new q,pa=new q,ts=new q;function sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ie=new q,ma=new he,_m=0,pe=class extends Kn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):am(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):om(t,this.array)}};var Sr=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var rn=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},xm=new Fi,ur=new q,rc=new q,Ui=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(rc)),this.expandByPoint(ur.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,Mn=new Se,ac=new on,Rs=new q,hn=new Fi,fr=new Fi,Fe=new q,Te=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(hn.min,fr.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,fr.max),hn.expandByPoint(Fe)):(hn.expandByPoint(fr.min),hn.expandByPoint(fr.max))}hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(Rs.fromBufferAttribute(t,l),Fe.add(Rs)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new q,c[z]=new q;let h=new q,u=new q,f=new q,d=new he,p=new he,_=new he,g=new q,m=new q;function y(z,N,O){l[z]=l[N]=l[O]=1,h.fromBufferAttribute(i,z),u.fromBufferAttribute(i,N),f.fromBufferAttribute(i,O),d.fromBufferAttribute(r,z),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,O),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let V=1/(p.x*_.y-_.x*p.y);isFinite(V)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(V),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(V),o[z].add(g),o[N].add(g),o[O].add(g),c[z].add(m),c[N].add(m),c[O].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let z=0,N=A.length;z<N;++z){let O=A[z],V=O.start,j=O.count;for(let U=V,X=V+j;U<X;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new q,C=new q,T=new q,v=new q;function b(z){T.fromBufferAttribute(s,z),v.copy(T);let N=o[z];M.copy(N),M.sub(T.multiplyScalar(T.dot(N))).normalize(),C.crossVectors(v,N);let V=C.dot(c[z])<0?-1:1;a.setXYZW(z,M.x,M.y,M.z,V)}for(let z=0,N=i.count;z<N;++z)l[z]&&b(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,u=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new pe(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new q,Mm=new q,Sm=new te,Ln=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oc.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,di=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Hs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new q,lc=new q,ga=new q,va=new q,ks=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lc.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),va.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=va.dot(this.direction),c=-va.dot(ga),l=va.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(ga,f),d}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=i.x-a.x,y=i.y-a.y,A=i.z-a.z,M=Math.abs(c),C=Math.abs(l),T=Math.abs(h),v,b,z,N,O,V,j,U,X,tt,Z,pt;if(M>=C&&M>=T?(z=c,V=u,X=p,pt=m,c>=0?(v=l,b=h,N=f,O=d,j=_,U=g,tt=y,Z=A):(v=h,b=l,N=d,O=f,j=g,U=_,tt=A,Z=y)):C>=T?(z=l,V=f,X=_,pt=y,l>=0?(v=h,b=c,N=d,O=u,j=g,U=p,tt=A,Z=m):(v=c,b=h,N=u,O=d,j=p,U=g,tt=m,Z=A)):(z=h,V=d,X=g,pt=A,h>=0?(v=c,b=l,N=u,O=f,j=p,U=_,tt=m,Z=y):(v=l,b=c,N=f,O=u,j=_,U=p,tt=y,Z=m)),z===0)return null;let W=v/z,ht=b/z,nt=1/z,R=N-W*V,P=O-ht*V,E=j-W*X,L=U-ht*X,D=tt-W*pt,G=Z-ht*pt,H=D*L-G*E,et=R*G-P*D,ct=E*P-L*R;if(s){if(H<0||et<0||ct<0)return null}else if((H<0||et<0||ct<0)&&(H>0||et>0||ct>0))return null;let J=H+et+ct;if(J===0)return null;let $=nt*(H*V+et*X+ct*pt);return(J>0?$<0:$>0)?null:this.at($/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ka=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Au=new Se,es=new ks,_a=new Ui,Tu=new q,xa=new q,ya=new q,Ma=new q,cc=new q,Sa=new q,Eu=new q,ba=new q,fn=class extends on{constructor(t=new Te,e=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(cc.fromBufferAttribute(u,t),a?Sa.addScaledVector(cc,h):Sa.addScaledVector(cc.sub(e),h))}e.add(Sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(_a.containsPoint(es.origin)===!1&&(es.intersectSphere(_a,Tu)===null||es.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),es.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=A;M<C;M+=3){let T=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=wa(this,m,t,i,l,h,u,T,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);s=wa(this,a,t,i,l,h,u,y,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=A;M<C;M+=3){let T=M,v=M+1,b=M+2;s=wa(this,m,t,i,l,h,u,T,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=g,A=g+1,M=g+2;s=wa(this,a,t,i,l,h,u,y,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wm(n,t,e,i,s,r,a,o){let c;if(t.side===Qe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Vi,o),c===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function wa(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,xa),n.getVertexPosition(c,ya),n.getVertexPosition(l,Ma);let h=wm(n,t,e,i,xa,ya,Ma,Eu);if(h){let u=new q;Ni.getBarycoord(Eu,xa,ya,Ma,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,c,l,u,new he)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,c,l,u,new he)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new q,materialIndex:0};Ni.getNormal(xa,ya,Ma,f.normal),h.face=f,h.barycoord=u}return h}var Ja=class extends an{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ue,h=Ue,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new Ui,Am=new he(.5,.5),Aa=new q,ss=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],A=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-a,d-h,m-p,C-y).normalize(),s[1].setComponents(l+a,d+h,m+p,C+y).normalize(),s[2].setComponents(l+o,d+u,m+_,C+A).normalize(),s[3].setComponents(l-o,d-u,m-_,C-A).normalize(),i)s[4].setComponents(c,f,g,M).normalize(),s[5].setComponents(l-c,d-f,m-g,C-M).normalize();else if(s[4].setComponents(l-c,d-f,m-g,C-M).normalize(),e===Sn)s[5].setComponents(l+c,d+f,m+g,C+M).normalize();else if(e===_r)s[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Am.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new Se,$a=class n{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ja=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qa=new q,to=new q,Ru=new Se,dr=new ks,Ta=new Ui,hc=new q,Pu=new q,Oi=class extends on{constructor(t=new Te,e=new ja){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Qa.fromBufferAttribute(e,s-1),to.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Qa.distanceTo(to);t.setAttribute("lineDistance",new rn(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Ru.copy(s).invert(),dr.copy(t.ray).applyMatrix4(Ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=l){let m=h.getX(_),y=h.getX(_+1),A=Ea(this,t,dr,c,m,y,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),m=Ea(this,t,dr,c,_,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=l){let m=Ea(this,t,dr,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ea(this,t,dr,c,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ea(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),to.fromBufferAttribute(o,r),e.distanceSqToSegment(Qa,to,hc,Pu)>i)return;hc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(hc);if(!(l<t.near||l>t.far))return{distance:l,point:Pu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Iu=new q,Lu=new q,rs=class extends Oi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Iu.fromBufferAttribute(e,s),Lu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Iu.distanceTo(Lu);t.setAttribute("lineDistance",new rn(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var eo=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new Se,mc=new ks,Ca=new Ui,Ra=new q,Nn=class extends on{constructor(t=new Te,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Nu.copy(s).invert(),mc.copy(t.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let g=l.getX(p);Ra.fromBufferAttribute(u,g),Du(Ra,g,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Ra.fromBufferAttribute(u,p),Du(Ra,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Du(n,t,e,i,s,r,a){let o=mc.distanceSqToPoint(n);if(o<e){let c=new q;mc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wr=class extends an{constructor(t=[],e=ls,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var pi=class extends an{constructor(t,e,i=Dn,s,r,a,o=Ue,c=Ue,l,h=fi,u=1){if(h!==fi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends pi{constructor(t,e=Dn,i=ls,s,r,a=Ue,o=Ue,c,l=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zs=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(u,2));function p(_,g,m,y,A,M,C,T,v,b,z){let N=M/v,O=C/b,V=M/2,j=C/2,U=T/2,X=v+1,tt=b+1,Z=0,pt=0,W=new q;for(let ht=0;ht<tt;ht++){let nt=ht*O-j;for(let R=0;R<X;R++){let P=R*N-V;W[_]=P*y,W[g]=nt*A,W[m]=U,l.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(R/v),u.push(1-ht/b),Z+=1}}for(let ht=0;ht<b;ht++)for(let nt=0;nt<v;nt++){let R=f+nt+X*ht,P=f+nt+X*(ht+1),E=f+(nt+1)+X*(ht+1),L=f+(nt+1)+X*ht;c.push(R,P,L),c.push(P,E,L),pt+=6}o.addGroup(d,pt,z),d+=pt,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let A=0;A<l;A++){let M=A*u-r;p.push(M,-y,0),_.push(0,0,1),g.push(A/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let A=y+l*m,M=y+l*(m+1),C=y+1+l*(m+1),T=y+1+l*m;d.push(A,M,T),d.push(M,C,T)}this.setIndex(d),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(_,3)),this.setAttribute("uv",new rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=hs(n[e]);for(let s in i)t[s]=i[s]}return t}function Fu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Tf={clone:hs,merge:qe},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ie().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var io=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ki=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends ki{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-i;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,c=2*i-e;break;case pc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,A=(-1-d)*g+(1.5+d)*_+.5*p,M=d*g-d*_;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+y*a[l+C]+A*a[c+C]+M*a[u+C];return r}},ao=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},oo=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends ki{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[l+p],g=a[c+p],m=d*f+p*2,y=u[m],A=u[m+1],M=t*f+p*2,C=h[M],T=h[M+1],v=Pm(i,e,y,C,s);r[p]=Ef(v,_,A,T,g)}return r}};function Ef(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Rm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Rm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pa(t.settings)&&(i.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Pa(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pa(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&sm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ou(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Wa;var zi=class extends dn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=mr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};co.prototype.ValueTypeName="color";var ho=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};ho.prototype.ValueTypeName="number";var uo=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Jn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Cr=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends dn{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=mr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new po,mo=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new q,La=new Jn,Yn=new q,Rr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ia,La,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new q,ku=new he,zu=new he,ke=class extends Rr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var go=class extends Rr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Is=-90,Ls=1,Bs=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new ke(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new ke(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new ke(Is,Ls,t,e);o.layers=this.layers,this.add(o);let c=new ke(Is,Ls,t,e);c.layers=this.layers,this.add(c);let l=new ke(Is,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vo=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",Im=new RegExp("["+Zc+"]","g"),Kc="[^"+Zc+"]",Lm="[^"+Zc.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Dm=/(WCOD+)?/.source.replace("WCOD",Lm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Om=new RegExp("^"+Nm+Dm+Fm+Um+"$"),km=["material","materials","bones","map"],gc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=gc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var eh=class eh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};eh.prototype.isMatrix2=!0;var vc=eh;function Jc(n,t,e,i){let s=zm(i);switch(e){case Oc:return n*t;case zc:return n*t/s.components*s.byteLength;case Ao:return n*t/s.components*s.byteLength;case Hi:return n*t*2/s.components*s.byteLength;case To:return n*t*2/s.components*s.byteLength;case kc:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case Eo:return n*t*4/s.components*s.byteLength;case Lr:case Nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(n,16)*Math.max(t,8)/4;case Co:case Po:return Math.max(n,8)*Math.max(t,8)/2;case Lo:case No:case Fo:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Do:case Ur:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jo:case Qo:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Or:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(n){switch(n){case mn:case Nc:return{byteLength:1,components:1};case Ws:case Dc:case Un:return{byteLength:2,components:1};case bo:case wo:return{byteLength:2,components:4};case Dn:case So:case Fn:return{byteLength:4,components:1};case Fc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vm(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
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
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Hm,alphahash_pars_fragment:Gm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Km,batching_pars_vertex:Jm,batching_vertex:$m,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:ag,color_fragment:og,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:vg,colorspace_pars_fragment:_g,envmap_fragment:xg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:bg,fog_vertex:wg,fog_pars_vertex:Ag,fog_fragment:Tg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ug,lights_phong_pars_fragment:Og,lights_physical_fragment:kg,lights_physical_pars_fragment:zg,lights_fragment_begin:Bg,lights_fragment_maps:Vg,lights_fragment_end:Hg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Kg,map_particle_fragment:Jg,map_particle_pars_fragment:$g,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:v0,project_vertex:_0,dithering_fragment:x0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:w0,shadowmap_vertex:A0,shadowmask_pars_fragment:T0,skinbase_vertex:E0,skinning_pars_vertex:C0,skinning_vertex:R0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:N0,tonemapping_pars_fragment:D0,transmission_fragment:F0,transmission_pars_fragment:U0,uv_pars_fragment:O0,uv_pars_vertex:k0,uv_vertex:z0,worldpos_vertex:B0,background_vert:V0,background_frag:H0,backgroundCube_vert:G0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:K0,distance_frag:J0,equirect_vert:$0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:vv,shadow_frag:_v,sprite_vert:xv,sprite_frag:yv},Vt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Qn={basic:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:qe([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:qe([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ie(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:qe([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:qe([Vt.points,Vt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:qe([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:qe([Vt.common,Vt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:qe([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:qe([Vt.sprite,Vt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:qe([Vt.common,Vt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:qe([Vt.lights,Vt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Qn.physical={uniforms:qe([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var sl={r:0,b:0,g:0},Mv=new Se,$f=new te;$f.set(-1,0,0,0,1,0,0,0,1);function Sv(n,t,e,i,s,r){let a=new ie(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let M=y.backgroundBlurriness>0;A=t.get(A,M)}return A}function p(y){let A=!1,M=d(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,A){let M=d(A);M&&M.isCubeTexture?(l===void 0&&(l=new fn(new zs(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:hs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($f),l.material.toneMapped=oe.getTransfer(M.colorSpace)!==_e,(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new fn(new Er(2,2),new Re({name:"BackgroundMaterial",uniforms:hs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,A){y.getRGB(sl,Yc(n)),e.buffers.color.setClear(sl.r,sl.g,sl.b,A,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:_,dispose:m}}function bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,V,j,U,X){let tt=!1,Z=u(O,U,j,V);r!==Z&&(r=Z,l(r.object)),tt=d(O,U,j,X),tt&&p(O,U,j,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,M(O,V,j,U),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return n.createVertexArray()}function l(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,V,j,U){let X=U.wireframe===!0,tt=i[V.id];tt===void 0&&(tt={},i[V.id]=tt);let Z=O.isInstancedMesh===!0?O.id:0,pt=tt[Z];pt===void 0&&(pt={},tt[Z]=pt);let W=pt[j.id];W===void 0&&(W={},pt[j.id]=W);let ht=W[X];return ht===void 0&&(ht=f(c()),W[X]=ht),ht}function f(O){let V=[],j=[],U=[];for(let X=0;X<e;X++)V[X]=0,j[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:j,attributeDivisors:U,object:O,attributes:{},index:null}}function d(O,V,j,U){let X=r.attributes,tt=V.attributes,Z=0,pt=j.getAttributes();for(let W in pt)if(pt[W].location>=0){let nt=X[W],R=tt[W];if(R===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(R=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(R=O.instanceColor)),nt===void 0||nt.attribute!==R||R&&nt.data!==R.data)return!0;Z++}return r.attributesNum!==Z||r.index!==U}function p(O,V,j,U){let X={},tt=V.attributes,Z=0,pt=j.getAttributes();for(let W in pt)if(pt[W].location>=0){let nt=tt[W];nt===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(nt=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(nt=O.instanceColor));let R={};R.attribute=nt,nt&&nt.data&&(R.data=nt.data),X[W]=R,Z++}r.attributes=X,r.attributesNum=Z,r.index=U}function _(){let O=r.newAttributes;for(let V=0,j=O.length;V<j;V++)O[V]=0}function g(O){m(O,0)}function m(O,V){let j=r.newAttributes,U=r.enabledAttributes,X=r.attributeDivisors;j[O]=1,U[O]===0&&(n.enableVertexAttribArray(O),U[O]=1),X[O]!==V&&(n.vertexAttribDivisor(O,V),X[O]=V)}function y(){let O=r.newAttributes,V=r.enabledAttributes;for(let j=0,U=V.length;j<U;j++)V[j]!==O[j]&&(n.disableVertexAttribArray(j),V[j]=0)}function A(O,V,j,U,X,tt,Z){Z===!0?n.vertexAttribIPointer(O,V,j,X,tt):n.vertexAttribPointer(O,V,j,U,X,tt)}function M(O,V,j,U){_();let X=U.attributes,tt=j.getAttributes(),Z=V.defaultAttributeValues;for(let pt in tt){let W=tt[pt];if(W.location>=0){let ht=X[pt];if(ht===void 0&&(pt==="instanceMatrix"&&O.instanceMatrix&&(ht=O.instanceMatrix),pt==="instanceColor"&&O.instanceColor&&(ht=O.instanceColor)),ht!==void 0){let nt=ht.normalized,R=ht.itemSize,P=t.get(ht);if(P===void 0)continue;let E=P.buffer,L=P.type,D=P.bytesPerElement,G=L===n.INT||L===n.UNSIGNED_INT||ht.gpuType===So;if(ht.isInterleavedBufferAttribute){let H=ht.data,et=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ct=ht.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)m(W.location+J,H.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let J=0;J<W.locationSize;J++)g(W.location+J);n.bindBuffer(n.ARRAY_BUFFER,E);for(let J=0;J<W.locationSize;J++)A(W.location+J,R/W.locationSize,L,nt,et*D,(ct+R/W.locationSize*J)*D,G)}else{if(ht.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)m(W.location+H,ht.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let H=0;H<W.locationSize;H++)g(W.location+H);n.bindBuffer(n.ARRAY_BUFFER,E);for(let H=0;H<W.locationSize;H++)A(W.location+H,R/W.locationSize,L,nt,R*D,R/W.locationSize*H*D,G)}}else if(Z!==void 0){let nt=Z[pt];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(W.location,nt);break;case 3:n.vertexAttrib3fv(W.location,nt);break;case 4:n.vertexAttrib4fv(W.location,nt);break;default:n.vertexAttrib1fv(W.location,nt)}}}}y()}function C(){z();for(let O in i){let V=i[O];for(let j in V){let U=V[j];for(let X in U){let tt=U[X];for(let Z in tt)h(tt[Z].object),delete tt[Z];delete U[X]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let V=i[O.id];for(let j in V){let U=V[j];for(let X in U){let tt=U[X];for(let Z in tt)h(tt[Z].object),delete tt[Z];delete U[X]}}delete i[O.id]}function v(O){for(let V in i){let j=i[V];for(let U in j){let X=j[U];if(X[O.id]===void 0)continue;let tt=X[O.id];for(let Z in tt)h(tt[Z].object),delete tt[Z];delete X[O.id]}}}function b(O){for(let V in i){let j=i[V],U=O.isInstancedMesh===!0?O.id:0,X=j[U];if(X!==void 0){for(let tt in X){let Z=X[tt];for(let pt in Z)h(Z[pt].object),delete Z[pt];delete X[tt]}delete j[U],Object.keys(j).length===0&&delete i[V]}}}function z(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function wv(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Av(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==On&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mn&&v!==Fn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:C,samples:T}}function Tv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ln,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,A=y*4,M=m.clippingState||null;c.value=M,M=h(p,f,A,d);for(let C=0;C!==A;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,M=d;A!==_;++A,M+=4)a.copy(u[A]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Vr=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:as});r.uniforms.tEquirect.value=e;let a=new fn(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=je),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Rf=256,Ev=3,Cv=20,jf=256,Qf=16,Rv=3,Pv=new q,Iv=new ie,al=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new fn(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Pv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Iv));let g=new Bs(i,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,wf(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Gs?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pf(t,!1,!1),i=Math.log2(t)-Ev;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lv(),this._integrationMaterial=Nv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Rv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Pf(n,t,e){return new Vr(n,{minFilter:mi,generateMipmaps:t,type:Un,colorSpace:gr,depthBuffer:e})}function Gr(n,t,e){return new Re({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Qe,blending:as,depthTest:!1,depthWrite:!1})}function Lv(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function Nv(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Dv(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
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
	`)}function If(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xo||d===yo)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Vr(p.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xo||d===yo,_=d===ls||d===Gs;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new al(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new al(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===xo?f.mapping=ls:d===yo&&(f.mapping=Gs),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Uv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pr("WebGLRenderer: "+i+" extension not supported."),s}}}function Ov(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.array.length:g.array.length/3-1,A=g.count>=65535?br:Sr,M=new A(Math.ceil(y/3)*6,1),C=M.array;if(_!==null){let v=_.array;m=_.version;for(let b=0,z=0;b<y;b+=3){let N=v[b+0],O=v[b+1],V=v[b+2];C[z++]=N,C[z++]=O,C[z++]=O,C[z++]=V,C[z++]=V,C[z++]=N}}else{m=g.version;for(let v=0,b=0;v<y;v+=3){let z=v+0,N=v+1,O=v+2;C[b++]=z,C[b++]=N,C[b++]=N,C[b++]=O,C[b++]=O,C[b++]=z}}M.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function kv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bv(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let z=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*C*4*u),v=new yr(T,M,C,u);v.type=Fn,v.needsUpdate=!0;let b=A*4;for(let N=0;N<u;N++){let O=g[N],V=m[N],j=y[N],U=M*C*4*N;for(let X=0;X<O.count;X++){let tt=X*b;d===!0&&(s.fromBufferAttribute(O,X),T[U+tt+0]=s.x,T[U+tt+1]=s.y,T[U+tt+2]=s.z,T[U+tt+3]=0),p===!0&&(s.fromBufferAttribute(V,X),T[U+tt+4]=s.x,T[U+tt+5]=s.y,T[U+tt+6]=s.z,T[U+tt+7]=0),_===!0&&(s.fromBufferAttribute(j,X),T[U+tt+8]=s.x,T[U+tt+9]=s.y,T[U+tt+10]=s.z,T[U+tt+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new he(M,C)},i.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Vv(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Hv={[Ac]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Gv(n,t,e,i,s,r){let a=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Te;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let u=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fn(h,u),d=new go(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,A=[],M=!1;this.setSize=function(C,T){a.setSize(C,T),o!==null&&o.setSize(C,T),c!==null&&c.setSize(C,T);for(let v=0;v<A.length;v++){let b=A[v];b.setSize&&b.setSize(C,T)}},this.setEffects=function(C){A=C,M=A.length>0&&A[0].isRenderPass===!0;let T=a.width,v=a.height;A.length>0&&o===null&&(o=new un(T,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new un(T,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(z=>z.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new pi(T,v),r===!0&&(l.format=gi,l.type=cs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let z=0;z<A.length;z++){let N=A[z];N.setSize&&N.setSize(T,v),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(C,T){if(g||C.toneMapping===$n&&A.length===0)return!1;if(y=T,T!==null){let v=T.width,b=T.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return M===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(C,T){C.toneMapping=m,g=!0;let v=a,b=o;for(let z=0;z<A.length;z++){let N=A[z];N.enabled!==!1&&(N.render(C,b,v,T),N.needsSwap!==!1&&(v=b,b=b===o?c:o))}if(p!==C.outputColorSpace||_!==C.toneMapping){p=C.outputColorSpace,_=C.toneMapping,u.defines={},oe.getTransfer(p)===_e&&(u.defines.SRGB_TRANSFER="");let z=Hv[_];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(y),C.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var td=new an,ed=new pi(1,1),nd=new Ar(1),id=new yr,sd=new Za,rd=new wr,Nf=[],Df=[],Ff=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ol(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),Ne(e,i)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),Ne(e,i)}}function Jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Ff.set(i),n.uniformMatrix4fv(this.addr,!1,Ff),Ne(e,i)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function ll(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ll(ed):r=td,e.setTexture2D(t||r,s)}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sd,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ll(nd):r=rd,e.setTextureCube(t||r,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||id,s)}function c_(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(n,t){n.uniform1fv(this.addr,t)}function u_(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function f_(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function d_(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function p_(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function m_(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function g_(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v_(n,t){n.uniform1iv(this.addr,t)}function __(n,t){n.uniform2iv(this.addr,t)}function x_(n,t){n.uniform3iv(this.addr,t)}function y_(n,t){n.uniform4iv(this.addr,t)}function M_(n,t){n.uniform1uiv(this.addr,t)}function S_(n,t){n.uniform2uiv(this.addr,t)}function b_(n,t){n.uniform3uiv(this.addr,t)}function w_(n,t){n.uniform4uiv(this.addr,t)}function A_(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ll(ed):a=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function T_(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function E_(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ll(nd):a=rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function C_(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function R_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return v_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return C_}}var sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function kf(n,t){n.seq.push(t),n.map[t.id]=t}function P_(n,t,e){let i=n.name,s=i.length;for(nh.lastIndex=0;;){let r=nh.exec(i),a=nh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kf(e,l===void 0?new sh(o,n,t):new rh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ah(o),kf(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);P_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var I_=37297,L_=0;function N_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bf=new te;function D_(n){oe._getMatrix(Bf,oe.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(t),o)}else return r}function F_(n,t){let e=D_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U_={[Ac]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function O_(n,t){let e=U_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new q;function k_(){oe.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function B_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Br(n){return n!==""}function Hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(H_,G_)}function G_(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(W_,X_)}function X_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var q_={[Pr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Y_(n){return q_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[Gs]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[wc]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function $_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":J_[n.combine]||"ENVMAP_BLENDING_NONE"}function j_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Y_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(e),u=$_(e),f=z_(e),d=B_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Br).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(_=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?se.tonemapping_pars_fragment:"",e.toneMapping!==$n?O_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=oh(a),a=Hf(a,e),a=Gf(a,e),o=oh(o),o=Hf(o,e),o=Gf(o,e),a=Wf(a),o=Wf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,A=m+g+o,M=zf(s,s.VERTEX_SHADER,y),C=zf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(N){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(M)||"",j=s.getShaderInfoLog(C)||"",U=O.trim(),X=V.trim(),tt=j.trim(),Z=!0,pt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,C);else{let W=Vf(s,M,"vertex"),ht=Vf(s,C,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+U+`
`+W+`
`+ht)}else U!==""?jt("WebGLProgram: Program Info Log:",U):(X===""||tt==="")&&(pt=!1);pt&&(N.diagnostics={runnable:Z,programLog:U,vertexShader:{log:X,prefix:_},fragmentShader:{log:tt,prefix:g}})}s.deleteShader(M),s.deleteShader(C),v=new qs(s,p),b=V_(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,I_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var Q_=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function tx(n){return n===Hi||n===Ur||n===Or}function ex(n,t,e,i,s,r){let a=new Mr,o=new lh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,b,z,N,O,V){let j=N.fog,U=O.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=t.get(v.envMap||X,tt),pt=f[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&jt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let ht=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,nt=ht!==void 0?ht.length:0,R=0;U.morphAttributes.position!==void 0&&(R=1),U.morphAttributes.normal!==void 0&&(R=2),U.morphAttributes.color!==void 0&&(R=3);let P,E,L,D;if(pt){let zt=Qn[pt];P=zt.vertexShader,E=zt.fragmentShader}else{P=v.vertexShader,E=v.fragmentShader;let zt=o.getVertexShaderStage(v),fe=o.getFragmentShaderStage(v);o.update(v,zt,fe),L=zt.id,D=fe.id}let G=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),et=O.isInstancedMesh===!0,ct=O.isBatchedMesh===!0,J=!!v.map,$=!!v.matcap,vt=!!Z,gt=vt&&Z.isPMREMTexture===!0,Rt=!!v.aoMap,_t=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Mt=!!v.displacementMap,ft=!!v.emissiveMap,Ft=!!v.metalnessMap,Et=!!v.roughnessMap,It=v.anisotropy>0,I=v.clearcoat>0,Bt=v.diffuseRoughness>0,Ut=v.dispersion>0,Tt=v.retroreflectivity>0,Q=v.iridescence>0,St=v.sheen>0,mt=v.transmission>0,bt=It&&!!v.anisotropyMap,w=I&&!!v.clearcoatMap,x=I&&!!v.clearcoatNormalMap,B=I&&!!v.clearcoatRoughnessMap,ut=Bt&&!!v.diffuseRoughnessMap,rt=Q&&!!v.iridescenceMap,xt=Q&&!!v.iridescenceThicknessMap,Ct=St&&!!v.sheenColorMap,at=St&&!!v.sheenRoughnessMap,st=!!v.specularMap,Nt=!!v.specularColorMap,F=!!v.specularIntensityMap,lt=mt&&!!v.transmissionMap,ot=mt&&!!v.thicknessMap,Dt=!!v.gradientMap,Pt=!!v.alphaMap,Lt=v.alphaTest>0,At=!!v.alphaHash,Xt=!!v.extensions,wt=$n;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(wt=n.toneMapping);let qt=gt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,$t={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:P,fragmentShader:E,defines:v.defines,customVertexShaderID:L,customFragmentShaderID:D,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:ct,batchingColor:ct&&O._colorsTexture!==null,instancing:et,instancingColor:et&&O.instanceColor!==null,instancingMorph:et&&O.morphTexture!==null,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:J,matcap:$,envMap:vt,envMapMode:vt&&Z.mapping,envMapPMREM:gt,envMapMaxLod:gt?qt.length-1:null,envMapSize:gt?qt[0].width:null,aoMap:Rt,lightMap:_t,bumpMap:Wt,normalMap:yt,displacementMap:Mt,emissiveMap:ft,normalMapObjectSpace:yt&&v.normalMapType===ff,normalMapTangentSpace:yt&&v.normalMapType===Bc,packedNormalMap:yt&&v.normalMapType===Bc&&tx(v.normalMap.format),metalnessMap:Ft,roughnessMap:Et,anisotropy:It,anisotropyMap:bt,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:Bt,diffuseRoughnessMap:ut,dispersion:Ut,retroreflection:Tt,iridescence:Q,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:St,sheenColorMap:Ct,sheenRoughnessMap:at,specularMap:st,specularColorMap:Nt,specularIntensityMap:F,transmission:mt,transmissionMap:lt,thicknessMap:ot,gradientMap:Dt,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Lt,alphaHash:At,combine:v.combine,mapUv:J&&d(v.map.channel),aoMapUv:Rt&&d(v.aoMap.channel),lightMapUv:_t&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:yt&&d(v.normalMap.channel),displacementMapUv:Mt&&d(v.displacementMap.channel),emissiveMapUv:ft&&d(v.emissiveMap.channel),metalnessMapUv:Ft&&d(v.metalnessMap.channel),roughnessMapUv:Et&&d(v.roughnessMap.channel),anisotropyMapUv:bt&&d(v.anisotropyMap.channel),clearcoatMapUv:w&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(v.sheenRoughnessMap.channel),specularMapUv:st&&d(v.specularMap.channel),specularColorMapUv:Nt&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:lt&&d(v.transmissionMap.channel),thicknessMapUv:ot&&d(v.thicknessMap.channel),alphaMapUv:Pt&&d(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||It),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(J||Pt),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:R,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:J&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pn,flipSided:v.side===Qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)b.push(z),b.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=f[v.type],z;if(b){let N=Qn[b];z=Tf.clone(N.uniforms)}else z=v.uniforms;return z}function A(v,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new j_(n,b,v,s),l.push(z),h.set(b,z)),z}function M(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:T}}function nx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ix(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function c(f,d,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let A=o(f,d,p,_,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function l(f,d,p,_,g,m){let y=o(f,d,p,_,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||ix),i.length>1&&i.sort(d||qf),s.length>1&&s.sort(d||qf)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function sx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Yf,n.set(i,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function rx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ie};break;case"SpotLight":e={position:new q,direction:new q,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ox=0;function lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cx(n){let t=new rx,e=ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new Se,a=new Se;function o(l){let h=0,u=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,y=0,A=0,M=0,C=0,T=0,v=0,b=0,z=0,N=0;l.sort(lx);for(let V=0,j=l.length;V<j;V++){let U=l[V],X=U.color,tt=U.intensity,Z=U.distance,pt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hi?pt=U.shadow.map.texture:pt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=X.r*tt,u+=X.g*tt,f+=X.b*tt;else if(U.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(U.sh.coefficients[W],tt);N++}else if(U.isSunLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ht=U.shadow,nt=e.get(U);nt.shadowIntensity=ht.intensity,nt.shadowBias=ht.bias,nt.shadowNormalBias=ht.normalBias,nt.shadowRadius=ht.radius,nt.shadowMapSize.copy(ht.mapSize).multiply(ht.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=pt;let R=ht.getViewportCount();for(let P=0;P<R;P++)i.sunShadowMatrix[_+P]=ht.getMatrix(P),i.sunShadowCascade[_+P]=ht._cascadeData[P];_+=R,p++}i.sun[d]=W,d++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ht=U.shadow,nt=e.get(U);nt.shadowIntensity=ht.intensity,nt.shadowBias=ht.bias,nt.shadowNormalBias=ht.normalBias,nt.shadowRadius=ht.radius,nt.shadowMapSize=ht.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=pt,i.directionalShadowMatrix[g]=U.shadow.matrix,C++}i.directional[g]=W,g++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(X).multiplyScalar(tt),W.distance=Z,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,i.spot[y]=W;let ht=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,ht.updateMatrices(U),U.castShadow&&z++),i.spotLightMatrix[y]=ht.matrix,U.castShadow){let nt=e.get(U);nt.shadowIntensity=ht.intensity,nt.shadowBias=ht.bias,nt.shadowNormalBias=ht.normalBias,nt.shadowRadius=ht.radius,nt.shadowMapSize=ht.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=pt,v++}y++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(X).multiplyScalar(tt),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),i.rectArea[A]=W,A++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let ht=U.shadow,nt=e.get(U);nt.shadowIntensity=ht.intensity,nt.shadowBias=ht.bias,nt.shadowNormalBias=ht.normalBias,nt.shadowRadius=ht.radius,nt.shadowMapSize=ht.mapSize,nt.shadowCameraNear=ht.camera.near,nt.shadowCameraFar=ht.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=pt,i.pointShadowMatrix[m]=U.shadow.matrix,T++}i.point[m]=W,m++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(tt),W.groundColor.copy(U.groundColor).multiplyScalar(tt),i.hemi[M]=W,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let O=i.hash;(O.sunLength!==d||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==y||O.rectAreaLength!==A||O.hemiLength!==M||O.numSunShadows!==p||O.numDirectionalShadows!==C||O.numPointShadows!==T||O.numSpotShadows!==v||O.numSpotMaps!==b||O.numLightProbes!==N)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,O.sunLength=d,O.directionalLength=g,O.pointLength=m,O.spotLength=y,O.rectAreaLength=A,O.hemiLength=M,O.numSunShadows=p,O.numDirectionalShadows=C,O.numPointShadows=T,O.numSpotShadows=v,O.numSpotMaps=b,O.numLightProbes=N,i.version=ox++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){let M=l[y];if(M.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(M.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Zf(n){let t=new cx(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function hx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zf(n),t.set(s,[o])):r>=a.length?(o=new Zf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,dx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],px=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Kf=new Se,zr=new q,ih=new q;function mx(n,t,e){let i=new ss,s=new he,r=new he,a=new ye,o=new io,c=new so,l={},h=e.maxTextureSize,u={[Vi]:Qe,[Qe]:Vi,[pn]:pn},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(T,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Hu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(as),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let j=m!==this.type;j&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(X=>X.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,X=T.length;U<X;U++){let tt=T[U],Z=tt.shadow;if(Z===void 0){jt("WebGLShadowMap:",tt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=W,Z.map===null||j===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Vs){if(tt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new un(s.x,s.y,{format:Hi,type:Un,minFilter:je,magFilter:je,generateMipmaps:!1}),Z.map.texture.name=tt.name+".shadowMap",Z.map.depthTexture=new pi(s.x,s.y,Fn),Z.map.depthTexture.name=tt.name+".shadowMapDepth",Z.map.depthTexture.format=fi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ue,Z.map.depthTexture.magFilter=Ue}else tt.isPointLight?(Z.map=new Vr(s.x),Z.map.depthTexture=new Ar(s.x,Dn)):(Z.map=new un(s.x,s.y),Z.map.depthTexture=new pi(s.x,s.y,Dn)),Z.map.depthTexture.name=tt.name+".shadowMap",Z.map.depthTexture.format=fi,this.type===Pr?(Z.map.depthTexture.compareFunction=W?Hc:Vc,Z.map.depthTexture.minFilter=je,Z.map.depthTexture.magFilter=je):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ue,Z.map.depthTexture.magFilter=Ue);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ht=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();tt.isPointLight!==!0&&Z.updateMatrices(tt,b);let nt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let R=0;R<ht;R++){let P=Z.getCamera(R);if(tt.isPointLight){let E=Z.camera,L=Z.matrix,D=tt.distance||E.far;D!==E.far&&(E.far=D,E.updateProjectionMatrix()),zr.setFromMatrixPosition(tt.matrixWorld),E.position.copy(zr),ih.copy(E.position),ih.add(dx[R]),E.up.copy(px[R]),E.lookAt(ih),E.updateMatrixWorld(),L.makeTranslation(-zr.x,-zr.y,-zr.z),Kf.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Kf,E.coordinateSystem,E.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,R),n.clear();else{R===0&&(n.setRenderTarget(Z.map),n.clear());let E=Z.getViewport(R);a.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),V.viewport(a)}i=Z.getFrustum(R),M(v,b,P,tt,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Vs&&y(Z,b),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(z,N,O)};function y(T,v){let b=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new un(s.x,s.y,{format:Hi,type:Un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,b,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,b,d,_,null)}function A(T,v,b,z){let N=null,O=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)N=O;else if(N=b.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=N.uuid,j=v.uuid,U=l[V];U===void 0&&(U={},l[V]=U);let X=U[j];X===void 0&&(X=N.clone(),U[j]=X,v.addEventListener("dispose",C)),N=X}if(N.visible=v.visible,N.wireframe=v.wireframe,z===Vs?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:u[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=n.properties.get(N);V.light=b}return N}function M(T,v,b,z,N,O){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Vs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let U=t.update(T),X=T.material;if(Array.isArray(X)){let tt=U.groups;for(let Z=0,pt=tt.length;Z<pt;Z++){let W=tt[Z],ht=X[W.materialIndex];if(ht&&ht.visible){let nt=A(T,ht,z,O);T.onBeforeShadow(n,T,v,b,U,nt,W),n.renderBufferDirect(b,null,U,nt,T,W),T.onAfterShadow(n,T,v,b,U,nt,W)}}}else if(X.visible){let tt=A(T,X,z,O);T.onBeforeShadow(n,T,v,b,U,tt,null),n.renderBufferDirect(b,null,U,tt,T,null),T.onAfterShadow(n,T,v,b,U,tt,null)}}let j=T.children;for(let U=0,X=j.length;U<X;U++)M(j[U],v,b,z,N,O)}function C(T){T.target.removeEventListener("dispose",C);for(let b in l){let z=l[b],N=T.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function gx(n,t){function e(){let F=!1,lt=new ye,ot=null,Dt=new ye(0,0,0,0);return{setMask:function(Pt){ot!==Pt&&!F&&(n.colorMask(Pt,Pt,Pt,Pt),ot=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Lt,At,Xt,wt){wt===!0&&(Pt*=Xt,Lt*=Xt,At*=Xt),lt.set(Pt,Lt,At,Xt),Dt.equals(lt)===!1&&(n.clearColor(Pt,Lt,At,Xt),Dt.copy(lt))},reset:function(){F=!1,ot=null,Dt.set(-1,0,0,0)}}}function i(){let F=!1,lt=!1,ot=null,Dt=null,Pt=null;return{setReversed:function(Lt){if(lt!==Lt){let At=t.get("EXT_clip_control");Lt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),lt=Lt;let Xt=Pt;Pt=null,this.setClear(Xt)}},getReversed:function(){return lt},setTest:function(Lt){Lt?H(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(Lt){ot!==Lt&&!F&&(n.depthMask(Lt),ot=Lt)},setFunc:function(Lt){if(lt&&(Lt=bf[Lt]),Dt!==Lt){switch(Lt){case Fa:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case za:n.depthFunc(n.GEQUAL);break;case Ba:n.depthFunc(n.GREATER);break;case Va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Pt!==Lt&&(Pt=Lt,lt&&(Lt=1-Lt),n.clearDepth(Lt))},reset:function(){F=!1,ot=null,Dt=null,Pt=null,lt=!1}}}function s(){let F=!1,lt=null,ot=null,Dt=null,Pt=null,Lt=null,At=null,Xt=null,wt=null;return{setTest:function(qt){F||(qt?H(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(qt){lt!==qt&&!F&&(n.stencilMask(qt),lt=qt)},setFunc:function(qt,$t,zt){(ot!==qt||Dt!==$t||Pt!==zt)&&(n.stencilFunc(qt,$t,zt),ot=qt,Dt=$t,Pt=zt)},setOp:function(qt,$t,zt){(Lt!==qt||At!==$t||Xt!==zt)&&(n.stencilOp(qt,$t,zt),Lt=qt,At=$t,Xt=zt)},setLocked:function(qt){F=qt},setClear:function(qt){wt!==qt&&(n.clearStencil(qt),wt=qt)},reset:function(){F=!1,lt=null,ot=null,Dt=null,Pt=null,Lt=null,At=null,Xt=null,wt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,A=null,M=null,C=null,T=null,v=null,b=new ie(0,0,0),z=0,N=!1,O=null,V=null,j=null,U=null,X=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=pt>=1):W.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=pt>=2);let ht=null,nt={},R=n.getParameter(n.SCISSOR_BOX),P=n.getParameter(n.VIEWPORT),E=new ye().fromArray(R),L=new ye().fromArray(P);function D(F,lt,ot,Dt){let Pt=new Uint8Array(4),Lt=n.createTexture();n.bindTexture(F,Lt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ot;At++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(lt+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return Lt}let G={};G[n.TEXTURE_2D]=D(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=D(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=D(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=D(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Ds),Wt(!1),yt(_c),H(n.CULL_FACE),Rt(as);function H(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function et(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function ct(F,lt){return f[F]!==lt?(n.bindFramebuffer(F,lt),f[F]=lt,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function J(F,lt){let ot=p,Dt=!1;if(F){ot=d.get(lt),ot===void 0&&(ot=[],d.set(lt,ot));let Pt=F.textures;if(ot.length!==Pt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,At=Pt.length;Lt<At;Lt++)ot[Lt]=n.COLOR_ATTACHMENT0+Lt;ot.length=Pt.length,Dt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(ot)}function $(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let vt={[os]:n.FUNC_ADD,[Wu]:n.FUNC_SUBTRACT,[Xu]:n.FUNC_REVERSE_SUBTRACT};vt[qu]=n.MIN,vt[Yu]=n.MAX;let gt={[Zu]:n.ZERO,[Ku]:n.ONE,[Ju]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[nf]:n.SRC_ALPHA_SATURATE,[tf]:n.DST_COLOR,[ju]:n.DST_ALPHA,[$u]:n.ONE_MINUS_SRC_COLOR,[bc]:n.ONE_MINUS_SRC_ALPHA,[ef]:n.ONE_MINUS_DST_COLOR,[Qu]:n.ONE_MINUS_DST_ALPHA,[sf]:n.CONSTANT_COLOR,[rf]:n.ONE_MINUS_CONSTANT_COLOR,[af]:n.CONSTANT_ALPHA,[of]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(F,lt,ot,Dt,Pt,Lt,At,Xt,wt,qt){if(F===as){g===!0&&(et(n.BLEND),g=!1);return}if(g===!1&&(H(n.BLEND),g=!0),F!==Gu){if(F!==m||qt!==N){if((y!==os||C!==os)&&(n.blendEquation(n.FUNC_ADD),y=os,C=os),qt)switch(F){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}A=null,M=null,T=null,v=null,b.set(0,0,0),z=0,m=F,N=qt}return}Pt=Pt||lt,Lt=Lt||ot,At=At||Dt,(lt!==y||Pt!==C)&&(n.blendEquationSeparate(vt[lt],vt[Pt]),y=lt,C=Pt),(ot!==A||Dt!==M||Lt!==T||At!==v)&&(n.blendFuncSeparate(gt[ot],gt[Dt],gt[Lt],gt[At]),A=ot,M=Dt,T=Lt,v=At),(Xt.equals(b)===!1||wt!==z)&&(n.blendColor(Xt.r,Xt.g,Xt.b,wt),b.copy(Xt),z=wt),m=F,N=!1}function _t(F,lt){F.side===pn?et(n.CULL_FACE):H(n.CULL_FACE);let ot=F.side===Qe;lt&&(ot=!ot),Wt(ot),F.blending===Hs&&F.transparent===!1?Rt(as):Rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Dt=F.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){O!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),O=F)}function yt(F){F!==Bu?(H(n.CULL_FACE),F!==V&&(F===_c?n.cullFace(n.BACK):F===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),V=F}function Mt(F){F!==j&&(Z&&n.lineWidth(F),j=F)}function ft(F,lt,ot){F?(H(n.POLYGON_OFFSET_FILL),(U!==lt||X!==ot)&&(U=lt,X=ot,a.getReversed()&&(lt=-lt,ot=-ot),n.polygonOffset(lt,ot))):et(n.POLYGON_OFFSET_FILL)}function Ft(F){F?H(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Et(F){F===void 0&&(F=n.TEXTURE0+tt-1),ht!==F&&(n.activeTexture(F),ht=F)}function It(F,lt,ot){ot===void 0&&(ht===null?ot=n.TEXTURE0+tt-1:ot=ht);let Dt=nt[ot];Dt===void 0&&(Dt={type:void 0,texture:void 0},nt[ot]=Dt),(Dt.type!==F||Dt.texture!==lt)&&(ht!==ot&&(n.activeTexture(ot),ht=ot),n.bindTexture(F,lt||G[F]),Dt.type=F,Dt.texture=lt)}function I(){let F=nt[ht];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Ut(){try{n.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Tt(){try{n.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Q(){try{n.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function bt(){try{n.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function w(){try{n.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function x(){try{n.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function B(){try{n.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ut(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function rt(F,lt){u[F]!==lt&&(n.pixelStorei(F,lt),u[F]=lt)}function xt(F){E.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),E.copy(F))}function Ct(F){L.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),L.copy(F))}function at(F,lt){let ot=l.get(lt);ot===void 0&&(ot=new WeakMap,l.set(lt,ot));let Dt=ot.get(F);Dt===void 0&&(Dt=n.getUniformBlockIndex(lt,F.name),n.uniformBlockBinding(lt,Dt,Dt),ot.set(F,Dt))}function st(F,lt,ot){let Pt=l.get(lt).get(F);c[Pt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pt,ot),c[Pt]=ot)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ht=null,nt={},f={},c={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,A=null,M=null,C=null,T=null,v=null,b=new ie(0,0,0),z=0,N=!1,O=null,V=null,j=null,U=null,X=null,E.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:et,bindFramebuffer:ct,drawBuffers:J,useProgram:$,setBlending:Rt,setMaterial:_t,setFlipSided:Wt,setCullFace:yt,setLineWidth:Mt,setPolygonOffset:ft,setScissorTest:Ft,activeTexture:Et,bindTexture:It,unbindTexture:I,compressedTexImage2D:Bt,compressedTexImage3D:Ut,texImage2D:x,texImage3D:B,pixelStorei:rt,getParameter:ut,updateUBOMapping:at,uniformBlockBinding:st,texStorage2D:bt,texStorage3D:w,texSubImage2D:Tt,texSubImage3D:Q,compressedTexSubImage2D:St,compressedTexSubImage3D:mt,scissor:xt,viewport:Ct,reset:Nt}}function vx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return g?new OffscreenCanvas(w,x):xr("canvas")}function y(w,x,B){let ut=1,rt=bt(w);if((rt.width>B||rt.height>B)&&(ut=B/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let xt=Math.floor(ut*rt.width),Ct=Math.floor(ut*rt.height);f===void 0&&(f=m(xt,Ct));let at=x?m(xt,Ct):f;return at.width=xt,at.height=Ct,at.getContext("2d").drawImage(w,0,0,xt,Ct),jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+Ct+")."),at}else return"data"in w&&jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function A(w){return w.generateMipmaps}function M(w){n.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,x,B,ut,rt,xt=!1){if(w!==null){if(n[w]!==void 0)return n[w];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Ct;ut&&(Ct=t.get("EXT_texture_norm16"),Ct||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=x;if(x===n.RED&&(B===n.FLOAT&&(at=n.R32F),B===n.HALF_FLOAT&&(at=n.R16F),B===n.UNSIGNED_BYTE&&(at=n.R8),B===n.UNSIGNED_SHORT&&Ct&&(at=Ct.R16_EXT),B===n.SHORT&&Ct&&(at=Ct.R16_SNORM_EXT)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(at=n.R8UI),B===n.UNSIGNED_SHORT&&(at=n.R16UI),B===n.UNSIGNED_INT&&(at=n.R32UI),B===n.BYTE&&(at=n.R8I),B===n.SHORT&&(at=n.R16I),B===n.INT&&(at=n.R32I)),x===n.RG&&(B===n.FLOAT&&(at=n.RG32F),B===n.HALF_FLOAT&&(at=n.RG16F),B===n.UNSIGNED_BYTE&&(at=n.RG8),B===n.UNSIGNED_SHORT&&Ct&&(at=Ct.RG16_EXT),B===n.SHORT&&Ct&&(at=Ct.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(at=n.RG8UI),B===n.UNSIGNED_SHORT&&(at=n.RG16UI),B===n.UNSIGNED_INT&&(at=n.RG32UI),B===n.BYTE&&(at=n.RG8I),B===n.SHORT&&(at=n.RG16I),B===n.INT&&(at=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(at=n.RGB8UI),B===n.UNSIGNED_SHORT&&(at=n.RGB16UI),B===n.UNSIGNED_INT&&(at=n.RGB32UI),B===n.BYTE&&(at=n.RGB8I),B===n.SHORT&&(at=n.RGB16I),B===n.INT&&(at=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),B===n.UNSIGNED_INT&&(at=n.RGBA32UI),B===n.BYTE&&(at=n.RGBA8I),B===n.SHORT&&(at=n.RGBA16I),B===n.INT&&(at=n.RGBA32I)),x===n.RGB&&(B===n.UNSIGNED_SHORT&&Ct&&(at=Ct.RGB16_EXT),B===n.SHORT&&Ct&&(at=Ct.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),x===n.RGBA){let st=xt?vr:oe.getTransfer(rt);B===n.FLOAT&&(at=n.RGBA32F),B===n.HALF_FLOAT&&(at=n.RGBA16F),B===n.UNSIGNED_BYTE&&(at=st===_e?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&Ct&&(at=Ct.RGBA16_EXT),B===n.SHORT&&Ct&&(at=Ct.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(w,x){let B;return w?x===null||x===Dn||x===cs?B=n.DEPTH24_STENCIL8:x===Fn?B=n.DEPTH32F_STENCIL8:x===Ws&&(B=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Dn||x===cs?B=n.DEPTH_COMPONENT24:x===Fn?B=n.DEPTH_COMPONENT32F:x===Ws&&(B=n.DEPTH_COMPONENT16),B}function b(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ue&&w.minFilter!==je?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function z(w){let x=new WeakRef(w);i.get(w).__ref=x,p.add(x),_.register(w,x,x)}function N(w){let x=i.get(w).__ref;x!==void 0&&(p.delete(x),_.unregister(x))}function O(w){j(w.target)}function V(w){U(w.target)}function j(w){w.removeEventListener("dispose",O),N(w),tt(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function U(w){w.removeEventListener("dispose",V),N(w),pt(w)}function X(){for(let w of p){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):j(x))}p.clear(),u.clear()}function tt(w){let x=i.get(w);if(x.__webglInit===void 0)return;let B=w.source,ut=d.get(B);if(ut){let rt=ut[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Z(w),Object.keys(ut).length===0&&d.delete(B)}i.remove(w)}function Z(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let B=w.source,ut=d.get(B);delete ut[x.__cacheKey],a.memory.textures--}function pt(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&j(B),w.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(x.__webglFramebuffer[rt]))for(let xt=0;xt<x.__webglFramebuffer[rt].length;xt++)n.deleteFramebuffer(x.__webglFramebuffer[rt][xt]);else n.deleteFramebuffer(x.__webglFramebuffer[rt]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[rt])}else{if(Array.isArray(x.__webglFramebuffer))for(let rt=0;rt<x.__webglFramebuffer.length;rt++)n.deleteFramebuffer(x.__webglFramebuffer[rt]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let rt=0;rt<x.__webglColorRenderbuffer.length;rt++)x.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[rt]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ut=w.textures;for(let rt=0,xt=ut.length;rt<xt;rt++){let Ct=i.get(ut[rt]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(ut[rt])}i.remove(w)}let W=0;function ht(){W=0}function nt(){return W}function R(w){W=w}function P(){let w=W;return w>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function E(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function L(w,x){let B=i.get(w);if(w.isVideoTexture&&St(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ut=w.image;if(ut===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(B,w,x);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function D(w,x){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){_t(B,w,x);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function G(w,x){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){_t(B,w,x);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function H(w,x){let B=i.get(w);if(w.version>0&&B.__version!==w.version){Wt(B,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let et={[Ha]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},ct={[Ue]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[Mo]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},J={[pf]:n.NEVER,[Gc]:n.ALWAYS,[mf]:n.LESS,[Vc]:n.LEQUAL,[gf]:n.EQUAL,[Hc]:n.GEQUAL,[vf]:n.GREATER,[_f]:n.NOTEQUAL};function $(w,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===je||x.magFilter===Mo||x.magFilter===Ir||x.magFilter===mi||x.minFilter===je||x.minFilter===Mo||x.minFilter===Ir||x.minFilter===mi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,et[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,et[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,et[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ct[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,J[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ue||x.minFilter!==Ir&&x.minFilter!==mi||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function vt(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",O),z(x));let ut=x.source,rt=d.get(ut);rt===void 0&&(rt={},d.set(ut,rt));let xt=E(x);if(xt!==w.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),rt[xt].usedTimes++;let Ct=rt[w.__cacheKey];Ct!==void 0&&(rt[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&Z(x)),w.__cacheKey=xt,w.__webglTexture=rt[xt].texture}return B}function gt(w,x,B){return Math.floor(Math.floor(w/B)/x)}function Rt(w,x,B,ut){let xt=w.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,B,ut,x.data);else{xt.sort((F,lt)=>F.start-lt.start);let Ct=0;for(let F=1;F<xt.length;F++){let lt=xt[Ct],ot=xt[F],Dt=lt.start+lt.count,Pt=gt(ot.start,x.width,4),Lt=gt(lt.start,x.width,4);ot.start<=Dt+1&&Pt===Lt&&gt(ot.start+ot.count-1,x.width,4)===Pt?lt.count=Math.max(lt.count,ot.start+ot.count-lt.start):(++Ct,xt[Ct]=ot)}xt.length=Ct+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let F=0,lt=xt.length;F<lt;F++){let ot=xt[F],Dt=Math.floor(ot.start/4),Pt=Math.ceil(ot.count/4),Lt=Dt%x.width,At=Math.floor(Dt/x.width),Xt=Pt,wt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At),e.texSubImage2D(n.TEXTURE_2D,0,Lt,At,Xt,wt,B,ut,x.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function _t(w,x,B){let ut=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ut=n.TEXTURE_3D);let rt=vt(w,x),xt=x.source;e.bindTexture(ut,w.__webglTexture,n.TEXTURE0+B);let Ct=i.get(xt);if(xt.version!==Ct.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let wt=oe.getPrimaries(oe.workingColorSpace),qt=x.colorSpace===vi?null:oe.getPrimaries(x.colorSpace),$t=x.colorSpace===vi||wt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let st=y(x.image,!1,s.maxTextureSize);st=mt(x,st);let Nt=r.convert(x.format,x.colorSpace),F=r.convert(x.type),lt=T(x.internalFormat,Nt,F,x.normalized,x.colorSpace,x.isVideoTexture);$(ut,x);let ot,Dt=x.mipmaps,Pt=x.isVideoTexture!==!0,Lt=Ct.__version===void 0||rt===!0,At=xt.dataReady,Xt=b(x,st);if(x.isDepthTexture)lt=v(x.format===gi,x.type),Lt&&(Pt?e.texStorage2D(n.TEXTURE_2D,1,lt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,lt,st.width,st.height,0,Nt,F,null));else if(x.isDataTexture)if(Dt.length>0){Pt&&Lt&&e.texStorage2D(n.TEXTURE_2D,Xt,lt,Dt[0].width,Dt[0].height);for(let wt=0,qt=Dt.length;wt<qt;wt++)ot=Dt[wt],Pt?At&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ot.width,ot.height,Nt,F,ot.data):e.texImage2D(n.TEXTURE_2D,wt,lt,ot.width,ot.height,0,Nt,F,ot.data);x.generateMipmaps=!1}else Pt?(Lt&&e.texStorage2D(n.TEXTURE_2D,Xt,lt,st.width,st.height),At&&Rt(x,st,Nt,F)):e.texImage2D(n.TEXTURE_2D,0,lt,st.width,st.height,0,Nt,F,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,lt,Dt[0].width,Dt[0].height,st.depth);for(let wt=0,qt=Dt.length;wt<qt;wt++)if(ot=Dt[wt],x.format!==On)if(Nt!==null)if(Pt){if(At)if(x.layerUpdates.size>0){let $t=Jc(ot.width,ot.height,x.format,x.type);for(let zt of x.layerUpdates){let fe=ot.data.subarray(zt*$t/ot.data.BYTES_PER_ELEMENT,(zt+1)*$t/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,zt,ot.width,ot.height,1,Nt,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ot.width,ot.height,st.depth,Nt,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,lt,ot.width,ot.height,st.depth,0,ot.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ot.width,ot.height,st.depth,Nt,F,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,lt,ot.width,ot.height,st.depth,0,Nt,F,ot.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Pt&&Lt&&e.texStorage2D(n.TEXTURE_2D,Xt,lt,Dt[0].width,Dt[0].height);for(let wt=0,qt=Dt.length;wt<qt;wt++)ot=Dt[wt],x.format!==On?Nt!==null?Pt?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,ot.width,ot.height,Nt,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,lt,ot.width,ot.height,0,ot.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?At&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ot.width,ot.height,Nt,F,ot.data):e.texImage2D(n.TEXTURE_2D,wt,lt,ot.width,ot.height,0,Nt,F,ot.data)}else if(x.isDataArrayTexture)if(Pt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,lt,st.width,st.height,st.depth),At)if(x.layerUpdates.size>0){let wt=Jc(st.width,st.height,x.format,x.type);for(let qt of x.layerUpdates){let $t=st.data.subarray(qt*wt/st.data.BYTES_PER_ELEMENT,(qt+1)*wt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,st.width,st.height,1,Nt,F,$t)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Nt,F,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,st.width,st.height,st.depth,0,Nt,F,st.data);else if(x.isData3DTexture)Pt?(Lt&&e.texStorage3D(n.TEXTURE_3D,Xt,lt,st.width,st.height,st.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Nt,F,st.data)):e.texImage3D(n.TEXTURE_3D,0,lt,st.width,st.height,st.depth,0,Nt,F,st.data);else if(x.isFramebufferTexture){if(Lt)if(Pt)e.texStorage2D(n.TEXTURE_2D,Xt,lt,st.width,st.height);else{let wt=st.width,qt=st.height;for(let $t=0;$t<Xt;$t++)e.texImage2D(n.TEXTURE_2D,$t,lt,wt,qt,0,Nt,F,null),wt>>=1,qt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let wt=n.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),st.parentNode!==wt){wt.appendChild(st),u.add(x),wt.onpaint=qt=>{let $t=qt.changedElements;for(let zt of u)$t.includes(zt.image)&&(zt.needsUpdate=!0)},wt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let $t=n.RGBA,zt=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,zt,fe,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Pt&&Lt){let wt=bt(Dt[0]);e.texStorage2D(n.TEXTURE_2D,Xt,lt,wt.width,wt.height)}for(let wt=0,qt=Dt.length;wt<qt;wt++)ot=Dt[wt],Pt?At&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Nt,F,ot):e.texImage2D(n.TEXTURE_2D,wt,lt,Nt,F,ot);x.generateMipmaps=!1}else if(Pt){if(Lt){let wt=bt(st);e.texStorage2D(n.TEXTURE_2D,Xt,lt,wt.width,wt.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,F,st)}else e.texImage2D(n.TEXTURE_2D,0,lt,Nt,F,st);A(x)&&x.mipmapsAutoUpdate===!0&&M(ut),Ct.__version=xt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Wt(w,x,B){if(x.image.length!==6)return;let ut=vt(w,x),rt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+B);let xt=i.get(rt);if(rt.version!==xt.__version||ut===!0){e.activeTexture(n.TEXTURE0+B);let Ct=oe.getPrimaries(oe.workingColorSpace),at=x.colorSpace===vi?null:oe.getPrimaries(x.colorSpace),st=x.colorSpace===vi||Ct===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Nt=x.isCompressedTexture||x.image[0].isCompressedTexture,F=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let zt=0;zt<6;zt++)!Nt&&!F?lt[zt]=y(x.image[zt],!0,s.maxCubemapSize):lt[zt]=F?x.image[zt].image:x.image[zt],lt[zt]=mt(x,lt[zt]);let ot=lt[0],Dt=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),Lt=T(x.internalFormat,Dt,Pt,x.normalized,x.colorSpace),At=x.isVideoTexture!==!0,Xt=xt.__version===void 0||ut===!0,wt=rt.dataReady,qt=b(x,ot);$(n.TEXTURE_CUBE_MAP,x);let $t;if(x.isDepthTexture){if(Lt=v(x.format===gi,x.type),Xt)if(At)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,ot.width,ot.height,0,Dt,Pt,null)}else if(Nt){At&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Lt,ot.width,ot.height);for(let zt=0;zt<6;zt++){$t=lt[zt].mipmaps;for(let fe=0;fe<$t.length;fe++){let Ee=$t[fe];x.format!==On?Dt!==null?At?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe,0,0,Ee.width,Ee.height,Dt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe,Lt,Ee.width,Ee.height,0,Ee.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe,0,0,Ee.width,Ee.height,Dt,Pt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe,Lt,Ee.width,Ee.height,0,Dt,Pt,Ee.data)}}}else{if($t=x.mipmaps,At&&Xt){$t.length>0&&qt++;let zt=bt(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Lt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(F){At?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,lt[zt].width,lt[zt].height,Dt,Pt,lt[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,lt[zt].width,lt[zt].height,0,Dt,Pt,lt[zt].data);for(let fe=0;fe<$t.length;fe++){let nn=$t[fe].image[zt].image;At?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe+1,0,0,nn.width,nn.height,Dt,Pt,nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe+1,Lt,nn.width,nn.height,0,Dt,Pt,nn.data)}}else{At?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Dt,Pt,lt[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,Dt,Pt,lt[zt]);for(let fe=0;fe<$t.length;fe++){let Ee=$t[fe];At?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe+1,0,0,Dt,Pt,Ee.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,fe+1,Lt,Dt,Pt,Ee.image[zt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function yt(w,x,B,ut,rt,xt){let Ct=r.convert(B.format,B.colorSpace),at=r.convert(B.type),st=T(B.internalFormat,Ct,at,B.normalized,B.colorSpace),Nt=i.get(x),F=i.get(B);if(F.__renderTarget=x,!Nt.__hasExternalTextures){let lt=Math.max(1,x.width>>xt),ot=Math.max(1,x.height>>xt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,st,lt,ot,x.depth,0,Ct,at,null):e.texImage2D(rt,xt,st,lt,ot,0,Ct,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),Q(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,rt,F.__webglTexture,0,Tt(x)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,rt,F.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(w,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let ut=x.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,xt=v(x.stencilBuffer,rt),Ct=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Q(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(x),xt,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(x),xt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,xt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,w)}else{let ut=x.textures;for(let rt=0;rt<ut.length;rt++){let xt=ut[rt],Ct=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),st=T(xt.internalFormat,Ct,at,xt.normalized,xt.colorSpace);Q(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(x),st,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(x),st,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,st,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(w,x,B){let ut=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(x.depthTexture);rt.__renderTarget=x;let xt=ut?x.depthTexture.image[0]:x.depthTexture.image;(!rt.__webglTexture||xt.width!==x.width||xt.height!==x.height)&&(xt.width=x.width,xt.height=x.height,x.depthTexture.needsUpdate=!0),ut?H(x.depthTexture,0):L(x.depthTexture,0);let Ct=rt.__webglTexture,at=Tt(x),st=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,Nt=x.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)Q(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,st,Ct,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,st,Ct,0);else if(x.depthTexture.format===gi)Q(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,st,Ct,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,st,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(w){let x=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ut=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ut){let rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=ut}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let ut=0;ut<6;ut++)ft(x.__webglFramebuffer[ut],w,ut);else w.texture.mipmaps.length>0?ft(x.__webglFramebuffer[0],w,0):ft(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ut]),x.__webglDepthbuffer[ut]===void 0)x.__webglDepthbuffer[ut]=n.createRenderbuffer(),Mt(x.__webglDepthbuffer[ut],w,!1);else{let rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=x.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Mt(x.__webglDepthbuffer,w,!1);else{let rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(w,x,B){let ut=i.get(w);x!==void 0&&yt(ut.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ft(w)}function It(w){let x=w.texture,B=i.get(w),ut=i.get(x);w.addEventListener("dispose",V),z(w);let rt=w.textures,xt=w.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=x.version,a.memory.textures++),xt){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(x.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let st=0;st<x.mipmaps.length;st++)B.__webglFramebuffer[at][st]=n.createFramebuffer()}else B.__webglFramebuffer[at]=n.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<x.mipmaps.length;at++)B.__webglFramebuffer[at]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let at=0,st=rt.length;at<st;at++){let Nt=i.get(rt[at]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Q(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<rt.length;at++){let st=rt[at];B.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[at]);let Nt=r.convert(st.format,st.colorSpace),F=r.convert(st.type),lt=T(st.internalFormat,Nt,F,st.normalized,st.colorSpace,w.isXRRenderTarget===!0),ot=Tt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,B.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),$(n.TEXTURE_CUBE_MAP,x);for(let at=0;at<6;at++)if(x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)yt(B.__webglFramebuffer[at][st],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,st);else yt(B.__webglFramebuffer[at],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);A(x)?M(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let at=0,st=rt.length;at<st;at++){let Nt=rt[at],F=i.get(Nt),lt=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,F.__webglTexture),$(lt,Nt),yt(B.__webglFramebuffer,w,Nt,n.COLOR_ATTACHMENT0+at,lt,0),A(Nt)&&M(lt)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(at=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,ut.__webglTexture),$(at,x),x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)yt(B.__webglFramebuffer[st],w,x,n.COLOR_ATTACHMENT0,at,st);else yt(B.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,at,0);A(x)?M(at):x.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Ft(w)}function I(w){let x=w.textures;for(let B=0,ut=x.length;B<ut;B++){let rt=x[B];if(A(rt)&&rt.mipmapsAutoUpdate===!0){let xt=C(w),Ct=i.get(rt).__webglTexture;e.bindTexture(xt,Ct),M(xt),e.unbindTexture()}}}let Bt=[];function Ut(w){if(w.samples>0){if(Q(w)===!1){let x=w.textures,B=w.width,ut=w.height,rt=n.COLOR_BUFFER_BIT,xt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(w),at=x.length>1;if(at)for(let Nt=0;Nt<x.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Nt=0;Nt<x.length;Nt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Nt]);let F=i.get(x[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,B,ut,0,0,B,ut,rt,n.NEAREST),c===!0&&(Bt.length=0,Bt.push(n.COLOR_ATTACHMENT0+Nt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Bt.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let Nt=0;Nt<x.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Nt]);let F=i.get(x[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Tt(w){return Math.min(s.maxSamples,w.samples)}function Q(w){let x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function mt(w,x){let B=w.colorSpace,ut=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==gr&&B!==vi&&(oe.getTransfer(B)===_e?(ut!==On||rt!==mn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",B)),x}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=ht,this.getTextureUnits=nt,this.setTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=Et,this.setupRenderTarget=It,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Q,this.dispose=X}function _x(n,t){function e(i,s=vi){let r,a=oe.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===bo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Dc)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===So)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Oc)return n.ALPHA;if(i===kc)return n.RGB;if(i===On)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===zc)return n.RED;if(i===Ao)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===To)return n.RG_INTEGER;if(i===Eo)return n.RGBA_INTEGER;if(i===Lr||i===Nr||i===Dr||i===Fr)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Co||i===Ro||i===Po||i===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===No||i===Do||i===Fo||i===Uo||i===Ur||i===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lo||i===No)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Do)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return r.COMPRESSED_R11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ur)return r.COMPRESSED_RG11_EAC;if(i===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===zo||i===Bo||i===Vo||i===Ho||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ho)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jo||i===Qo||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jo)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===nl||i===Or||i===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:xx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new Er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Kn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new hh,m={},y=e.getContextAttributes(),A=null,M=null,C=[],T=[],v=new he,b=null,z=null,N=new ke;N.viewport=new ye;let O=new ke;O.viewport=new ye;let V=[N,O],j=new vo,U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let L=C[E];return L===void 0&&(L=new Os,C[E]=L),L.getTargetRaySpace()},this.getControllerGrip=function(E){let L=C[E];return L===void 0&&(L=new Os,C[E]=L),L.getGripSpace()},this.getHand=function(E){let L=C[E];return L===void 0&&(L=new Os,C[E]=L),L.getHandSpace()};function tt(E){let L=T.indexOf(E.inputSource);if(L===-1)return;let D=C[L];D!==void 0&&(D.update(E.inputSource,E.frame,l||a),D.dispatchEvent({type:E.type,data:E.inputSource}))}function Z(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",pt);for(let E=0;E<C.length;E++){let L=T[E];L!==null&&(T[E]=null,C[E].disconnect(L))}U=null,X=null,g.reset();for(let E in m)delete m[E];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,M=null,P.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),z!==null){let E=z.camera;E.fov=z.fov,E.zoom=z.zoom,E.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",pt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,G=null,H=null;y.depth&&(H=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=y.stencil?gi:fi,G=y.stencil?cs:Dn);let et={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new un(f.textureWidth,f.textureHeight,{format:On,type:mn,depthTexture:new pi(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let D={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new un(d.framebufferWidth,d.framebufferHeight,{format:On,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),P.setContext(s),P.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(E){for(let L=0;L<E.removed.length;L++){let D=E.removed[L],G=T.indexOf(D);G>=0&&(T[G]=null,C[G].disconnect(D))}for(let L=0;L<E.added.length;L++){let D=E.added[L],G=T.indexOf(D);if(G===-1){for(let et=0;et<C.length;et++)if(et>=T.length){T.push(D),G=et;break}else if(T[et]===null){T[et]=D,G=et;break}if(G===-1)break}let H=C[G];H&&H.connect(D)}}function W(E,L){L===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(L.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let L=E.near,D=E.far;g.texture!==null&&(g.depthNear>0&&(L=g.depthNear),g.depthFar>0&&(D=g.depthFar)),j.near=O.near=N.near=L,j.far=O.far=N.far=D,(U!==j.near||X!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),U=j.near,X=j.far),j.layers.mask=E.layers.mask|6,N.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let G=E.parent,H=j.cameras;W(j,G);for(let et=0;et<H.length;et++)W(H[et],G);j.projectionMatrix.copy(N.projectionMatrix),j.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&E.isPerspectiveCamera&&(z={camera:E,fov:E.fov,zoom:E.zoom}),ht(E,j,G)};function ht(E,L,D){D===null?E.matrix.copy(L.matrixWorld):(E.matrix.copy(D.matrixWorld),E.matrix.invert(),E.matrix.multiply(L.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(L.projectionMatrix),E.projectionMatrixInverse.copy(L.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Xa*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(E){c=E,f!==null&&(f.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(E){return m[E]};let nt=null;function R(E,L){if(h=L.getViewerPose(l||a),p=L,h!==null){let D=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let G=!1;D.length!==j.cameras.length&&(j.cameras.length=0,G=!0);for(let J=0;J<D.length;J++){let $=D[J],vt=null;if(d!==null)vt=d.getViewport($);else{let Rt=u.getViewSubImage(f,$);vt=Rt.viewport,J===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let gt=V[J];gt===void 0&&(gt=new ke,gt.layers.enable(J),gt.viewport=new ye,V[J]=gt),gt.matrix.fromArray($.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray($.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(vt.x,vt.y,vt.width,vt.height),J===0&&(j.matrix.copy(gt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),G===!0&&j.cameras.push(gt)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let J=u.getDepthInformation(D[0]);J&&J.isValid&&J.texture&&g.init(J,s.renderState)}if(H&&H.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let J=0;J<D.length;J++){let $=D[J].camera;if($){let vt=m[$];vt||(vt=new Tr,m[$]=vt);let gt=u.getCameraImage($);vt.sourceTexture=gt}}}}for(let D=0;D<C.length;D++){let G=T[D],H=C[D];G!==null&&H!==void 0&&H.update(G,L,l||a)}nt&&nt(E,L),L.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:L}),p=null}let P=new Jf;P.setAnimationLoop(R),this.setAnimationLoop=function(E){nt=E},this.dispose=function(){}}},Mx=new Se,ad=new te;ad.set(-1,0,0,0,1,0,0,0,1);function Sx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,A):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),A=y.envMap,M=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ad),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,t,e,i){let s={},r={};function a(y,A){let M=A.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,A){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let C=A.program;i.updateUBOMapping(y,C);let T=t.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let A=n.createBuffer(),M=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(y){let A=s[y.id],M=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,v=M.length;T<v;T++){let b=M[T];if(Array.isArray(b))for(let z=0,N=b.length;z<N;z++)h(b[z],T,z,C);else h(b,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,A,M,C){if(f(y,A,M,C)===!0){let T=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let z=0;z<v.length;z++){let N=v[z],O=_(N,!0);u(N,y.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function f(y,A,M,C){let T=y.value,v=A+"_"+M;if(Array.isArray(T)){C[v]===void 0&&(C[v]=[]);let b=C[v],z=!1;for(let N=0;N<T.length;N++)d(T[N],b,N)===!0&&(z=!0);return z}return d(T,C,v)}function d(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let C=A[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let A=y.uniforms,M=0,C=16;for(let v=0,b=A.length;v<b;v++){let z=Array.isArray(A[v])?A[v]:[A[v]];for(let N=0,O=z.length;N<O;N++){let V=z[N],j=Array.isArray(V.value)?V.value:[V.value],U=Array.isArray(A[v])||Array.isArray(V.value),X=M;for(let Z=0,pt=j.length;Z<pt;Z++){let W=j[Z],ht=_(W,U),nt=M%C,R=nt%ht.boundary,P=nt+R;M+=R,P!==0&&C-P<ht.storage&&(M+=C-P),Z===0&&(X=M),M+=ht.storage}let tt=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new tt((M-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let T=M%C;return T>0&&(M+=C-T),y.__size=M,y.__cache={},this}function _(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let A=y.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Ax(){return jn===null&&(jn=new Ja(wx,16,16,Hi,Un),jn.name="DFG_LUT",jn.minFilter=je,jn.magFilter=je,jn.wrapS=Zn,jn.wrapT=Zn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Hr=class{constructor(t={}){let{canvas:e=yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Eo,To,Ao]),m=new Set([mn,Dn,Ws,cs,bo,wo]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,T=null,v=[],b=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,O=!1,V=null,j=null,U=null,X=null;this._outputColorSpace=Xe;let tt=0,Z=0,pt=null,W=-1,ht=null,nt=new ye,R=new ye,P=null,E=new ie(0),L=0,D=e.width,G=e.height,H=1,et=null,ct=null,J=new ye(0,0,D,G),$=new ye(0,0,D,G),vt=!1,gt=new ss,Rt=new $a,_t=!1,Wt=!1,yt=new Se,Mt=new q,ft=new ye,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function It(){return pt===null?H:1}let I=i;function Bt(S,k){return e.getContext(S,k)}let Ut,Tt,Q,St,mt,bt,w,x,B,ut,rt,xt,Ct,at,st,Nt,F,lt,ot,Dt,Pt,Lt,At;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",zt,!1),I===null){let k="webgl2";if(I=Bt(k,S),I===null)throw Bt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(S){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Qt("WebGLRenderer: "+S.message),S}function Xt(){Ut=new Uv(I),Ut.init(),Pt=new _x(I,Ut),Tt=new Av(I,Ut,t,Pt),Q=new gx(I,Ut),Tt.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),j=I.createFramebuffer(),U=I.createFramebuffer(),X=I.createFramebuffer(),St=new zv(I),mt=new nx,bt=new vx(I,Ut,Q,mt,Tt,Pt,St),w=new Fv(N),x=new Vm(I),Lt=new bv(I,x),B=new Ov(I,x,St,Lt),ut=new Vv(I,B,x,Lt,St),lt=new Bv(I,Tt,bt),st=new Tv(mt),rt=new ex(N,w,Ut,Tt,Lt,st),xt=new Sx(N,mt),Ct=new sx,at=new hx(Ut),F=new Sv(N,w,Q,ut,p,c),Nt=new mx(N,ut,Tt),At=new bx(I,St,Tt,Q),ot=new wv(I,Ut,St),Dt=new kv(I,Ut,St),St.programs=rt.programs,N.capabilities=Tt,N.extensions=Ut,N.properties=mt,N.renderLists=Ct,N.shadowMap=Nt,N.state=Q,N.info=St}_!==mn&&(z=new Gv(_,e.width,e.height,o,s,r));let wt=new uh(N,I);this.xr=wt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Ut.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ut.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(D,G,!1))},this.getSize=function(S){return S.set(D,G)},this.setSize=function(S,k,it=!0){if(wt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,G=k,e.width=Math.floor(S*H),e.height=Math.floor(k*H),it===!0&&(e.style.width=S+"px",e.style.height=k+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(D*H,G*H).floor()},this.setDrawingBufferSize=function(S,k,it){D=S,G=k,H=it,e.width=Math.floor(S*it),e.height=Math.floor(k*it),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(_===mn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,k,it,Y){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,k,it,Y),Q.viewport(nt.copy(J).multiplyScalar(It()).round())},this.getScissor=function(S){return S.copy($)},this.setScissor=function(S,k,it,Y){S.isVector4?$.set(S.x,S.y,S.z,S.w):$.set(S,k,it,Y),Q.scissor(R.copy($).multiplyScalar(It()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(S){Q.setScissorTest(vt=S)},this.setOpaqueSort=function(S){et=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,it=!0){let Y=0;if(S){let K=!1;if(pt!==null){let kt=pt.texture.format;K=g.has(kt)}if(K){let kt=pt.texture.type,Yt=m.has(kt),Ot=F.getClearColor(),Ht=F.getClearAlpha(),Jt=Ot.r,ee=Ot.g,re=Ot.b;Yt?(y[0]=Jt,y[1]=ee,y[2]=re,y[3]=Ht,I.clearBufferuiv(I.COLOR,0,y)):(A[0]=Jt,A[1]=ee,A[2]=re,A[3]=Ht,I.clearBufferiv(I.COLOR,0,A))}else Y|=I.COLOR_BUFFER_BIT}k&&(Y|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),V=S},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),F.dispose(),Ct.dispose(),at.dispose(),bt.dispose(),mt.dispose(),w.dispose(),ut.dispose(),B.dispose(),Lt.dispose(),At.dispose(),rt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Wn),wt.removeEventListener("sessionend",Xn),Ke.stop()};function qt(S){S.preventDefault(),Xc("WebGLRenderer: Context Lost."),O=!0}function $t(){Xc("WebGLRenderer: Context Restored."),O=!1;let S=St.autoReset,k=Nt.enabled,it=Nt.autoUpdate,Y=Nt.needsUpdate,K=Nt.type;Xt(),St.autoReset=S,Nt.enabled=k,Nt.autoUpdate=it,Nt.needsUpdate=Y,Nt.type=K}function zt(S){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function fe(S){let k=S.target;k.removeEventListener("dispose",fe),Ee(k)}function Ee(S){nn(S),mt.remove(S)}function nn(S){let k=mt.get(S).programs;k!==void 0&&(k.forEach(function(it){rt.releaseProgram(it)}),S.isShaderMaterial&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,it,Y,K,kt){k===null&&(k=Ft);let Yt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ot=tm(S,k,it,Y,K);Q.setMaterial(Y,Yt);let Ht=it.index,Jt=1;if(Y.wireframe===!0){if(Ht=B.getWireframeAttribute(it),Ht===void 0)return;Jt=2}let ee=it.drawRange,re=it.attributes.position,Zt=ee.start*Jt,ae=(ee.start+ee.count)*Jt;kt!==null&&(Zt=Math.max(Zt,kt.start*Jt),ae=Math.min(ae,(kt.start+kt.count)*Jt)),Ht!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,Ht.count)):re!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,re.count));let Pe=ae-Zt;if(Pe<0||Pe===1/0)return;Lt.setup(K,Y,Ot,it,Ht);let we,Me=ot;if(Ht!==null&&(we=x.get(Ht),Me=Dt,Me.setIndex(we)),K.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*It()),Me.setMode(I.LINES)):Me.setMode(I.TRIANGLES);else if(K.isLine){let Ve=Y.linewidth;Ve===void 0&&(Ve=1),Q.setLineWidth(Ve*It()),K.isLineSegments?Me.setMode(I.LINES):K.isLineLoop?Me.setMode(I.LINE_LOOP):Me.setMode(I.LINE_STRIP)}else K.isPoints?Me.setMode(I.POINTS):K.isSprite&&Me.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ve=K._multiDrawStarts,Kt=K._multiDrawCounts,Je=K._multiDrawCount,me=Ht?x.get(Ht).bytesPerElement:1,$i=mt.get(Y).currentProgram.getUniforms();for(let He=0;He<Je;He++)$i.setValue(I,"_gl_DrawID",He),Me.render(Ve[He]/me,Kt[He])}else if(K.isInstancedMesh)Me.renderInstances(Zt,Pe,K.count);else if(it.isInstancedBufferGeometry){let Ve=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Kt=Math.min(it.instanceCount,Ve);Me.renderInstances(Zt,Pe,Kt)}else Me.render(Zt,Pe)};function Ai(S,k,it,Y){V!==null&&S.isNodeMaterial&&V.setObject(Y,S),_t===!0&&st.setState(S,it,!1),S.transparent===!0&&S.side===pn&&S.forceSinglePass===!1?(S.side=Qe,S.needsUpdate=!0,qn(S,k,Y),S.side=Vi,S.needsUpdate=!0,qn(S,k,Y),S.side=pn):qn(S,k,Y)}this.compile=function(S,k,it=null){it===null&&(it=S),V!==null&&V.renderStart(S,k,it),T=at.get(it),T.init(k),b.push(T),it.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),S!==it&&S.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Wt=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Wt),_t===!0&&st.setGlobalState(this.clippingPlanes,k),V!==null&&Nt.render(T.state.shadowsArray,it,k);let Y=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let kt=K.material;if(kt)if(Array.isArray(kt))for(let Yt=0;Yt<kt.length;Yt++){let Ot=kt[Yt];Ai(Ot,it,k,K),Y.add(Ot)}else Ai(kt,it,k,K),Y.add(kt)}),T=b.pop(),V!==null&&V.renderEnd(),Y},this.compileAsync=function(S,k,it=null){let Y=this.compile(S,k,it);return new Promise(K=>{function kt(){if(Y.forEach(function(Yt){let Ht=mt.get(Yt).currentProgram;(Ht===void 0||Ht.isReady())&&Y.delete(Yt)}),Y.size===0){K(S);return}setTimeout(kt,10)}Ut.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ii=null;function Ti(S){ii&&ii(S)}function Wn(){Ke.stop()}function Xn(){Ke.start()}let Ke=new Jf;Ke.setAnimationLoop(Ti),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(S){ii=S,wt.setAnimationLoop(S),S===null?Ke.stop():Ke.start()},wt.addEventListener("sessionstart",Wn),wt.addEventListener("sessionend",Xn),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(S,k);let it=wt.enabled===!0&&wt.isPresenting===!0,Y=z!==null&&(pt===null||it)&&z.begin(N,pt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(k),k=wt.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,k,pt),T=at.get(S,b.length),T.init(k),T.state.textureUnits=bt.getTextureUnits(),b.push(T),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Rt.setFromArrayCamera(k):gt.setFromProjectionMatrix(yt,Sn,k.reversedDepth),Wt=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Wt),C=Ct.get(S,v.length),C.init(),v.push(C),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Yt=N.xr.getDepthSensingMesh();Yt!==null&&si(Yt,k,-1/0,N.sortObjects)}si(S,k,0,N.sortObjects),C.finish(),V!==null&&V.updateLights(T.state.lightsArray),N.sortObjects===!0&&C.sort(et,ct),Et=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Et&&F.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),_t===!0&&st.beginShadows();let K=T.state.shadowsArray;if(Nt.render(K,S,k),_t===!0&&st.endShadows(),(Y&&z.hasRenderPass())===!1){let Yt=C.opaque,Ot=C.transmissive;if(T.setupLights(),k.isArrayCamera){let Ht=k.cameras;if(Ot.length>0)for(let Jt=0,ee=Ht.length;Jt<ee;Jt++){let re=Ht[Jt];En(Yt,Ot,S,re)}Et&&F.render(S);for(let Jt=0,ee=Ht.length;Jt<ee;Jt++){let re=Ht[Jt];xs(C,S,re,re.viewport)}}else Ot.length>0&&En(Yt,Ot,S,k),Et&&F.render(S),xs(C,S,k)}pt!==null&&Z===0&&(bt.updateMultisampleRenderTarget(pt),bt.updateRenderTargetMipmap(pt)),Y&&z.end(N),S.isScene===!0&&S.onAfterRender(N,S,k),Lt.resetDefaultState(),W=-1,ht=null,b.pop(),b.length>0?(T=b[b.length-1],bt.setTextureUnits(T.state.textureUnits),_t===!0&&st.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,V!==null&&V.renderEnd()};function si(S,k,it,Y){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)it=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Yt=k.isArrayCamera?Rt:gt;if(!S.frustumCulled||S.intersectsFrustum(Yt)){Y&&ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let Ot=ut.update(S),Ht=S.material;Ht.visible&&C.push(S,Ot,Ht,it,ft.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Yt=k.isArrayCamera?Rt:gt;if(!S.frustumCulled||S.intersectsFrustum(Yt)){let Ot=ut.update(S),Ht=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ft.copy(S.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),ft.copy(Ot.boundingSphere.center)),ft.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(Ht)){let Jt=Ot.groups;for(let ee=0,re=Jt.length;ee<re;ee++){let Zt=Jt[ee],ae=Ht[Zt.materialIndex];ae&&ae.visible&&C.push(S,Ot,ae,it,ft.z,Zt,k)}}else Ht.visible&&C.push(S,Ot,Ht,it,ft.z,null,k)}}}let kt=S.children;for(let Yt=0,Ot=kt.length;Yt<Ot;Yt++)si(kt[Yt],k,it,Y)}function xs(S,k,it,Y){let{opaque:K,transmissive:kt,transparent:Yt}=S;T.setupLightsView(it),_t===!0&&st.setGlobalState(N.clippingPlanes,it),Y&&Q.viewport(nt.copy(Y)),K.length>0&&sn(K,k,it),kt.length>0&&sn(kt,k,it),Yt.length>0&&sn(Yt,k,it),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function En(S,k,it,Y){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Zt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new un(1,1,{generateMipmaps:!0,type:Zt?Un:mn,minFilter:mi,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let kt=T.state.transmissionRenderTarget[Y.id],Yt=Y.viewport||nt;kt.setSize(Yt.z*N.transmissionResolutionScale,Yt.w*N.transmissionResolutionScale);let Ot=N.getRenderTarget(),Ht=N.getActiveCubeFace(),Jt=N.getActiveMipmapLevel();N.setRenderTarget(kt),N.getClearColor(E),L=N.getClearAlpha(),L<1&&N.setClearColor(16777215,.5),N.clear(),Et&&F.render(it);let ee=N.toneMapping;N.toneMapping=$n;let re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),_t===!0&&st.setGlobalState(N.clippingPlanes,Y),sn(S,it,Y),bt.updateMultisampleRenderTarget(kt),bt.updateRenderTargetMipmap(kt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ae=0,Pe=k.length;ae<Pe;ae++){let we=k[ae],{object:Me,geometry:Ve,material:Kt,group:Je}=we;if(Kt.side===pn&&Me.layers.test(Y.layers)){let me=Kt.side;Kt.side=Qe,Kt.needsUpdate=!0,Ki(Me,it,Y,Ve,Kt,Je),Kt.side=me,Kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(bt.updateMultisampleRenderTarget(kt),bt.updateRenderTargetMipmap(kt))}N.setRenderTarget(Ot,Ht,Jt),N.setClearColor(E,L),re!==void 0&&(Y.viewport=re),N.toneMapping=ee}function sn(S,k,it){let Y=k.isScene===!0?k.overrideMaterial:null;for(let K=0,kt=S.length;K<kt;K++){let Yt=S[K],{object:Ot,geometry:Ht,group:Jt}=Yt,ee=Yt.material;ee.allowOverride===!0&&Y!==null&&(ee=Y),Ot.layers.test(it.layers)&&Ki(Ot,k,it,Ht,ee,Jt)}}function Ki(S,k,it,Y,K,kt){V!==null&&K.isNodeMaterial&&V.setObject(S,K),S.onBeforeRender(N,k,it,Y,K,kt),S.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(N,k,it,Y,S,kt),K.transparent===!0&&K.side===pn&&K.forceSinglePass===!1?(K.side=Qe,K.needsUpdate=!0,N.renderBufferDirect(it,k,Y,K,S,kt),K.side=Vi,K.needsUpdate=!0,N.renderBufferDirect(it,k,Y,K,S,kt),K.side=pn):N.renderBufferDirect(it,k,Y,K,S,kt),S.onAfterRender(N,k,it,Y,K,kt)}function Ji(S){let k=0;for(let it of S)it.texture!==null&&k++;return k}function qn(S,k,it){k.isScene!==!0&&(k=Ft);let Y=mt.get(S),K=T.state.lights,kt=T.state.shadowsArray,Yt=K.state.version,Ot=rt.getParameters(S,K.state,kt,k,it,T.state.lightProbeGridArray),Ht=rt.getProgramCacheKey(Ot),Jt=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let ee=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=w.get(S.envMap||Y.environment,ee),Y.envMapRotation=Y.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Jt===void 0&&(S.addEventListener("dispose",fe),Jt=new Map,Y.programs=Jt,Y.programVariants=new Map);let re=Jt.get(Ht);if(re!==void 0){if(Y.currentProgram===re&&Y.lightsStateVersion===Yt)return hu(S,Ot),re}else Ot.uniforms=rt.getUniforms(S),V!==null&&S.isNodeMaterial&&V.build(S,it,Ot),S.onBeforeCompile(Ot,N),re=rt.acquireProgram(Ot,Ht),Jt.set(Ht,re),Y.uniforms=Ot.uniforms;let Zt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Zt.clippingPlanes=st.uniform),hu(S,Ot),Y.needsLights=nm(S),Y.lightsStateVersion=Yt,Y.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.sunLights.value=K.state.sun,Zt.sunLightShadows.value=K.state.sunShadow,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.sunShadowMatrix.value=K.state.sunShadowMatrix,Zt.sunShadowCascade.value=K.state.sunShadowCascade,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Ji(T.state.lightProbeGridArray),Y.currentProgram=re,Y.uniformsList=null,re}function Qp(S,k,it,Y,K){let kt=mt.get(S),Yt=kt.currentProgram.id+","+Y+","+K,Ot=kt.programVariants.get(Yt);return Ot===void 0?(Ot=qn(S,k,it),kt.programVariants.set(Yt,Ot)):(kt.currentProgram=Ot,kt.uniformsList=null,kt.outputColorSpace=Y,kt.toneMapping=K),Ot}function cu(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=qs.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function hu(S,k){let it=mt.get(S);it.outputColorSpace=k.outputColorSpace,it.batching=k.batching,it.batchingColor=k.batchingColor,it.instancing=k.instancing,it.instancingColor=k.instancingColor,it.instancingMorph=k.instancingMorph,it.skinning=k.skinning,it.morphTargets=k.morphTargets,it.morphNormals=k.morphNormals,it.morphColors=k.morphColors,it.morphTargetsCount=k.morphTargetsCount,it.numClippingPlanes=k.numClippingPlanes,it.numIntersection=k.numClipIntersection,it.vertexAlphas=k.vertexAlphas,it.vertexTangents=k.vertexTangents,it.toneMapping=k.toneMapping}function tm(S,k,it,Y,K){k.isScene!==!0&&(k=Ft),bt.resetTextureUnits();let kt=k.fog,Yt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ot=pt===null?N.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:oe.workingColorSpace,Ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Jt=w.get(Y.envMap||Yt,Ht),ee=Y.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,re=!!it.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Zt=!!it.morphAttributes.position,ae=!!it.morphAttributes.normal,Pe=!!it.morphAttributes.color,we=$n;Y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(we=N.toneMapping);let Me=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ve=Me!==void 0?Me.length:0,Kt=mt.get(Y),Je=T.state.lights;if(_t===!0&&(Wt===!0||S!==ht)){let Ce=S===ht&&Y.id===W;st.setState(Y,S,Ce)}let me=!1,$i=!1;Y.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==Jt||Y.fog===!0&&Kt.fog!==kt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==st.numPlanes||Kt.numIntersection!==st.numIntersection)||Kt.vertexAlphas!==ee||Kt.vertexTangents!==re||Kt.morphTargets!==Zt||Kt.morphNormals!==ae||Kt.morphColors!==Pe||Kt.morphTargetsCount!==Ve||Kt.numLightProbeGrids!==Ji(T.state.lightProbeGridArray)?me=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==we)&&($i=!0):(me=!0,Kt.__version=Y.version);let He=Kt.currentProgram;(me===!0||$i===!0)&&(He=$i===!0?Qp(Y,k,K,Ot,we):qn(Y,k,K),V&&Y.isNodeMaterial&&V.onUpdateProgram(Y,He,Kt));let la=!1,Ei=!1,ji=!1,de=He.getUniforms(),Oe=Kt.uniforms;if(Q.useProgram(He.program)&&(la=!0,Ei=!0,ji=!0),Y.id!==W&&(W=Y.id,Ei=!0),la||ht!==S){Q.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(I,"projectionMatrix",S.projectionMatrix),de.setValue(I,"viewMatrix",S.matrixWorldInverse);let De=de.map.cameraPosition;De!==void 0&&De.setValue(I,Mt.setFromMatrixPosition(S.matrixWorld)),Tt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),ht!==S&&(ht=S,Ei=!0,ji=!0)}if(Kt.needsLights&&(Je.state.sunShadowMap.length>0&&de.setValue(I,"sunShadowMap",Je.state.sunShadowMap,bt),Je.state.directionalShadowMap.length>0&&de.setValue(I,"directionalShadowMap",Je.state.directionalShadowMap,bt),Je.state.spotShadowMap.length>0&&de.setValue(I,"spotShadowMap",Je.state.spotShadowMap,bt),Je.state.pointShadowMap.length>0&&de.setValue(I,"pointShadowMap",Je.state.pointShadowMap,bt)),K.isSkinnedMesh){de.setOptional(I,K,"bindMatrix"),de.setOptional(I,K,"bindMatrixInverse");let Ce=K.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),de.setValue(I,"boneTexture",Ce.boneTexture,bt))}K.isBatchedMesh&&(de.setOptional(I,K,"batchingTexture"),de.setValue(I,"batchingTexture",K._matricesTexture,bt),de.setOptional(I,K,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",K._indirectTexture,bt),de.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",K._colorsTexture,bt));let Cn=it.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&lt.update(K,it,He),(Ei||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,de.setValue(I,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Oe.envMapIntensity.value=k.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Ax()),Ei){if(de.setValue(I,"toneMappingExposure",N.toneMappingExposure),Kt.needsLights&&em(Oe,ji),kt&&Y.fog===!0&&xt.refreshFogUniforms(Oe,kt),xt.refreshMaterialUniforms(Oe,Y,H,G,T.state.transmissionRenderTarget[S.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ce=M,De=0;for(let ri of T.state.lightProbeGridArray)ri.texture!==null&&(Ce.textures[De]=ri.texture,Ce.min[De]=ri.boundingBox.min,Ce.max[De]=ri.boundingBox.max,Ce.resolution[De]=ri.resolution,De++);for(let ri in Ce)Ce[ri].length=De;Oe.probesSH.value=Ce.textures,Oe.probesMin.value=Ce.min,Oe.probesMax.value=Ce.max,Oe.probesResolution.value=Ce.resolution}qs.upload(I,cu(Kt),Oe,bt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qs.upload(I,cu(Kt),Oe,bt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(I,"center",K.center),de.setValue(I,"modelViewMatrix",K.modelViewMatrix),de.setValue(I,"normalMatrix",K.normalMatrix),de.setValue(I,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Ce=Y.uniformsGroups;for(let De=0,ri=Ce.length;De<ri;De++){let fu=Ce[De];At.update(fu,He),At.bind(fu,He)}}return He}function em(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function nm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(S,k,it){let Y=mt.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),mt.get(S.texture).__webglTexture=k,mt.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:it,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let it=mt.get(S);it.__webglFramebuffer=k,it.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,it=0){pt=S,tt=k,Z=it;let Y=null,K=!1,kt=!1;if(S){let Ot=mt.get(S);if(Ot.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(I.FRAMEBUFFER,Ot.__webglFramebuffer),nt.copy(S.viewport),R.copy(S.scissor),P=S.scissorTest,Q.viewport(nt),Q.scissor(R),Q.setScissorTest(P),W=-1;return}else if(Ot.__webglFramebuffer===void 0)bt.setupRenderTarget(S);else if(Ot.__hasExternalTextures)bt.rebindTextures(S,mt.get(S.texture).__webglTexture,mt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ee=S.depthTexture;if(Ot.__boundDepthTexture!==ee){if(ee!==null&&mt.has(ee)&&(S.width!==ee.image.width||S.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(kt=!0);let Jt=mt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?Y=Jt[k][it]:Y=Jt[k],K=!0):S.samples>0&&bt.useMultisampledRTT(S)===!1?Y=mt.get(S).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[it]:Y=Jt,nt.copy(S.viewport),R.copy(S.scissor),P=S.scissorTest}else nt.copy(J).multiplyScalar(H).floor(),R.copy($).multiplyScalar(H).floor(),P=vt;if(it!==0&&(Y=j),Q.bindFramebuffer(I.FRAMEBUFFER,Y)&&Q.drawBuffers(S,Y),Q.viewport(nt),Q.scissor(R),Q.setScissorTest(P),K){let Ot=mt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,it)}else if(kt){let Ot=k;for(let Ht=0;Ht<S.textures.length;Ht++){let Jt=mt.get(S.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,it,Ot)}}else if(S!==null&&it!==0){let Ot=mt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,it)}W=-1};function uu(S){let k=mt.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Tt.textureFormatReadable(S.format),k.__typeReadable=Tt.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,it,Y,K,kt,Yt,Ot=0){if(!(S&&S.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Q.bindFramebuffer(I.FRAMEBUFFER,Ht);try{let Jt=S.textures[Ot],ee=Jt.format,re=Jt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);let Zt=uu(Jt);if(Zt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Y&&it>=0&&it<=S.height-K&&I.readPixels(k,it,Y,K,Pt.convert(ee),Pt.convert(re),kt)}finally{let Jt=pt!==null?mt.get(pt).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(S,k,it,Y,K,kt,Yt,Ot=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(k>=0&&k<=S.width-Y&&it>=0&&it<=S.height-K){Q.bindFramebuffer(I.FRAMEBUFFER,Ht);let Jt=S.textures[Ot],ee=Jt.format,re=Jt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);let Zt=uu(Jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.bufferData(I.PIXEL_PACK_BUFFER,kt.byteLength,I.STREAM_READ),I.readPixels(k,it,Y,K,Pt.convert(ee),Pt.convert(re),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Pe=pt!==null?mt.get(pt).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Pe);let we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sf(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,kt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ae),I.deleteSync(we),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,it=0){let Y=Math.pow(2,-it),K=Math.floor(S.image.width*Y),kt=Math.floor(S.image.height*Y),Yt=k!==null?k.x:0,Ot=k!==null?k.y:0;bt.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,it,0,0,Yt,Ot,K,kt),Q.unbindTexture()},this.copyTextureToTexture=function(S,k,it=null,Y=null,K=0,kt=0){let Yt,Ot,Ht,Jt,ee,re,Zt,ae,Pe,we=S.isCompressedTexture?S.mipmaps[kt]:S.image;if(it!==null)Yt=it.max.x-it.min.x,Ot=it.max.y-it.min.y,Ht=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,ee=it.min.y,re=it.isBox3?it.min.z:0;else{let de=Math.pow(2,-K);Yt=Math.floor(we.width*de),Ot=Math.floor(we.height*de),S.isDataArrayTexture?Ht=we.depth:S.isData3DTexture?Ht=Math.floor(we.depth*de):Ht=1,Jt=0,ee=0,re=0}Y!==null?(Zt=Y.x,ae=Y.y,Pe=Y.z):(Zt=0,ae=0,Pe=0);let Me=Pt.convert(k.format),Ve=Pt.convert(k.type),Kt;k.isData3DTexture?(bt.setTexture3D(k,0),Kt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(bt.setTexture2DArray(k,0),Kt=I.TEXTURE_2D_ARRAY):(bt.setTexture2D(k,0),Kt=I.TEXTURE_2D),Q.activeTexture(I.TEXTURE0),Q.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),Q.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Q.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let Je=Q.getParameter(I.UNPACK_ROW_LENGTH),me=Q.getParameter(I.UNPACK_IMAGE_HEIGHT),$i=Q.getParameter(I.UNPACK_SKIP_PIXELS),He=Q.getParameter(I.UNPACK_SKIP_ROWS),la=Q.getParameter(I.UNPACK_SKIP_IMAGES);Q.pixelStorei(I.UNPACK_ROW_LENGTH,we.width),Q.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we.height),Q.pixelStorei(I.UNPACK_SKIP_PIXELS,Jt),Q.pixelStorei(I.UNPACK_SKIP_ROWS,ee),Q.pixelStorei(I.UNPACK_SKIP_IMAGES,re);let Ei=S.isDataArrayTexture||S.isData3DTexture,ji=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let de=mt.get(S),Oe=mt.get(k),Cn=mt.get(de.__renderTarget),Ce=mt.get(Oe.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let De=0;De<Ht;De++)Ei&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(S).__webglTexture,K,re+De),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(k).__webglTexture,kt,Pe+De)),I.blitFramebuffer(Jt,ee,Jt+Yt,ee+Ot,Zt,ae,Zt+Yt,ae+Ot,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||mt.has(S)){let de=mt.get(S),Oe=mt.get(k);Q.bindFramebuffer(I.READ_FRAMEBUFFER,U),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let Cn=0;Cn<Ht;Cn++)Ei?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.__webglTexture,K,re+Cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,de.__webglTexture,K),ji?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,kt,Pe+Cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,kt),K!==0?I.blitFramebuffer(Jt,ee,Jt+Yt,ee+Ot,Zt,ae,Zt+Yt,ae+Ot,I.COLOR_BUFFER_BIT,I.NEAREST):ji?I.copyTexSubImage3D(Kt,kt,Zt,ae,Pe+Cn,Jt,ee,Yt,Ot):I.copyTexSubImage2D(Kt,kt,Zt,ae,Jt,ee,Yt,Ot);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ji?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Kt,kt,Zt,ae,Pe,Yt,Ot,Ht,Me,Ve,we.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Kt,kt,Zt,ae,Pe,Yt,Ot,Ht,Me,we.data):I.texSubImage3D(Kt,kt,Zt,ae,Pe,Yt,Ot,Ht,Me,Ve,we):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,kt,Zt,ae,Yt,Ot,Me,Ve,we.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,kt,Zt,ae,we.width,we.height,Me,we.data):I.texSubImage2D(I.TEXTURE_2D,kt,Zt,ae,Yt,Ot,Me,Ve,we);Q.pixelStorei(I.UNPACK_ROW_LENGTH,Je),Q.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),Q.pixelStorei(I.UNPACK_SKIP_PIXELS,$i),Q.pixelStorei(I.UNPACK_SKIP_ROWS,He),Q.pixelStorei(I.UNPACK_SKIP_IMAGES,la),kt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(Kt),Q.unbindTexture()},this.initRenderTarget=function(S){mt.get(S).__webglFramebuffer===void 0&&bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?bt.setTextureCube(S,0):S.isData3DTexture?bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?bt.setTexture2DArray(S,0):bt.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){tt=0,Z=0,pt=null,Q.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var _i={paper:0,geometry:0,normals:1,layer:2,rainbow:3,flat:4,depth:5,clay:6},cl=[[247,252,240],[224,243,219],[204,235,197],[168,221,181],[123,204,196],[78,179,211],[43,140,190],[8,104,172],[8,64,129]],fh=[[31,119,180],[255,127,14],[44,160,44],[214,39,40],[148,103,189],[140,86,75]],od=n=>new q(n[0]/255,n[1]/255,n[2]/255),Tx=`
uniform float uSize;
uniform float uPxPerUnit;
uniform float uInvF;
uniform float uWorldSize;
uniform float uMaxPx;
uniform float uFootCap;
uniform int uColorMode;
uniform float uMaxLayer, uShowVis, uShowHid, uHasCol, uHasNrm, uDim, uHidBias, uHidScale, uSizeScale, uHiLayer;
uniform vec2 uDepthRange;
uniform mat4 uDepthCam;
uniform vec3 uGnbu[9];
uniform vec3 uLayerCols[6];
uniform vec3 uFlat;
uniform vec3 uGhost;
attribute vec3 aCol;
attribute vec3 aNrm;
attribute vec3 aRain;
attribute float aLayer;
attribute float aWS;
varying vec3 vColor;
varying float vPs;
const vec3 KEY = vec3(-0.3495, -0.5493, -0.7590);
const vec3 FILL = vec3(0.5970, -0.0995, -0.7960);
const vec3 HALFV = vec3(-0.1864, -0.2929, -0.9378);
float shade(vec3 n) {
  float l = length(n);
  if (l < 1e-3) return 0.85;
  n /= l;
  float d = 0.4 + 0.45 * abs(dot(n, KEY)) + 0.25 * abs(dot(n, FILL));
  return min(d, 1.0) + 0.3 * pow(abs(dot(n, HALFV)), 12.0);
}
vec3 tone(vec3 b, float s) {
  vec3 lit = b * min(s, 1.0);
  return clamp(lit + (1.0 - lit) * max(s - 1.0, 0.0), 0.0, 1.0);
}
vec3 gnbu(float t) {
  t = clamp(t, 0.0, 1.0) * 8.0;
  float i = min(floor(t), 7.0);
  int k = int(i);
  return mix(uGnbu[k], uGnbu[k + 1], t - i);
}
void main() {
  bool vis = aLayer < 0.5;
  bool rim = aLayer > 254.5;
  bool show = vis ? (uShowVis > 0.5) : (uShowHid > 0.5 && uHidScale > 0.01 && (rim ? uMaxLayer > 0.5 : aLayer < uMaxLayer + 0.5));
  if (!show || uSizeScale < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  if (!vis && uHidBias > 0.0) {
    vec4 pb = projectionMatrix * vec4(mv.xy, mv.z * (1.0 + uHidBias), 1.0);
    gl_Position.z = pb.z / pb.w * gl_Position.w;
  }
  vec3 pc = (uDepthCam * vec4(position, 1.0)).xyz;
  vec3 n = uHasNrm > 0.5 ? mat3(uDepthCam) * aNrm : vec3(0.0);
  float zIn = max(abs(pc.z), 1e-4);
  float world = aWS > 0.0 ? uSize * aWS : (uWorldSize > 0.0 ? uSize * uWorldSize : uSize * zIn * uInvF);
  if (uHasNrm > 0.5 && uWorldSize <= 0.0 && aWS <= 0.0 && length(n) > 1e-3) {
    float cin = abs(dot(normalize(n), normalize(pc)));
    float cview = abs(dot(normalize(mat3(modelViewMatrix) * aNrm), normalize(mv.xyz)));
    world *= clamp(cview / max(cin, 1e-3), 1.0, uFootCap);
  }
  bool ghost = uHiLayer > 1.5 && (rim || aLayer < uHiLayer - 1.5);
  gl_PointSize = clamp(world * uPxPerUnit / max(-mv.z, 1e-4), 1.0, uMaxPx) * (vis ? 1.0 : uHidScale) * uSizeScale * (ghost ? 0.35 : 1.0);
  if (uSizeScale < 0.999 && gl_PointSize < 1.0 && fract(sin(dot(position, vec3(12.9898, 78.233, 37.719))) * 43758.5453) > gl_PointSize) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return;
  }
  vPs = gl_PointSize;
  vec3 c;
  if (uColorMode == 0) {
    if (vis) c = uHasCol > 0.5 ? aCol : vec3(0.62);
    else {
      float t = (pc.z - uDepthRange.x) / max(uDepthRange.y - uDepthRange.x, 1e-6);
      c = tone(gnbu(0.15 + 0.7 * clamp(t, 0.0, 1.0)), shade(n));
    }
  } else if (uColorMode == 1) {
    if (uHasNrm > 0.5 && length(aNrm) > 1e-3) {
      vec3 nv = normalize(mat3(modelViewMatrix) * aNrm);
      if (dot(nv, -mv.xyz) < 0.0) nv = -nv;
      c = nv * 0.5 + 0.5;
    } else c = vec3(0.5);
  } else if (uColorMode == 2) {
    c = tone(uLayerCols[rim ? 1 : int(mod(aLayer, 6.0))], uHasNrm > 0.5 ? shade(n) : 1.0);
  } else if (uColorMode == 3) {
    c = uHasNrm > 0.5 ? tone(aRain, shade(n)) : aRain;
  } else if (uColorMode == 5) {
    float t = (pc.z - uDepthRange.x) / max(uDepthRange.y - uDepthRange.x, 1e-6);
    c = tone(gnbu(0.15 + 0.7 * clamp(t, 0.0, 1.0)), shade(n));
  } else if (uColorMode == 6) {
    c = tone(uFlat, shade(n));
  } else c = uFlat;
  vColor = ghost ? mix(c, uGhost, 0.75) : mix(c, vec3(0.62), uDim);
}`,Ex=`
varying vec3 vColor;
varying float vPs;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > max(0.25, 0.5625 / max(vPs * vPs, 1e-4))) discard;
  gl_FragColor = vec4(vColor, 1.0);
}`;function hl(n={}){return new Re({vertexShader:Tx,fragmentShader:Ex,uniforms:{uSize:{value:n.size??1.5},uPxPerUnit:{value:800},uInvF:{value:n.invF??1/500},uWorldSize:{value:n.worldSize??0},uMaxPx:{value:48},uFootCap:{value:n.footCap??2},uColorMode:{value:n.colorMode??_i.paper},uMaxLayer:{value:255},uShowVis:{value:1},uShowHid:{value:1},uHasCol:{value:0},uHasNrm:{value:0},uDim:{value:0},uHidBias:{value:n.hidBias??.02},uHidScale:{value:1},uSizeScale:{value:1},uHiLayer:{value:0},uGhost:{value:new q(.62,.62,.62)},uDepthRange:{value:new he(...n.depthRange||[0,1])},uDepthCam:{value:n.depthCam||new Se},uGnbu:{value:cl.map(od)},uLayerCols:{value:fh.map(od)},uFlat:{value:new ie(n.flat??16777215)}}})}var us=class{constructor(t,e){this.material=t,this.geometry=new Te,this.cap=0,this.points=new Nn(this.geometry,t),this.points.frustumCulled=!1,this._alloc(Math.max(1,e))}_alloc(t){let e=this.geometry,i=(s,r,a)=>{let o=new pe(s,r,a);return o.setUsage(Xs),o};e.setAttribute("position",i(new Float32Array(t*3),3,!1)),e.setAttribute("aCol",i(new Uint8Array(t*3),3,!0)),e.setAttribute("aNrm",i(new Int8Array(t*3),3,!0)),e.setAttribute("aRain",i(new Uint8Array(t*3),3,!0)),e.setAttribute("aLayer",i(new Uint8Array(t),1,!1)),e.setAttribute("aWS",i(new Float32Array(t),1,!1)),this.cap=t}set(t){let e=t.pos.length/3;e>this.cap&&(this.geometry.dispose(),this._alloc(Math.ceil(e*1.1)));let i=this.geometry,s=(r,a)=>{if(!a)return;let o=i.getAttribute(r);o.array.set(a),o.clearUpdateRanges(),o.addUpdateRange(0,a.length),o.needsUpdate=!0};s("position",t.pos),s("aCol",t.col),s("aNrm",t.nrm),s("aRain",t.rainbow),s("aLayer",t.layer),s("aWS",t.ws),t.col!==void 0&&(this.material.uniforms.uHasCol.value=t.col?1:0),t.nrm!==void 0&&(this.material.uniforms.uHasNrm.value=t.nrm?1:0),i.setDrawRange(0,e),this.n=e}dispose(){this.geometry.dispose()}};var Gi=Math.PI/180,ld=1e-4,Cx=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Wi=n=>new q(n[0],-n[1],-n[2]),ul=class{constructor(t,e,i={}){this.camera=t,this.el=e,this.target=new q(0,0,-2),this.r=2,this.theta=0,this.phi=Math.PI/2,this.fov=40,this.refAspect=1,this.fitAspect=0,this.lensShift=0,this.noPan=!1,this.v={th:0,ph:0,zoom:0,px:0,py:0},this.limits={az:[-Math.PI,Math.PI],polar:[.02,Math.PI-.02],dist:[.05,100],wrap:!0},this.panBox=null,this.damping=.12,this.anim=null,this.zt=null,this.turn={on:!1,t:0,base:0,amp:Math.PI/4,w:.3},this.keepTurn=!1,this.freeWheel=!1,this.engaged=!1,this.onTurn=i.onTurn||null,this.onChange=i.onChange||(()=>{}),this.onInteract=i.onInteract||(()=>{}),this.onTake=i.onTake||(()=>{}),this.onTap=i.onTap||null,this.onDoubleTap=i.onDoubleTap||null,this.ignore=i.ignore||(()=>!1),this.ptrs=new Map,this.lastMove=0,this._bind()}setView(t,e){this.noPan=t.pan===!1,this.fitAspect=t.fit==="width"?t.fitAspect||16/9:0,this.fitCenter=t.fitAlign==="center";let i=Wi(t.eye||[0,0,0]);this.target.copy(Wi(t.target||[0,0,2]));let s=i.clone().sub(this.target);this.r=Math.max(s.length(),ld),this.theta=Math.atan2(s.x,s.z),this.phi=Math.acos(Math.min(1,Math.max(-1,s.y/this.r))),this.fov=t.fov||e||40;let r=t.orbit||{},a=r.azimuth?[r.azimuth[0]*Gi,r.azimuth[1]*Gi]:[-Math.PI,Math.PI],o=r.polar?[Math.max(.02,r.polar[0]*Gi),Math.min(Math.PI-.02,r.polar[1]*Gi)]:[.02,Math.PI-.02],c=r.distance?[r.distance[0],r.distance[1]]:[this.r*.2,this.r*5],l=Math.abs(this.target.z),h=t.inputView!==!1;this.limits=h?{az:[Math.min(a[0],0),Math.max(a[1],0)],polar:[Math.min(o[0],Math.PI/2),Math.max(o[1],Math.PI/2)],dist:[Math.min(c[0],l),Math.max(c[1],l)],wrap:!r.azimuth}:{az:a,polar:o,dist:c,wrap:!r.azimuth},this.home={target:this.target.clone(),r:this.r,theta:this.theta,phi:this.phi,fov:this.fov},this.v={th:0,ph:0,zoom:0,px:0,py:0},this.anim=null,this.zt=null,this.turn.base=this.theta,this.turn.t=0,this._clamp(),this.apply()}setPanBox(t,e){this.panBox={c:t.clone(),ext:e}}effFov(){let t=this.camera.aspect||1,e=Math.tan(this.fov*Gi/2),i=this.fitAspect?Math.max(1,this.fitAspect/t):Math.max(1,1/t);return this.lensShift=this.fitAspect&&i>1&&!this.fitCenter?(e*i-e)/(e*i):0,2*Math.atan(e*i)/Gi}apply(){let t=this.effFov();Math.abs(this.camera.fov-t)>1e-6&&(this.camera.fov=t,this.camera.updateProjectionMatrix());let e=Math.sin(this.phi),i=new q(this.r*e*Math.sin(this.theta),this.r*Math.cos(this.phi),this.r*e*Math.cos(this.theta));this.camera.position.copy(this.target).add(i),this.camera.up.set(0,1,0),this.camera.lookAt(this.target),this.camera.updateMatrixWorld(),this.onChange()}_clamp(){let t=this.limits;if(t.wrap?(this.theta>Math.PI&&(this.theta-=2*Math.PI,this.turn.base-=2*Math.PI),this.theta<-Math.PI&&(this.theta+=2*Math.PI,this.turn.base+=2*Math.PI)):this.theta=Math.min(t.az[1],Math.max(t.az[0],this.theta)),this.phi=Math.min(t.polar[1],Math.max(t.polar[0],this.phi)),this.r=Math.min(t.dist[1],Math.max(t.dist[0],this.r)),this.panBox){let{c:e,ext:i}=this.panBox,s=this.target.clone().sub(e);s.length()>i&&this.target.copy(e).add(s.setLength(i))}}animateTo(t,e=700,i=!1){this.v={th:0,ph:0,zoom:0,px:0,py:0};let s=t.theta-this.theta;this.limits.wrap&&(s=Math.atan2(Math.sin(s),Math.cos(s)));let r={target:this.target.clone(),r:this.r,theta:this.theta,phi:this.phi,fov:this.fov};this.anim={src:r,dst:{...t,theta:this.theta+s},t:0,ms:i?1:e},this.zt=null}zoomBy(t,e=260){let i=this.limits.dist,s=a=>Math.min(i[1],Math.max(i[0],a));if(this.v.zoom=0,this.anim){this.anim.dst.r=s(this.anim.dst.r*t);return}let r=s((this.zt?this.zt.to:this.r)*t);if(e<=1){this.zt=null,this.r=r,this._clamp(),this.apply();return}this.zt={from:this.r,to:r,t:0,ms:e}}canZoom(t){let e=this.limits.dist,i=this.anim?this.anim.dst.r:this.zt?this.zt.to:this.r;return t>0?i>e[0]*1.001:i<e[1]*.999}inputView(t){let e=Math.max(Math.abs(this.home?this.home.target.z:this.target.z),.05);return{target:new q(0,0,-e),r:e,theta:0,phi:Math.PI/2,fov:t}}isInputView(t){return Math.abs(this.theta)<.001&&Math.abs(this.phi-Math.PI/2)<.001&&Math.abs(this.target.x)<1e-4&&Math.abs(this.target.y)<1e-4&&Math.abs(this.r-Math.abs(this.target.z))<1e-4&&Math.abs(this.fov-t)<.001}update(t){let e=!1;if(this.anim){let s=this.anim;s.t=Math.min(1,s.t+t*1e3/s.ms);let r=Cx(s.t);return this.target.lerpVectors(s.src.target,s.dst.target,r),this.r=s.src.r+(s.dst.r-s.src.r)*r,this.theta=s.src.theta+(s.dst.theta-s.src.theta)*r,this.phi=s.src.phi+(s.dst.phi-s.src.phi)*r,s.dst.fov&&(this.fov=s.src.fov+(s.dst.fov-s.src.fov)*r),s.t>=1&&(this.anim=null,this.turn.base=this.theta,this.turn.t=0),this.apply(),!0}let i=this.v;if(!this.ptrs.size&&Math.abs(i.th)+Math.abs(i.ph)+Math.abs(i.zoom)+Math.abs(i.px)+Math.abs(i.py)>ld){this.theta+=i.th,this.phi+=i.ph,this.r*=Math.exp(i.zoom),(i.px||i.py)&&this._pan(i.px,i.py);let s=Math.pow(1-this.damping,t*60);i.th*=s,i.ph*=s,i.zoom*=s,i.px*=s,i.py*=s,e=!0}if(this.zt){let s=this.zt;s.t=Math.min(1,s.t+t*1e3/s.ms),this.r=s.from*Math.pow(s.to/s.from,1-Math.pow(1-s.t,3)),s.t>=1&&(this.zt=null),e=!0}if(this.turn.on&&!this.ptrs.size){this.turn.t+=t;let s=this.limits,r=s.wrap?this.turn.amp:Math.min(this.turn.amp,this.turn.base-s.az[0],s.az[1]-this.turn.base);this.theta=this.turn.base+Math.max(.05,r)*Math.sin(this.turn.t*this.turn.w),e=!0}return e&&(this._clamp(),this.apply()),e}_pan(t,e){let i=2*this.r*Math.tan(this.effFov()*Gi/2),s=new q().setFromMatrixColumn(this.camera.matrixWorld,0),r=new q().setFromMatrixColumn(this.camera.matrixWorld,1);this.target.addScaledVector(s,-t*i).addScaledVector(r,e*i)}setTurntable(t){let e=this.turn.on;this.turn.on=t,this.turn.base=this.theta,this.turn.t=0,e!==t&&this.onTurn&&this.onTurn(t)}_interact(){this.anim=null,this.zt=null,this.turn.on&&!this.keepTurn&&this.setTurntable(!1),this.onInteract()}_bind(){let t=this.el,e=null,i=null,s=()=>Math.max(1,t.clientHeight);t.addEventListener("pointerdown",a=>{if(!(this.ignore(a)||a.pointerType==="mouse"&&a.button>2)){try{t.setPointerCapture(a.pointerId)}catch{}this.ptrs.set(a.pointerId,{x:a.clientX,y:a.clientY,b:a.button,sh:a.shiftKey||a.ctrlKey||a.metaKey}),this.v={th:0,ph:0,zoom:0,px:0,py:0},this.engaged=!0,e=this.ptrs.size===1?{x:a.clientX,y:a.clientY,t:performance.now()}:null,this._interact()}});let r=a=>{if(this.ptrs.has(a.pointerId)){if(this.ptrs.delete(a.pointerId),a.type==="pointerup"&&this.onTake(),(this.ptrs.size||performance.now()-this.lastMove>80)&&(this.v={th:0,ph:0,zoom:0,px:0,py:0}),e&&a.type==="pointerup"&&this.onTap&&Math.hypot(a.clientX-e.x,a.clientY-e.y)<6&&performance.now()-e.t<500&&this.onTap(a),e&&a.type==="pointerup"&&this.onDoubleTap&&Math.hypot(a.clientX-e.x,a.clientY-e.y)<6){let o=performance.now();i&&o-i.t<350&&Math.hypot(a.clientX-i.x,a.clientY-i.y)<24?(i=null,this.onDoubleTap(a)):i={x:a.clientX,y:a.clientY,t:o}}e=null,!this.ptrs.size&&this.turn.on&&(this.turn.base=this.theta,this.turn.t=0),this.onInteract()}};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("pointerleave",()=>{this.ptrs.size||(this.engaged=!1)}),t.addEventListener("pointermove",a=>{let o=this.ptrs.get(a.pointerId);if(!o)return;let c=a.clientX-o.x,l=a.clientY-o.y;if(this.lastMove=performance.now(),(this.ptrs.size>1||a.pointerType==="mouse"&&Math.abs(c)+Math.abs(l)>0)&&this.onTake(),this.ptrs.size===1){if((o.b===2||o.sh)&&!this.noPan)this.v.px=c/s(),this.v.py=l/s(),this._pan(c/s(),l/s());else if(!(o.b===2||o.sh)){let h=2*Math.PI/Math.max(400,s()*1.6);this.theta-=c*h,this.phi-=l*h,this.v.th=-c*h,this.v.ph=-l*h}this._clamp(),this.apply()}else if(this.ptrs.size===2){let h=[...this.ptrs.values()],u=h[0]===o?h[1]:h[0],f=Math.hypot(o.x-u.x,o.y-u.y),d=Math.hypot(a.clientX-u.x,a.clientY-u.y);f>0&&d>0&&(this.r*=f/d),this.noPan||this._pan(c/2/s(),l/2/s()),this._clamp(),this.apply()}o.x=a.clientX,o.y=a.clientY,e&&Math.hypot(a.clientX-e.x,a.clientY-e.y)>6&&(e=null)}),t.addEventListener("contextmenu",a=>a.preventDefault()),t.addEventListener("wheel",a=>{if(!this.engaged&&!a.ctrlKey&&!this.freeWheel)return;a.preventDefault();let o=a.deltaMode===1?a.deltaY*16:a.deltaY;this.v.zoom+=Math.max(-.25,Math.min(.25,o*.0015)),this._interact(),this.onTake()},{passive:!1})}key(t){let e=5*Gi;switch(t.key){case"ArrowLeft":this.theta+=e;break;case"ArrowRight":this.theta-=e;break;case"ArrowUp":this.phi-=e;break;case"ArrowDown":this.phi+=e;break;case"+":case"=":this.r*=.9;break;case"-":case"_":this.r/=.9;break;case"r":case"R":case"Home":return!this.onDoubleTap||t.ctrlKey||t.metaKey||t.altKey?!1:(this.onDoubleTap(t),!0);default:return!1}return this._interact(),this.onTake(),this._clamp(),this.apply(),!0}};var fl=class{constructor({T:t,fps:e,video:i=null,onFrame:s=()=>{},onState:r=()=>{},holdEnd:a=0,onHold:o=()=>{},fadeEnd:c=0,onFade:l=()=>{}}){this.T=Math.max(1,t),this.fps=e||10,this.frame=0,this.playing=!1,this.loop=!0,this.holdEnd=a,this.onHold=o,this.holding=!1,this.holdT=0,this.fadeEnd=a?0:c,this.onFade=l,this._fadeA=1,this.speed=1,this.onFrame=s,this.onState=r,this.t=0,this.video=null,this.setVideo(i)}setVideo(t){this.video&&this.video.removeEventListener("ended",this._ended),this.video=t,this._rvfc=!1,t&&(t.muted=!0,t.loop=this.loop&&!this.holdEnd,t.playsInline=!0,t.playbackRate=this.speed,this._ended=()=>{this.loop&&this.holdEnd&&this.playing?this._startHold():this.loop||this.pause()},t.addEventListener("ended",this._ended))}_videoOK(){let t=this.video;return t&&t.readyState>=2&&!t.error&&isFinite(t.duration)&&t.duration>0}_startHold(){this._set(this.T-1),this.holding=!0,this.holdT=0,this.onHold(0)}_endHold(t){if(this.holding&&(this.holding=!1,this.onHold(-1),t)){this.seek(0);let e=this.video;if(e&&this.playing){let i=e.play();i&&i.catch&&i.catch(()=>{})}}}_fade(t){this.fadeEnd&&t!==this._fadeA&&(this._fadeA=t,this.onFade(t))}_fadeTick(){if(!this.fadeEnd)return;let t=this.video,e=this._videoOK(),i=e?t.duration:this.T/this.fps,s=e?t.currentTime:this.t;this._fade(Math.min(1,Math.max(0,(i-s)/this.fadeEnd)))}_set(t){t=Math.max(0,Math.min(this.T-1,t|0)),t!==this.frame&&(this.frame=t,this.onFrame(t))}play(){if(this.playing||this.T<2)return;this.playing=!0,this.frame>=this.T-1&&!this.loop&&this.seek(0);let t=this.video;if(t){t.playbackRate=this.speed;let e=t.play();if(e&&e.catch&&e.catch(()=>{}),"requestVideoFrameCallback"in t&&!this._rvfc){this._rvfc=!0;let i=(s,r)=>{if(!this.playing||this.video!==t){this._rvfc=!1;return}this._set(Math.floor(r.mediaTime*this.fps+.001)),t.requestVideoFrameCallback(i)};t.requestVideoFrameCallback(i)}}this.t=this.frame/this.fps,this.onState()}pause(){this._endHold(!1),this._fade(1),this.playing&&(this.playing=!1,this.video&&this.video.pause(),this.onState())}toggle(){this.playing?this.pause():this.play()}seek(t){this.holding&&this._endHold(!1),this._fade(1);let e=this.frame;this._set(t),this.t=this.frame/this.fps;let i=this.video;if(!i||i.readyState<1||this.frame===e&&!i.seeking&&Math.floor(i.currentTime*this.fps+.001)===this.frame)return;let s=isFinite(i.duration)&&i.duration>0?i.duration:this.T/this.fps,r=Math.max(0,Math.min((this.frame+.5)/this.fps,s-.5/this.fps));if(!(Math.abs(i.currentTime-r)<1e-4))try{i.currentTime=r}catch{}}setSpeed(t){this.speed=t,this.video&&(this.video.playbackRate=t),this.onState()}setLoop(t){this.loop=t,this.video&&(this.video.loop=t),this.onState()}tick(t){if(!this.playing)return!1;if(this.holding)return this.holdT+=t,this.holdT>=this.holdEnd?this._endHold(!0):this.onHold(this.holdT/this.holdEnd),!0;if(this._videoOK()&&!this.video.paused)return this._rvfc||this._set(Math.floor(this.video.currentTime*this.fps+.001)),this._fadeTick(),!0;if(this.video&&!this.video.paused&&this.video.readyState<2)return!0;this.t+=t*this.speed;let e=Math.floor(this.t*this.fps);if(e>=this.T){if(this.loop&&this.holdEnd)return this.t=0,this._startHold(),!0;if(this.loop)this.t%=this.T/this.fps,e=Math.floor(this.t*this.fps);else return e=this.T-1,this._set(e),this.pause(),!1}return this._set(e),this._fadeTick(),!0}};var fs=4,Rx=`
uniform float uFrame, uWidth, uTaper, uFade, uWindow, uBias, uAlpha, uUseSolid;
uniform vec3 uSolid;
uniform vec2 uRes;
attribute vec3 aOther;
attribute vec3 aRain;
attribute float aSide, aEnd, aT, aTq;
varying vec3 vC;
varying float vA;
void main() {
  if (aTq > uFrame + 1e-3 || (uWindow > 0.0 && aTq - 0.25 < uFrame - uWindow - 1e-3)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 m0 = modelViewMatrix * vec4(position, 1.0), m1 = modelViewMatrix * vec4(aOther, 1.0);
  m0.xyz *= 1.0 - uBias; m1.xyz *= 1.0 - uBias;
  vec4 c0 = projectionMatrix * m0;
  vec4 c1 = projectionMatrix * m1;
  if (c0.w <= 0.0 || c1.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 h = 0.5 * uRes;
  vec2 s0 = c0.xy / c0.w * h, s1 = c1.xy / c1.w * h;
  vec2 d = aEnd > 0.5 ? s0 - s1 : s1 - s0;
  float l = length(d);
  vec2 n = l > 1e-4 ? vec2(-d.y, d.x) / l : vec2(0.0, 1.0);
  float age = uWindow > 0.0 ? clamp((uFrame - aT) / uWindow, 0.0, 1.0) : clamp((uFrame - aT) / max(uFrame, 1.0), 0.0, 1.0);
  float w = uWidth * mix(1.0, uTaper, age);
  c0.xy += n * aSide * 0.5 * w / h * c0.w;
  gl_Position = c0;
  vC = uUseSolid > 0.5 ? uSolid : aRain;
  vA = uAlpha * mix(1.0, uFade, age);
}`,Px=`
varying vec3 vC;
varying float vA;
void main() { if (vA < 0.01) discard; gl_FragColor = vec4(vC, vA); }`;function dl(n,t){let e=n.N,i=n.pos,s=Math.max(1,Math.floor(e/8e3)),r=[];for(let f=0;f<e;f+=s)r.push(f);let a=r.length;if(!a)return[];let o=[0,1,2].map(f=>{let d=r.map(p=>i[3*p+f]).sort((p,_)=>p-_);return d[d.length>>1]}),c=0,l=1/0;r.forEach((f,d)=>{let p=(i[3*f]-o[0])**2+(i[3*f+1]-o[1])**2+(i[3*f+2]-o[2])**2;p<l&&(l=p,c=d)});let h=new Float64Array(a).fill(1/0),u=[];for(let f=0;f<Math.min(t,a);f++){let d=r[c];u.push(d);let p=i[3*d],_=i[3*d+1],g=i[3*d+2],m=-1,y=-1;for(let A=0;A<a;A++){let M=3*r[A],C=(i[M]-p)**2+(i[M+1]-_)**2+(i[M+2]-g)**2;C<h[A]&&(h[A]=C),h[A]>y&&(y=h[A],m=A)}c=m}return u}function Wr(n,t,e){let i=n.N,s=n.pos,r=Math.max(1,Math.floor(i/4e3)),a=[],o=[];for(let p=0;p<i;p+=r){let _=0;for(let g=1;g<t-1;g++){let m=((g-1)*i+p)*3,y=(g*i+p)*3,A=((g+1)*i+p)*3,M=s[m]-2*s[y]+s[A],C=s[m+1]-2*s[y+1]+s[A+1],T=s[m+2]-2*s[y+2]+s[A+2];_+=Math.sqrt(M*M+C*C+T*T)}a.push(p),o.push(_)}let c=Array.from(a.keys()).sort((p,_)=>o[p]-o[_]),l=c.slice(0,Math.max(e,Math.ceil(c.length/2))).map(p=>a[p]),h=l.length,u=new Float64Array(h).fill(1/0),f=[],d=0;for(let p=0;p<Math.min(e,h);p++){let _=l[d];f.push(_);let g=s[3*_],m=s[3*_+1],y=s[3*_+2],A=-1,M=-1;for(let C=0;C<h;C++){let T=3*l[C],v=(s[T]-g)**2+(s[T+1]-m)**2+(s[T+2]-y)**2;v<u[C]&&(u[C]=v),u[C]>M&&(M=u[C],A=C)}d=A}return f}var gn=class{constructor(t,e,{count:i=120,ids:s=null,width:r=2.5,taper:a=.35,fade:o=null,window:c=0,bias:l=0,solid:h=null,depthTest:u=!0}={}){if(this.T=e,this.width=r,!s){let X=t.__pick||(t.__pick={});s=X[i+"@"+e]||(X[i+"@"+e]=Wr(t,e,i))}let f=t.N,d=t.pos,p=t.rainbow,_=s.length*(e-1)*fs,g=_*4,m=new Float32Array(g*3),y=new Float32Array(g*3),A=new Uint8Array(g*3),M=new Float32Array(g),C=new Float32Array(g),T=new Float32Array(g),v=new Float32Array(g),b=new Uint32Array(_*6),z=(e-1)*fs+1,N=new Float32Array(3*z),O=(X,tt,Z)=>d[((tt<0?0:tt>e-1?e-1:tt)*f+X)*3+Z],V=0,j=0;for(let X of s){for(let W=0;W<e-1;W++)for(let ht=0;ht<fs;ht++){let nt=ht/fs,R=nt*nt,P=R*nt,E=3*(W*fs+ht);for(let L=0;L<3;L++){let D=O(X,W-1,L),G=O(X,W,L),H=O(X,W+1,L),et=O(X,W+2,L);N[E+L]=.5*(2*G+(H-D)*nt+(2*D-5*G+4*H-et)*R+(3*G-D-3*H+et)*P)}}for(let W=0;W<3;W++)N[3*(z-1)+W]=O(X,e-1,W);let tt=p[X*3],Z=p[X*3+1],pt=p[X*3+2];for(let W=0;W+1<z;W++){let ht=W/fs,nt=(W+1)/fs,R=3*W,P=3*(W+1);for(let L=0;L<4;L++){let D=L>=2,G=D?P:R,H=D?R:P;m[V*3]=N[G],m[V*3+1]=N[G+1],m[V*3+2]=N[G+2],y[V*3]=N[H],y[V*3+1]=N[H+1],y[V*3+2]=N[H+2],A[V*3]=tt,A[V*3+1]=Z,A[V*3+2]=pt,M[V]=L%2?1:-1,C[V]=D?1:0,T[V]=D?nt:ht,v[V]=nt,V++}let E=V-4;b[j]=E,b[j+1]=E+1,b[j+2]=E+2,b[j+3]=E+1,b[j+4]=E+3,b[j+5]=E+2,j+=6}}let U=new Te;U.setAttribute("position",new pe(m,3)),U.setAttribute("aOther",new pe(y,3)),U.setAttribute("aRain",new pe(A,3,!0)),U.setAttribute("aSide",new pe(M,1)),U.setAttribute("aEnd",new pe(C,1)),U.setAttribute("aT",new pe(T,1)),U.setAttribute("aTq",new pe(v,1)),U.setIndex(new pe(b,1)),this.mat=new Re({vertexShader:Rx,fragmentShader:Px,transparent:!0,depthWrite:!1,depthTest:u,side:pn,uniforms:{uFrame:{value:0},uWidth:{value:r},uTaper:{value:a},uFade:{value:o??a},uWindow:{value:c},uBias:{value:l},uAlpha:{value:1},uUseSolid:{value:h?1:0},uSolid:{value:h||[1,1,1]},uRes:{value:[1,1]}}}),this.mesh=new fn(U,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.count=s.length}setFrame(t){this.mat.uniforms.uFrame.value=t}setView(t,e,i){this.mat.uniforms.uRes.value=[t,e],this.mat.uniforms.uWidth.value=this.width*i}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}};var dh=`
uniform float uPx, uBias;
attribute vec3 aRain;
varying vec3 vC;
void main() {
  vec4 m = modelViewMatrix * vec4(position, 1.0);
  m.xyz *= 1.0 - uBias;
  gl_Position = projectionMatrix * m;
  gl_PointSize = uPx;
  vC = aRain;
}`,ph=`
uniform float uAlpha;
varying vec3 vC;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  gl_FragColor = vec4(r > 0.34 ? vC * 0.35 : vC, uAlpha);
}`,Ix=`
uniform float uPx;
void main() { gl_PointSize = uPx; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Lx=`
uniform vec3 uColor; uniform float uRing;
void main() {
  vec2 d = gl_PointCoord - 0.5; float r = length(d);
  if (r > 0.5) discard;
  gl_FragColor = vec4(uRing > 0.5 && r > 0.34 ? vec3(1.0) : uColor, 1.0);
}`,Nx=2,cd=5.5,Dx=6,Fx=3,hd=.3,ds=class{constructor(t,e,{count:i=300,window:s=8,bias:r=.01}={}){this.tr=t,this.T=e,this.N=t.N,this.window=s,this.frame=0,this.selected=-1,this.bias=r,this.dpr=1,this.res=[1,1],this.group=new $e;let a=t.__spread||(t.__spread={});this.ids=a[i]||(a[i]=dl(t,i)),this.tails=new gn(t,e,{ids:this.ids,width:Nx,taper:.5,fade:0,window:s,bias:r}),this.tails.mesh.renderOrder=2;let o=this.ids.length,c=new Te,l=t.rainbow,h=new Uint8Array(3*o);this.ids.forEach((d,p)=>{h[3*p]=l[3*d],h[3*p+1]=l[3*d+1],h[3*p+2]=l[3*d+2]});let u=new pe(new Float32Array(3*o),3);u.setUsage(Xs),c.setAttribute("position",u),c.setAttribute("aRain",new pe(h,3,!0)),this.dots=new Nn(c,new Re({vertexShader:dh,fragmentShader:ph,transparent:!0,depthWrite:!1,uniforms:{uPx:{value:cd},uBias:{value:r},uAlpha:{value:1}}})),this.dots.renderOrder=3;let f=new Te;f.setAttribute("position",new pe(new Float32Array(3),3)),this.hiMark=new Nn(f,new Re({vertexShader:Ix,fragmentShader:Lx,depthTest:!1,transparent:!0,uniforms:{uPx:{value:14},uColor:{value:[1,1,1]},uRing:{value:1}}})),this.hiMark.renderOrder=7,this.hi=[];for(let d of[this.tails.mesh,this.dots,this.hiMark])d.frustumCulled=!1,this.group.add(d);this.hiMark.visible=!1,this.update()}objects(){return[this.group]}setWindow(t){this.window=t,this.tails.mat.uniforms.uWindow.value=t}setTrails(t){this.trailsOn=!!t,this.tails.mesh.visible=this.trailsOn}setFrame(t){this.frame=t,this.update()}setView(t,e,i){this.dpr=i,this.res=[t,e],this.tails.setView(t,e,i);for(let s of this.hi)s.setView(t,e,i);this.dots.material.uniforms.uPx.value=cd*i,this.hiMark.material.uniforms.uPx.value=14*i}setDpr(t){this.setView(this.res[0],this.res[1],t)}framePos(t){return this.tr.pos.subarray(t*this.N*3,(t+1)*this.N*3)}update(){let t=this.frame,e=this.N,i=this.tr.pos,s=this.dots.geometry.attributes.position;if(this.tails.setFrame(t),this.ids.forEach((r,a)=>{let o=(t*e+r)*3;s.array[3*a]=i[o],s.array[3*a+1]=i[o+1],s.array[3*a+2]=i[o+2]}),s.needsUpdate=!0,this.selected>=0){let r=(t*e+this.selected)*3,a=this.hiMark.geometry.attributes.position;a.array[0]=i[r],a.array[1]=i[r+1],a.array[2]=i[r+2],a.needsUpdate=!0}}pick(t,e,i,s,r,a=14){let c=t.projectionMatrix.clone().multiply(t.matrixWorldInverse).multiply(e).elements,l=this.framePos(this.frame),h=-1,u=a*a;for(let f=0;f<this.N;f++){let d=l[3*f],p=l[3*f+1],_=l[3*f+2],g=c[3]*d+c[7]*p+c[11]*_+c[15];if(g<=1e-6)continue;let m=((c[0]*d+c[4]*p+c[8]*_+c[12])/g*.5+.5)*i.width,y=(.5-(c[1]*d+c[5]*p+c[9]*_+c[13])/g*.5)*i.height,A=(m-s)*(m-s)+(y-r)*(y-r);A<u&&(u=A,h=f)}return h}select(t){this.selected=t;for(let s of this.hi)this.group.remove(s.mesh),s.dispose();this.hi=[];let e=t>=0;if(this.hiMark.visible=e,this.tails.mat.uniforms.uAlpha.value=e?hd:1,this.dots.material.uniforms.uAlpha.value=e?hd:1,!e)return;let i=[0,1,2].map(s=>this.tr.rainbow[t*3+s]/255);this.hi=[[Dx,[1,1,1]],[Fx,i]].map(([s,r],a)=>{let o=new gn(this.tr,this.T,{ids:[t],width:s,taper:1,fade:1,solid:r,depthTest:!1});return o.setFrame(this.T-1),o.mesh.renderOrder=5+a,o.setView(this.res[0],this.res[1],this.dpr),this.group.add(o.mesh),o}),this.hiMark.material.uniforms.uColor.value=i,this.update()}drawProjected(t,e,i,s,r,a,o=null){mh(this,t,e,i,s,r,a,o)}dispose(t=!1){let e=[this.tails.mat,...this.hi.map(i=>i.mat),this.dots.material,this.hiMark.material];for(let i of[this.tails.mesh.geometry,...this.hi.map(s=>s.mesh.geometry),this.dots.geometry,this.hiMark.geometry])i.dispose();if(!t)for(let i of e)i.dispose();return t?e:[]}};function mh(n,t,e,i,s,r,a,o=null,c=null){let l=t.getContext("2d"),h=t.width,u=t.height;if(!h||!u)return;let f=o||[0,0,1,1],d=f[2]-f[0],p=f[3]-f[1];if(l.clearRect(0,0,h,u),e&&e.readyState>=2){let nt=e.videoWidth,R=e.videoHeight;try{l.drawImage(e,f[0]*nt,f[1]*R,d*nt,p*R,0,0,h,u)}catch{}}l.fillStyle="rgba(0, 0, 0, 0.42)",l.fillRect(0,0,h,u);let[_,g,m,y]=i,A=n.N,M=n.frame,C=n.tr.rainbow,T=h/(s*d),v=u/(r*p),b=f[0]*s,z=f[1]*r,N=6,O=Math.ceil(s/N),V=Math.ceil(r/N);(!n.zb||n.zb.length!==O*V)&&(n.zb=new Float32Array(O*V));let j=n.zb.fill(1/0),U=n.tr.pos,X=[0,0,0],tt=c?(nt,R)=>c(nt,R,X):(nt,R)=>{let P=(nt*A+R)*3;return X[0]=U[P],X[1]=U[P+1],X[2]=U[P+2],X},Z=nt=>{let R=nt[2];if(!(R>1e-6))return-1;let P=(_*nt[0]/R+m)/N|0,E=(g*nt[1]/R+y)/N|0;return P>=0&&E>=0&&P<O&&E<V?E*O+P:-1};for(let nt=0;nt<A;nt++){let R=tt(M,nt),P=Z(R);P>=0&&R[2]<j[P]&&(j[P]=R[2])}let pt=(nt,R)=>{let P=tt(nt,R),E=P[2];return E>1e-6?[(_*P[0]/E+m-b)*T,(g*P[1]/E+y-z)*v]:null},W=n.trailsOn===!1?0:Math.min(n.window,M),ht=Math.max(1.5,2*a);l.lineCap="round",l.lineJoin="round",l.lineWidth=Math.max(1,1.2*a);for(let nt of n.ids){let R=tt(M,nt),P=Z(R);if(P<0||R[2]>j[P]*1.03)continue;let E=`rgb(${C[nt*3]},${C[nt*3+1]},${C[nt*3+2]})`;if(W>0){l.strokeStyle=E;for(let D=M-W;D<M;D++){let G=pt(D,nt),H=pt(D+1,nt);!G||!H||(l.globalAlpha=.9*(D-(M-W)+1)/W,l.beginPath(),l.moveTo(G[0],G[1]),l.lineTo(H[0],H[1]),l.stroke())}}let L=pt(M,nt);l.globalAlpha=1,l.fillStyle=E,l.beginPath(),l.arc(L[0],L[1],ht,0,6.2832),l.fill()}if(n.selected>=0){let nt=n.selected;l.globalAlpha=1,l.lineWidth=Math.max(1.5,2*a);for(let[P,E]of[["rgba(0,0,0,0.6)",2*a],["#fff",0]]){l.strokeStyle=P,l.lineWidth=Math.max(1.5,2*a)+E,l.beginPath();let L=!1;for(let D=0;D<n.T;D++){let G=pt(D,nt);G&&(L?l.lineTo(G[0],G[1]):l.moveTo(G[0],G[1]),L=!0)}l.stroke()}let R=pt(M,nt);if(R){let P=`rgb(${C[nt*3]},${C[nt*3+1]},${C[nt*3+2]})`;l.fillStyle="#fff",l.beginPath(),l.arc(R[0],R[1],4.5*a,0,6.2832),l.fill(),l.fillStyle=P,l.beginPath(),l.arc(R[0],R[1],3*a,0,6.2832),l.fill()}}l.globalAlpha=1}function dt(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?i.className=r:s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&i.append(s);return i}var ti=(n,t="")=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${t}>${n}</svg>`,bn={play:ti('<path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/>'),pause:ti('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>'),camera:ti('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),image:ti('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 16l5-5 4 4 3-3 5 5"/>'),zoomOut:ti('<circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2L20 20M7.6 10.5h5.8"/>'),zoomIn:ti('<circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2L20 20M7.6 10.5h5.8M10.5 7.6v5.8"/>'),home:ti('<path d="M3.8 11.2L12 4.5l8.2 6.7"/><path d="M6.3 9.4V19.3h4V14.5h3.4v4.8h4V9.4"/>'),rotate:ti('<path d="M8 5.3L12 3l4 2.3v4.6L12 12.2 8 9.9z"/><path d="M8 5.3l4 2.3 4-2.3M12 7.6v4.6"/><path d="M6.4 18.6C4.3 17.8 3 16.6 3 15.2c0-1.9 2.4-3.5 5.9-4.2M15.1 11C18.6 11.7 21 13.3 21 15.2c0 2.5-4 4.5-9 4.5h-.4"/><path d="M13.7 17.4l-2.3 2.3 2.3 2.2"/>'),fullscreen:ti('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),fullscreenExit:ti('<path d="M9 4v5H4M15 4v5h5M15 20v-5h5M9 20v-5H4"/>')};function Zs(n,t,e,i={}){let s=dt("button",{type:"button",class:"c4v-ibtn"+(i.cls?" "+i.cls:""),"aria-label":t,title:i.title||t,html:bn[n],onclick:e});return i.pressed!=null&&s.setAttribute("aria-pressed",String(!!i.pressed)),s}function Ks(n,t){n.setAttribute("aria-pressed",String(!!t))}var Xi=()=>typeof document<"u"&&(document.fullscreenElement||document.webkitFullscreenElement)||null,ud=n=>!!(n&&(n.requestFullscreen||n.webkitRequestFullscreen)&&(document.fullscreenEnabled||document.webkitFullscreenEnabled));function fd(n){try{return Promise.resolve(n.requestFullscreen?n.requestFullscreen({navigationUI:"hide"}):n.webkitRequestFullscreen()).catch(()=>{})}catch{return Promise.resolve()}}function dd(){try{return Promise.resolve(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()).catch(()=>{})}catch{return Promise.resolve()}}function Xr(n,t,e,i){let s=dt("div",{class:"c4v-seg",role:"radiogroup","aria-label":n}),r=t.map(o=>dt("button",{type:"button",role:"radio",class:"c4v-seg-btn","data-value":o.value,"aria-checked":String(o.value===e),tabindex:o.value===e?"0":"-1",text:o.label,"aria-label":o.label,title:o.title||null,onclick:()=>a(o.value,!0)})),a=(o,c)=>{r.forEach(l=>{let h=l.dataset.value===String(o);l.setAttribute("aria-checked",String(h)),l.tabIndex=h?0:-1}),c&&i(o)};return s.addEventListener("keydown",o=>{let c=r.findIndex(f=>f.getAttribute("aria-checked")==="true"),l=o.key==="ArrowRight"||o.key==="ArrowDown"?1:o.key==="ArrowLeft"||o.key==="ArrowUp"?-1:0;if(!l)return;o.preventDefault(),o.stopPropagation();let h=(c+l+r.length)%r.length;r[h].focus();let u=t[h].value;a(u,!0)}),s.append(...r),s.set=o=>a(o,!1),s}function pd(n,t,e,i={}){let s=dt("input",{type:"checkbox",class:"c4v-check-box"});s.checked=!!t,s.addEventListener("change",()=>e(s.checked));let r=dt("label",{class:"c4v-check"+(i.cls?" "+i.cls:""),title:i.title||null},s,dt("span",{class:"c4v-check-t",text:n}));return r.set=a=>{s.checked=!!a},r.input=s,r}function pl(n,{min:t,max:e,step:i=1,value:s,fmt:r=u=>String(u),labelFmt:a=null,aria:o=null,out:c=!0,cls:l=""},h){let u=c?dt("output",{class:"c4v-out","aria-hidden":"true",text:r(s)}):null,f=dt("span",{class:"c4v-lab","aria-hidden":"true",text:n}),d=dt("input",{type:"range",min:t,max:e,step:i,value:s,"aria-label":o||n,class:"c4v-range"}),p=()=>{let g=+d.value;return u&&(u.textContent=r(g)),a&&(f.textContent=a(g)),d.setAttribute("aria-valuetext",a?a(g):r(g)),d.style.setProperty("--fill",`${(g-t)/Math.max(1e-9,d.max-t)*100}%`),g};d.addEventListener("input",()=>h(p())),d.addEventListener("keydown",g=>g.stopPropagation());let _=dt("label",{class:"c4v-slider "+l},f,d,u);return p(),_.input=d,_.set=(g,m)=>{m!=null&&(d.max=m),d.value=g,p()},_}function md(n,t,e,i){let s=dt("div",{class:"c4v-panes","data-n":String(t.length+(i?1:0))});i&&s.append(i);let r=t.map(a=>{let c=dt("div",{class:"c4v-pane"+(a==="ours"?" is-ours":""),"data-method":a},e(a));return s.append(c),{method:a,el:c,rect:{x:0,y:0,width:1,height:1}}});return n.append(s),{grid:s,panes:r}}function gd(n,t){let e=n.getBoundingClientRect();for(let i of t){let s=i.el.getBoundingClientRect();i.rect={x:s.left-e.left,y:s.top-e.top,width:Math.max(1,s.width),height:Math.max(1,s.height)}}return e}function vd(n,t,e,i){let s=t.getBoundingClientRect(),r=e-s.left,a=i-s.top;return n.find(o=>r>=o.rect.x&&r<o.rect.x+o.rect.width&&a>=o.rect.y&&a<o.rect.y+o.rect.height)||null}function _d(n,t,e,i,s,r=null){let a=i.dpr,o=i.bufH,c=Math.floor(i.w*a),l=Math.floor(i.h*a);n.setScissorTest(!0),n.setScissor(0,o-l,c,l),n.setClearColor(0,0),n.clear(),r&&n.setClearColor(r,1);for(let h of t){let{x:u,y:f,width:d,height:p}=h.rect,_=Math.round(u*a),g=Math.round(d*a),m=Math.round(p*a),y=o-Math.round(f*a)-m;n.setViewport(_,y,g,m),n.setScissor(_,y,g,m),s(h),n.render(h.scene,e)}r&&n.setClearColor(0,0),n.setScissorTest(!1)}function qr(){"use strict";function n(R,P){let E=P.frames||1,L=P.n,D=P.comp||1,G=E*D*L,H;if(P.dtype==="u16")if(H=new Uint16Array(G),P.shuffle){let ct=P.offset,J=P.bytes>>1;for(let $=0;$<G;$++)H[$]=R[ct+$]|R[ct+J+$]<<8}else H.set(new Uint16Array(R.slice(P.offset,P.offset+P.bytes).buffer));else H=R.slice(P.offset,P.offset+P.bytes);if(P.delta)for(let ct=0,J=E*D;ct<J;ct++){let $=ct*L;for(let vt=1;vt<L;vt++)H[$+vt]+=H[$+vt-1]}if(P.tdelta){let ct=D*L;for(let J=1;J<E;J++){let $=J*ct,vt=$-ct;for(let gt=0;gt<ct;gt++)H[$+gt]+=H[vt+gt]}}if(D===1)return H;let et=new H.constructor(G);for(let ct=0;ct<E;ct++)for(let J=0;J<D;J++){let $=(ct*D+J)*L,vt=ct*L*D+J;for(let gt=0;gt<L;gt++)et[vt+gt*D]=H[$+gt]}return et}function t(R,P){let E=R.length>>1,L=new Int8Array(E*3),D=P||127;for(let G=0;G<E;G++){let H=R[2*G]<128?R[2*G]:R[2*G]-256,et=R[2*G+1]<128?R[2*G+1]:R[2*G+1]-256,ct=H/D,J=et/D,$=1-Math.abs(ct)-Math.abs(J);if($<0){let gt=ct,Rt=J;ct=(1-Math.abs(Rt))*(gt>=0?1:-1),J=(1-Math.abs(gt))*(Rt>=0?1:-1)}let vt=Math.sqrt(ct*ct+J*J+$*$);L[3*G]=Math.floor(127*(ct/vt)+.5),L[3*G+1]=Math.floor(127*(J/vt)+.5),L[3*G+2]=Math.floor(127*($/vt)+.5)}return L}function e(R,P){let E=n(R,P),L=P.enc||"raw";if(L==="raw")return E;if(L==="oct")return t(E,P.levels);if(L==="q"){let D=P.comp||1,G=new Float32Array(E.length),H=P.min,et=P.step;for(let ct=0;ct<E.length;ct++){let J=ct%D;G[ct]=H[J]+E[ct]*et[J]}return G}throw new Error("unknown buffer encoding "+L)}function i(R){let P=new Map,E=0;for(let L of R.buffers||[])L.name==="ray.z"||L.name==="free.pos"?P.set(L.frame,(P.get(L.frame)||0)+L.n):(L.name==="track.pos"||L.name==="bg.pos")&&(E+=L.n);return Math.max(E,...P.values(),0)}let s=255;function*r(R,P,E,L){let[D,G,H,et]=P.K,ct=P.W,J=[],$=[],vt=[],gt=null,Rt=0,_t=0,Wt=1;if(E["ray.count"]){gt=n(R,E["ray.count"]);let Tt=E["ray.z"],Q=n(R,Tt),St=Tt.min[0],mt=Tt.step[0],bt=0;for(let At=0;At<gt.length;At++)Rt+=gt[At],gt[At]>bt&&(bt=gt[At]),gt[At]&&_t++;if(Rt!==Q.length)throw new Error("ray.count sums to "+Rt+", ray.z has "+Q.length);yield;let w=new Int32Array(bt+1);for(let At=0;At<gt.length;At++)for(let Xt=0;Xt<gt[At];Xt++)w[Xt+1]++;for(let At=0;At<bt;At++)w[At+1]+=w[At];let x=new Int32Array(Rt),B=w.slice(0,bt);for(let At=0;At<gt.length;At++)for(let Xt=0;Xt<gt[At];Xt++)x[B[Xt]++]=At;let ut=new Uint8Array(Rt),rt=0,xt=0;for(xt=0;xt<Rt;xt++){let At=x[xt],Xt=At/ct|0,wt=At-Xt*ct;(L===1||Xt%L===0&&wt%L===0)&&(ut[xt]=1,rt++)}let Ct=new Float32Array(3*rt),at=new Uint8Array(rt);xt=0;let st=0,Nt=[4,3,2].map(At=>({g:At,ok:!0})),F=!0,lt=0,ot=Math.ceil(ct/8),Dt=new Uint8Array(ot*Math.ceil(gt.length/ct/8)),Pt=0;for(let At=0;At<gt.length;At++){if(!gt[At])continue;let Xt=At/ct|0,wt=At-Xt*ct;if(L>1&&(Xt%L||wt%L))continue;lt++;for(let $t of Nt)$t.ok&&(Xt%$t.g||wt%$t.g)&&($t.ok=!1);F&&(Xt+wt)%2&&(F=!1);let qt=(Xt>>3)*ot+(wt>>3);Dt[qt]||(Dt[qt]=1,Pt++)}yield;let Lt=Nt.find(At=>At.ok);if(Wt=lt?Lt?Lt.g:F?Math.SQRT2:1:1,Wt===1&&lt){let At=Math.sqrt(Pt*64/lt);At>1.25&&(Wt=Math.min(8,At))}for(let At=0;At<bt;At++)for(xt=w[At];xt<w[At+1];xt++){if(!ut[xt])continue;let Xt=x[xt],wt=Xt/ct|0,qt=Xt-wt*ct,$t=St+Q[xt]*mt;Ct[3*st]=(qt-H)*$t/D,Ct[3*st+1]=(wt-et)*$t/G,Ct[3*st+2]=$t,at[st]=At,st++}J.push(Ct),$.push(at),vt.push(ut)}yield;let yt=null;if(E["free.pos"]){let Tt=e(R,E["free.pos"]),Q=Tt.length/3,St=L*L;yt=E["free.layer"]?n(R,E["free.layer"]):null;let mt=new Uint8Array(Q),bt=0;for(let B=0;B<Q;B+=St)mt[B]=1,bt++;let w=new Float32Array(3*bt),x=new Uint8Array(bt);for(let B=0,ut=0;B<Q;B++)mt[B]&&(w[3*ut]=Tt[3*B],w[3*ut+1]=Tt[3*B+1],w[3*ut+2]=Tt[3*B+2],x[ut]=yt?yt[B]:s,ut++);J.push(w),$.push(x),vt.push(mt)}let Mt=(Tt,Q)=>{let St=Tt.reduce((w,x)=>w+x.length,0),mt=new Q(St),bt=0;for(let w of Tt)mt.set(w,bt),bt+=w.length;return mt},ft=Mt(J,Float32Array),Ft=Mt($,Uint8Array),Et=Mt(vt,Uint8Array),It=Et.length,I=Ft.length;yield;let Bt=null;if(E.col){let Tt=n(R,E.col);Bt=new Uint8Array(3*I);let Q=0,St=0;for(let mt=0;mt<It;mt++){let bt=mt<Rt?mt<_t:!!(yt&&yt[mt-Rt]===0);Et[mt]&&(bt&&(Bt[3*St]=Tt[3*Q],Bt[3*St+1]=Tt[3*Q+1],Bt[3*St+2]=Tt[3*Q+2]),St++),bt&&Q++}}yield;let Ut=null;if(E.nrm){let Tt=e(R,E.nrm);Ut=new Int8Array(3*I);for(let Q=0,St=0;Q<It;Q++)Et[Q]&&(Ut[3*St]=Tt[3*Q],Ut[3*St+1]=Tt[3*Q+1],Ut[3*St+2]=Tt[3*Q+2],St++)}return{pos:ft,col:Bt,layer:Ft,nrm:Ut,pitch:Wt}}let a=[[0,[1,0,.16]],[.03,[1,0,0]],[.215,[1,1,0]],[.4,[0,1,0]],[.586,[0,1,1]],[.77,[0,0,1]],[.954,[1,0,1]],[1,[1,0,.75]]];function o(R){R=Math.min(255,Math.max(0,Math.floor(Math.min(1,Math.max(0,R))*256)))/255;let P=0;for(;P<a.length-2&&R>a[P+1][0];)P++;let[E,L]=a[P],[D,G]=a[P+1],H=(R-E)/Math.max(1e-9,D-E),et=[0,1,2].map(_t=>L[_t]+(G[_t]-L[_t])*H),ct=Math.max(...et),J=Math.min(...et),$=ct>0?(ct-J)/ct:0,vt=ct*.78,gt=vt*(1-$*.65),Rt=ct-J;return et.map(_t=>Math.round((Rt>0?gt+(_t-J)/Rt*(vt-gt):vt)*255))}function c(R,P,E){let L=R.length/3,D=new Uint8Array(L*3),[,G,,H]=P;for(let et=0;et<L;et++){let ct=R[3*et+2],J=ct>1e-6?G*R[3*et+1]/ct+H:0,$=o(J/E);D[3*et]=$[0],D[3*et+1]=$[1],D[3*et+2]=$[2]}return D}function l(R,P,E,L,D){let G=0;for(let H of L){let et=E.get(H),ct=et["free.pos"]?Math.ceil(et["free.pos"].n/(D*D)):0;if(et["ray.count"]&&et["ray.z"]&&et["ray.z"].n){let J=n(R,et["ray.count"]),$=P.W;for(let vt=0;vt<J.length;vt++)if(J[vt]){let gt=vt/$|0;gt%D===0&&(vt-gt*$)%D===0&&(ct+=J[vt])}}ct>G&&(G=ct)}return G}function*h(R,P,E,L=0,D={}){if(P.raw_bytes&&E.length!==P.raw_bytes)throw new Error("pack "+R+": inflated "+E.length+" B, header says "+P.raw_bytes);let G=P.lod||{},H=Math.max(0,Math.min(L,(G.strides||G.prefix||[0]).length-1)),et=G.strides?G.strides[H]:1,ct=new Map;for(let _t of P.buffers||[]){let Wt=_t.frame==null?"g":_t.frame;ct.has(Wt)||ct.set(Wt,{}),ct.get(Wt)[_t.name]=_t}let J=[...ct.keys()].filter(_t=>_t!=="g").sort((_t,Wt)=>_t-Wt),$=J.some(_t=>ct.get(_t)["ray.z"]&&ct.get(_t)["ray.z"].n);if(D.maxPts&&G.strides&&$&&J.length===1)for(;et<8&&l(E,P,ct,J,et)>1.05*D.maxPts;)et++;let vt=[];for(let _t of J)vt.push(yield*r(E,P,ct.get(_t),et)),yield;let gt={id:P.id||R,mode:P.mode,method:P.method,T:P.T||1,fps:P.fps,W:P.W,H:P.H,K:P.K,bbox:P.bbox,depthRange:P.depth_range,layers:P.layers,frames:vt,track:null,background:null,cameras:P.cameras?P.cameras.map(_t=>Float32Array.from(_t)):null,header:P,stride:et},Rt=ct.get("g")||{};if(Rt["track.pos"]){let _t=Rt["track.pos"],Wt=_t.frames||1,yt=_t.n,Mt=e(E,_t),ft=G.prefix?Math.min(yt,G.prefix[H]):yt,Ft=n(E,Rt["track.layer0"]),Et=new Uint8Array(3*yt);if(Rt["track.col0"]){let Bt=n(E,Rt["track.col0"]);for(let Ut=0,Tt=0;Ut<yt;Ut++)Ft[Ut]===0&&(Et[3*Ut]=Bt[3*Tt],Et[3*Ut+1]=Bt[3*Tt+1],Et[3*Ut+2]=Bt[3*Tt+2],Tt++)}let It=Mt;if(ft<yt){It=new Float32Array(Wt*ft*3);for(let Bt=0;Bt<Wt;Bt++)It.set(Mt.subarray(Bt*yt*3,Bt*yt*3+ft*3),Bt*ft*3)}let I=Rt["track.rainbow"]?n(E,Rt["track.rainbow"]).slice(0,3*ft):c(It.subarray(0,3*ft),P.K,P.H);gt.track={N:ft,pos:It,layer0:Ft.slice(0,ft),col0:Et.slice(0,3*ft),rainbow:I}}return yield,Rt["bg.pos"]&&(gt.background={pos:e(E,Rt["bg.pos"]),col:Rt["bg.col"]?n(E,Rt["bg.col"]):null}),gt}function u(R,P){let E=R.pos.length/3;if(!P||E<=P)return{frame:R,stride:1};let L=Math.ceil(E/P),D=Math.ceil(E/L),G=(H,et)=>{if(!H)return H;let ct=new H.constructor(D*et);for(let J=0,$=0;J<E;J+=L,$++)for(let vt=0;vt<et;vt++)ct[$*et+vt]=H[J*et+vt];return ct};return{frame:{pos:G(R.pos,3),col:G(R.col,3),layer:G(R.layer,1),nrm:G(R.nrm,3)},stride:L}}let f=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],d=R=>f.reduce((P,E,L)=>E<R?P|1<<L:P,0);function p(R,P,E){let L=[];for(let D=0;D<16;D++)if(R&1<<D)for(let G=-4;G<=4;G+=4)for(let H=-4;H<=4;H+=4)L.push(((D>>2)+G)*E,((D&3)+H)*P);return L}let _=new Map;function g(R,P=1,E=1){let L=R+":"+P.toFixed(4)+":"+E.toFixed(4);if(_.has(L))return _.get(L);let D=p(R,P,E),G=0;for(let H=0;H<32&&D.length;H++)for(let et=0;et<32;et++){let ct=H*.125*E,J=et*.125*P,$=1/0;for(let vt=0;vt<D.length;vt+=2){let gt=ct-D[vt],Rt=J-D[vt+1],_t=Rt*Rt+gt*gt;_t<$&&($=_t)}$>G&&(G=$)}return G=D.length?Math.sqrt(G):4*Math.hypot(P,E),_.set(L,G),G}function m(R){let P=p(R,1,1),E=[];for(let L=0;L<16;L++){if(!(R&1<<L))continue;let D=L>>2,G=L&3,H=1/0;for(let et=0;et<P.length;et+=2){let ct=Math.hypot(P[et]-D,P[et+1]-G);ct>1e-9&&ct<H&&(H=ct)}E.push(H)}return E.sort((L,D)=>L-D),E.length?E[E.length>>1]:1}function y(R){R.sort();let P=[],E=R[0],L=1;for(let _t=1;_t<R.length;_t++)R[_t]-R[_t-1]>.35&&(P.push(E/L),E=0,L=0),E+=R[_t],L++;if(P.push(E/L),P.length<8)return null;let D=[];for(let _t=1;_t<P.length;_t++)D.push(P[_t]-P[_t-1]);D.sort((_t,Wt)=>_t-Wt);let G=D[D.length>>1];if(!(G>.5))return null;let H=0,et=0,ct=0,J=0,$=0,vt=P.length;for(let _t=0;_t<vt;_t++)_t&&(H+=Math.max(1,Math.round((P[_t]-P[_t-1])/G))),et+=H,ct+=P[_t],J+=H*H,$+=H*P[_t];let gt=vt*J-et*et,Rt=gt>0?(vt*$-et*ct)/gt:G;return{o:(ct-Rt*et)/vt,step:Rt}}let A=R=>(R%4+4)%4;function M(R,P){if(!P||!R||!R.pos.length)return null;let[E,L,D,G]=P,H=R.pos.length/3,et=255;for(let Et=0;Et<H;Et++)R.layer[Et]<et&&(et=R.layer[Et]);let ct=[],J=[],$=Math.max(1,Math.floor(H/2e5));for(let Et=0;Et<H;Et+=$){if(R.layer[Et]!==et)continue;let It=R.pos[3*Et+2];It>1e-6&&(ct.push(E*R.pos[3*Et]/It+D),J.push(L*R.pos[3*Et+1]/It+G))}if(ct.length<64)return null;let vt=y(Float64Array.from(ct)),gt=y(Float64Array.from(J));if(!vt||!gt)return null;let Rt={u0:vt.o,pu:vt.step,v0:gt.o,pv:gt.step},_t=new Float64Array(16),Wt=0;for(let Et=0;Et<ct.length;Et++){let It=(ct[Et]-Rt.u0)/Rt.pu,I=(J[Et]-Rt.v0)/Rt.pv,Bt=Math.round(It),Ut=Math.round(I);Math.abs(It-Bt)<.25&&Math.abs(I-Ut)<.25&&Wt++,_t[A(Ut)*4+A(Bt)]++}if(Wt<.85*ct.length)return null;let yt=Math.max(..._t);Rt.mask=0;for(let Et=0;Et<16;Et++)_t[Et]>=.25*yt&&(Rt.mask|=1<<Et);let Mt=new Set,ft=new Set;for(let Et=0;Et<ct.length;Et++){let It=Math.round((ct[Et]-Rt.u0)/Rt.pu)+4096,I=Math.round((J[Et]-Rt.v0)/Rt.pv)+4096;Mt.add(I*16384+It),ft.add((I>>2)*4096+(It>>2))}let Ft=0;for(let Et=0;Et<16;Et++)Rt.mask&1<<Et&&Ft++;return Rt.fill=Mt.size/Math.max(1,ft.size*Ft),Rt.irregular=Rt.fill<.5,Rt.R=g(Rt.mask,Rt.pu,Rt.pv),Rt.pitch=Math.SQRT2*Rt.R,Rt}function C(R,P,E,L){let D=R.pos.length/3;if(!P||D<=1.05*P)return{frame:R,scale:1};let G=null,H=0,et=1;if(E&&L){let[J,$,vt,gt]=L,Rt=new Uint8Array(D),_t=new Float64Array(17);for(let Mt=0;Mt<D;Mt++){let ft=R.pos[3*Mt+2],Ft=ft>1e-6?J*R.pos[3*Mt]/ft+vt:0,Et=ft>1e-6?$*R.pos[3*Mt+1]/ft+gt:0;Rt[Mt]=f[A(Math.round((Et-E.v0)/E.pv))*4+A(Math.round((Ft-E.u0)/E.pu))],_t[Rt[Mt]+1]++}for(let Mt=1;Mt<=16;Mt++)_t[Mt]+=_t[Mt-1];let Wt=0;for(let Mt=1;Mt<=16;Mt++)_t[Mt]<=P&&_t[Mt]>0&&(Wt=Mt);if(Wt){let Mt=g(E.mask&d(Wt),E.pu,E.pv);for(let ft=1;ft<Wt;ft++)if(_t[ft]>0&&E.mask&d(ft)&&g(E.mask&d(ft),E.pu,E.pv)<=Mt+1e-6){Wt=ft;break}}let yt=E.mask&d(Wt);if(Wt&&yt){G=new Uint8Array(D);for(let Mt=0;Mt<D;Mt++)Rt[Mt]<Wt&&(G[Mt]=1,H++);et=g(yt,E.pu,E.pv)/E.R}}if(!G){let J=Math.ceil(D/P);G=new Uint8Array(D);for(let $=0;$<D;$+=J)G[$]=1,H++;et=Math.sqrt(J)}let ct=(J,$)=>{if(!J)return J;let vt=new J.constructor(H*$);for(let gt=0,Rt=0;gt<D;gt++)if(G[gt]){for(let _t=0;_t<$;_t++)vt[Rt*$+_t]=J[gt*$+_t];Rt++}return vt};return{frame:{pos:ct(R.pos,3),col:ct(R.col,3),layer:ct(R.layer,1),nrm:ct(R.nrm,3)},scale:et}}function T(R){let P=[[R[0],R[1],R[2]],[R[4],R[5],R[6]],[R[8],R[9],R[10]]],E=[R[3],R[7],R[11]],L=[0,1,2].map(D=>-(P[0][D]*E[0]+P[1][D]*E[1]+P[2][D]*E[2]));return{R:P,t:E,C:L}}function v(R,P,E,L,D=4){if(!E.K)return 2.5;let[G,H,et,ct]=E.K,J=Math.ceil(E.W/D),$=Math.ceil(E.H/D),vt=new Uint8Array(J*$),gt=R.length/3,Rt=Math.max(1,Math.floor(gt/2e5)),_t=255;if(P)for(let ft=0;ft<gt;ft++)P[ft]<_t&&(_t=P[ft]);let Wt=0,yt=0;for(let ft=0;ft<gt;ft+=Rt){if(P&&P[ft]!==_t)continue;let Ft=R[3*ft],Et=R[3*ft+1],It=R[3*ft+2];if(L){let Ut=L.R,Tt=L.t,Q=Ft,St=Et,mt=It;Ft=Ut[0][0]*Q+Ut[0][1]*St+Ut[0][2]*mt+Tt[0],Et=Ut[1][0]*Q+Ut[1][1]*St+Ut[1][2]*mt+Tt[1],It=Ut[2][0]*Q+Ut[2][1]*St+Ut[2][2]*mt+Tt[2]}if(It<=1e-6)continue;let I=Math.floor((G*Ft/It+et)/D),Bt=Math.floor((H*Et/It+ct)/D);I<0||Bt<0||I>=J||Bt>=$||(Wt++,vt[Bt*J+I]||(vt[Bt*J+I]=1,yt++))}let Mt=Wt?Math.sqrt(yt*D*D/(Wt*Rt)):2.5;return Mt>.7*D&&D<16?v(R,P,E,L,D*2):Math.min(12,Math.max(1,Mt))}function*b(R,P,E){let L=Math.max(P,E),D=new Float64Array(L),G=new Float64Array(L),H=new Int32Array(L),et=new Float64Array(L+1),ct=J=>{let $=0;H[0]=0,et[0]=-1/0,et[1]=1/0;for(let vt=1;vt<J;vt++){let gt;for(;gt=(D[vt]+vt*vt-D[H[$]]-H[$]*H[$])/(2*vt-2*H[$]),!(gt>et[$]||$===0);)$--;if(gt<=et[$]){H[0]=vt,et[0]=-1/0,et[1]=1/0,$=0;continue}$++,H[$]=vt,et[$]=gt,et[$+1]=1/0}$=0;for(let vt=0;vt<J;vt++){for(;et[$+1]<vt;)$++;G[vt]=(vt-H[$])*(vt-H[$])+D[H[$]]}};for(let J=0;J<P;J++){for(let $=0;$<E;$++)D[$]=R[$*P+J];ct(E);for(let $=0;$<E;$++)R[$*P+J]=G[$];(J&63)===63&&(yield)}for(let J=0;J<E;J++){for(let $=0;$<P;$++)D[$]=R[J*P+$];ct(P);for(let $=0;$<P;$++)R[J*P+$]=G[$];(J&63)===63&&(yield)}}function*z(R,P,E,L,D=.99){let G=v(R,P,E,L);if(!E.K)return G;let[H,et,ct,J]=E.K,$=R.length/3,vt=255;if(P)for(let St=0;St<$;St++)P[St]<vt&&(vt=P[St]);let gt=[],Rt=[];for(let St=0;St<$;St++){if(P&&P[St]!==vt)continue;let mt=R[3*St],bt=R[3*St+1],w=R[3*St+2];if(L){let ut=L.R,rt=L.t,xt=mt,Ct=bt,at=w;mt=ut[0][0]*xt+ut[0][1]*Ct+ut[0][2]*at+rt[0],bt=ut[1][0]*xt+ut[1][1]*Ct+ut[1][2]*at+rt[1],w=ut[2][0]*xt+ut[2][1]*Ct+ut[2][2]*at+rt[2]}if(w<=1e-6)continue;let x=H*mt/w+ct,B=et*bt/w+J;x<-.5||B<-.5||x>E.W-.5||B>E.H-.5||(gt.push(x),Rt.push(B))}if(gt.length<64)return G;let _t=3*G,Wt=.5,yt=Math.ceil((E.W+2*_t)/Wt)+3,Mt=Math.ceil((E.H+2*_t)/Wt)+3;yt*Mt>6e6&&(Wt=1,yt=Math.ceil(E.W+2*_t)+3,Mt=Math.ceil(E.H+2*_t)+3);let ft=_t+1,Ft=new Float64Array(yt*Mt).fill(1e20);for(let St=0;St<gt.length;St++)Ft[Math.round((Rt[St]+ft)/Wt)*yt+Math.round((gt[St]+ft)/Wt)]=0;yield*b(Ft,yt,Mt);let Et=_t/Wt*(_t/Wt),It=new Float64Array(yt*Mt);for(let St=0;St<yt*Mt;St++)It[St]=Ft[St]<=Et?1e20:0;yield,yield*b(It,yt,Mt);let I=new Float64Array(400),Bt=_t/400,Ut=0;for(let St=0;St<yt*Mt;St++){if(It[St]<=Et)continue;let mt=Math.sqrt(Ft[St])*Wt;I[Math.min(399,Math.floor(mt/Bt))]++,Ut++}if(!Ut)return G;let Tt=0,Q=0;for(let St=0;St<400;St++)if(Tt+=I[St],Tt>=D*Ut){Q=(St+1)*Bt;break}return Math.min(16,Math.max(G,Math.SQRT2*Q))}function*N(R,P){let E=R.header||{},L=E.lod||{};if(R.track){let G=/^tiers(\d+)\/16$/.exec(E.decimation||""),H=L.prefix?L.prefix[0]:R.track.N;if(G){let J=Math.max(1,Math.min(16,+G[1])),$=Math.max(1,Math.min(J,Math.round(J*R.track.N/H)));return(E.spacing>0?E.spacing/m(d(J)):1)*Math.SQRT2*g(d($))}let et=R.track,ct=R.cameras?T(R.cameras[0]):null;return Math.max((E.spacing||0)*Math.sqrt(H/et.N),yield*z(et.pos.subarray(0,3*et.N),et.layer0,R,ct))}let D=R.frames&&R.frames[0];if(P&&!P.irregular)return P.pitch;if(P||E.decimation==="samples"&&D){let G=!0;for(let H=1;H<D.layer.length&&G;H++)G=D.layer[H]===D.layer[0];return(yield*z(D.pos,D.layer,R,null))*(!P&&G?Math.SQRT2:1)}return D&&D.pos.length>=192?Math.max((E.spacing||0)*(R.stride||1),yield*z(D.pos,D.layer,R,null,.97)):E.spacing>0?E.spacing*(R.stride||1):D&&D.pitch?D.pitch:1}function*O(R,P){let E=R.length/3,L=new Float32Array(E);if(E<3)return{ws:L.fill(.01),ang:.01};let D=[1/0,1/0,1/0],G=[-1/0,-1/0,-1/0];for(let yt=0;yt<E;yt++)for(let Mt=0;Mt<3;Mt++){let ft=R[3*yt+Mt];ft<D[Mt]&&(D[Mt]=ft),ft>G[Mt]&&(G[Mt]=ft)}let H=Math.max(1e-9,(G[0]-D[0])*(G[1]-D[1])*(G[2]-D[2])),et=Math.cbrt(H/E)*2,ct,J,$;for(let yt=0;yt<12;yt++){ct=[0,1,2].map(Mt=>Math.max(1,Math.ceil((G[Mt]-D[Mt])/et)+1)),J=(Mt,ft,Ft)=>(Mt*ct[1]+ft)*ct[2]+Ft,$=new Map;for(let Mt=0;Mt<E;Mt++){let ft=J(Math.floor((R[3*Mt]-D[0])/et),Math.floor((R[3*Mt+1]-D[1])/et),Math.floor((R[3*Mt+2]-D[2])/et)),Ft=$.get(ft);Ft||(Ft=[],$.set(ft,Ft)),Ft.push(Mt)}if(E/$.size<=6||ct[0]*ct[1]*ct[2]>2e9)break;et/=2}let vt=P&&P.length?P:[[0,0,0]],gt=new Float32Array(E),Rt=new Float32Array(E);for(let yt=0;yt<E;yt++){let Mt=R[3*yt],ft=R[3*yt+1],Ft=R[3*yt+2],Et=Math.floor((Mt-D[0])/et),It=Math.floor((ft-D[1])/et),I=Math.floor((Ft-D[2])/et),Bt=1/0,Ut=1/0;for(let Q=1;Q<=2&&!(Ut<=et*et*Q*Q);Q++){Bt=Ut=1/0;for(let St=-Q;St<=Q;St++)for(let mt=-Q;mt<=Q;mt++)for(let bt=-Q;bt<=Q;bt++){let w=$.get(J(Et+St,It+mt,I+bt));if(w)for(let x of w){if(x===yt)continue;let B=R[3*x]-Mt,ut=R[3*x+1]-ft,rt=R[3*x+2]-Ft,xt=B*B+ut*ut+rt*rt;xt<Bt?(Ut=Bt,Bt=xt):xt<Ut&&(Ut=xt)}}}(yt&4095)===4095&&(yield);let Tt=1/0;for(let Q of vt){let St=Mt-Q[0],mt=ft-Q[1],bt=Ft-Q[2],w=St*St+mt*mt+bt*bt;w<Tt&&(Tt=w)}Rt[yt]=Math.max(1e-4,Math.sqrt(Tt)),gt[yt]=Math.sqrt(Ut)/Rt[yt]}let _t=Array.from(gt.filter(yt=>isFinite(yt))).sort((yt,Mt)=>yt-Mt),Wt=_t.length?_t[_t.length>>1]:.01;for(let yt=0;yt<E;yt++)L[yt]=Math.min(2.5*Wt,Math.max(.3*Wt,isFinite(gt[yt])?gt[yt]:2.5*Wt))*Rt[yt];return{ws:L,ang:Wt}}function*V(R){let P=R.track,E=P?P.N:0,L=R.header||{};if(!P||!R.K||E<16)return null;let D=R.cameras?T(R.cameras[0]):null,[G,H,et,ct]=R.K,J=new Float32Array(E),$=new Float32Array(E);for(let ft=0;ft<E;ft++){let Ft=P.pos[3*ft],Et=P.pos[3*ft+1],It=P.pos[3*ft+2];if(D){let I=D.R,Bt=D.t,Ut=Ft,Tt=Et,Q=It;Ft=I[0][0]*Ut+I[0][1]*Tt+I[0][2]*Q+Bt[0],Et=I[1][0]*Ut+I[1][1]*Tt+I[1][2]*Q+Bt[1],It=I[2][0]*Ut+I[2][1]*Tt+I[2][2]*Q+Bt[2]}J[ft]=It>1e-6?G*Ft/It+et:NaN,$[ft]=It>1e-6?H*Et/It+ct:NaN}let vt=Math.max(.5,L.spacing||v(P.pos.subarray(0,3*E),P.layer0,R,D)),gt=3.5*vt,Rt=2*vt,_t=new Map,Wt=(ft,Ft)=>ft*65536+Ft;for(let ft=0;ft<E;ft++){if(!isFinite(J[ft]))continue;let Ft=Wt(Math.floor(J[ft]/gt)+1e3,Math.floor($[ft]/gt)+1e3),Et=_t.get(Ft);Et||(Et=[],_t.set(Ft,Et)),Et.push(ft)}let yt=new Int32Array(4*E).fill(-1);for(let ft=0;ft<E;ft++){if(!isFinite(J[ft]))continue;(ft&4095)===4095&&(yield);let Ft=Math.floor(J[ft]/gt)+1e3,Et=Math.floor($[ft]/gt)+1e3,It=[1/0,1/0,1/0,1/0];for(let I=-1;I<=1;I++)for(let Bt=-1;Bt<=1;Bt++){let Ut=_t.get(Wt(Ft+I,Et+Bt));if(Ut)for(let Tt of Ut){if(Tt===ft||P.layer0[Tt]!==P.layer0[ft])continue;let Q=J[Tt]-J[ft],St=$[Tt]-$[ft],mt=Math.sqrt(Q*Q+St*St);if(mt>gt||mt<.001)continue;let bt=Math.abs(Q)>=Math.abs(St)?Q>0?0:1:St>0?2:3,w=Math.abs(mt-Rt);w<It[bt]&&(It[bt]=w,yt[4*ft+bt]=Tt)}}}let Mt=[];return ft=>{if(Mt[ft])return Mt[ft];let Ft=P.pos.subarray(ft*E*3,(ft+1)*E*3),Et=new Float32Array(3*E),It=new Int8Array(3*E),I=(Tt,Q,St,mt)=>{let bt=Tt>=0?Tt:St,w=Q>=0?Q:St;return bt===w?!1:(mt[0]=Ft[3*bt]-Ft[3*w],mt[1]=Ft[3*bt+1]-Ft[3*w+1],mt[2]=Ft[3*bt+2]-Ft[3*w+2],!0)},Bt=[0,0,0],Ut=[0,0,0];for(let Tt=0;Tt<E;Tt++){if(!I(yt[4*Tt],yt[4*Tt+1],Tt,Bt)||!I(yt[4*Tt+2],yt[4*Tt+3],Tt,Ut))continue;let Q=Bt[1]*Ut[2]-Bt[2]*Ut[1],St=Bt[2]*Ut[0]-Bt[0]*Ut[2],mt=Bt[0]*Ut[1]-Bt[1]*Ut[0],bt=Math.sqrt(Q*Q+St*St+mt*mt);bt<1e-12||(Et[3*Tt]=Q/bt,Et[3*Tt+1]=St/bt,Et[3*Tt+2]=mt/bt)}for(let Tt=0;Tt<E;Tt++){let Q=Et[3*Tt],St=Et[3*Tt+1],mt=Et[3*Tt+2];for(let w=0;w<4;w++){let x=yt[4*Tt+w];if(x<0)continue;let B=Q*Et[3*x]+St*Et[3*x+1]+mt*Et[3*x+2]<0?-1:1;Q+=B*Et[3*x],St+=B*Et[3*x+1],mt+=B*Et[3*x+2]}let bt=Math.sqrt(Q*Q+St*St+mt*mt);bt<1e-6||(It[3*Tt]=Math.round(127*Q/bt),It[3*Tt+1]=Math.round(127*St/bt),It[3*Tt+2]=Math.round(127*mt/bt))}return Mt[ft]=It,It}}function*j(R,P=0){let E=R.track,L=E?E.N:0,D=8;if(!E||L<16)return null;let G=E.pos.length/(3*L),H=E.pos,et=E.layer0,ct=[[],[],[]],J=Math.max(1,Math.floor(L/4e3));for(let yt=0;yt<L;yt+=J)for(let Mt=0;Mt<3;Mt++)ct[Mt].push(H[3*yt+Mt]);let $=ct.map(yt=>(yt.sort((Mt,ft)=>Mt-ft),yt[Math.floor(.98*(yt.length-1))]-yt[Math.floor(.02*(yt.length-1))])),vt=$[0]*$[1]+$[1]*$[2]+$[0]*$[2],gt=3*Math.sqrt(Math.max(vt,1e-12)/L),Rt=new Int32Array(D*L).fill(-1),_t=new Float64Array(D);for(let yt=0;yt<2;yt++){let Mt=new Map,ft=(It,I,Bt)=>(It*4096+I)*4096+Bt,Ft=It=>Math.floor(It/gt)+2048;for(let It=0;It<L;It++){let I=ft(Ft(H[3*It]),Ft(H[3*It+1]),Ft(H[3*It+2])),Bt=Mt.get(I);Bt||(Bt=[],Mt.set(I,Bt)),Bt.push(It)}let Et=0;for(let It=0;It<L;It++){(It&2047)===2047&&(yield);let I=H[3*It],Bt=H[3*It+1],Ut=H[3*It+2],Tt=Ft(I),Q=Ft(Bt),St=Ft(Ut);_t.fill(1/0);let mt=D*It;for(let bt=-1;bt<=1;bt++)for(let w=-1;w<=1;w++)for(let x=-1;x<=1;x++){let B=Mt.get(ft(Tt+bt,Q+w,St+x));if(B)for(let ut of B){if(ut===It||et[ut]!==et[It])continue;let rt=H[3*ut]-I,xt=H[3*ut+1]-Bt,Ct=H[3*ut+2]-Ut,at=rt*rt+xt*xt+Ct*Ct;if(at>=_t[D-1])continue;let st=D-1;for(;st>0&&_t[st-1]>at;)_t[st]=_t[st-1],Rt[mt+st]=Rt[mt+st-1],st--;_t[st]=at,Rt[mt+st]=ut}}Rt[mt+D-1]>=0&&Et++}if(Et>.5*L||yt)break;gt*=2,Rt.fill(-1)}let Wt=[];for(let yt=0;yt<G;yt++){let Mt=E.pos.subarray(yt*L*3,(yt+1)*L*3),ft=new Int8Array(3*L);for(let Ft=0;Ft<L;Ft++){(Ft&4095)===4095&&(yield);let Et=1,It=Mt[3*Ft],I=Mt[3*Ft+1],Bt=Mt[3*Ft+2];for(let En=0;En<D;En++){let sn=Rt[D*Ft+En];if(sn<0)break;It+=Mt[3*sn],I+=Mt[3*sn+1],Bt+=Mt[3*sn+2],Et++}if(Et<4)continue;let Ut=It/Et,Tt=I/Et,Q=Bt/Et,St=0,mt=0,bt=0,w=0,x=0,B=0;for(let En=-1;En<D;En++){let sn=En<0?Ft:Rt[D*Ft+En];if(sn<0)break;let Ki=Mt[3*sn]-Ut,Ji=Mt[3*sn+1]-Tt,qn=Mt[3*sn+2]-Q;St+=Ki*Ki,mt+=Ki*Ji,bt+=Ki*qn,w+=Ji*Ji,x+=Ji*qn,B+=qn*qn}let ut=mt*mt+bt*bt+x*x,rt=(St+w+B)/3,xt=(St-rt)**2+(w-rt)**2+(B-rt)**2+2*ut,Ct=Math.sqrt(xt/6);if(!(Ct>1e-30))continue;let at=(St-rt)/Ct,st=mt/Ct,Nt=bt/Ct,F=(w-rt)/Ct,lt=x/Ct,ot=(B-rt)/Ct,Dt=at*(F*ot-lt*lt)-st*(st*ot-lt*Nt)+Nt*(st*lt-F*Nt),Pt=rt+2*Ct*Math.cos(Math.acos(Math.max(-1,Math.min(1,Dt/2)))/3+2*Math.PI/3),Lt=St-Pt,At=mt,Xt=bt,wt=mt,qt=w-Pt,$t=x,zt=bt,fe=x,Ee=B-Pt,nn=At*$t-Xt*qt,Ai=Xt*wt-Lt*$t,ii=Lt*qt-At*wt,Ti=nn*nn+Ai*Ai+ii*ii,Wn=At*Ee-Xt*fe,Xn=Xt*zt-Lt*Ee,Ke=Lt*fe-At*zt,si=Wn*Wn+Xn*Xn+Ke*Ke;if(si>Ti&&(nn=Wn,Ai=Xn,ii=Ke,Ti=si),Wn=qt*Ee-$t*fe,Xn=$t*zt-wt*Ee,Ke=wt*fe-qt*zt,si=Wn*Wn+Xn*Xn+Ke*Ke,si>Ti&&(nn=Wn,Ai=Xn,ii=Ke,Ti=si),!(Ti>1e-40))continue;let xs=127/Math.sqrt(Ti);ft[3*Ft]=Math.round(nn*xs),ft[3*Ft+1]=Math.round(Ai*xs),ft[3*Ft+2]=Math.round(ii*xs)}for(let Ft=0;Ft<P;Ft++){let Et=ft.slice();for(let It=0;It<L;It++){(It&4095)===4095&&(yield);let I=Et[3*It],Bt=Et[3*It+1],Ut=Et[3*It+2],Tt=I,Q=Bt,St=Ut;for(let bt=0;bt<D;bt++){let w=Rt[D*It+bt];if(w<0)break;let x=Et[3*w],B=Et[3*w+1],ut=Et[3*w+2],rt=I*x+Bt*B+Ut*ut<0?-1:1;Tt+=rt*x,Q+=rt*B,St+=rt*ut}let mt=Math.sqrt(Tt*Tt+Q*Q+St*St);mt>1e-6&&(ft[3*It]=Math.round(127*Tt/mt),ft[3*It+1]=Math.round(127*Q/mt),ft[3*It+2]=Math.round(127*St/mt))}}Wt.push(ft)}return Wt}function*U(R,P){let E=R.header||{},L={maxPts:P};L.lat=!R.track&&R.frames.length&&E.decimation!=="samples"?M(R.frames[0],R.K):null,yield,L.density=yield*N(R,L.lat),L.hasVis=R.track?R.track.layer0.includes(0):R.frames.some(D=>D.layer.includes(0)),L.thinned=[];for(let D of R.frames){let G=C(D,P,L.lat,R.K);L.thinned.push(G.frame===D?null:G),yield}if(R.background){let D=R.cameras?R.cameras.map(et=>T(et).C):null,{frame:G}=u({pos:R.background.pos,col:R.background.col,layer:new Uint8Array(R.background.pos.length/3),nrm:null},P),H=yield*O(G.pos,D);G.ws=H.ws,L.bg={frame:G,ang:H.ang}}if(R.mode==="fusion"&&E.normals==="pca"&&R.track&&!R.track.nrm0)L.fgN=yield*j(R,4);else if(R.mode==="fusion"&&R.track&&!R.track.nrm0){let D=yield*V(R),G=R.track.pos.length/(3*R.track.N);if(D){L.fgN=[];for(let H=0;H<G;H++)L.fgN.push(D(H)),yield}}return R.mode==="tracks"&&R.track&&!R.track.nrm0&&(L.fgN=yield*j(R)),L}let X=R=>{let P=R.next();for(;!P.done;)P=R.next();return P.value};function tt(...R){return X(h(...R))}function Z(...R){return X(U(...R))}function pt(...R){return X(N(...R))}function W(...R){return X(z(...R))}function ht(...R){return X(O(...R))}function nt(...R){return X(V(...R))}return{decodeBinG:h,prepareG:U,decodeBin:tt,prepare:Z,pointsAtLod0:i,bufferInts:n,bufferValues:e,rainbow:o,rainbowFromRows:c,decimate:u,lattice:M,thin:C,paneSpacing:pt,bgSpacing:ht,trackNormals:nt,camPose:T,coverR:g,nnMedian:m,bayerMask:d,pitchInCamera:v,coverPitch:W}}var Ux=qr(),{lattice:dw,thin:xd,paneSpacing:pw,bgSpacing:mw,trackNormals:gw,camPose:yd,coverR:vw,nnMedian:_w,bayerMask:xw,pitchInCamera:yw,coverPitch:Mw,prepare:Md}=Ux;var ms=typeof location<"u"&&/[?&]diag\b/i.test(location.search),wn=()=>performance.now(),le=n=>n==null?"-":Math.round(n),ps=n=>n==null?"-":(+n).toFixed(1),ue={events:[],packs:[],switches:[],compiles:[],syncLinks:[],marks:{},files:[]},gs=(n,t)=>{n.length>t&&n.splice(0,n.length-t)};function kn(n,t=""){ue.events.push([wn(),n,t]),gs(ue.events,400)}function gh(n,t=wn()){ue.marks[n]==null&&(ue.marks[n]=t)}function Sd(n){let t={t:wn(),...n};return ue.packs.push(t),gs(ue.packs,300),t}function bd(n){let t={t:wn(),...n};return ue.switches.push(t),gs(ue.switches,120),t}function vh(n,t,e){ue.compiles.push([wn(),n,t,e]),gs(ue.compiles,120)}function _h(n,t,e,i){ue.files.push([t,e-t,n,i]),gs(ue.files,400)}function xh(n,t,e){ue.syncLinks.push([wn(),n,t,e]),gs(ue.syncLinks,120),kn("sync link",n+" "+le(t)+" ms")}var yh=()=>({});function wd(n){yh=n}for(let n of["c4rt:hero-ready","c4rt:hero-failed","c4rt:splash-done"])typeof window<"u"&&window.addEventListener(n,()=>{gh(n.slice(5)),kn(n.slice(5))},!0);var ln=ms?{t:new Float64Array(32768),n:0}:null,gl=[];if(ms&&typeof requestAnimationFrame=="function"){let n=t=>{ln.t[ln.n&ln.t.length-1]=t,ln.n++,requestAnimationFrame(n)};requestAnimationFrame(n);try{new PerformanceObserver(t=>{for(let e of t.getEntries()){if(e.duration<50)continue;let i=(e.scripts||[]).filter(s=>s.duration>8).map(s=>Math.round(s.duration)+"ms "+(s.invokerType||"")+" "+String(s.invoker||"").replace(/[a-z]+:\/\/\S*/gi,"").slice(0,40)+(s.sourceFunctionName?" "+s.sourceFunctionName:""));gl.push([e.startTime,e.duration,e.blockingDuration||0,i.join(" | ")]),gs(gl,200)}}).observe({type:"long-animation-frame",buffered:!0})}catch{}}function Ox(n,t){if(!ln)return[];let e=[],i=ln.n,s=ln.t.length;for(let r=Math.max(0,i-s);r<i;r++){let a=ln.t[r&s-1];a>=n&&a<=t&&e.push(a)}return e}function ml(n,t){let e=Ox(n,t),i=[];for(let o=1;o<e.length;o++)i.push(e[o]-e[o-1]);if(!i.length)return null;let s=i.slice().sort((o,c)=>o-c),r=o=>s[Math.min(s.length-1,Math.floor(o*s.length))],a=[];for(let o=0;o<i.length;o++)i[o]>50&&a.push([e[o+1]-i[o],i[o]]);return{n:e.length,p50:r(.5),p95:r(.95),worst:s[s.length-1],over33:i.filter(o=>o>33.4).length,over50:a.length,long:a}}function ze(n){return n==null?"-":(n/1e3).toFixed(2)+" s"}function Mh(){let n=yh()||{},t=ue.marks,e=[],i=navigator.userAgent,s=/Chrome\/(\d+)/.exec(i),r=/Mac OS X/.test(i),a=n.arm;e.push("C4RT viewer diag v1 (at "+ze(wn())+")"),e.push("env: "+(s?"Chrome "+s[1]:/Firefox\/(\d+)/.test(i)?"Firefox "+/Firefox\/(\d+)/.exec(i)[1]:/Safari/.test(i)?"Safari":"other")+(r?" macOS":/Windows/.test(i)?" Windows":/Linux/.test(i)?" Linux":"")+(a?" "+a:"")+" · DPR "+(window.devicePixelRatio||1)+" · viewport "+innerWidth+"×"+innerHeight+" · device "+(n.device||"?")+" · cores "+(navigator.hardwareConcurrency||"?")+(navigator.deviceMemory?" · mem "+navigator.deviceMemory+" GB":"")),e.push("gpu: "+(n.gpu||"?")+" · parallel compile "+(n.parallel?"yes":"NO")+" · canvas "+(n.canvas||"?")+" · programs "+(n.programs!=null?n.programs:"?")),e.push("loader: "+(n.fallback?"MAIN-THREAD FALLBACK":"worker")+" · resident decoded "+ps(n.decodedMB)+" MB + worker "+ps(n.workerMB)+" MB · decodes "+(n.decodes??"?")+" · queue "+(n.queue||"-")),e.push("opening: hero-ready "+ze(t["hero-ready"])+" · splash-done "+ze(t["splash-done"])+" · programs warm "+ze(t["programs-warm"])+(t["hero-failed"]!=null?" · HERO FAILED "+ze(t["hero-failed"]):""));let o=t["splash-done"]??t["hero-ready"];if(ln&&o!=null){let h=ml(o,o+6e3);h&&e.push("first 6 s after the splash: "+h.n+" frames · > 33 ms: "+h.over33+" · > 50 ms: "+h.over50+" · worst "+le(h.worst)+" ms · p95 "+ps(h.p95)+(h.long.length?" · long at "+h.long.slice(0,12).map(([u,f])=>ze(u)+" "+le(f)+"ms").join(", "):"")),n.heroGaps&&e.push("  opening 3D frame holds > 300 ms (after the splash): "+(n.heroGaps.length?n.heroGaps.map(([u,f])=>ze(u)+" "+le(f)+"ms").join(", "):"none"))}if(ln){let h=ml(wn()-1e4,wn());h&&e.push("last 10 s: "+h.n+" frames · p50 "+ps(h.p50)+" · p95 "+ps(h.p95)+" · > 50 ms: "+h.over50+" · worst "+le(h.worst)+" ms");let u=ml(0,wn());u&&u.long.length&&e.push("long frames (> 50 ms, all): "+u.long.slice(-30).map(([f,d])=>ze(f)+" "+le(d)).join(", "))}e.push(""),e.push("switches (select → first drawn frame of the new sample, all panes): ms [wait for packs | build | shaders | first draw]");for(let h of ue.switches.slice(-40))e.push("  "+ze(h.t)+" "+h.set+" → "+h.id+(h.user?"":" (auto)")+": "+(h.drawn!=null?le(h.drawn-h.t)+" ms":"not drawn")+" ["+le(h.loaded!=null?h.loaded-h.t:null)+" | "+le(h.built)+" | "+le(h.compiled!=null&&h.builtAt!=null?h.compiled-h.builtAt:null)+" | "+le(h.drawn!=null&&h.compiled!=null?h.drawn-h.compiled:null)+"]"+(h.hit?" preloaded":"")+(h.note?" "+h.note:""));e.push(""),e.push("packs (newest last): id kind prio | queue wait (since requested by the visitor) | script inject (chunks, MB) | worker put | worker decode (inflate/decode/prepare) | fallback | total ms");for(let h of ue.packs.filter(u=>u.err!=="superseded").slice(-120)){let u=h.wt||{};e.push("  "+ze(h.t)+" "+h.id+" "+h.kind+" p"+h.prio+(h.lane?" "+h.lane:"")+" | "+le(h.start!=null?h.start-Math.max(h.t,h.tUser||0):null)+" | "+(h.inj?le(h.inj[1]-h.inj[0])+(h.inj[2]>1?" ("+h.inj[2]+", ":" (")+ps(h.inj[3]/1e6)+")":"-")+" | "+(h.put?le(h.put[1]-h.put[0]):"-")+" | "+(h.dec?le(h.dec[1]-h.dec[0])+" ("+le(u.inflate)+"/"+le(u.decode)+"/"+le(u.prep)+")"+(h.worker!=null?" w"+h.worker:""):"-")+" | "+(h.main?le(h.main[1]-h.main[0]):"-")+" | "+(h.end!=null?le(h.end-h.t):"pending")+(h.err?" ERR "+h.err:""))}e.push("");let c=ue.files,l=c.map(h=>h[1]).sort((h,u)=>h-u);if(e.push("pack file loads (script inject → onload): "+c.length+" files"+(c.length?" · median "+le(l[l.length>>1])+" ms · p90 "+le(l[Math.floor(l.length*.9)])+" · max "+le(l[l.length-1])+" ms":"")+(c.some(h=>!h[3])?" · FAILED "+c.filter(h=>!h[3]).length:"")),c.length&&e.push("  "+c.slice(-80).map(([h,u,f,d])=>ze(h)+" "+f.replace(/\.js$/,"")+" "+le(u)+(d?"":" FAIL")).join("; ")),e.push(""),e.push("shader compiles (what, ms, new programs): "+(ue.compiles.length?ue.compiles.slice(-30).map(([h,u,f,d])=>ze(h)+" "+u+" "+le(f)+"ms +"+d).join("; "):"none")),e.push("blocking links inside a draw: "+(ue.syncLinks.length?ue.syncLinks.slice(-30).map(([h,u,f,d])=>ze(h)+" "+u+" "+le(f)+"ms +"+d).join("; "):"none")),gl.length){e.push("long animation frames (> 50 ms; script attribution):");for(let[h,u,f,d]of gl.slice(-25))e.push("  "+ze(h)+" "+le(u)+" ms (blocking "+le(f)+")"+(d?": "+d:""))}return e.push(""),e.push("events: "+ue.events.slice(-120).map(([h,u,f])=>ze(h)+" "+u+(f?" "+f:"")).join("; ")),e.join(`
`)}function kx(n,t){let e=()=>{t.hidden=!1,t.value=n,t.focus(),t.select();try{document.execCommand("copy")}catch{}};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(n).catch(e):e()}function Sh(){if(!ms||document.getElementById("c4v-diag"))return;let n=document.createElement("div");n.id="c4v-diag",n.setAttribute("aria-hidden","true"),n.style.cssText="position:fixed;right:8px;bottom:8px;z-index:2147483646;width:380px;max-height:70vh;display:flex;flex-direction:column;gap:4px;background:rgba(16,18,20,.88);color:#e8eaea;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;padding:6px 8px;border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,.35);pointer-events:auto";let t=document.createElement("div");t.style.cssText="display:flex;gap:6px;align-items:center";let e=document.createElement("b");e.textContent="viewer diag",e.style.flex="1";let i=d=>{let p=document.createElement("button");return p.type="button",p.textContent=d,p.style.cssText="font:inherit;color:#111;background:#cfe8e4;border:0;border-radius:4px;padding:2px 8px;cursor:pointer",p},s=i("copy"),r=i("–");t.append(e,s,r);let a=document.createElement("canvas");a.width=364*2,a.height=128,a.style.cssText="width:364px;height:64px;background:#0b0c0d;border-radius:4px";let o=document.createElement("pre");o.style.cssText="margin:0;white-space:pre-wrap;overflow:auto;max-height:40vh";let c=document.createElement("textarea");c.hidden=!0,c.readOnly=!0,c.style.cssText="width:100%;height:120px;font:inherit",n.append(t,a,o,c),document.body.append(n);let l=!1;r.addEventListener("click",()=>{l=!l,a.hidden=o.hidden=l,c.hidden=!0,r.textContent=l?"+":"–"}),s.addEventListener("click",()=>{kx(Mh(),c),s.textContent="copied",setTimeout(()=>{s.textContent="copy"},1500)});let h=a.getContext("2d"),u=()=>{if(!l){let d=a.width,p=a.height,_=ln.n,g=ln.t.length,m=Math.min(_-1,180);h.clearRect(0,0,d,p);let y=M=>p-Math.min(1,M/100)*p;h.strokeStyle="rgba(255,255,255,.18)",h.lineWidth=1;for(let M of[16.7,33.3,50])h.beginPath(),h.moveTo(0,y(M)),h.lineTo(d,y(M)),h.stroke();let A=d/180;for(let M=0;M<m;M++){let C=ln.t[_-1-M&g-1],T=ln.t[_-2-M&g-1],v=C-T;h.fillStyle=v>50?"#ff5a4f":v>25?"#f2c14e":"#5cc8b0",h.fillRect(d-(M+1)*A,y(v),Math.max(1,A-1),p-y(v))}}requestAnimationFrame(u)};requestAnimationFrame(u);let f=()=>{if(!l){let d=yh()||{},p=ue.switches[ue.switches.length-1],_=ml(wn()-5e3,wn()),g=ue.packs.filter(m=>m.end==null);o.textContent=[_?"fps "+le(1e3/Math.max(1,_.p50))+" · p95 "+ps(_.p95)+" ms · >50ms "+_.over50+" (5 s) · worst "+le(_.worst):"frames …","gpu "+(d.gpu||"?").slice(0,52),"parallel compile "+(d.parallel?"yes":"NO")+" · programs "+(d.programs??"?")+" · blocking links "+ue.syncLinks.length,(d.fallback?"MAIN-THREAD decode":"worker decode")+" · resident "+le((d.decodedMB||0)+(d.workerMB||0))+" MB · queue "+(d.queue||"-"),"hero-ready "+ze(ue.marks["hero-ready"])+" · splash-done "+ze(ue.marks["splash-done"]),p?"last switch "+p.id+": "+(p.drawn!=null?le(p.drawn-p.t)+" ms":"…")+" [packs "+le(p.loaded!=null?p.loaded-p.t:null)+" · build "+le(p.built)+"]":"no switch yet","loading: "+(g.length?g.slice(-4).map(m=>m.id+" p"+m.prio).join(", "):"-"),(()=>{let m=ue.files.slice(-12).map(y=>y[1]).sort((y,A)=>y-A);return"file loads (last "+m.length+"): "+(m.length?"median "+le(m[m.length>>1])+" ms · max "+le(m[m.length-1])+" ms":"-")+" · total "+ue.files.length})()].join(`
`)}setTimeout(f,500)};f()}var Ye=null,Td=!1,Gt=null,vs=!0,_l=0,js=0,bh=null,wh=null,be={frames:0,slow:0,dtAvg:16.7,dpr:1,lastRenderMs:0,slowOps:[],boot:[]},qi=(n,t)=>{let e=performance.now(),i=t(),s=performance.now();if(be.boot.length<40){be.boot.push([n,+(s-e).toFixed(1),Math.round(e)]);try{performance.measure("c4v "+n,{start:e,end:s})}catch{}}return i},xl=(n,t)=>{let e=performance.now(),i=t(),s=performance.now()-e;return s>50&&be.slowOps.length<200&&be.slowOps.push([n,Math.round(s),Math.round(e)]),i},vn=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,_n=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ed=typeof screen<"u"?Math.min(screen.width||0,screen.height||0):1e3,tn=vn?Ed&&Ed<600?"phone":"tablet":"desktop",zn={desktop:{lod:0,maxPts:32e4,dpr:2},tablet:{lod:0,maxPts:2e5,dpr:1.5},phone:{lod:1,maxPts:12e4,dpr:1.5}}[tn],zx=1.5,Rd=n=>Math.min(window.devicePixelRatio||1,vl,n&&n.kind==="compare"?zx:1/0),vl=zn.dpr;function An(){if(Ye||Td)return Ye;try{if(/[?&]c4v-nogl\b/.test(location.search))throw new Error("forced no-webgl (QA)");let n=window.C4RT_GL,t=n&&n.canvas&&n.gl&&!n.gl.isContextLost(),e=t?n.canvas:document.createElement("canvas");window.C4RT_GL=null,e.className="c4v-canvas",e.setAttribute("aria-hidden","true");let i=t?n.gl:qi("getContext",()=>e.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}));if(!i)throw new Error("no webgl2");Ye=qi("WebGLRenderer",()=>new Hr({canvas:e,context:i,antialias:!1,alpha:!0})),Ye.outputColorSpace=Xe,Ye.debug.checkShaderErrors=!1,Ye.setClearColor(0,0),e.addEventListener("webglcontextlost",s=>{s.preventDefault()},!1),e.addEventListener("webglcontextrestored",()=>{Gt&&(Gt.dirty=!0),xi()},!1),document.addEventListener("visibilitychange",()=>{document.hidden?Gt&&Gt.onHidden?.():(js=0,xi())}),bh=new IntersectionObserver(s=>{for(let r of s)Gt&&r.target===Gt.root&&(vs=r.isIntersecting,Gt.onVisibility?.(r.intersectionRatio,r.isIntersecting),vs&&xi())},{threshold:[0,.5]}),wh=new ResizeObserver(()=>{Gt&&(Ml(),Gt.dirty=!0,xi())})}catch{Td=!0,Ye=null}return Ye}function ei(){return!!An()}function en(){return Gt}function Ah(){return{...be,onScreen:vs,raf:!!_l}}var Js=0,$s=0,yl=()=>({w:Js,h:$s});function Pd(n,t){if(n<=Js&&t<=$s)return;let e=Math.min(window.devicePixelRatio||1,zn.dpr),i=Math.ceil((document.documentElement.clientWidth||innerWidth||0)*e),s=Math.ceil((innerHeight||0)*e);Js=Math.min(8192,Math.max(Js,Math.ceil(n),i)),$s=Math.min(8192,Math.max($s,Math.ceil(t),s)),be.bufAllocs=(be.bufAllocs||0)+1,xl("buffer "+Js+"x"+$s,()=>{Ye.setPixelRatio(1),Ye.setSize(Js,$s,!1)})}function Bx(n,t,e){let i=Ye.domElement.style,s=(t*n).toFixed(3)+"px",r=(e*n).toFixed(3)+"px",a="scale("+(1/n).toFixed(6)+")";i.width!==s&&(i.width=s),i.height!==r&&(i.height=r),i.transform!==a&&(i.transform=a)}function Ml(){let n=Gt&&Gt.canvasHost;if(!n||!Ye||!n.clientWidth||!n.clientHeight)return;let t=Math.max(1,n.clientWidth),e=Math.max(1,n.clientHeight),i=Rd(Gt);be.dpr=i,Pd(t*i,e*i),Bx(i,t,e),Gt.resize(t,e,i)}function Th(n){let t=An();if(!(!t||Gt===n)){if(Gt&&(xl("freeze "+(Gt.sample&&Gt.sample.id),()=>Gt.freeze(t)),bh.unobserve(Gt.root),wh.unobserve(Gt.canvasHost),Gt.active=!1,Gt.onDeactivate?.()),Gt=n,!n){t.domElement.parentNode&&t.domElement.remove();return}n.active=!0,n.canvasHost.appendChild(t.domElement),bh.observe(n.root),wh.observe(n.canvasHost),xl("resize "+(n.sample&&n.sample.id),Ml),n.dirty=!0,n.thaw(),n.onActivate?.(),js=0,xi()}}function Id(n){Gt===n&&Th(null)}function xi(){if(!(_l||!Gt||document.hidden)){if(!vs){let n=Gt.root.getBoundingClientRect();vs=n.bottom>0&&n.top<innerHeight&&n.width>0}vs&&(_l=requestAnimationFrame(Vx))}}function Vx(n){if(_l=0,!Gt||!vs||document.hidden)return;let t=js?Math.min(100,n-js):16.7;js=n;let e=Gt.tick(t/1e3,n);if(Gt.dirty&&(!Gt.throttle||n-Cd>=15)){let i=performance.now(),s=Ye.info.programs.length;if(Gt.render(Ye),be.lastRenderMs=performance.now()-i,Ye.info.programs.length>s&&xh("render "+(Gt.sample&&Gt.sample.id),be.lastRenderMs,Ye.info.programs.length-s),be.frames<3&&be.boot.length<40){be.boot.push(["render "+(Gt.sample&&Gt.sample.id),+be.lastRenderMs.toFixed(1),Math.round(i)]);try{performance.measure("c4v render",{start:i,end:i+be.lastRenderMs})}catch{}}be.lastRenderMs>50&&be.slowOps.length<200&&be.slowOps.push(["render "+(Gt.sample&&Gt.sample.id),Math.round(be.lastRenderMs),Math.round(i)]),Gt.moving&&Hx(t),Cd=n,Gt.dirty=!1,be.frames++}e||Gt.dirty?xi():js=0}var Cd=0;function Hx(n){be.dtAvg=be.dtAvg*.95+n*.05,be.dtAvg>25&&vl>1?++be.slow>60&&(vl=Math.max(1,vl-.5),be.slow=0,be.dtAvg=16.7,Ml()):be.slow=0}function Qs(n){let t=An();if(!t||!n||n===Gt||!n.canvasHost)return;if(n.compiling){n.onCompiled=()=>Qs(n);return}let e=Math.max(1,n.canvasHost.clientWidth),i=Math.max(1,n.canvasHost.clientHeight);if(e<2||i<2)return;let s=Rd(n);Pd(e*s,i*s),n.resize(e,i,s);let r=t.info.programs.length,a=performance.now();xl("prime "+(n.sample&&n.sample.id),()=>n.freeze(t)),t.info.programs.length>r&&xh("prime "+(n.sample&&n.sample.id),performance.now()-a,t.info.programs.length-r),Gt&&(Gt.dirty=!0,xi())}function Ld(n=60){let t=An();if(!t||!Gt)return null;let e=t.getContext(),i=new Uint8Array(4);Gt.render(t,!0),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i);let s=performance.now();for(let a=0;a<n;a++)Gt.rig.theta+=.002,Gt.rig.apply(),Gt.render(t,!0),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i);return{msPerFrame:+((performance.now()-s)/n).toFixed(2),canvas:[Math.round(Gt.hostW*Gt.dpr),Math.round(Gt.hostH*Gt.dpr)],dpr:Gt.dpr,points:Gt.panes.reduce((a,o)=>a+(o.cloud?o.cloud.n:0)+(o.bg?o.bg.n:0),0)}}function Eh(n=.8,t="image/webp"){let e=An();if(!e||!Gt)return null;Ml(),Gt._capturing=!0;try{Gt.render(e,!0)}finally{Gt._capturing=!1}let i=e.domElement,s=Gt.dpr||1,r={},a=Gt.kind!=="compare"?[{method:Gt.panes[0].method,rect:{x:0,y:0,width:Gt.hostW,height:Gt.hostH}}]:Gt.panes;for(let o of a){let{x:c,y:l,width:h,height:u}=o.rect,f=document.createElement("canvas");f.width=Math.round(h*s),f.height=Math.round(u*s),f.getContext("2d").drawImage(i,Math.round(c*s),Math.round(l*s),f.width,f.height,0,0,f.width,f.height),r[o.method]=f.toDataURL(t,n)}return r}function ge(n){n&&n===Gt&&(n.dirty=!0,xi())}function Nd(){Gt&&(Gt.dirty=!0,xi())}var Vd=255,Dd=[...fh,[227,119,194],[127,127,127],[188,189,34],[23,190,207]],yi=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Hd(n,t){let e=t&&t.feature;return!e||n.kind!=="demo"||!n.panes.length?null:(e==="traces"||e==="reveal")&&n.mode==="tracks"?new Lh(n,t):e==="anyframe"&&n.mode==="tracks"&&n.panes[0].D.track?new Fh(n,t):e==="layers"&&n.mode==="image"&&n.panes[0].D.frames.length?new Nh(n,t):e==="anyres"&&n.mode==="image"&&n.panes[0].D.frames.length?new Dh(n,t):(e==="rays"||e==="repr")&&n.mode==="image"&&n.panes[0].D.frames.length?new Zr(n,t):e==="rays"&&n.mode==="geometry"&&n.panes[0].D.frames.length?new Zr(n,t):null}var ne=(n,t,e)=>n.ui.t("ui."+t,e);function Uh(n,...t){for(let e of t){let i=n.w&&n.w[e];i&&(i.remove(),delete n.w[e])}n._vb&&n._vb.remove();for(let e of n.ui.toolbar.querySelectorAll(".c4v-row"))e.childElementCount||e.remove()}function Oh(n){return(vn?ne(n,"orbitHintTouch","Drag to orbit · Pinch to zoom"):ne(n,"orbitHint","Drag to orbit"))+" · "+(vn?ne(n,"resetHintTouch","double-tap to reset"):ne(n,"resetHint","double-click to reset"))}function Gd(n){let t=n.querySelector(".c4v-badge");return t||(t=dt("div",{class:"c4v-badge",hidden:!0},dt("p",{class:"c4v-badge-count",role:"status","aria-live":"polite",hidden:!0}),dt("p",{class:"c4v-badge-how"})),n.append(t)),t}var Gx=n=>Gd(n.ui.stage),bl=["ui.rayPoint","Point at or click any pixel of the input, or any point in 3D, to show its ray"];function Wd(n,t){if(t&&t.feature==="anyframe"&&n.el.classList.add("c4v-anyframe"),t&&t.feature==="anyres"&&(n.el.classList.add("c4v-anyres"),n.el.dataset.anyres=String(t.res)),!t||!["rays","repr","layers"].includes(t.feature)||n.kind!=="demo"||!n.stage)return;n.el.classList.add("c4v-raydemo");let e=Gd(n.stage);e.querySelector(".c4v-badge-how").textContent=n.t(bl[0],bl[1]),e.hidden=!1}function tr(n,t){for(let e of n.ui.legends||[])e.innerHTML!==t&&(e.innerHTML=t),e.hidden=!t}function Ih(n,t,e){let i=/^#([0-9a-f]{6})$/i.exec(getComputedStyle(n).getPropertyValue(t).trim());if(!i)return e;let s=parseInt(i[1],16);return[(s>>16)/255,(s>>8&255)/255,(s&255)/255]}var Mi=(n,t="")=>`<span class="c4v-sw ${n}"${t?` style="${t}"`:""}></span>`,wl='<span class="c4v-sep">·</span>';function Fd(n,t=0){let e=n.__rays||(n.__rays=[]);if(e[t])return e[t];let i=n.frames[t],s=i.pos,r=i.layer,a=r.length,[o,c,l,h]=n.K,u=n.W,f=n.H,d=new Int32Array(a).fill(-1),p=new Uint16Array(u*f),_=0,g=0;for(let v=0;v<a;v++){if(r[v]===Vd)continue;let b=s[3*v+2];if(!(b>1e-6))continue;let z=Math.round(o*s[3*v]/b+l),N=Math.round(c*s[3*v+1]/b+h);if(z<0||N<0||z>=u||N>=f)continue;let O=N*u+z;d[v]=O,p[O]++,_++,r[v]>g&&(g=r[v])}let m=new Int32Array(u*f+1);for(let v=0;v<u*f;v++)m[v+1]=m[v]+p[v];let y=new Int32Array(_),A=m.slice(0,u*f);for(let v=0;v<a;v++)d[v]>=0&&(y[A[d[v]]++]=v);let M=0,C=0;for(let v=0;v<u*f;v++){let b=p[v];if(b&&(C++,b>M&&(M=b),b>1))for(let z=m[v]+1;z<m[v+1];z++){let N=y[z],O=s[3*N+2],V=z-1;for(;V>=m[v]&&s[3*y[V]+2]>O;)y[V+1]=y[V],V--;y[V+1]=N}}let T=new Array(M+1).fill(0);for(let v=0;v<u*f;v++)p[v]&&T[p[v]]++;return e[t]={W:u,H:f,K:n.K,pid:d,cnt:p,off:m,idx:y,maxN:M,hist:T,rays:C,layers:g+1}}function Yr(n,t,e,i=3){let s=Math.round(t),r=Math.round(e),a=-1,o=1/0;for(let c=Math.max(0,r-i);c<=Math.min(n.H-1,r+i);c++)for(let l=Math.max(0,s-i);l<=Math.min(n.W-1,s+i);l++){let h=c*n.W+l;if(!n.cnt[h])continue;let u=(l-t)*(l-t)+(c-e)*(c-e);u<o&&(o=u,a=h)}return a}var Lh=class{constructor(t,e){this.v=t,Uh(t,"color","trails","iv");let i=e.view&&e.view.traces||120;for(let s of t.panes)if(s.tracks&&(s.tracks.group.visible=!1),s.D.track&&s.D.T>1&&!s.full){s.full=new gn(s.D.track,s.D.T,{count:i}),s.full.setFrame(Math.min(t.frame,s.D.T-1)),s.root.add(s.full.mesh);let r=s.D.track.__pick&&s.D.track.__pick[i+"@"+s.D.T];s.tracks&&r&&(s.tracks.ids=r)}t.ui.hint&&(t.ui.hint.textContent=Oh(t),t.ui.hint.classList.remove("c4v-hint-pick")),this.applyOpts(),t.t2d&&t._draw2d()}applyOpts(){for(let t of this.v.panes)t.mats[0].uniforms.uColorMode.value=_i.rainbow,t.tracks&&t.full&&(t.tracks.window=t.D.T);tr(this.v,"")}onView(){}poster(){}tap(){return!0}clear(){}controls(){}control(){return!1}state(){return{look:"traces",traces:this.v.panes.map(t=>!!t.full)}}detach(){return[]}},Zr=class{constructor(t,e){this.v=t,this.p=t.panes[0],this.D=this.p.D,this.t=Math.max(0,Math.min(t.frame|0,this.D.frames.length-1)),this.R=Fd(this.D,this.t),Uh(t,"color"),this.badge=Gx(t),this.group=new $e,this.p.root.add(this.group),this.mats=[],this.objs=[],this.pinned=-1,this.shown=-1,this.hint=t.ui.hint,this.count=this.badge.querySelector(".c4v-badge-count"),this.badge.querySelector(".c4v-badge-how").textContent=t.ui.t(bl[0],bl[1]),this.badge.classList.remove("is-used","is-low"),this.badge.hidden=!1,this._measure(),this._idle(),this._bindInput(),this.applyOpts();let i=(e.defaults||{}).ray;Array.isArray(i)&&(this.pinned=Yr(this.R,i[0],i[1],3),this.show(this.pinned))}_bindInput(){let t=this.v.ui,e=t.root.querySelector(".c4v-side .c4v-input .c4v-frame");t.root.classList.add("c4v-rays");let i=()=>this.v.f6a&&this.v.f6a.inputAt?this.v.f6a:null,s=t.stage;if(!vn&&!s.__f6a){s.__f6a=!0;let r=0,a=null;s.addEventListener("pointermove",o=>{if(o.pointerType!=="mouse"||o.buttons){a=null;return}a=o,r||(r=requestAnimationFrame(()=>{r=0;let c=i();c&&a&&c.hover3d(a)}))}),s.addEventListener("pointerleave",()=>{a=null;let o=i();o&&o.hoverEnd()})}if(!(!e||e.__f6a)&&(e.__f6a=!0,e.addEventListener("click",r=>{let a=i();a&&a.inputAt(r,!0)}),!vn)){let r=0,a=null;e.addEventListener("pointermove",o=>{a=o,r||(r=requestAnimationFrame(()=>{r=0;let c=i();c&&a&&c.inputAt(a,!1)}))}),e.addEventListener("pointerleave",()=>{a=null;let o=i();o&&o.hoverEnd()})}}_pixel(t,e){let i=e||this.v.ui.root.querySelector(".c4v-side .c4v-media:not([hidden])");if(!i)return null;let s=i.getBoundingClientRect();if(!s.width||!s.height)return null;let r=(t.clientX-s.left)/s.width,a=(t.clientY-s.top)/s.height;return r<0||a<0||r>1||a>1?null:{u:r*this.R.W-.5,v:a*this.R.H-.5}}inputAt(t,e,i){this._used();let s=this._pixel(t,i),r=s?Yr(this.R,s.u,s.v,3):-1;e?(this.pinned=r,this.show(r)):this.show(r>=0?r:this.pinned,r>=0)}hoverEnd(){this.show(this.pinned)}_idle(){this.hint&&(this.hint.textContent=Oh(this.v),this.hint.classList.remove("is-gone"))}_used(){this.badge.classList.contains("is-used")||(this.badge.classList.add("is-used"),this._measure())}_measure(){this._bw=this.badge.offsetWidth,this._bh=this.badge.offsetHeight}_screen(){let t=this.v,e=this.p,i=this.D.frames[this.t],s=i.pos,r=i.layer,a=r.length;e.root.updateMatrixWorld(),t.camera.updateMatrixWorld(),t._offAxis();let o=t.camera.projectionMatrix.clone().multiply(t.camera.matrixWorldInverse).multiply(e.root.matrixWorld).elements,c=t._hidScale()>.01,l=t.opts.maxLayer,h=e.rect.width,u=e.rect.height,f=o.join(",")+"|"+h+"|"+u+"|"+c+"|"+l+"|"+this.t;if(this._sk===f)return this._sc;let d=this._sc&&this._sc.length===3*a?this._sc:new Float32Array(3*a);for(let p=0;p<a;p++){let _=r[p];if(d[3*p+2]=0,_!==0&&!(c&&(_===Vd?l>0:_<=l)))continue;let g=s[3*p],m=s[3*p+1],y=s[3*p+2],A=o[3]*g+o[7]*m+o[11]*y+o[15];A<=1e-6||(d[3*p]=((o[0]*g+o[4]*m+o[8]*y+o[12])/A*.5+.5)*h,d[3*p+1]=(.5-(o[1]*g+o[5]*m+o[9]*y+o[13])/A*.5)*u,d[3*p+2]=A)}return this._sk=f,this._sc=d,d}_pick3d(t){let e=this.v,i=this.p,s=this.R,r=this.D.frames[this.t].pos,a=e.canvasHost.getBoundingClientRect(),o=t.clientX-a.left-i.rect.x,c=t.clientY-a.top-i.rect.y;if(o<0||c<0||o>i.rect.width||c>i.rect.height)return-1;let l=this._screen(),h=l.length/3,u=64,f=-1,d=1/0;for(let _=0;_<h;_++){let g=l[3*_+2];if(!(g>0)||g>=d)continue;let m=l[3*_]-o,y=l[3*_+1]-c;m*m+y*y<=u&&(d=g,f=_)}let p=-1;if(f>=0&&(p=s.pid[f],p<0)){let[_,g,m,y]=s.K,A=r[3*f+2];p=Yr(s,_*r[3*f]/A+m,g*r[3*f+1]/A+y,2)}return p}hover3d(t){let e=this.v.rig;if(e.ptrs.size||e.anim)return;e.turn.on&&this.v.autoRotate!==!0&&(e.engagedOnce=!0,e.setTurntable(!1));let i=this._pick3d(t);i>=0&&this._used(),this.show(i>=0?i:this.pinned,i>=0)}tap(t){this._used();let e=this._pick3d(t);return this.pinned=e,this.show(e),!0}clear(){this.pinned=-1,this.show(-1)}poster(){let t=(this.v.sample.defaults||{}).ray;this.pinned=Array.isArray(t)?Yr(this.R,t[0],t[1],3):-1,this.show(this.pinned)}onFrame(t){let e=Math.max(0,Math.min(t|0,this.D.frames.length-1));if(e===this.t)return;this.t=e,this.R=Fd(this.D,e);let i=this.shown;i>=0&&(this.shown=-2,this.show(i,this.preview))}show(t,e=!1){let i=this.v,s=this.R;if(t===this.shown)return;this.shown=t,this.preview=e,this._dispose();let r=this._marker();if(t<0){this.count.hidden=!0,this._measure(),r.hidden=!0,this._idle(),i.dirty=!0,ge(i);return}let a=this.D.frames[this.t],o=a.pos,c=a.layer,[l,h,u,f]=s.K,d=t%s.W,p=t/s.W|0,_=(d-u)/l,g=(p-f)/h,m=Array.from(s.idx.subarray(s.off[t],s.off[t+1])),y=m.length,A=y?o[3*m[y-1]+2]:(this.D.depthRange||[1,3])[1],M=y?o[3*m[0]+2]:A,C=A+Math.max(.12*(A-M),.04*A),T={N:1,pos:new Float32Array([0,0,0,_*C,g*C,C]),rainbow:new Uint8Array(3)},v=i.ui.root,b=Ih(v,"--stage-fg",[.08,.09,.11]),z=Ih(v,"--stage",[.925,.933,.922]);for(let[pt,W,ht,nt]of[[6.5,z,.92,0],[2.5,b,1,1]]){let R=new gn(T,2,{ids:[0],width:pt,taper:1,fade:1,solid:W,depthTest:!1});R.mat.uniforms.uAlpha.value=ht,R.setFrame(1),R.mesh.renderOrder=8+nt,R.mesh.frustumCulled=!1,R.mesh.onBeforeRender=(P,E,L)=>{let D=i.dpr||1;R.setView(this.p.rect.width*D,this.p.rect.height*D,D),R.mat.uniformsNeedUpdate=!0,nt&&this._badgeSpot(L,T.pos)},this.group.add(R.mesh),this.objs.push(R.mesh.geometry),this.mats.push(R.mat)}let N=new Float32Array(3*(y+1)),O=new Uint8Array(3*(y+1));m.forEach((pt,W)=>{let ht=y-W;N.set(o.subarray(3*pt,3*pt+3),3*ht),O.set(Dd[c[pt]%Dd.length],3*ht)}),O.set([255,255,255],0);let V=new Te;V.setAttribute("position",new pe(N,3)),V.setAttribute("aRain",new pe(O,3,!0));let j=new Re({vertexShader:dh,fragmentShader:ph,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uPx:{value:9},uBias:{value:0},uAlpha:{value:1}}}),U=new Nn(V,j);U.renderOrder=10,U.frustumCulled=!1,U.onBeforeRender=()=>{let pt=10*(i.dpr||1);j.uniforms.uPx.value!==pt&&(j.uniforms.uPx.value=pt,j.uniformsNeedUpdate=!0)},this.group.add(U),this.objs.push(V),this.mats.push(j);let X=y===1?ne(i,"rayCountOne","This ray crosses {n} surface"):ne(i,"rayCount","This ray crosses {n} surfaces"),tt=X.includes("{n}")?"{n}":X.includes(String(y))?String(y):null,Z=tt?X.indexOf(tt):-1;Z<0?this.count.textContent=X:this.count.replaceChildren(X.slice(0,Z),dt("span",{class:"c4v-badge-n",text:String(y)}),X.slice(Z+tt.length).replace(/\{n\}/g,String(y))),this.count.hidden=!1,this._measure(),this._place(r,d,p),this.hint&&!e&&(this.hint.textContent=vn?ne(i,"trackClearTouch","Tap empty space to clear"):ne(i,"trackClear","Click empty space to clear"),this.hint.classList.remove("is-gone")),i.dirty=!0,ge(i)}_badgeSpot(t,e){let i=this.p.rect,s=i.width,r=i.height,a=(this._bw||300)+24,o=(this._bh||48)+22,c=(s-a)/2,l=(s+a)/2,h=this._q||(this._q=new q),u=this.p.root.matrixWorld,f=!1;for(let d=0;d<=32&&!f;d++){let p=d/32;if(h.set(e[3]*p,e[4]*p,e[5]*p).applyMatrix4(u).applyMatrix4(t.matrixWorldInverse),h.z>=-1e-4)continue;h.applyMatrix4(t.projectionMatrix);let _=(h.x*.5+.5)*s,g=(.5-h.y*.5)*r;f=_>c&&_<l&&g>0&&g<o}this.badge.classList.contains("is-low")!==f&&this.badge.classList.toggle("is-low",f)}_marker(){let t=this.v.ui.root.querySelector(".c4v-side .c4v-input .c4v-frame"),e=t&&t.querySelector(".c4v-raypx");return t&&!e&&(e=dt("span",{class:"c4v-raypx","aria-hidden":"true",hidden:!0}),t.append(e)),e||{hidden:!0,style:{}}}_place(t,e,i){let s=this.v.ui.root.querySelector(".c4v-side .c4v-media:not([hidden])"),r=t.parentNode;if(!s||!r)return;let a=r.getBoundingClientRect(),o=s.getBoundingClientRect();!a.width||!a.height||(t.style.left=((o.left-a.left+(e+.5)/this.R.W*o.width)/a.width*100).toFixed(3)+"%",t.style.top=((o.top-a.top+(i+.5)/this.R.H*o.height)/a.height*100).toFixed(3)+"%",t.hidden=!1)}_dispose(){for(let t of[...this.group.children])this.group.remove(t);for(let t of this.objs)t.dispose();if(this.objs=[],this.spent=(this.spent||[]).concat(this.mats),this.mats=[],this.spent.length>24)for(let t of this.spent.splice(0,this.spent.length-6))t.dispose()}applyOpts(){let t=this.v,e=document.documentElement.dataset.theme||"";if(this.theme!=null&&e!==this.theme&&this.shown>=0){let i=this.shown;this.shown=-2,this.show(i)}this.theme=e,tr(t,Mi("c4v-sw-vis")+yi(ne(t,"legendVisible","Visible: input colors"))+wl+Mi("c4v-sw-hid")+yi(ne(t,"legendHidden","Hidden: colored by depth")))}onView(){}controls(t){t.push({id:"ray",type:"pixel"})}control(t,e){if(t!=="ray")return!1;let i=-1;if(e==="max"){for(let s=0;s<this.R.cnt.length;s++)if(this.R.cnt[s]===this.R.maxN){i=s;break}}else Array.isArray(e)&&(i=Yr(this.R,e[0],e[1],3));return this.pinned=i,this.show(i),!0}state(){let t=this.shown;return{ray:t>=0?[t%this.R.W,t/this.R.W|0]:null,crossings:t>=0?this.R.cnt[t]:0,maxCrossings:this.R.maxN,rays:this.R.rays,frame:this.t}}detach(){this._dispose(),this.p.root.remove(this.group),this.badge.hidden=!0;let t=this._marker();t.hidden=!0,this.v.ui.root.classList.remove("c4v-rays"),tr(this.v,"");let e=this.spent||[];return this.spent=[],e}},Ch=[-.3495,-.5493,-.759],Rh=[.597,-.0995,-.796],Ph=[-.1864,-.2929,-.9378];function Wx(n,t,e){let i=Math.hypot(n,t,e);if(i<.001)return .85;n/=i,t/=i,e/=i;let s=.4+.45*Math.abs(n*Ch[0]+t*Ch[1]+e*Ch[2])+.25*Math.abs(n*Rh[0]+t*Rh[1]+e*Rh[2]);return Math.min(s,1)+.3*Math.pow(Math.abs(n*Ph[0]+t*Ph[1]+e*Ph[2]),12)}function Xx(n){n=Math.min(1,Math.max(0,n))*8;let t=Math.min(Math.floor(n),7),e=n-t,i=cl[t],s=cl[t+1];return[i[0]+(s[0]-i[0])*e,i[1]+(s[1]-i[1])*e,i[2]+(s[2]-i[2])*e]}var Sl=[2,4,6,8,10,12,1/0],Ud=["#c6dbef","#9ecae1","#6baed6","#4292c6","#2171b5","#08519c","#08306b"],Od=["#1e4f7d","#2b6aa3","#3d86c4","#5ea2d8","#86bde6","#b3d5f0","#dcebf8"],qx=n=>{let t=0;for(;n>Sl[t];)t++;return t},Yx=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],kd=520,zd=1600,Nh=class extends Zr{constructor(t,e){super(t,e);let i=this.R,s=e.defaults||{};this.K=Math.max(1,i.maxN),this.k=s.layer==="max"?this.K:Math.min(this.K,Math.max(1,s.layer||1)),this.maps={};let r=1;for(let u of[8,4,3,2]){let f=!0;for(let d=0;d<i.cnt.length&&f;d++)i.cnt[d]&&(d%i.W%u||(d/i.W|0)%u)&&(f=!1);if(f){r=u;break}}this.st=r;let a=t.ui.root.querySelector(".c4v-side .c4v-input");this.cv=dt("canvas",{class:"c4v-overlay2d c4v-layer-cv",width:Math.ceil(i.W/r),height:Math.ceil(i.H/r)}),this.tag1=dt("span",{class:"c4v-layer-k"}),this.tag2=dt("span",{class:"c4v-layer-n"}),this.mk2=dt("span",{class:"c4v-raypx","aria-hidden":"true",hidden:!0}),this.frame=dt("div",{class:"c4v-frame c4v-frame-t2d c4v-frame-layer",role:"img"},this.cv,dt("span",{class:"c4v-layer-tag"},this.tag1,this.tag2),this.mk2),this.cvC=dt("canvas",{class:"c4v-overlay2d c4v-count-cv",width:this.cv.width,height:this.cv.height}),this.countN=dt("span",{class:"c4v-layer-n"});let o=dt("span",{class:"c4v-count-scale","aria-hidden":"true"});this.scaleCells=Sl.map((u,f)=>{let d=f===0?"≤2":u===1/0?"13+":Sl[f-1]+1+"–"+u,p=dt("span",{class:"c4v-count-cell"},dt("i"),dt("b",{text:f===0||f===Sl.length-1||f===3?d:""}));return p.title=d,o.append(p),p}),this.mk3=dt("span",{class:"c4v-raypx","aria-hidden":"true",hidden:!0}),this.frameC=dt("div",{class:"c4v-frame c4v-frame-t2d c4v-frame-count",role:"img"},this.cvC,dt("span",{class:"c4v-layer-tag"},dt("span",{class:"c4v-layer-k",text:ne(t,"countTitle","Crossings per pixel")}),this.countN),o,this.mk3),a&&(a.append(this.frameC),a.append(this.frame)),t.ui.root.classList.add("c4v-t2d","c4v-layers");let c=this.badge&&this.badge.querySelector(".c4v-badge-how");c&&(c.textContent=ne(t,"rayPointRepr","Point at a pixel of the input or the crossings map, or at a point in 3D, to show its ray"));let l=()=>this.v.f6a===this?this:null;if(this.frame.addEventListener("click",u=>{let f=l();f&&f.inputAt(u,!0,this.cv)}),this.frameC.addEventListener("click",u=>{let f=l();f&&f.inputAt(u,!0,this.cvC)}),!vn){let u=0,f=null;this.frame.addEventListener("pointermove",_=>{f=_,u||(u=requestAnimationFrame(()=>{u=0;let g=l();g&&f&&g.inputAt(f,!1,this.cv)}))}),this.frame.addEventListener("pointerleave",()=>{f=null;let _=l();_&&_.hoverEnd()});let d=0,p=null;this.frameC.addEventListener("pointermove",_=>{p=_,d||(d=requestAnimationFrame(()=>{d=0;let g=l();g&&p&&g.inputAt(p,!1,this.cvC)}))}),this.frameC.addEventListener("pointerleave",()=>{p=null;let _=l();_&&_.hoverEnd()})}let h=u=>ne(t,"layerOf","Layer {k} of {K}").replace("{k}",u).replace("{K}",this.K);this.ws=pl(ne(t,"layer","Layer"),{min:1,max:this.K,value:this.k,cls:"c4v-layerk",aria:ne(t,"layerAria","Layer shown"),fmt:u=>u+" / "+this.K,labelFmt:null},u=>{this.stopAuto(!0),this.setLayer(u)}),this.ws.input.setAttribute("aria-valuetext",h(this.k)),this.ws.input.addEventListener("input",()=>this.ws.input.setAttribute("aria-valuetext",h(+this.ws.input.value))),this.playB=Zs("play",ne(t,"layerPlay","Play through the layers"),()=>this.timer?this.stopAuto(!0):this.startAuto(!0),{cls:"c4v-play c4v-layer-play"}),t.ui.toolbar.append(dt("div",{class:"c4v-row c4v-row-a"},this.playB,this.ws)),this.fmtV=h,this.setLayer(this.k),this.show(this.shown,!0)}setLayer(t){return this.k=Math.min(this.K,Math.max(1,Math.round(+t)||1)),this.ws&&(this.ws.set(this.k),this.ws.input.setAttribute("aria-valuetext",this.fmtV(this.k))),this.v.applyOpts(),this.v.f6a!==this&&this.applyOpts(),!0}_count(t){let e=(this.D.header||{}).ray_hist,i=Array.isArray(e)?e:this.R.hist,s=0;for(let r=t;r<i.length;r++)s+=i[r];return s}_map(t){let e=document.documentElement.dataset.theme||"",i=t+"|"+e;if(this.maps[i])return this.maps[i];let s=this.R,r=this.st,a=this.cv.width,o=this.cv.height,c=new ImageData(a,o),l=c.data,h=this.D.frames[0],u=h.pos,f=h.col,d=h.nrm,p=this.D.depthRange||[1,3],_=Ih(this.v.ui.root,"--stage-fg",[.08,.09,.11]).map(g=>Math.round(g*255));for(let g=0;g<s.cnt.length;g++){let m=s.cnt[g];if(!m)continue;let y=g%s.W/r|0,A=(g/s.W|0)/r|0,M=4*(A*a+y);if(m<t){l[M]=_[0],l[M+1]=_[1],l[M+2]=_[2],l[M+3]=30;continue}let C=s.idx[s.off[g]+t-1],T,v,b;if(t===1&&f)T=f[3*C],v=f[3*C+1],b=f[3*C+2];else{let z=(u[3*C+2]-p[0])/Math.max(1e-6,p[1]-p[0]),N=Xx(.15+.7*Math.min(1,Math.max(0,z))),O=d?Wx(d[3*C],d[3*C+1],d[3*C+2]):1;[T,v,b]=N.map(V=>{let j=V/255*Math.min(O,1);return 255*Math.min(1,j+(1-j)*Math.max(O-1,0))})}l[M]=T,l[M+1]=v,l[M+2]=b,l[M+3]=255}return this.maps[i]=c}_drawCount(){if(!this.cvC)return;let t=document.documentElement.dataset.theme==="dark",e=t?"d":"l";if(this._countKey===e)return;this._countKey=e;let i=(t?Od:Ud).map(Yx),s=this.R,r=this.st,a=this.cvC.width,o=this.cvC.height,c=new ImageData(a,o),l=c.data;for(let _=0;_<s.cnt.length;_++){let g=s.cnt[_];if(!g)continue;let m=_%s.W/r|0,y=(_/s.W|0)/r|0,A=4*(y*a+m),M=i[qx(g)];l[A]=M[0],l[A+1]=M[1],l[A+2]=M[2],l[A+3]=255}this.cvC.getContext("2d").putImageData(c,0,0),this.scaleCells.forEach((_,g)=>{_.firstChild.style.background=(t?Od:Ud)[g]});let h=(this.D.header||{}).ray_hist,u=Array.isArray(h)?h:this.R.hist,f=0,d=0;u.forEach((_,g)=>{f+=_,d+=g*_});let p=_=>_>=1e4?Math.round(_/1e3)+"K":_.toLocaleString("en-US");this.countN.textContent=ne(this.v,"countStats","{p} pixels · {x} crossings").replace("{p}",p(f)).replace("{x}",p(d)),this.countN.title=f.toLocaleString("en-US")+" pixels · "+d.toLocaleString("en-US")+" crossings",this.frameC.setAttribute("aria-label",ne(this.v,"countTitle","Crossings per pixel")+": "+this.countN.textContent)}startAuto(t=!1){if(t&&(this.v._f6aLayerStopped=!1),this.timer||_n())return;let e=()=>{if(!this.v.active||this.v.f6a!==this){this.timer=0,this._playIcon(!1);return}let i=this.k>=this.K?1:this.k+1;this.setLayer(i),this.timer=setTimeout(e,i>=this.K?zd:i===1?900:kd)};this.timer=setTimeout(e,this.k>=this.K?zd:kd),this._playIcon(!0)}stopAuto(t=!1){t&&(this.v._f6aLayerStopped=!0),this.timer&&(clearTimeout(this.timer),this.timer=0),this._playIcon(!1)}_playIcon(t){if(!this.playB)return;let e=t?ne(this.v,"pause","Pause"):ne(this.v,"layerPlay","Play through the layers");this.playB.innerHTML=t?bn.pause:bn.play,this.playB.setAttribute("aria-label",e),this.playB.title=e}onView(){}_drawPanel(){if(!this.cv)return;this.cv.getContext("2d").putImageData(this._map(this.k),0,0);let t=this._count(this.k);this.tag1.textContent=this.fmtV(this.k),this.tag2.textContent=(this.k===1?ne(this.v,"layerPixelsOne","{n} pixels see a surface"):ne(this.v,"layerPixels","{n} pixels have ≥ {k} surfaces")).replace("{n}",t.toLocaleString("en-US")).replace("{k}",this.k),this.frame.setAttribute("aria-label",this.tag1.textContent+": "+this.tag2.textContent)}applyOpts(){if(super.applyOpts(),this.k==null)return;let t=this.v,e=this.k;t.opts.maxLayer=e>=this.K?255:e-1;let i=document.documentElement.dataset.theme==="dark"?.24:.62,s=e>=this.K;for(let r of this.p.mats)r.uniforms.uMaxLayer.value=t.opts.maxLayer,r.uniforms.uHiLayer.value=e>=2&&!s?e:0,r.uniforms.uGhost.value.set(i,i,i+.02);tr(t,s?Mi("c4v-sw-vis")+yi(ne(t,"legendVisible","Visible: input colors"))+wl+Mi("c4v-sw-hid")+yi(ne(t,"legendAllLayers","All layers: hidden surfaces colored by depth")):e===1?Mi("c4v-sw-vis")+yi(ne(t,"legendLayer1","Layer 1: the visible surface (a depth map), input colors")):Mi("c4v-sw-ghost")+yi(e===2?ne(t,"legendLayerBefore","Layer 1"):ne(t,"legendLayersBefore","Layers 1–{j}").replace("{j}",e-1))+wl+Mi("c4v-sw-hid")+yi(ne(t,"legendLayerK","Layer {k}: colored by depth").replace("{k}",e))),this._drawPanel(),this._drawCount(),t.dirty=!0,ge(t)}show(t,e=!1){if(super.show(t,e),!this.mk2||!this.R)return;let i=this.shown;if(i<0){this.mk2.hidden=!0,this.mk3&&(this.mk3.hidden=!0);return}for(let s of[this.mk2,this.mk3])s&&(s.style.left=((i%this.R.W+.5)/this.R.W*100).toFixed(3)+"%",s.style.top=(((i/this.R.W|0)+.5)/this.R.H*100).toFixed(3)+"%",s.hidden=!1)}poster(){super.poster();let t=this.v.sample.defaults||{};this.setLayer(t.layer||1)}controls(t){super.controls(t),t.push({id:"layer",type:"range",values:[1,this.K]})}control(t,e){return t==="layer"?this.setLayer(e):super.control(t,e)}state(){return{...super.state(),layer:this.k,maxLayer:this.K,pixels:this._count(this.k),autoplay:!!this.timer}}detach(){this.stopAuto(),this.frameC&&this.frameC.remove();let t=super.detach();for(let i of this.p.mats)i.uniforms.uHiLayer.value=0;this.v.opts.maxLayer=255,this.frame&&this.frame.remove();let e=this.ws&&this.ws.closest(".c4v-row");return e&&e.remove(),this.v.ui.root.classList.remove("c4v-t2d","c4v-layers"),t}},Zx=n=>n===1008?"1K":n===2016?"2K":n+" × "+n,Dh=class{constructor(t,e){this.v=t,this.s=e;let i=t.ui.root,s=i.__c4v||{},r=s.data||{},a=s.ids||[];this.byKey=new Map;for(let h of a){let u=r.samples&&r.samples[h];u&&u.feature==="anyres"&&this.byKey.set(u.object+"@"+u.res,h)}let o=[...new Set([...this.byKey.keys()].filter(h=>h.startsWith(e.object+"@")).map(h=>+h.split("@")[1]))].sort((h,u)=>h-u);i.dataset.anyres=String(e.res);let c=t._anyresCam;if(c&&c.object===e.object){let h=t.rig;h.target.copy(c.target),h.r=c.r,h.theta=c.theta,h.phi=c.phi,h.fov=c.fov,h.anim=null,h.apply()}e.res>=1008&&(t.autoRotate=t.autoRotate===!0,t.autoRotate!==!0&&t.rig.setTurntable(!1));let l=ne(t,"anyResLabel","Decoding resolution");this.seg=Xr(l,o.map(h=>({value:String(h),label:Zx(h)})),String(e.res),h=>this.setRes(+h)),this.seg.classList.add("c4v-anyres-seg"),this.out=dt("output",{class:"c4v-anyres-n","aria-live":"polite"}),this.out.textContent=ne(t,"anyResPoints","{n} points").replace("{n}",(e.points||0).toLocaleString("en-US")),this.row=dt("div",{class:"c4v-row c4v-row-a c4v-anyres-row"},dt("span",{class:"c4v-lab c4v-anyres-lab","aria-hidden":"true",text:l}),this.seg,this.out),t.ui.toolbar.prepend(this.row)}_saveCam(){let t=this.v.rig;this.v._anyresCam={object:this.s.object,target:t.target.clone(),r:t.r,theta:t.theta,phi:t.phi,fov:t.fov}}setRes(t){let e=this.byKey.get(this.s.object+"@"+t);return!e||t===this.s.res?!1:(this._saveCam(),this.v.ui.root.dataset.anyres=String(t),this.v.ui.select&&this.v.ui.select(e),!0)}applyOpts(){}onView(){}poster(){}tap(){return!1}clear(){}controls(t){t.push({id:"res",type:"select",values:[...this.byKey.keys()].filter(e=>e.startsWith(this.s.object+"@")).map(e=>+e.split("@")[1])})}control(t,e){return t==="res"?this.setRes(+e):!1}state(){return{object:this.s.object,res:this.s.res,points:this.s.points,drawn:this.v.panes[0]&&this.v.panes[0].cloud?this.v.panes[0].cloud.n:null}}detach(){return this._saveCam(),this.row&&this.row.remove(),[]}},Bd=900,Kx=250,Jx=450,$x=1100,jx=600,Fh=class{constructor(t,e){this.v=t,this.p=t.panes[0],this.D=this.p.D,this.T=this.D.T;let i=t.ui.root.__c4v?t.ui.root.__c4v.ids:[],s=t.ui.root.__c4v&&t.ui.root.__c4v.data||{};this.src=new Map;for(let c of i){let l=s.samples&&s.samples[c];l&&l.feature==="anyframe"&&this.src.set(Math.min(this.T-1,Math.max(0,l.source|0)),c)}this.s=Math.min(this.T-1,Math.max(0,e.source|0));let r=e.defaults||{};this.t=t._f6aAnyT!=null?t._f6aAnyT:Math.min(this.T-1,Math.max(0,r.target!=null?r.target:this.T-1)),this.fps=t.fps||8;let a=1,o=this.p.cloud&&this.p.cloud.geometry.attributes.aLayer?this.p.cloud.geometry.attributes.aLayer.array:[];for(let c=0;c<o.length;c++)o[c]<255&&o[c]>a&&(a=o[c]);this.K=a,Uh(t,"color","trails","iv","play","scrub");for(let c of t.panes)c.tracks&&(c.tracks.group.visible=!1);if(t._f6aAnyCam){let c=t._f6aAnyCam,l=t.rig;l.target.copy(c.target),l.r=c.r,l.theta=c.theta,l.phi=c.phi,l.fov=c.fov,l.anim=null,l.apply()}t.ui.hint&&(t.ui.hint.textContent=Oh(t),t.ui.hint.classList.remove("c4v-hint-pick")),this._ui(),this._thumbs(),this._phaseCard(),this.applyOpts(),t.togglePlay=()=>this.timer?this.stop(!0):this.run(),this.goto(this.s),t._f6aAnySeen&&!_n()&&!t._f6aAnyStopped&&(this._laterOn=!0,this._later=setTimeout(()=>{this._laterOn=!1,this.run()},700))}_ui(){let t=this.v,e=this.T,i=c=>ne(t,"anyFrameOf","Frame {f} of {T}").replace("{f}",c+1).replace("{T}",e);this.play=Zs("play",ne(t,"anyPlay","Play from source to target"),()=>this.timer?this.stop(!0):this.run(),{cls:"c4v-play c4v-any-play"});let s=(c,l,h,u)=>{let f=dt("input",{type:"range",class:"c4v-range "+c,min:0,max:e-1,step:1,value:u,"aria-label":h,"aria-valuetext":i(u)});f.addEventListener("keydown",_=>_.stopPropagation());let d=dt("output",{class:"c4v-any-val","aria-hidden":"true",text:String(u+1)}),p=dt("span",{class:"c4v-any-name","aria-hidden":"true"},dt("span",{class:"c4v-any-mark",text:l}),dt("span",{text:h}));return{g:dt("label",{class:"c4v-any-grp "+c+"-grp"},p,f,d),r:f,out:d}},r=s("c4v-any-src","◆",ne(t,"anySource","Source frame"),this.s),a=s("c4v-any-tgt","●",ne(t,"anyTarget","Target frame"),this.t);if(this.rs=r.r,this.rt=a.r,this.os=r.out,this.ot=a.out,this.row=dt("div",{class:"c4v-row c4v-row-a c4v-any"},this.play,r.g,a.g),t.ui.toolbar.prepend(this.row),this.fmt=i,t._f6aAnyFocus){let c=t._f6aAnyFocus==="src"?this.rs:this.rt;t._f6aAnyFocus=null,requestAnimationFrame(()=>c.focus({preventScroll:!0}))}let o=c=>{let l=this.s,h=1/0;for(let u of this.src.keys()){let f=Math.abs(u-c);f<h&&(h=f,l=u)}return l};this.rs.addEventListener("input",()=>{let c=o(+this.rs.value);this.rs.value=c,this._sync(c,this.t)}),this.rs.addEventListener("change",()=>this.setSource(o(+this.rs.value))),this.rt.addEventListener("input",()=>{this.stop(),this.t=this.v._f6aAnyT=+this.rt.value,this._sync(this.s,this.t),this.goto(this.t,!0)}),this.rt.addEventListener("change",()=>this.run()),this._sync(this.s,this.t)}_sync(t,e){if(this.rs.setAttribute("aria-valuetext",this.fmt(t)),this.rt.setAttribute("aria-valuetext",this.fmt(e)),this.os.textContent=String(t+1),this.ot.textContent=String(e+1),this.tagS){let i=(s,r,a,o)=>s.replaceChildren(r+" ",dt("span",{class:"c4v-any-tag-w",text:a+" · "}),String(o+1));i(this.tagS,"◆",ne(this.v,"anySourceShort","Source"),t),i(this.tagT,"●",ne(this.v,"anyTargetShort","Target"),e)}this.ph&&(this.ph.r.textContent=ne(this.v,"anyPhaseRecon","Reconstruct at frame {f}").replace("{f}",t+1),this.ph.t.textContent=ne(this.v,"anyPhaseTrack","Track to frame {f}").replace("{f}",e+1))}_phaseCard(){let t=this.v.ui.stage;if(!t)return;let e=t.querySelector(".c4v-any-phase");if(!e){let i=(s,r)=>dt("span",{class:"c4v-any-step "+s},dt("b",{text:r}),dt("span",{class:"c4v-any-step-t"}));e=dt("div",{class:"c4v-any-phase",role:"status","aria-live":"polite"},i("is-r","1"),dt("span",{class:"c4v-any-sep","aria-hidden":"true",text:"→"}),i("is-t","2")),t.append(e)}this.ph={el:e,r:e.querySelector(".is-r .c4v-any-step-t"),t:e.querySelector(".is-t .c4v-any-step-t"),rs:e.querySelector(".is-r"),ts:e.querySelector(".is-t")},this._sync(this.s,this.t),this._phase(null)}_phase(t){this.phase=t,this.ph&&(this.ph.rs.classList.toggle("is-on",t==="r"),this.ph.ts.classList.toggle("is-on",t==="t"));let e=this.v.ui.root.querySelector(".c4v-frame-any");e&&(e.querySelector(".is-src").classList.toggle("is-on",t==="r"),e.querySelector(".is-tgt").classList.toggle("is-on",t==="t"))}_reveal(t){this.level=t;let e=this.v;e.opts.maxLayer=t<0?0:t;for(let i of e.panes)for(let s of i.mats)s.uniforms.uMaxLayer.value=e.opts.maxLayer,s.uniforms.uShowVis.value=t<0?0:1;e.dirty=!0,ge(e)}_thumbs(){let t=this.v,e=t.ui.root.querySelector(".c4v-side .c4v-input"),i=e&&e.querySelector(".c4v-frame-any");if(e&&!i){let s=r=>dt("div",{class:"c4v-any-cell "+r},dt("canvas",{class:"c4v-any-cv",width:192,height:192}),dt("span",{class:"c4v-any-tag"}));i=dt("div",{class:"c4v-frame c4v-frame-t2d c4v-frame-any",role:"img"},s("is-src"),s("is-tgt")),e.append(i)}t.ui.root.classList.add("c4v-t2d"),i&&(this.thumb={s:i.querySelector(".is-src canvas"),t:i.querySelector(".is-tgt canvas")},this.tagS=i.querySelector(".is-src .c4v-any-tag"),this.tagT=i.querySelector(".is-tgt .c4v-any-tag"),i.setAttribute("aria-label",ne(t,"anyThumbs","Source and target input frames")),this._sync(this.s,this.t))}_snap(t,e){let i=this.v.ui.inputVideo,s=this.thumb&&this.thumb[t];if(!i||!s)return;let r=()=>{if(i.readyState<2||i.seeking||Math.floor(i.currentTime*this.fps+.001)!==e)return!1;let o=this.v.ui.crop?this.v.ui.crop():null,c=o||[0,0,1,1],l=i.videoWidth,h=i.videoHeight,u=s.getContext("2d"),f=(c[2]-c[0])*l,d=(c[3]-c[1])*h,p=Math.min(s.width/f,s.height/d);u.clearRect(0,0,s.width,s.height);try{u.drawImage(i,c[0]*l,c[1]*h,f,d,(s.width-f*p)/2,(s.height-d*p)/2,f*p,d*p)}catch{return!1}return!0};if(r())return;let a=()=>{r()&&i.removeEventListener("seeked",a)};i.addEventListener("seeked",a),setTimeout(()=>i.removeEventListener("seeked",a),1500)}goto(t,e=!1){let i=this.v;i.timeline.seek(t),this._trails(e?t:this.s),t===this.s&&this._snap("s",t),t===this.t&&this._snap("t",t),i.dirty=!0,ge(i)}_trails(t){let e=this.D.track,i=this.s,s=Math.abs(t-i)+1,r=t>=i?1:-1;if(this.tr&&this.tr.f===t&&this.tr.s===i||(this._dropTrails(),s<2))return;let a=this.ids||(this.ids=Wr(e,this.T,120)),o=a.length,c=e.N,l=new Float32Array(s*o*3),h=new Uint8Array(3*o);for(let f=0;f<s;f++){let d=i+r*f;a.forEach((p,_)=>{let g=(d*c+p)*3;l[3*(f*o+_)]=e.pos[g],l[3*(f*o+_)+1]=e.pos[g+1],l[3*(f*o+_)+2]=e.pos[g+2]})}a.forEach((f,d)=>{h[3*d]=e.rainbow[3*f],h[3*d+1]=e.rainbow[3*f+1],h[3*d+2]=e.rainbow[3*f+2]});let u=new gn({N:o,pos:l,rainbow:h},s,{ids:Array.from({length:o},(f,d)=>d)});u.setFrame(s-1),u.mesh.onBeforeRender=()=>{let f=this.v.dpr||1;u.setView(this.p.rect.width*f,this.p.rect.height*f,f),u.mat.uniformsNeedUpdate=!0},this.p.root.add(u.mesh),this.tr={full:u,f:t,s:i}}_dropTrails(){this.tr&&(this.p.root.remove(this.tr.full.mesh),this.tr.full.dispose(),this.tr=null)}run(){this.stop(),clearTimeout(this._later),this._laterOn=!1;let t=this.s,e=this.t,i=e>=t?1:-1,s=this.K;if(this.v._f6aAnySeen=!0,this.v._f6aAnyStopped=!1,this.goto(t),_n()){this._reveal(255),this._phase(null),t!==e&&this.goto(e,!0);return}this._play(!0);let r=(f,d)=>{this.timer=setTimeout(d,f)},a=()=>{this.timer=0,this._play(!1),this._phase(null)},o=()=>{this.v.active?this.run():a()},c=()=>{if(this._phase("t"),t===e){r(Bd,o);return}let f=t,d=()=>{if(f+=i,this.goto(f,!0),f===e){r(Bd,o);return}r(1e3/this.fps,d)};r(1e3/this.fps,d)},l=Math.min(180,Math.max(60,$x/s)),h=-1,u=()=>{if(h+=1,h>s){this._reveal(255),r(jx,c);return}this._reveal(h),r(h===0?Jx:l,u)};this._phase("r"),this._reveal(-1),r(Kx,u)}stop(t=!1){t&&(this.v._f6aAnyStopped=!0),this.timer&&(clearTimeout(this.timer),this.timer=0,this._play(!1)),this.level!==255&&this._reveal(255),this._phase(null)}_play(t){let e=t?ne(this.v,"pause","Pause"):ne(this.v,"anyPlay","Play from source to target");this.play.innerHTML=t?bn.pause:bn.play,this.play.setAttribute("aria-label",e),this.play.title=e}setSource(t){let e=this.src.get(t);if(t===this.s||!e)return this.rs.value=this.s,this._sync(this.s,this.t),!1;this.stop(),this.v._f6aAnyStopped=!1,document.activeElement===this.rs&&(this.v._f6aAnyFocus="src");let i=this.v.ui.select;return i&&i(e),!0}setTarget(t){return this.t=this.v._f6aAnyT=Math.min(this.T-1,Math.max(0,t|0)),this.rt.value=this.t,this._sync(this.s,this.t),this.run(),!0}applyOpts(){let t=!!(this.D.track.col0&&this.D.track.col0.some(e=>e));for(let e of this.v.panes){let i=e.mats[0].uniforms;i.uColorMode.value=_i.paper,i.uHasCol.value=t?1:0}tr(this.v,Mi("c4v-sw-vis")+yi(ne(this.v,"legendVisibleAt","Visible in the source frame: input colors"))+wl+Mi("c4v-sw-hid")+yi(ne(this.v,"legendHiddenAt","Hidden in the source frame: colored by depth")))}onView(){this.timer||this._laterOn||this.v._f6aAnyStopped||_n()||!this.v.active||(this.v._f6aAnySeen=!0,this._laterOn=!0,this._later=setTimeout(()=>{this._laterOn=!1,this.run()},500))}poster(){this.stop(),clearTimeout(this._later),this._laterOn=!1,this.v.timeline.seek(this.s),this._trails(this.s)}tap(){return!0}clear(){}controls(t){for(let e=t.length-1;e>=0;e--)(t[e].id==="play"||t[e].id==="frame")&&t.splice(e,1);t.push({id:"source",type:"range",values:[...this.src.keys()]},{id:"target",type:"range",values:[0,this.T-1]},{id:"anyPlay",type:"button"},{id:"reveal",type:"range",values:[-1,255]})}control(t,e){return t==="source"?this.setSource(+e):t==="target"?this.setTarget(+e):t==="anyPlay"?(this.run(),!0):t==="reveal"?(this.stop(!0),this._reveal(+e),!0):!1}state(){return{source:this.s,target:this.t,frame:this.v.frame,playing:!!this.timer,phase:this.phase||null,level:this.level,layers:this.K,sources:[...this.src.keys()],traces:this.tr?Math.abs(this.tr.f-this.tr.s)+1:0}}detach(){this.stop(),clearTimeout(this._later),this._laterOn=!1;let t=this.v.rig;this.v._f6aAnyCam={target:t.target.clone(),r:t.r,theta:t.theta,phi:t.phi,fov:t.fov},this._dropTrails(),this.row&&this.row.remove(),this.ph&&this.ph.el.remove(),this.v.opts.maxLayer=255;for(let e of this.v.panes)for(let i of e.mats)i.uniforms.uMaxLayer.value=255,i.uniforms.uShowVis.value=1;return delete this.v.togglePlay,tr(this.v,""),[]}};var Kr=180/Math.PI,kh=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qx=1.45,ty=1.5,Jr={geometry:["geometry","normals"],image:["geometry","normals"],fusion:["rainbow","depth"],hero:["rainbow","depth"]},Xd={geometry:"colorGeometry",normals:"colorNormals",rainbow:"colorRainbow",depth:"colorDepth"},ey={geometry:"Geometry",normals:"Normals",rainbow:"Rainbow",depth:"Depth"},qd={geometry:!0,tracks:!0,image:!0},ny="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",iy="uniform vec3 uColor; uniform float uA; void main(){gl_FragColor=vec4(uColor,uA);}",Tl=(n,t=1)=>new Re({vertexShader:ny,fragmentShader:iy,transparent:t<1,uniforms:{uColor:{value:n},uA:{value:t}}});function Yd(n,t,e){let i=getComputedStyle(n).getPropertyValue(t).trim(),s=/^#([0-9a-f]{6})$/i.exec(i);if(!s)return e;let r=parseInt(s[1],16);return[(r>>16)/255,(r>>8&255)/255,(r&255)/255]}function sy(n){let t=null,e=0;if(n.frames&&n.frames.length?(t=n.frames[0].pos,e=t.length/3):n.track&&(t=n.track.pos,e=n.mode==="fusion"?t.length/3:n.track.N),!e)return null;let i=Math.max(1,Math.floor(e/6e3)),s=[[],[],[]];for(let h=0;h<e;h+=i)for(let u=0;u<3;u++)s[u].push(t[3*h+u]);let r=(h,u)=>h[Math.min(h.length-1,Math.max(0,Math.round(u*(h.length-1))))],a=s[0].map((h,u)=>[h,s[1][u],s[2][u]]),o=[],c=[],l=[];for(let h=0;h<3;h++){let u=s[h].slice().sort((f,d)=>f-d);o.push(r(u,.5)),l.push((r(u,.98)+r(u,.02))/2),c.push(Math.max(.001,(r(u,.98)-r(u,.02))/2))}return{c:o,mid:l,half:c,pts:a}}function Al(n,t,e){let i=n.__memo||(n.__memo={});return t in i?i[t]:i[t]=e()}function ry(n){let t=n.track?n.track.pos.subarray(0,3*n.track.N):n.frames.length?n.frames[0].pos:null,e=t?t.length/3:0;if(!e)return 0;let i=Math.max(1,Math.floor(e/6e3)),s=[[],[],[]];for(let a=0;a<e;a+=i)for(let o=0;o<3;o++)s[o].push(t[3*a+o]);let r=(a,o)=>a[Math.min(a.length-1,Math.max(0,Math.round(o*(a.length-1))))];return Math.hypot(...s.map(a=>(a.sort((o,c)=>o-c),r(a,.98)-r(a,.02))))}function ay(n,t,e,i,s,r){let a=[0,-1,0],o=a[0]*e[0]+a[1]*e[1]+a[2]*e[2];a=[a[0]-o*e[0],a[1]-o*e[1],a[2]-o*e[2]];let c=Math.hypot(...a)||1;a=a.map(u=>u/c);let l=[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]],h=n.map(u=>{let f=[u[0]-t[0],u[1]-t[1],u[2]-t[2]],d=f[0]*l[0]+f[1]*l[1]+f[2]*l[2],p=f[0]*a[0]+f[1]*a[1]+f[2]*a[2],_=f[0]*e[0]+f[1]*e[1]+f[2]*e[2];return Math.max(Math.abs(d)/(r*i),Math.abs(p)/(r*s))-_}).sort((u,f)=>u-f);return Math.max(.05,h[Math.min(h.length-1,Math.floor(h.length*.997))])}function oy(n,t){let e=n.length/3,i=Math.max(1,Math.floor(e/4e4)),s=[];for(let r=0;r<e;r+=i)s.push(t.R[2][0]*n[3*r]+t.R[2][1]*n[3*r+1]+t.R[2][2]*n[3*r+2]+t.t[2]);return s.length<10?null:(s.sort((r,a)=>r-a),[s[Math.floor(.02*(s.length-1))],s[Math.floor(.98*(s.length-1))]])}function ly(n,t){let e=n.N,i=n.pos.length/(3*e),s=Math.max(1,Math.floor(e/3e3)),r=[],a=[];if(!e||!t)return null;for(let c=0;c<i;c++){let l=[];for(let u=0;u<e;u+=s){let f=(c*e+u)*3;l.push(t.R[2][0]*n.pos[f]+t.R[2][1]*n.pos[f+1]+t.R[2][2]*n.pos[f+2]+t.t[2])}l.sort((u,f)=>u-f);let h=l[l.length>>1];r.push(h);for(let u=0;u<l.length;u+=3)a.push(Math.abs(l[u]-h))}a.sort((c,l)=>c-l);let o=a.length?Math.max(.001,a[Math.floor(.98*(a.length-1))]):0;return o?{med:r,half:o}:null}function Zd(n,t){n.set(t.R[0][0],t.R[0][1],t.R[0][2],t.t[0],t.R[1][0],t.R[1][1],t.R[1][2],t.t[1],t.R[2][0],t.R[2][1],t.R[2][2],t.t[2],0,0,0,1)}var cy=(n,t)=>[0,1,2].map(e=>n.R[0][e]*(t[0]-n.t[0])+n.R[1][e]*(t[1]-n.t[1])+n.R[2][e]*(t[2]-n.t[2])),hy=[];function Kd(n){let t=new is,e=new $e;e.rotation.x=Math.PI,t.add(e);let i=4,s=3,r=new Float32Array(s*i*3);for(let d=0;d<s;d++)for(let p=0;p<i;p++){let _=3*(d*i+p);r[_]=.02*p+.01*d,r[_+1]=.015*(p%2),r[_+2]=1+.01*p}let a={N:i,pos:r,rainbow:new Uint8Array(3*i).fill(160),layer0:new Uint8Array(i),col0:null},o=new us(hl({}),i);o.set({pos:r.subarray(0,3*i),col:new Uint8Array(3*i).fill(128),layer:a.layer0,nrm:new Int8Array(3*i).fill(64),rainbow:a.rainbow}),e.add(o.points);let c=new ds(a,s,{count:i,window:2,bias:.01});c.objects().forEach(d=>e.add(d)),c.select(1);let l=new gn(a,s,{count:i});e.add(l.mesh);for(let d of[1,.9]){let p=new Te;p.setAttribute("position",new pe(r.slice(0,6),3));let _=d<1?new Oi(p,Tl([.3,.7,.8],d)):new rs(p,Tl([.3,.7,.8],d));_.frustumCulled=!1,e.add(_)}t.traverse(d=>{d.frustumCulled=!1}),hy.push(t);let h=new ke(40,1,.01,10),u=performance.now(),f=n.info.programs.length;return n.compileAsync(t,h).then(()=>new Promise(d=>{setTimeout(()=>{try{let p=n.getViewport(new ye),_=n.getScissor(new ye),g=n.getScissorTest();n.setViewport(0,0,1,1),n.setScissor(0,0,1,1),n.setScissorTest(!0),n.render(t,h),n.setViewport(p),n.setScissor(_),n.setScissorTest(g)}catch{}Nd(),vh("warm-up",performance.now()-u,n.info.programs.length-f),kn("programs warm",n.info.programs.length+" programs"),d()},0)}))}var El=class{constructor(t,e){if(this.ui=t,this.kind=e,this.root=t.root,this.canvasHost=t.canvasHost,this.camera=new ke(40,1,.01,200),this.panes=[],this.dirty=!0,this.active=!1,this.ready=!1,this.frame=0,this.opts={color:"geometry",maxLayer:255,hidBias:.02,hidFade:!0},this.trail=6,this.atInput=!1,this.userPaused=!1,this.speed=1,this.showTrails=!0,this.autoRotate=null,this.rig=new ul(this.camera,t.stage,{onChange:()=>{this.dirty=!0,this._leftInput(),this._vb&&this._syncZoom(),ge(this)},onTurn:()=>this._syncView(),onTake:()=>{(this.autoRotate===!0||this.rig.turn.on)&&this.toggleAutoRotate(!1)},onInteract:()=>{this.rig.engagedOnce=!0,this.mode!=="tracks"&&this._hideHint(),ge(this)},onTap:i=>this._tap(i),onDoubleTap:()=>this.resetView(),ignore:i=>!!(i.target.closest&&i.target.closest(".c4v-tools, .c4v-input, button, input, a"))}),t.stage.addEventListener("keydown",i=>this._key(i)),t.t2d&&t.inputVideo)for(let i of["seeked","loadeddata"])t.inputVideo.addEventListener(i,()=>{this.t2d&&this._draw2d()})}setSample(t,e){this._disposePanes(),this.sample=t,this.mode=t.mode,this.uiMode=this.kind==="hero"?"hero":this.mode;let i=e.ours||e[Object.keys(e)[0]];this.ref=i,this.T=Math.max(...Object.values(e).map(m=>m.T||1)),this.fps=i.fps||t.input&&t.input.fps||10;let s=t.defaults||{},r=t.view||{};this.baseSize=r.pointSize||1.5,this.sizeFloor=typeof r.sizeFloor=="number"?r.sizeFloor:null,this.methodSize=r.methodSize||null,this.footCap=this.mode==="image"&&t.kind!=="scene"?3:null,this.bgSize=1.2*(r.bgPointSize||1),this.bgFade=Array.isArray(r.bgFade)?r.bgFade:null,this.showCameras=r.showCameras!==!1,this.t2d=(this.mode==="tracks"||this.mode==="fusion")&&!!r.tracks2d&&!!this.ui.t2d;let a=Jr[this.uiMode],o=s.color==="paper"?"geometry":s.color;this.opts.color=a?a.includes(o)?o:a[0]:this.mode==="tracks"?"clay":"rainbow",this.trail=typeof s.trail=="number"?s.trail:this.mode==="tracks"?8:6,this.fullTrail=s.trail==="full"||this.kind==="hero"&&s.trail==null,this.tails=this.mode==="fusion"&&t.view&&t.view.tails||null,this.opts.maxLayer=255,this.atInput=!1,this.userPaused=!1,this.autoplay=s.autoplay!==!1,this.rig.engagedOnce=!1,this.maxPts=t.fullRes?0:zn.maxPts/(this.kind==="compare"?Math.max(1,this.ui.panes.length):1);let c=Yd(this.root,"--accent",[.35,.77,.87]);for(let m of this.ui.panes){let y=e[m.method];y&&this.panes.push(this._buildPane(m,y,c))}let l=i.K?i.K[1]:500;this.fy=l;let h=i.bbox||[[-1,-1,1],[1,1,3]],u=[0,1,2].map(m=>(h[0][m]+h[1][m])/2),f=Math.hypot(h[1][0]-h[0][0],h[1][1]-h[0][1],h[1][2]-h[0][2]);this.rig.setPanBox(Wi(u),f);let d={...r},p=Al(i,"robust",()=>sy(i));if(d.target||(d.target=p?this.mode==="image"?p.mid:p.c:u),d.fov||(d.fov=this._inputFov()),!d.eye){let m=this.ui.panes[0]&&this.ui.panes[0].el,y=m&&m.clientWidth>1&&m.clientHeight>1?m.clientWidth/m.clientHeight:4/3,A=i.W&&i.H?i.W/i.H:1,M=Math.tan(d.fov*Math.PI/360)*Math.max(1,1/y),C=M*y,T=.26,v=.105,b=[Math.sin(T)*Math.cos(v),Math.sin(v),Math.cos(T)*Math.cos(v)],z=p?ay(p.pts,d.target,b,C,M,this.mode==="image"&&t.kind!=="scene"?.7:.9):2;t.kind==="scene"&&(z=Math.min(z,Math.max(.2,Math.hypot(...d.target)))),d.eye=[d.target[0]-z*b[0],d.target[1]-z*b[1],d.target[2]-z*b[2]]}if(this.camera.near=Math.max(.005,f*.002),this.camera.far=f*50+10,this.rig.refAspect=i.W&&i.H?i.W/i.H:1,this.rig.setView(d,this._inputFov()),this.timeline=new fl({T:this.T,fps:this.fps,video:this.ui.inputVideo,onFrame:m=>this.setFrame(m),onState:()=>this._syncTime(),holdEnd:this.fullTrail&&this.T>1?typeof s.hold=="number"?s.hold:.8:0,onHold:m=>this._trailFade(m<0?1:Math.min(1,Math.max(0,(1-m)/.25))),fadeEnd:this.fullTrail&&this.T>1&&s.hold===0?.25:0,onFade:m=>this._trailFade(m)}),this.timeline.setSpeed(this.speed),this.startFrame=Number.isInteger(s.frame)?Math.max(0,Math.min(this.T-1,s.frame)):0,this.startFrame){let m=this.timeline,y=this.ui.inputVideo;m.seek(this.startFrame),y&&y.readyState<1&&y.addEventListener("loadedmetadata",()=>{this.timeline===m&&!m.playing&&m.seek(m.frame)},{once:!0})}this.setFrame(this.startFrame,!0),this._buildToolbar(),this.applyOpts(),this.f6a=Hd(this,t),this.ready=!0,this.dirty=!0;let _=An(),g=this._compileToken={};if(this.compiledAt=null,_&&_.compileAsync||this._releaseOld(),_&&_.compileAsync){this.compiling=!0;let m=performance.now(),y=_.info.programs.length;Promise.all(this.panes.map(A=>_.compileAsync(A.scene,this.camera))).catch(()=>{}).then(()=>{let A=_.info.programs.length-y,M=performance.now()-m;return(A>0||M>30)&&vh(t.id,M,A),this._releaseOld(),this._compileToken===g?this._prewarm(_,g):null}).then(()=>{if(this._compileToken===g){if(this.compiling=!1,this.dirty=!0,this.compiledAt=performance.now(),ge(this),this.onCompiled){let A=this.onCompiled;this.onCompiled=null,A()}this._playPending&&(this._playPending=!1,this.active&&this.maybeAutoplay())}})}this.hostW&&this.resize(this.hostW,this.hostH,this.dpr||1),this.autoRotate===null&&!_n()&&(this._vb&&this._vb.isConnected||t.view&&t.view.autoRotate===!0)&&this._setAutoRotate(!0),this.rig.keepTurn=this.autoRotate===!0,this.rig.setTurntable(this.autoRotate===!0||this.autoRotate!==!1&&!_n()&&this.mode==="image"&&!this.rig.engagedOnce),this._pickHint(!1),this._syncTools(),ge(this)}async _prewarm(t,e){let i=()=>new Promise(s=>{let r=new MessageChannel;r.port1.onmessage=()=>s(),r.port2.postMessage(0)});if(!/[?&]c4v-noprewarm\b/.test(location.search)){for(let s of this.panes){let r=[s.bg&&s.bg.points,s.cloud&&s.cloud.points].filter(Boolean);for(let a of r){if(await i(),this._compileToken!==e||!this.active)return;let o=[];s.scene.traverse(c=>{c!==s.scene&&c!==s.root&&o.push([c,c.visible])});for(let[c]of o)c.visible=c===a;try{let c=t.getViewport(new ye),l=t.getScissor(new ye),h=t.getScissorTest();t.setViewport(0,0,1,1),t.setScissor(0,0,1,1),t.setScissorTest(!0),t.render(s.scene,this.camera),t.setViewport(c),t.setScissor(l),t.setScissorTest(h)}catch{}for(let[c,l]of o)c.visible=l}}await i()}}_trailFade(t){for(let e of this.panes)e.full&&e.full.mat.uniforms.uAlpha.value!==t&&(e.full.mat.uniforms.uAlpha.value=t,this.dirty=!0);this.dirty&&ge(this)}_deferred(){for(let t of this.panes){if(!t.fullPending)continue;t.fullPending=!1;let e=this.tails,i=e&&(tn==="phone"?Math.round(e.count*.6):e.count),s=qi("trails "+this.sample.id,()=>e?new gn(t.D.track,t.D.T,{ids:dl(t.D.track,i),window:e.window||5,width:e.width||1.8,taper:.45,fade:.06,bias:.004}):new gn(t.D.track,t.D.T));s.mesh.visible=!e||this.showTrails,s.setFrame(Math.min(this.frame,t.D.T-1));let r=An(),a=this.sample,o=()=>{if(this.sample!==a||!this.ready||!this.panes.includes(t)){s.dispose();return}s.setFrame(Math.min(this.frame,t.D.T-1)),t.full=s,t.root.add(s.mesh),this.dirty=!0,ge(this)};r&&r.compileAsync?r.compileAsync(s.mesh,this.camera,t.scene).then(o,o):o()}this.dirty=!0,ge(this)}_buildPane(t,e,i){let s=new is,r=new $e;r.rotation.x=Math.PI,s.add(r);let a=e.header||{},o=e.prep&&e.prep.maxPts===this.maxPts?e.prep:e.prep=Md(e,this.maxPts),c={...t,scene:s,root:r,D:e,P:o,mats:[],frames:[],thin:1,density:o.density,lat:o.lat,hasVis:o.hasVis},l=e.K?1/e.K[1]:1/500,h=hl({invF:l,depthRange:e.depthRange});if(c.mats.push(h),e.track){let u=e.track.N;if(c.cloud=new us(h,u),c.cloud.set({pos:e.track.pos.subarray(0,3*u),col:e.track.col0||null,layer:e.track.layer0,nrm:e.track.nrm0||null,rainbow:e.track.rainbow}),o.fgN&&(c.fgNormals=f=>o.fgN[Math.min(f,o.fgN.length-1)]),r.add(c.cloud.points),e.mode==="fusion"&&(this.fullTrail||this.tails)&&e.T>1&&(c.fullPending=!0),e.mode==="tracks"){let f=this.sample&&this.sample.view&&this.sample.view.trackCount,d=f?tn==="phone"?Math.max(16,Math.round(f*80/150)):f:tn==="phone"?80:150;c.tracks=new ds(e.track,e.T,{count:d,window:this.trail,bias:.01}),c.tracks.setTrails(this.showTrails),c.tracks.objects().forEach(p=>r.add(p))}}else if(e.frames.length){let u=e.frames.reduce((d,p)=>Math.max(d,p.pos.length/3),0),f=this.maxPts?Math.min(this.maxPts*1.05,u):u;c.cloud=new us(h,f),r.add(c.cloud.points)}if(e.cameras&&(c.poses=e.cameras.map(yd),Zd(h.uniforms.uDepthCam.value,c.poses[0]),e.track&&e.mode==="fusion")){c.fixedDepthCam=!0;let u=a.depth_mode==="all-points-camera0"&&e.depthRange?e.depthRange:Al(e,"cam0",()=>oy(e.track.pos,c.poses[0]));u&&h.uniforms.uDepthRange.value.set(u[0],u[1]),c.depthBand=Al(e,"band",()=>ly(e.track,c.poses[0]))}if(e.background){let u=hl({invF:l,depthRange:e.depthRange});u.uniforms.uDepthCam.value.copy(h.uniforms.uDepthCam.value);let f=o.bg.frame;c.bgAng=o.bg.ang,c.bg=new us(u,f.pos.length/3),c.bg.set(f),c.mats.push(u),r.add(c.bg.points)}if(c.poses&&this.showCameras){let u=Math.hypot(e.bbox[1][0]-e.bbox[0][0],e.bbox[1][1]-e.bbox[0][1],e.bbox[1][2]-e.bbox[0][2]);c.frustumDepth=a.frustum_depth||.25*(Al(e,"subject",()=>ry(e))||.2*u);let f=c.poses.map(_=>_.C),d=new Te;d.setAttribute("position",new pe(Float32Array.from(f.flat()),3)),c.path=new Oi(d,Tl(i,.9));let p=new Te;p.setAttribute("position",new pe(new Float32Array(48),3)),c.frustum=new rs(p,Tl(i));for(let _ of[c.path,c.frustum])_.frustumCulled=!1,r.add(_)}return c}_disposePanes(){let t=this._oldMats||(this._oldMats=[]);this.f6a&&(t.push(...this.f6a.detach()),this.f6a=null);for(let e of this.panes){e.cloud&&e.cloud.geometry.dispose(),e.bg&&e.bg.geometry.dispose(),e.full&&e.full.mesh.geometry.dispose(),e.full&&t.push(e.full.mat),e.tracks&&t.push(...e.tracks.dispose(!0)),t.push(...e.mats);for(let i of[e.path,e.frustum])i&&(i.geometry.dispose(),t.push(i.material))}this.panes=[],this.timeline&&(this.timeline.pause(),this.timeline=null),this.ready=!1}setFrame(t,e){if(!(t===this.frame&&!e)){if(this.frame=t,ms&&this.kind==="hero"){let i=this._diagFrames||(this._diagFrames=[]);i.push([performance.now(),t]),i.length>4e3&&i.splice(0,1e3)}for(let i of this.panes){let s=i.D,r=Math.min(t,(s.track?s.T:s.frames.length)-1);if(s.track){let a=s.track.N;i.cloud.set({pos:s.track.pos.subarray(r*a*3,(r+1)*a*3),nrm:i.fgNormals?i.fgNormals(r):void 0}),i.tracks&&i.tracks.setFrame(r),i.full&&i.full.setFrame(r)}else if(s.frames.length){i.frames[r]||(i.frames[r]=i.P.thinned&&i.P.thinned[r]||xd(s.frames[r],this.maxPts,i.lat,s.K));let{frame:a,scale:o}=i.frames[r];i.cloud.set(a),i.thin=o}if(i.frustum&&this._frustum(i,r),i.poses&&!i.fixedDepthCam&&Zd(i.mats[0].uniforms.uDepthCam.value,i.poses[Math.min(r,i.poses.length-1)]),i.depthBand){let a=i.depthBand,o=a.med[Math.min(r,a.med.length-1)];i.mats[0].uniforms.uDepthRange.value.set(o-a.half,o+a.half)}}if(this.f6a&&this.f6a.onFrame&&this.f6a.onFrame(t),this._applySize(),this._syncTime(),this.t2d&&this._draw2d(),this.ui.ov)for(let i of this.ui.ov)i.style.backgroundPosition=`${t%4*100/3}% ${Math.floor(t/4)*100/3}%`;this.dirty=!0,ge(this)}}_draw2d(){let t=this.ui.t2d&&this.ui.t2d.canvas,e=this.panes.find(c=>c.tracks||c.poses&&c.D.track&&c.D.mode==="fusion");if(!t||!e)return;this._t2dRO||(this._t2dRO=new ResizeObserver(c=>{let l=c[c.length-1].contentRect;this._t2dWH={width:l.width,height:l.height},this.ready&&this.t2d&&this._draw2d()}),this._t2dRO.observe(t));let i=this._t2dWH||t.getBoundingClientRect(),s=Math.min(2,window.devicePixelRatio||1);if(!i.width||!i.height)return;let r=Math.round(i.width*s),a=Math.round(i.height*s);(t.width!==r||t.height!==a)&&(t.width=r,t.height=a);let o=this.ui.crop?this.ui.crop():null;e.tracks?e.tracks.drawProjected(t,this.ui.inputVideo,e.D.K,e.D.W,e.D.H,s,o):mh(this._fus2d(e),t,this.ui.inputVideo,e.D.K,e.D.W,e.D.H,s,o,e.toCam2d)}_fus2d(t){let e=t.D.track,i=t.D.T,s=e.N;if(!t.s2d){let r=e.__pick||(e.__pick={}),a="120@"+i,o=r[a]||(r[a]=Wr(e,i,120)),c=this.sample.view&&this.sample.view.tracks2d,l=c&&Array.isArray(c.unscale)?c.unscale:null,h=e.pos,u=t.poses,f=e.__med2d||(e.__med2d=[]),d=p=>{let _=new Float32Array(s),g=[0,0,0];for(let m=0;m<3;m++){for(let y=0;y<s;y++)_[y]=h[(p*s+y)*3+m];_.sort(),g[m]=s%2?_[s>>1]:.5*(_[s/2-1]+_[s/2])}return g};t.s2d={tr:e,N:s,T:i,frame:0,ids:o,window:i,trailsOn:!0,selected:-1,zb:null},t.toCam2d=(p,_,g)=>{let m=(p*s+_)*3,y=h[m],A=h[m+1],M=h[m+2];if(l){let b=f[p]||(f[p]=d(p)),z=1/l[Math.min(p,l.length-1)];y=b[0]+(y-b[0])*z,A=b[1]+(A-b[1])*z,M=b[2]+(M-b[2])*z}let C=u[Math.min(p,u.length-1)],T=C.R,v=C.t;return g[0]=T[0][0]*y+T[0][1]*A+T[0][2]*M+v[0],g[1]=T[1][0]*y+T[1][1]*A+T[1][2]*M+v[1],g[2]=T[2][0]*y+T[2][1]*A+T[2][2]*M+v[2],g}}return t.s2d.frame=Math.min(this.frame,i-1),t.s2d}_atFrameCam(t){if(!t.poses)return!1;let e=Wi(t.poses[Math.min(this.frame,t.poses.length-1)].C);return this.camera.position.distanceTo(e)<Math.max(.02*Math.max(.1,this.rig.r),4*(t.frustumDepth||0))}_frustum(t,e){let i=t.poses[e],s=t.D,r=t.frustum.geometry.attributes.position,[a,o,c,l]=s.K,h=t.frustumDepth,u=[[0,0],[s.W,0],[s.W,s.H],[0,s.H]].map(([d,p])=>cy(i,[(d-c)/a*h,(p-l)/o*h,h])),f=[];for(let d=0;d<4;d++)f.push(i.C,u[d],u[d],u[(d+1)%4]);r.array.set(f.flat()),r.needsUpdate=!0}applyOpts(){let t=this.opts,e=this.w||{};e.color&&e.color.set(t.color);let i=_i[t.color]??_i.paper,s=this._clay();for(let r of this.panes){for(let a of r.mats){let o=a.uniforms;o.uColorMode.value=a===r.mats[0]?i:_i.paper,o.uMaxLayer.value=t.maxLayer,o.uHidBias.value=t.hidBias,o.uDim.value=0,i===_i.clay&&o.uFlat.value.setRGB(s[0],s[1],s[2])}r.tracks&&r.tracks.setWindow(this.trail),r.frustum&&(r.frustum.visible=!this._atFrameCam(r))}this._applySize(),this._syncLegend(),this.f6a&&this.f6a.applyOpts(),this.dirty=!0,ge(this)}_stageFill(){let t=getComputedStyle(this.root).getPropertyValue("--stage").trim();return this._fillKey!==t&&(this._fillKey=t,this._fill=/^#[0-9a-f]{6}$/i.test(t)?new ie(t):new ie(.925,.933,.922)),this._fill}_clay(){return document.documentElement.dataset.theme==="dark"?[.7,.68,.65]:[.64,.615,.585]}_applySize(){let t=this.sizeFloor!=null?this.sizeFloor:(this.dpr||1)<1.5?ty:Qx,e=Math.max(this.baseSize,t);for(let i of this.panes)for(let s of i.mats){this.footCap&&(s.uniforms.uFootCap.value=this.footCap);let r=e*(i.thin||1)*(i.density||1)*(this.methodSize&&this.methodSize[i.method]||1);s.uniforms.uSize.value=i.bg&&s===i.bg.material?this.bgSize:r}}_hidScale(){if(!this.opts.hidFade||!this.ref||this.mode==="fusion")return 1;let t=this.camera.position,e=new q;this.camera.getWorldDirection(e);let i=Math.acos(Math.min(1,Math.max(-1,-e.z))),s=Math.atan2(t.length(),Math.max(1e-6,this.rig.r)),r=Math.max(i,s)*Kr,a=.4,c=Math.min(1,Math.max(0,(r-a)/(5-a)));return c*c*(3-2*c)}_bgCap(t,e,i){let s=this.rig.target,r=[s.x,-s.y,-s.z],a=1/0;for(let c of t.poses||[{C:[0,0,0]}])a=Math.min(a,Math.hypot(r[0]-c.C[0],r[1]-c.C[1],r[2]-c.C[2]));let o=this.bgSize*t.bgAng*Math.max(a,.001)*e/Math.max(this.rig.r,.001);return Math.min(20*i,Math.max(3*i,2*o))}_bgScale(t){if(!this.bgFade||!t.poses)return 1;let e=Wi(t.poses[0].C),i=Math.atan2(this.camera.position.distanceTo(e),Math.max(1e-6,this.rig.target.distanceTo(e)))*Kr,[s,r]=this.bgFade,a=Math.min(1,Math.max(0,(i-s)/Math.max(1e-6,r-s)));return 1-a*a*(3-2*a)}_offAxis(){let t=this.ref,e=this.camera;if(!t||!t.K)return;let i=2*t.K[1]*Math.tan(e.fov*Math.PI/360),s=t.K[2]-(t.W-1)/2,r=t.K[3]-(t.H-1)/2,a=e.projectionMatrix.elements;a[8]=-2*s/(i*e.aspect),a[9]=2*r/i+this.rig.lensShift,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}_inputFov(){let t=this.ref;if(!t||!t.K)return 40;let e=this.camera.aspect||4/3,i=t.W/t.H,s=Math.atan(t.H/2/t.K[1]),r=Math.tan(s)*Math.max(1,i/e)/Math.max(1,1/e);return 2*Math.atan(r)*Kr}inputView(){let t=this.camera.aspect||1.333,e=this.panes[0];if(e&&e.poses){let i=e.poses[Math.min(this.frame,e.poses.length-1)],s=[i.R[2][0],i.R[2][1],i.R[2][2]],r=Math.max(.2,Math.abs(this.rig.home.target.z)),a=Wi(i.C),o=Wi([i.C[0]+s[0]*r,i.C[1]+s[1]*r,i.C[2]+s[2]*r]),c=a.clone().sub(o);this._ivPose={target:o,r,theta:Math.atan2(c.x,c.z),phi:Math.acos(c.y/r),fov:this._inputFov()}}else this._ivPose=this.rig.inputView(this._inputFov());this.rig.animateTo(this._ivPose,750,_n()),this.autoRotate&&this._setAutoRotate(null),this.rig.setTurntable(!1),this.atInput=!0,this._syncTools(),ge(this)}startView(){let t=this.rig.home;this.rig.animateTo({target:t.target.clone(),r:t.r,theta:t.theta,phi:t.phi,fov:t.fov},650,_n()),this.atInput=!1,this._syncTools(),ge(this)}toggleInputView(){this.atInput?this.startView():this.inputView()}resetView(){this.ready&&(this.autoRotate!==!0&&this.rig.setTurntable(!1),this.startView())}zoomStep(t){this.ready&&(this.rig.zoomBy(t>0?.8:1.25,_n()?1:260),this.mode!=="tracks"&&this._hideHint(),this._syncZoom(),ge(this))}_setAutoRotate(t){this.autoRotate=t,this.rig.keepTurn=t===!0}toggleAutoRotate(t){if(!this.ready)return;let e=this.autoRotate===!0||this.rig.turn.on;t==null&&(t=!e),this._setAutoRotate(!!t),t||(this.rig.engagedOnce=!0),this.rig.setTurntable(!!t),this._syncView(),ge(this)}toggleFullscreen(t){let e=this.root,i=Xi()===e;return t==null&&(t=!i),t===i?Promise.resolve(i):(t?fd(e):dd()).then(()=>Xi()===e)}_buildViewButtons(){let t=(r,a)=>this.ui.t("ui."+r,a),e=(r,a,o,c)=>Zs(r,a,()=>o(),{cls:"c4v-vb "+c}),i={zoomOut:e("zoomOut",t("zoomOut","Zoom out"),()=>this._vbZoom(-1),"c4v-vb-out"),zoomIn:e("zoomIn",t("zoomIn","Zoom in"),()=>this._vbZoom(1),"c4v-vb-in"),reset:e("home",t("resetView","Reset view"),()=>this.resetView(),"c4v-vb-reset"),rotate:e("rotate",t("autoRotate","Auto-rotate"),()=>this.toggleAutoRotate(),"c4v-vb-rot")};Ks(i.rotate,!1);let s=[i.zoomOut,i.zoomIn,i.reset,i.rotate];return ud(this.root)&&(i.fs=e("fullscreen",t("fullscreen","Fullscreen"),()=>this.toggleFullscreen(),"c4v-vb-fs"),s.push(dt("span",{class:"c4v-vb-sep","aria-hidden":"true"}),i.fs)),this._vbw=i,this._vb=dt("div",{class:"c4v-vbtns",role:"group","aria-label":t("viewButtons","View")},...s),this._vb}_vbZoom(t){this.rig.canZoom(t)&&this.zoomStep(t)}_syncZoom(){let t=this._vbw;if(t)for(let[e,i]of[[t.zoomIn,1],[t.zoomOut,-1]]){let s=this.ready&&!this.rig.canZoom(i);e.getAttribute("aria-disabled")==="true"!==s&&(s?e.setAttribute("aria-disabled","true"):e.removeAttribute("aria-disabled"))}}_syncView(){let t=this._vbw;if(t){if(Ks(t.rotate,this.autoRotate===!0||this.rig.turn.on),t.fs){let e=Xi()===this.root,i=e?this.ui.t("ui.fullscreenExit","Exit fullscreen"):this.ui.t("ui.fullscreen","Fullscreen");t.fs.getAttribute("aria-label")!==i&&(t.fs.innerHTML=e?bn.fullscreenExit:bn.fullscreen,t.fs.setAttribute("aria-label",i),t.fs.title=i)}this._syncZoom()}}_leftInput(){let t=this._ivPose,e=this.rig;if(!this.atInput||e.anim||!t)return;Math.abs(e.theta-t.theta)+Math.abs(e.phi-t.phi)+Math.abs(e.r-t.r)/Math.max(t.r,1e-6)+e.target.distanceTo(t.target)/Math.max(t.r,1e-6)>.002&&(this.atInput=!1,this._syncTools())}tick(t){let e=this.rig.update(t),i=!!(this.timeline&&this.timeline.tick(t)),s=this.rig;return this.moving=e,this.throttle=e&&s.turn.on&&!s.ptrs.size&&!s.anim,e||i}resize(t,e,i){if(this.dpr=i,this.hostW=t,this.hostH=e,this.kind==="compare")gd(this.canvasHost,this.panes);else for(let r of this.panes)r.rect={x:0,y:0,width:t,height:e};let s=this.panes[0]?this.panes[0].rect:{width:t,height:e};this.camera.aspect=s.width/s.height,this.camera.updateProjectionMatrix(),this.rig.apply();for(let r of this.panes)r.tracks&&r.tracks.setDpr(i);this._applySize()}render(t,e){if(!this.ready){t.setScissorTest(!1),t.clear();return}if(this.compiling&&!e)return;let i=this.camera;this._offAxis();let s=this._hidScale(),r=this.dpr||1,a=this.kind==="compare"&&!this._capturing?this._stageFill():null;if(_d(t,this.panes,i,{dpr:r,bufH:yl().h,w:this.hostW||1,h:this.hostH||1},o=>{for(let l of o.mats)l.uniforms.uHidScale.value=o.hasVis?s:1;o.frustum&&(o.frustum.visible=!this._atFrameCam(o));let c=o.rect.height*r/(2*Math.tan(i.fov*Math.PI/360));for(let l of o.mats)l.uniforms.uPxPerUnit.value=c,l.uniforms.uMaxPx.value=20*r;o.bg&&(o.bg.material.uniforms.uMaxPx.value=this._bgCap(o,c,r),o.bg.material.uniforms.uSizeScale.value=this._bgScale(o)),o.full&&o.full.setView(o.rect.width*r,o.rect.height*r,r),o.tracks&&o.tracks.setView(o.rect.width*r,o.rect.height*r,r)},a),this._thawPending&&(this._thawPending=!1,this.ui.snap.hidden=!0),this.ui.root.classList.contains("is-ready")||this.ui.root.classList.add("is-ready"),this._drawnId!==this.sample.id){if(this._drawnId=this.sample.id,this.onDrawn){let o=this.sample.id;queueMicrotask(()=>this.onDrawn&&this.onDrawn(o))}if(this.panes.some(o=>o.fullPending)){let o=this.sample;setTimeout(()=>{this.sample===o&&this.ready&&this._deferred()},0)}}}freeze(t){if(this.ready&&!this.compiling){if(this.snapStale=!this.canvasHost.clientWidth||!this.canvasHost.clientHeight,!this.snapStale){this.render(t,!0);let e=this.ui.snap,i=t.domElement,s=this.dpr||1,r=Math.max(1,Math.floor((this.hostW||1)*s)),a=Math.max(1,Math.floor((this.hostH||1)*s));e.width!==r&&(e.width=r),e.height!==a&&(e.height=a),e.getContext("2d").drawImage(i,0,0,r,a,0,0,r,a),e.hidden=!1}this.rig.setTurntable(!1),this.timeline&&this.timeline.playing&&(this.timeline.pause(),this._autoPaused=!0),this._syncTools()}}thaw(){this._thawPending=!0,this.dirty=!0}onVisibility(t,e){this.timeline&&(!e&&this.timeline.playing?(this.timeline.pause(),this._autoPaused=!0):t>=.5&&this.maybeAutoplay())}onHidden(){this.timeline&&this.timeline.playing&&(this.timeline.pause(),this._autoPaused=!0)}maybeAutoplay(t=!1){if(this.f6a&&this.f6a.onView(),this.autoRotate===!0&&!this.rig.turn.on&&!this.atInput&&(this.rig.setTurntable(!0),ge(this)),this.mode==="image"){this.autoRotate!==!1&&!_n()&&!this.rig.engagedOnce&&!this.rig.turn.on&&!this.atInput&&(this.rig.setTurntable(!0),ge(this));return}if(!(t||!this.timeline||this.T<2||_n()||this.userPaused||!this.autoplay)){if(this.compiling){this._playPending=!0;return}this.holdAutoplay&&this.holdAutoplay()||this.timeline.playing||(this.timeline.play(),this._autoPaused=!1,ge(this))}}_tap(t){if(this.f6a&&this.f6a.tap(t))return;let e=vd(this.panes,this.canvasHost,t.clientX,t.clientY);if(!e||!e.tracks)return;let i=this.canvasHost.getBoundingClientRect();e.root.updateMatrixWorld(),this._offAxis();let s=e.tracks.pick(this.camera,e.root.matrixWorld,e.rect,t.clientX-i.left-e.rect.x,t.clientY-i.top-e.rect.y);for(let r of this.panes)r.tracks&&r.tracks.select(r===e?s:-1);this._pickHint(s>=0),this.applyOpts(),this.t2d&&this._draw2d(),this.ui.root.dispatchEvent(new CustomEvent("c4v:pick",{detail:{method:e.method,index:s}}))}_key(t){if(t.target!==this.ui.stage)return;if(this.rig.key(t)){t.preventDefault(),ge(this);return}let e=t.key.toLowerCase();if(e===" "&&this.T>1)t.preventDefault(),this.togglePlay();else if(e==="i"&&qd[this.uiMode])this.toggleInputView();else if(e==="escape"){for(let i of this.panes)i.tracks&&i.tracks.select(-1);this.f6a&&this.f6a.clear(),this._pickHint(!1),this.applyOpts(),this.t2d&&this._draw2d()}}togglePlay(){this.timeline&&(this.userPaused=this.timeline.playing,this.timeline.toggle(),ge(this))}_hideHint(){this.ui.hint&&this.ui.hint.classList.add("is-gone")}_pickHint(t){let e=this.ui.hint;!e||this.mode!=="tracks"||(t?(e.textContent=vn?this.ui.t("ui.trackClearTouch","Tap empty space to clear"):this.ui.t("ui.trackClear","Click empty space to clear"),e.classList.remove("is-gone")):e.dataset.picked&&e.classList.add("is-gone"),e.dataset.picked=t?"1":e.dataset.picked||"")}_buildToolbar(){let t=this.ui.toolbar,e=(l,h)=>this.ui.t("ui."+l,h),i=this.uiMode,s=this.T;t.textContent="",t.dataset.mode=i,this.w={};let r=dt("div",{class:"c4v-row c4v-row-a"}),a=dt("div",{class:"c4v-row c4v-row-b"});s>1&&i!=="image"&&(this.w.play=Zs("play",e("play","Play"),()=>this.togglePlay(),{cls:"c4v-play"}),this.w.scrub=pl(e("scrub","Frame"),{min:0,max:s-1,value:0,fmt:l=>`${l+1}/${s}`,aria:e("scrubAria","Scrub through frames"),cls:"c4v-scrub"},l=>{this.timeline.seek(l),ge(this)}),this.w.speed=Xr(e("speedAria","Playback speed"),[.25,.5,1].map(l=>({value:l,label:`${l}×`})),this.speed,l=>{this.speed=l,this.timeline&&this.timeline.setSpeed(l),ge(this)}),this.w.speed.classList.add("c4v-speed"),r.append(this.w.play,this.w.scrub));let o=Jr[i],c=this.panes.some(l=>l.D.frames.some(h=>h.nrm)||l.D.track&&l.D.track.nrm0);o&&(o[1]!=="normals"||c)&&(this.w.color=Xr(e("colorAria","Color mode"),o.map(l=>({value:l,label:e(Xd[l],ey[l]),title:e(Xd[l]+"Title",null)})),this.opts.color,l=>{this.opts.color=l,this.applyOpts()}),this.w.color.classList.add("c4v-color")),(i==="tracks"||this.tails)&&(this.w.trails=pd(e("trailsToggle","Trails"),this.showTrails,l=>this.setTrails(l),{cls:"c4v-trails",title:e("trailsToggleTitle",null)})),qd[i]&&(this.w.iv=dt("button",{type:"button",class:"c4v-tbtn c4v-iv","aria-pressed":"false","aria-label":e("inputViewAria","Switch between the input camera and the start view"),title:e("inputViewAria","Switch between the input camera and the start view"),onclick:()=>this.toggleInputView()},dt("span",{html:bn.camera}),dt("span",{class:"c4v-tbtn-t",text:e("inputView","Input view")}))),(i==="image"?r:a).append(...[this.w.speed,this.w.color,this.w.trails,this.w.iv].filter(Boolean)),this.ui.viewButtons&&(a.childElementCount?a:r).append(this._vb||this._buildViewButtons()),t.append(...[r,a].filter(l=>l.childElementCount)),this._syncTime(),this._syncTools()}_syncTime(){let t=this.w,e=this.timeline;if(!t||!t.play||!e)return;let i=this.ui.t;t.play.innerHTML=e.playing?bn.pause:bn.play;let s=e.playing?i("ui.pause","Pause"):i("ui.play","Play");t.play.setAttribute("aria-label",s),t.play.title=s,t.scrub.set(this.frame)}_syncTools(){this.w&&this.w.iv&&Ks(this.w.iv,this.atInput),this._syncView()}_syncLegend(){let t=this.ui.legends||[],e=this.ui.t,i=!!(this.w&&this.w.color&&Jr[this.uiMode]&&Jr[this.uiMode][1]==="normals"),s="";i&&this.opts.color==="normals"?s=kh(this.kind==="compare"?e("ui.legendNormalsCompare","Normals: Ours from the ray decoder · baselines from their geometry"):e("ui.legendNormals","Normals: from the ray decoder")):i&&(s='<span class="c4v-sw c4v-sw-vis"></span>'+kh(e("ui.legendVisible","Visible: input colors"))+'<span class="c4v-sep">·</span><span class="c4v-sw c4v-sw-hid"></span>'+kh(e("ui.legendHidden","Hidden: colored by depth")));for(let r of t)r.innerHTML!==s&&(r.innerHTML=s),r.hidden=!i}setTrails(t){this.showTrails=!!t,this.w&&this.w.trails&&this.w.trails.set(this.showTrails);for(let e of this.panes)e.tracks&&e.tracks.setTrails(this.showTrails);if(this.tails)for(let e of this.panes)e.full&&(e.full.mesh.visible=this.showTrails);this.t2d&&this._draw2d(),this.dirty=!0,ge(this)}controls(){let t=[],e=this.uiMode;return this.T>1&&e!=="image"&&t.push({id:"play",type:"button",values:[!0,!1]},{id:"frame",type:"button",values:[Math.floor(this.T/2),0]}),this.w&&this.w.color&&t.push({id:"color",type:"select",values:Jr[e].slice()}),this.w&&this.w.trails&&t.push({id:"trails",type:"checkbox",values:[!1,!0]}),this.w&&this.w.iv&&t.push({id:"inputView",type:"button"}),this._vbw&&this._vb.isConnected&&(t.push({id:"reset",type:"button"},{id:"zoomIn",type:"button"},{id:"zoomOut",type:"button"},{id:"autoRotate",type:"toggle",values:[!0,!1]}),this._vbw.fs&&t.push({id:"fullscreen",type:"toggle",values:[!0,!1]})),this.f6a&&this.f6a.controls(t),t}posterState(){this.rig.setTurntable(!1),this.timeline&&(this.timeline.pause(),this.timeline.seek(this.startFrame||0));let t=this.rig.home;this.rig.anim=null,this.rig.v={th:0,ph:0,zoom:0,px:0,py:0},this.rig.target.copy(t.target),this.rig.r=t.r,this.rig.theta=t.theta,this.rig.phi=t.phi,this.rig.fov=t.fov,this.rig.apply(),this.atInput=!1,this._syncTools();for(let e of this.panes)e.tracks&&e.tracks.select(-1);this.f6a&&this.f6a.poster&&this.f6a.poster(),this.setFrame(this.startFrame||0,!0),this.applyOpts()}onTheme(){let t=Yd(this.root,"--accent",[.35,.77,.87]);for(let e of this.panes)e.path&&(e.path.material.uniforms.uColor.value=t,e.frustum.material.uniforms.uColor.value=t);this.applyOpts(),this.t2d&&this._draw2d(),this.dirty=!0,ge(this)}splatStats(){let t=this.camera,e=[];t.updateMatrixWorld();let i=new q,s=new q;for(let r of this.panes){let a={method:r.method,points:0,maxPx:0,p99Px:0,meanPx:0,fragments:0},o=this._hidScale(),c=this.dpr||1,l=r.rect.height*c/(2*Math.tan(t.fov*Math.PI/360)),h=[];for(let u of[r.cloud,r.bg]){if(!u||!u.points.visible)continue;let f=u.geometry,d=u.material.uniforms,p=f.attributes.position.array,_=f.attributes.aLayer.array,g=f.attributes.aWS.array,m=f.attributes.aNrm.array,y=t.matrixWorldInverse.clone().multiply(r.root.matrixWorld),A=d.uDepthCam.value,M=d.uHasNrm.value>.5,C=Math.max(1,Math.floor(u.n/5e4)),T=u===r.bg?this._bgCap(r,l,c):20*c;for(let v=0;v<u.n;v+=C){let b=_[v]===0,z=_[v]===255;if(!b&&!((r.hasVis?o:1)>.01&&(z?this.opts.maxLayer>0:_[v]<=this.opts.maxLayer)))continue;i.set(p[3*v],p[3*v+1],p[3*v+2]),s.copy(i).applyMatrix4(A);let N=Math.max(Math.abs(s.z),1e-4),O=g[v]>0?d.uSize.value*g[v]:d.uSize.value*N*d.uInvF.value,V=i.clone().applyMatrix4(y);if(M&&!(g[v]>0)){let tt=new q(m[3*v],m[3*v+1],m[3*v+2]);if(tt.lengthSq()>1e-6){let Z=Math.abs(tt.clone().transformDirection(A).dot(s.clone().normalize())),pt=Math.abs(tt.clone().transformDirection(y).dot(V.clone().normalize()));O*=Math.min(d.uFootCap.value,Math.max(1,pt/Math.max(Z,.001)))}}let j=-V.z;if(!(j>0))continue;let U=Math.min(T,Math.max(1,O*l/j))*(b?1:r.hasVis?o:1);h.push(U);let X=V.clone().applyMatrix4(t.projectionMatrix);Math.abs(X.x)<=1.05&&Math.abs(X.y)<=1.05&&U>=.5&&(a.fragments+=Math.ceil(U)**2*C)}a.points+=u.n}h.length&&(h.sort((u,f)=>u-f),a.maxPx=+h[h.length-1].toFixed(1),a.p99Px=+h[Math.floor(.99*(h.length-1))].toFixed(1),a.meanPx=+(h.reduce((u,f)=>u+f,0)/h.length).toFixed(2)),e.push(a)}return e}state(){return{sample:this.sample&&this.sample.id,mode:this.mode,atInput:this.atInput,turning:this.rig.turn.on,autoRotate:this.autoRotate===!0,fullscreen:Xi()===this.root,frame:this.frame,T:this.T,playing:!!(this.timeline&&this.timeline.playing),opts:{...this.opts,...this.mode==="tracks"?{trails:this.showTrails}:{}},camera:{theta:this.rig.theta*Kr,phi:this.rig.phi*Kr,r:this.rig.r,fov:this.camera.fov,eyeCv:[this.camera.position.x,-this.camera.position.y,-this.camera.position.z].map(t=>+t.toFixed(4)),targetCv:[this.rig.target.x,-this.rig.target.y,-this.rig.target.z].map(t=>+t.toFixed(4))},selected:this.panes.map(t=>t.tracks?t.tracks.selected:null),points:this.panes.map(t=>t.cloud?t.cloud.n:0),...this.f6a?{feature:this.f6a.state()}:{}}}_releaseOld(){if(this._oldMats){for(let t of this._oldMats)t.dispose();this._oldMats=[]}}destroy(){this._disposePanes(),this._releaseOld()}};var Tn=Uint8Array,er=Uint16Array,uy=Int32Array,Jd=new Tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$d=new Tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),fy=new Tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jd=function(n,t){for(var e=new er(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new uy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Qd=jd(Jd,2),tp=Qd.b,dy=Qd.r;tp[28]=258,dy[258]=28;var ep=jd($d,0),py=ep.b,qw=ep.r,Vh=new er(32768);for(ve=0;ve<32768;++ve)Si=(ve&43690)>>1|(ve&21845)<<1,Si=(Si&52428)>>2|(Si&13107)<<2,Si=(Si&61680)>>4|(Si&3855)<<4,Vh[ve]=((Si&65280)>>8|(Si&255)<<8)>>1;var Si,ve,$r=(function(n,t,e){for(var i=n.length,s=0,r=new er(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new er(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new er(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],u=a[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Vh[u]>>c]=l}else for(o=new er(i),s=0;s<i;++s)n[s]&&(o[s]=Vh[a[n[s]-1]++]>>15-n[s]);return o}),jr=new Tn(288);for(ve=0;ve<144;++ve)jr[ve]=8;var ve;for(ve=144;ve<256;++ve)jr[ve]=9;var ve;for(ve=256;ve<280;++ve)jr[ve]=7;var ve;for(ve=280;ve<288;++ve)jr[ve]=8;var ve,np=new Tn(32);for(ve=0;ve<32;++ve)np[ve]=5;var ve;var my=$r(jr,9,1);var gy=$r(np,5,1),zh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Bn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Bh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},vy=function(n){return(n+7)/8|0},_y=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Tn(n.subarray(t,e))};var xy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Vn=function(n,t,e){var i=new Error(t||xy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Vn),!e)throw i;return i},yy=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new Tn(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Tn(s*3));var l=function(J){var $=e.length;if(J>$){var vt=new Tn(Math.max($*2,J));vt.set(e),e=vt}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,_=t.m,g=t.n,m=s*8;do{if(!d){h=Bn(n,u,1);var y=Bn(n,u+1,3);if(u+=3,y)if(y==1)d=my,p=gy,_=9,g=5;else if(y==2){var T=Bn(n,u,31)+257,v=Bn(n,u+10,15)+4,b=T+Bn(n,u+5,31)+1;u+=14;for(var z=new Tn(b),N=new Tn(19),O=0;O<v;++O)N[fy[O]]=Bn(n,u+O*3,7);u+=v*3;for(var V=zh(N),j=(1<<V)-1,U=$r(N,V,1),O=0;O<b;){var X=U[Bn(n,u,j)];u+=X&15;var A=X>>4;if(A<16)z[O++]=A;else{var tt=0,Z=0;for(A==16?(Z=3+Bn(n,u,3),u+=2,tt=z[O-1]):A==17?(Z=3+Bn(n,u,7),u+=3):A==18&&(Z=11+Bn(n,u,127),u+=7);Z--;)z[O++]=tt}}var pt=z.subarray(0,T),W=z.subarray(T);_=zh(pt),g=zh(W),d=$r(pt,_,1),p=$r(W,g,1)}else Vn(1);else{var A=vy(u)+4,M=n[A-4]|n[A-3]<<8,C=A+M;if(C>s){c&&Vn(0);break}o&&l(f+M),e.set(n.subarray(A,C),f),t.b=f+=M,t.p=u=C*8,t.f=h;continue}if(u>m){c&&Vn(0);break}}o&&l(f+131072);for(var ht=(1<<_)-1,nt=(1<<g)-1,R=u;;R=u){var tt=d[Bh(n,u)&ht],P=tt>>4;if(u+=tt&15,u>m){c&&Vn(0);break}if(tt||Vn(2),P<256)e[f++]=P;else if(P==256){R=u,d=null;break}else{var E=P-254;if(P>264){var O=P-257,L=Jd[O];E=Bn(n,u,(1<<L)-1)+tp[O],u+=L}var D=p[Bh(n,u)&nt],G=D>>4;D||Vn(3),u+=D&15;var W=py[G];if(G>3){var L=$d[G];W+=Bh(n,u)&(1<<L)-1,u+=L}if(u>m){c&&Vn(0);break}o&&l(f+131072);var H=f+E;if(f<W){var et=r-W,ct=Math.min(W,H);for(et+f<0&&Vn(3);f<ct;++f)e[f]=i[et+f]}for(;f<H;++f)e[f]=e[f-W]}}t.l=d,t.p=R,t.b=f,t.f=h,d&&(h=1,t.m=_,t.d=p,t.n=g)}while(!h);return f!=e.length&&a?_y(e,0,f):e.subarray(0,f)};var My=new Tn(0);var Sy=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Vn(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Vn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function ip(n,t){return yy(n.subarray(Sy(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var by=typeof TextDecoder<"u"&&new TextDecoder,wy=0;try{by.decode(My,{stream:!0}),wy=1}catch{}var Rl=qr(),Wh="packs/";function up(n){Wh=n.endsWith("/")?n:n+"/"}var Yi={decoded:48e6,binaries:96e6,fgBinaries:24e6,preloadAll:!0};function fp(n){Yi={...Yi,...n},xe[0]&&xe[0].w.postMessage({cap:Yi.binaries}),xe[1]&&xe[1].w.postMessage({cap:Yi.fgBinaries})}function Ay(n){let t=n(),e=new Map,i=1/0,s=0,r=u=>{let f=atob(u),d=f.length,p=new Uint8Array(d);for(let _=0;_<d;_++)p[_]=f.charCodeAt(_);return p},a=async u=>{let f=new ReadableStream({start(m){m.enqueue(u),m.close()}}).pipeThrough(new DecompressionStream("deflate")).getReader(),d=[],p=0;for(;;){let{done:m,value:y}=await f.read();if(m)break;d.push(y),p+=y.length}let _=new Uint8Array(p),g=0;for(let m of d)_.set(m,g),g+=m.length;return _},o=(u,f)=>{if(!u||typeof u!="object")return f;if(ArrayBuffer.isView(u))return f.add(u.buffer),f;if(Array.isArray(u)){for(let d of u)o(d,f);return f}for(let d in u)o(u[d],f);return f},c=u=>{for(let[f,d]of e){if(s<=i)break;f!==u&&(e.delete(f),s-=d.z.length)}},l=Promise.resolve();self.onmessage=u=>{l=l.then(()=>h(u.data))};async function h(u){try{if(u.cap&&(i=u.cap,c(null)),u.type==="ping"){let f=!1;try{let d=await a(new Uint8Array(u.test));f=String.fromCharCode(...d)==="c4rt-ok"}catch{f=!1}self.postMessage({type:"pong",job:u.job,ok:f});return}if(u.type==="put"){if(!e.has(u.id)){let f=r(u.b);e.set(u.id,{h:u.h,z:f}),s+=f.length,c(u.id)}self.postMessage({type:"stored",job:u.job,id:u.id,total:s})}else if(u.type==="decode"){let f=e.get(u.id);if(!f){self.postMessage({type:"need",job:u.job,id:u.id,total:s});return}e.delete(u.id),e.set(u.id,f);let d=performance.now(),p=await a(f.z);if(f.h.raw_bytes&&p.length!==f.h.raw_bytes)throw new Error("pack "+u.id+": inflated "+p.length+" B, header says "+f.h.raw_bytes);let _=performance.now(),g=t.decodeBin(u.id,f.h,p,u.lod,{maxPts:u.maxPts}),m=performance.now();g.prep=t.prepare(g,u.maxPts);let y={inflate:_-d,decode:m-_,prep:performance.now()-m},A=[...o(g,new Set)];self.postMessage({type:"done",job:u.job,id:u.id,D:g,total:s,wt:y},A)}}catch(f){self.postMessage({type:"error",job:u.job,id:u.id,error:String(f&&f.message||f),total:s})}}}var xe=[],bi=null,nr=new Map,Ty=0,Cl=null,Be={workerBytes:0,decodedBytes:0,decodes:0,fallback:!1,jobs:0,pending:0,workers:0},Ey=[120,156,75,54,41,42,209,205,207,6,0,9,206,2,133],Cy=()=>"("+Ay.toString()+")("+qr.toString()+")";function Ry(n,t){let e=t.data,i=nr.get(e.job);nr.delete(e.job),n.busy=Math.max(0,n.busy-1),n.bytes=e.total??n.bytes,Be.workerBytes=xe.reduce((s,r)=>s+(r.bytes||0),0),i&&i.resolve(e),Gn()}function Xh(){bi="main",Be.fallback=!0;for(let n of xe)try{n.w.terminate()}catch{}xe.length=0,Be.workers=0;for(let n of nr.values())n.resolve({type:"error",fatal:!0,error:"worker failed"});nr.clear(),kn("worker died → main-thread decode"),Gn()}function sp(n){return new Promise(t=>{let e=null,i=!1,s=()=>{if(!i){i=!0,clearTimeout(r);try{e&&e.terminate()}catch{}t(null)}},r=setTimeout(s,1500);try{e=new Worker(URL.createObjectURL(new Blob([Cy()],{type:"text/javascript"})))}catch{s();return}let a={w:e,busy:0,stored:new Set,bytes:0};e.onerror=o=>{o&&o.preventDefault&&o.preventDefault(),i?Xh():s()},e.onmessageerror=()=>{i?Xh():s()},e.onmessage=o=>{if(!(i||!o.data||o.data.type!=="pong")){if(i=!0,clearTimeout(r),!o.data.ok){try{e.terminate()}catch{}t(null);return}e.onmessage=c=>Ry(a,c),e.postMessage({cap:n}),t(a)}},e.postMessage({type:"ping",job:0,test:Ey})})}function dp(){return Cl||(Cl=(async()=>{let n=()=>(bi="main",Be.fallback=!0,kn("decoder: main thread"),!1);if(/[?&]c4v-noworker\b/.test(location.search)||typeof Worker>"u"||typeof DecompressionStream>"u"||typeof ReadableStream>"u"||typeof Blob>"u"||!URL.createObjectURL)return n();let t=await sp(Yi.binaries);return t?(xe[0]=t,bi="worker",Be.workers=1,kn("decoder: worker"),sp(Yi.fgBinaries).then(e=>{e&&bi==="worker"?(xe[1]=e,Be.workers=2):e&&e.w.terminate()}),!0):n()})(),Cl)}function pp(n,t){return new Promise(e=>{let i=++Ty;nr.set(i,{resolve:e,wk:n}),n.busy++,Be.jobs++;try{n.w.postMessage({...t,job:i})}catch(s){nr.delete(i),n.busy--,e({type:"error",fatal:!0,error:String(s)})}})}var mp=new Map,ta=new Map;function Py(n){return new Promise(t=>{if(n.fast){t();return}n.wake=t,typeof requestIdleCallback=="function"?requestIdleCallback(()=>t(),{timeout:1e3}):setTimeout(t,30)})}var na=[];function Iy(n){na.push(n),na.length>6&&na.shift()}var Ly=()=>{if(!na.length)return 50;let n=na.slice().sort((t,e)=>t-e);return n[n.length>>1]},Ny=250;function Hh(n){return new Promise((t,e)=>{let i=document.createElement("script"),s=performance.now(),r=n.slice(n.lastIndexOf("/")+1);i.src=n,i.async=!0,i.onload=()=>{i.remove(),_h(r,s,performance.now(),!0),Iy(performance.now()-s),t()},i.onerror=()=>{i.remove(),_h(r,s,performance.now(),!1),e(new Error(n+" failed to load"))},document.head.appendChild(i)})}async function Dy(n,t){let e=window.C4RT_PACKS=window.C4RT_PACKS||{};e[n]||await Hh(Wh+encodeURIComponent(n)+".js");let i=e[n];if(delete e[n],!i||!i.h)throw new Error("pack "+n+" did not register");let s=i.h.chunks|0,r=i.b;if(s>1){let a=[r],o=l=>n+"#"+l,c=l=>Wh+encodeURIComponent(n)+"."+l+".js";if(t.fast){let l=[];for(let h=1;h<s;h++)typeof e[o(h)]!="string"&&l.push(Hh(c(h)));await Promise.all(l)}for(let l=1;l<s;l++){typeof e[o(l)]!="string"&&(t.soon||await Py(t),await Hh(c(l)));let h=e[o(l)];if(delete e[o(l)],typeof h!="string")throw new Error("pack "+n+": chunk "+l+" did not register");a.push(h)}r=a.join("")}return mp.set(n,i.h),{h:i.h,b:r}}function gp(n,t,e){let i=ta.get(n);if(i)return t===!0&&!i.ctl.fast?(i.ctl.fast=!0,i.ctl.wake&&i.ctl.wake()):t==="soon"&&!i.ctl.soon&&(i.ctl.soon=!0,i.ctl.wake&&i.ctl.wake()),i.p;let s={fast:t===!0,soon:t==="soon",wake:null},r=performance.now(),a=Dy(n,s),o={p:a,ctl:s};return ta.set(n,o),a.then(c=>{e&&(e.inj=[r,performance.now(),c.h.chunks|0||1,c.b.length])},()=>{}).then(()=>{ta.get(n)===o&&ta.delete(n)}),a}var Hn=new Map,vp=new Map,ra=(n,t,e)=>n+"@"+t+"@"+Math.round(e||0);function _p(n,t=new Set){if(!n||typeof n!="object"||t.has(n))return 0;if(t.add(n),ArrayBuffer.isView(n))return n.byteLength;let e=0;for(let i in n)e+=_p(n[i],t);return e}function qh(n){for(let t of vp.values())if(t.has(n))return!0;return!1}function Kh(){let n=0,t=0;for(let[e,i]of Hn)t+=i.bytes,qh(e)||(n+=i.bytes);for(let[e,i]of Hn){if(n<=Yi.decoded)break;qh(e)||(Hn.delete(e),n-=i.bytes,t-=i.bytes)}Be.decodedBytes=t}function Il(n,t){vp.set(n,new Set(t.map(e=>ra(e.id,e.lod,e.maxPts)))),Kh()}var wi=new Map,Fy=4,Uy=0,sa=0,ir=0,Pl=!1,rp=0,ni=null,ia=0,ap=0,xp=0,yp=n=>n.prio<=4,op=n=>n.kind==="put"?4:yp(n)&&xe[1]?2:1;function lp(){ni&&(clearTimeout(ni.t),ni.ric&&window.cancelIdleCallback&&cancelIdleCallback(ni.ric),ni=null)}function sr(n,t=250){clearTimeout(rp),n?Pl=!0:rp=setTimeout(()=>{Pl=!1,Gn()},t)}var ea=new Map;function Ll(n,t){clearTimeout(ea.get(n)),t?ea.set(n,setTimeout(()=>{ea.delete(n),Gn()},5e3)):ea.delete(n)&&Gn()}function Jh(n){ia=Math.max(ia,performance.now()+n),clearTimeout(ap),ap=setTimeout(Gn,ia-performance.now()+5)}function Yh(n,t,e,i,s,r){let a=n==="put"?"put:"+t:ra(t,e,i),o=wi.get(a);if(o){if(r&&(o.keep=!0),s<o.prio&&(o.prio=s,o.rec&&(o.rec.prio=Math.min(o.rec.prio,s),s===0&&(o.rec.tUser=performance.now())),s===0&&o.started)){let c=ta.get(t);c&&!c.ctl.fast&&(c.ctl.fast=!0,c.ctl.wake&&c.ctl.wake())}return Gn(),o.promise}return o={key:a,kind:n,id:t,lod:e,maxPts:i,prio:s,keep:!!r,seq:++Uy},o.rec=Sd({id:t,kind:n,prio:s}),o.promise=new Promise((c,l)=>{o.resolve=c,o.reject=l}),o.promise.catch(()=>{}),wi.set(a,o),Gn(),o.promise}function Qr(n){let t=null;for(let e of wi.values())!e.started&&n(e)&&(!t||e.prio<t.prio||e.prio===t.prio&&e.seq<t.seq)&&(t=e);return t}function Gn(){for(let o=Qr(c=>c.prio===0);o&&sa<Fy;o=Qr(c=>c.prio===0))cp(o,"user");let n=()=>sa>0||ea.size||Pl||performance.now()<ia||!!Qr(o=>o.prio===0),t=Qr(o=>o.prio>0);if(!t||n()){t||lp();return}let e=yp(t),i=op(t);if(ir>=i||ni&&(ni.soon||!e))return;lp();let s={soon:e},r=()=>{ni===s&&(ni=null);let o=Qr(c=>c.prio>0);if(!o||n()||ir>=op(o)){Gn();return}cp(o,"bg"),Gn()},a=Math.max(0,xp+40-performance.now());s.t=setTimeout(()=>{e||!window.requestIdleCallback?r():s.ric=requestIdleCallback(r,{timeout:1e3})},e?0:a),ni=s}async function cp(n,t){n.started=!0,n.lane=t,t==="user"?sa++:ir++,n.rec&&(n.rec.start=performance.now(),n.rec.lane=t);try{let e=n.kind==="put"?await Oy(n.id,n.rec):await zy(n,t==="user");wi.delete(n.key),n.resolve(e)}catch(e){wi.delete(n.key),n.rec&&(n.rec.err=String(e&&e.message||e).slice(0,80)),n.reject(e)}n.rec&&(n.rec.end=performance.now()),t==="user"?sa--:(ir--,xp=performance.now()),Gn()}async function Oy(n,t){return!await dp()||!xe[0]||xe[0].stored.has(n)?!0:Mp(xe[0],n,!1,t)}var hp=(n,t)=>t?!0:n.prio<=4?"soon":!1;async function Mp(n,t,e,i){let s=await gp(t,e,i);if(bi!=="worker"||!xe.includes(n))return!1;let r=performance.now(),a=await pp(n,{type:"put",id:t,h:s.h,b:s.b});if(i&&(i.put=[r,performance.now()]),a.type==="error"){if(a.fatal)return!1;throw new Error(a.error)}return n.stored.add(t),!0}function ky(n,t){if(!xe[1])return xe[0];let e=o=>o.busy+(o.res||0),i=xe.filter(o=>o.stored.has(n)),s=Ly()<Ny,r=i.find(o=>!e(o));if(r)return r;let a=e(xe[1])<e(xe[0])?xe[1]:xe[0];return t?i.length&&!s?i.reduce((o,c)=>e(c)<e(o)?c:o):a:e(xe[0])&&!e(xe[1])&&s?xe[1]:xe[0]}async function zy(n,t){let{id:e,lod:i,maxPts:s,rec:r}=n,a=ra(e,i,s);if(Hn.has(a))return Hn.get(a).D;let o=null;if(await dp())for(let c=0;c<2&&!o&&bi==="worker";c++){let l=ky(e,t);if(!l)break;l.res=(l.res||0)+1;let h=!0;try{h=l.stored.has(e)||await Mp(l,e,hp(n,t),r)}finally{l.res--}if(!h){if(bi!=="worker")break;continue}if(bi!=="worker"||!xe.includes(l))break;let u=performance.now(),f=await pp(l,{type:"decode",id:e,lod:Wy(e,i,s),maxPts:s});if(r&&(r.dec=[u,performance.now()],r.wt=f.wt,r.worker=xe.indexOf(l)),f.type==="need"){l.stored.delete(e);continue}if(f.type==="error"){if(f.fatal)break;/inflat|I\/O|blob|read/i.test(f.error||"")&&Xh();break}o=f.D}if(!o){let c=performance.now();o=await Gy(e,i,s,hp(n,t),r),r&&(r.main=[c,performance.now()])}return Be.decodes++,Hn.set(a,{D:o,bytes:_p(o)}),Kh(),o}var By=()=>new Promise(n=>setTimeout(n,0));async function Gh(n){let t=performance.now(),e=n.next();for(;!e.done;)performance.now()-t>25&&(await By(),t=performance.now()),e=n.next();return e.value}function*Vy(n){let t=atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s),(s&1048575)===1048575&&(yield);return i}async function Hy(n){if(typeof DecompressionStream<"u"&&typeof ReadableStream<"u")try{let t=new ReadableStream({start(a){a.enqueue(n),a.close()}}).pipeThrough(new DecompressionStream("deflate")).getReader(),e=[],i=0;for(;;){let{done:a,value:o}=await t.read();if(a)break;e.push(o),i+=o.length}let s=new Uint8Array(i),r=0;for(let a of e)s.set(a,r),r+=a.length;return s}catch{}return ip(n)}async function Gy(n,t,e,i,s){let r=await gp(n,i,s),a=r.h,o=t>0&&e&&Rl.pointsAtLod0(a)<=e?0:t,c=await Gh(Vy(r.b)),l=await Hy(c);if(a.raw_bytes&&l.length!==a.raw_bytes)throw new Error("pack "+n+": inflated "+l.length+" B, header says "+a.raw_bytes);let h=await Gh(Rl.decodeBinG(n,a,l,o,{maxPts:e}));return h.prep=await Gh(Rl.prepareG(h,e)),h}function Wy(n,t,e){let i=mp.get(n);return t>0&&e&&i&&Rl.pointsAtLod0(i)<=e?0:t}var Zh=new Map;function aa(n,{lod:t=0,maxPts:e=0,prio:i=0}={}){if(Zh.has(n))return Promise.resolve(Zh.get(n));let s=ra(n,t,e),r=Hn.get(s);return r?(Hn.delete(s),Hn.set(s,r),Promise.resolve(r.D)):Yh("decode",n,t,e,i,!0)}var $h=(n,t,e)=>Zh.has(n)||Hn.has(ra(n,t,e));function Sp(n){for(let[t,e]of wi)!e.started&&e.prio>0&&!e.keep&&(wi.delete(t),e.rec&&(e.rec.err="superseded",e.rec.end=performance.now()),e.reject(new Error("superseded")));for(let t of n)if(t.kind==="put"){if(!Yi.preloadAll||bi==="main"||xe[0]&&xe[0].stored.has(t.id))continue;Yh("put",t.id,0,0,Math.max(1,t.prio))}else $h(t.id,t.lod,t.maxPts)||Yh("decode",t.id,t.lod,t.maxPts,Math.max(1,t.prio))}function bp(){let n=0,t=0;for(let i of wi.values())i.prio===0?n++:t++;let e=ia-performance.now();return"user "+n+" ("+sa+" running) · background "+t+(ir?" ("+ir+" running)":"")+(Pl?" · held":"")+(e>0?" · quiet "+(e/1e3).toFixed(1)+" s":"")+" · workers "+xe.length}function jh(){return Kh(),Be.pending=wi.size,Be.keys=[...Hn].map(([n,t])=>[n,+(t.bytes/1e6).toFixed(1),qh(n)]),{decoded:+(Be.decodedBytes/1e6).toFixed(1),worker:+(Be.workerBytes/1e6).toFixed(1)}}var Zi=n=>!!(n&&n.getClientRects().length);function wp(n){return n.forced||Zi(n.el)?Promise.resolve():new Promise(t=>{let e=()=>{n.waitShown=n.forceShell=null,t()};n.waitShown=()=>{Zi(n.el)&&e()},n.forceShell=e})}function Ap(n){return n.forced||!n.el.closest("[inert]")?Promise.resolve():new Promise(t=>{n.waitOpen=()=>{(n.forced||!n.el.closest("[inert]"))&&(n.waitOpen=null,t())}})}function Tp(n){n.forced=!0,n.forceShell&&n.forceShell(),n.waitOpen&&n.waitOpen()}function Ep(n){let t=(e=!1)=>{let i=n.getActive(),s=i&&n.blocks.find(o=>o.viewer===i);for(let o of n.blocks)Zi(o.el)&&(o.waitShown&&o.waitShown(),o.waitOpen&&o.waitOpen());let r=s&&s.el.closest("[inert]");if(s&&(!Zi(s.el)||r)){let o=null,c=-1;for(let l of n.blocks){if(!l.viewer||!l.viewer.ready||!Zi(l.el))continue;let h=n.score(l);h>c&&(o=l,c=h)}o&&c>0?n.setActive(o.el):r&&n.release&&n.release(i)}else n.pickActive();let a=n.getActive();for(let o of n.blocks){let c=o.viewer;!c||!c.ready||c===a||!Zi(o.el)||e&&!o.visible||(c.snapStale||o.needPrime)&&(o.needPrime=!1,n.prime(c))}n.schedulePlan()};window.addEventListener("c4rt:panel-shown",e=>{let i=!!(e&&e.detail&&e.detail.group==="caps");t(i),requestAnimationFrame(()=>t(i))})}function Cp(n){let t=n.closest("[data-c4-tabs], .c4-tabs");if(!t)return{near:!1};let e=t.getBoundingClientRect(),i=innerHeight||800,s=(e.bottom<0?-e.bottom:e.top>i?e.top-i:0)/i;return{near:e.height>0&&s<1.5}}var Rp=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ip(n){let t=n.data&&n.data.samples&&n.data.samples[n.ids[0]];return!t||n.kind!=="compare"?null:t.gap?Yy(n):Array.isArray(t.seeds)?Zy(n):null}function Lp(n){n.ui&&(n.ui.viewButtons=!1),n.el.classList.remove("c4v-has-vb")}function Np(n){for(let t of["trails","iv","color"])n.w&&n.w[t]&&(n.w[t].remove(),delete n.w[t]);n.ui.toolbar.querySelectorAll(".c4v-row").forEach(t=>{t.childElementCount||t.remove()}),n.toggleInputView=()=>{}}function Dp(n){let t=n.ui&&n.ui.legends||[],e=n.t,i='<span class="c4v-sw c4v-sw-vis"></span>'+Rp(e("ui.legendVisible","Visible: input colors"))+'<span class="c4v-sep">·</span><span class="c4v-sw c4v-sw-hid"></span>'+Rp(e("ui.legendHidden","Hidden: colored by depth"));for(let s of t)s.innerHTML!==i&&(s.innerHTML=i),s.hidden=!1}function Xy(n,t){let e=n.N,i=n.pos,s=Math.max(1,Math.floor(e/8e3)),r=[];for(let _=0;_<e;_+=s)r.push(_);let a=[],o=[];for(let _=0;_<3;_++){let g=r.map(A=>i[3*A+_]).sort((A,M)=>A-M),m=A=>g[Math.floor(A*(g.length-1))],y=m(.98)-m(.02);a.push(m(.02)-.25*y),o.push(m(.98)+.25*y)}let c=r.filter(_=>[0,1,2].every(g=>i[3*_+g]>=a[g]&&i[3*_+g]<=o[g])),l=c.length,h=[];if(!l)return h;let u=[0,1,2].map(_=>{let g=c.map(m=>i[3*m+_]).sort((m,y)=>m-y);return g[g.length>>1]}),f=0,d=1/0;c.forEach((_,g)=>{let m=(i[3*_]-u[0])**2+(i[3*_+1]-u[1])**2+(i[3*_+2]-u[2])**2;m<d&&(d=m,f=g)});let p=new Float64Array(l).fill(1/0);for(let _=0;_<Math.min(t,l);_++){let g=c[f],m=i[3*g],y=i[3*g+1],A=i[3*g+2];h.push(g);let M=-1,C=-1;for(let T=0;T<l;T++){let v=3*c[T],b=(i[v]-m)**2+(i[v+1]-y)**2+(i[v+2]-A)**2;b<p[T]&&(p[T]=b),p[T]>C&&(C=p[T],M=T)}f=M}return h}var Qh={depth:["gapDepth","Depth / pointmap estimator"],generator:["gapGenerator","4D generator"],tracker:["gapTracker","Point tracker"],ours:["gapOurs","C4RT"]},qy=[["aligned","gapAligned","pixel-aligned"],["complete","gapComplete","complete"],["tracking","gapTracking","tracking"]],Pp={vggt:"VGGT-Ω",actionmesh:"ActionMesh",point4d:"Point4D",ours:"Ours"};function Yy(n){let t=n.t,e=()=>(n.data.samples[n.sampleId||n.ids[0]]||{}).gap||{},i=null;function s(l){let h=e(),u=(h.roles||{})[l]||(l==="ours"?"ours":null),f=(h.props||{})[l]||null,d=u&&Qh[u]?t("ui."+Qh[u][0],Qh[u][1]):null,p=t("methods."+l,Pp[l]||l),_=[dt("span",{class:"c4v-gap-fam",text:d||p}),d?dt("span",{class:"c4v-pane-sub",text:p}):null];if(f){let g=t("ui.gapYes","yes"),m=t("ui.gapNo","no");_.push(dt("ul",{class:"c4v-gap-props"},qy.map(([y,A,M])=>{let C=!!f[y];return dt("li",{class:C?"is-yes":"is-no"},dt("span",{class:"c4v-gap-mk","aria-hidden":"true",text:C?"✓":"✗"}),dt("span",{text:t("ui."+A,M)}),dt("span",{class:"c4v-sr",text:": "+(C?g:m)}))})))}return dt("span",{class:"c4v-pane-label c4v-gap-label"},..._)}function r(l){let h=e(),u=h.show||{},f=h.tracks||60;for(let d of l.panes){let p=u[d.method];if(d.tracks&&p==="visible"&&(d.root.remove(d.tracks.group),(l._oldMats||(l._oldMats=[])).push(...d.tracks.dispose(!0)),d.tracks=null),d.tracks&&!d.tracks.gapN&&d.D.track){let _=d.D.track.__spread||(d.D.track.__spread={});_[f]=_["gap"+f]||(_["gap"+f]=Xy(d.D.track,f)),d.root.remove(d.tracks.group),(l._oldMats||(l._oldMats=[])).push(...d.tracks.dispose(!0)),d.tracks=new ds(d.D.track,d.D.T,{count:f,window:l.trail,bias:.01}),d.tracks.gapN=f,d.tracks.setTrails(!0),d.tracks.setFrame(Math.min(l.frame,d.D.T-1)),d.tracks.setDpr(l.dpr||1),d.tracks.objects().forEach(g=>d.root.add(g))}for(let _ of d.mats)_.uniforms.uShowHid.value=p==="visible"?0:1}}let a=[];function o(){let l=n.media&&n.media.closest(".c4v-input");if(!(!l||a.length)){for(let h of e().project||[]){let u=h==="ours"?t("ui.gapOurs","C4RT"):t("methods."+h,Pp[h]||h),f=t("ui.gapOnInput","{name} on the input").replace("{name}",u),d=dt("canvas",{"aria-hidden":"true"}),p=dt("div",{class:"c4v-frame c4v-gap-proj"+(h==="ours"?" is-ours":""),role:"img","aria-label":f},d,dt("span",{class:"c4v-gap-tag",text:f}));l.append(p),a.push({m:h,canvas:d,frame:p})}if(a.length){new ResizeObserver(()=>{i&&c(i)}).observe(a[0].frame);let h=()=>requestAnimationFrame(()=>{i&&c(i)});window.addEventListener("themechange",h),document.addEventListener("themechange",h)}}}function c(l){if(!a.length||!l.ready)return;let h=n.ui&&n.ui.inputVideo,u=n.ui.crop&&n.ui.crop()||[0,0,1,1],f=Math.min(2,window.devicePixelRatio||1),d=getComputedStyle(n.el),p=document.documentElement.dataset.theme==="dark",_=d.getPropertyValue("--accent").trim()||"#0868AC",g=p?"#FF8A3D":"#E8590C";for(let m of a){let y=l.panes.find(E=>E.method===m.m),A=m.canvas,M=m.frame.getBoundingClientRect();if(!y||!M.width||!M.height)continue;let C=Math.round(M.width*f),T=Math.round(M.height*f);(A.width!==C||A.height!==T)&&(A.width=C,A.height=T);let v=A.getContext("2d"),b=u[2]-u[0],z=u[3]-u[1];if(v.clearRect(0,0,C,T),h&&h.readyState>=2&&h.videoWidth)try{v.drawImage(h,u[0]*h.videoWidth,u[1]*h.videoHeight,b*h.videoWidth,z*h.videoHeight,0,0,C,T)}catch{}v.fillStyle=p?"rgba(0, 0, 0, 0.5)":"rgba(255, 255, 255, 0.55)",v.fillRect(0,0,C,T);let N=y.D,O=Math.min(l.frame,(N.track?N.T:N.frames.length)-1),V=N.track?N.track.pos.subarray(O*N.track.N*3,(O+1)*N.track.N*3):N.frames[O].pos,[j,U,X,tt]=N.K,Z=V.length/3,pt=Math.max(1,Math.floor(Z/6e3)),W=C/(N.W*b),ht=T/(N.H*z),nt=u[0]*N.W,R=u[1]*N.H,P=Math.max(1,1.3*f);v.fillStyle=m.m==="ours"?_:g;for(let E=0;E<Z;E+=pt){let L=V[3*E+2];L>1e-6&&v.fillRect((j*V[3*E]/L+X-nt)*W-P/2,(U*V[3*E+1]/L+tt-R)*ht-P/2,P,P)}}}return{paneLabel:s,shell(){Lp(n),n.el.classList.add("c4v-gap"),o()},onSample(l){if(i!==l){i=l;let h=l.applyOpts;l.applyOpts=function(){h.call(this),this.ready&&(r(this),Dp(n))};let u=l.setFrame;l.setFrame=function(d,p){u.call(this,d,p),c(this)};let f=n.ui&&n.ui.inputVideo;if(f)for(let d of["seeked","loadeddata"])f.addEventListener(d,()=>c(l))}l.opts.color=e().color||(n.data.samples[n.sampleId].defaults||{}).color||"geometry",Np(l),l.applyOpts(),c(l)},controls:()=>[],control:()=>{},state:()=>({proj:a.map(l=>l.m),tracks:i?i.panes.map(l=>l.tracks?l.tracks.ids.length:0):[]})}}function Zy(n){let t=n.t,e=()=>{let s=n.data.samples[n.sampleId||n.ids[0]];return s.seeds||s.methods||[]},i=null;return{paneLabel(s){let r=e().indexOf(s);return dt("span",{class:"c4v-pane-label"},dt("span",{text:t("ui.seedN","Sample {n}").replace("{n}",String(r+1))}))},shell(){Lp(n),n.el.classList.add("c4v-seeds")},onSample(s){if(i!==s){i=s;let r=s.applyOpts;s.applyOpts=function(){r.call(this),this.ready&&Dp(n)}}Np(s),s.applyOpts()},controls:()=>[],control:()=>{}}}var Ze=[],tu=null;fp(tn==="phone"?{decoded:4e6,binaries:16e6,fgBinaries:8e6,preloadAll:!1}:tn==="tablet"?{decoded:4e6,binaries:64e6,fgBinaries:16e6,preloadAll:!0}:{decoded:4e6,binaries:96e6,fgBinaries:24e6,preloadAll:!0});var Nl=location.protocol==="file:";window.addEventListener("pointerup",()=>sr(!1),!0);window.addEventListener("pointercancel",()=>sr(!1),!0);var Dl=null,ru=!1,Bp=0,nu=(n=1500)=>new Promise(t=>window.requestIdleCallback?requestIdleCallback(()=>t(),{timeout:n}):setTimeout(t,30)),kl=n=>new Promise(t=>setTimeout(t,n)),Ky=()=>new Promise(n=>{let t=new MessageChannel;t.port1.onmessage=()=>n(),t.port2.postMessage(0)});function Vp(){if(Dl)return Dl;let n=document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0})),t=tn==="phone"&&!(location.hash.length>1)?3e3:0;return Dl=n.then(()=>kl(t)).then(()=>nu()).then(()=>(ei(),nu())).then(()=>{ru=!0,Bp=performance.now()+(tn==="phone"?1500:0)}),Dl}var ar=null,zl=!1,Hp=null,Jy=new Promise(n=>{Hp=n});function au(n){let t=document.documentElement;n?t.dataset.c4Gpu="busy":t.dataset.c4Gpu&&delete t.dataset.c4Gpu}function Ul(n,t){if(au(!1),!zl){zl=!0,window.C4RT_HERO_READY=n?!0:"failed",n||console.warn("[c4rt viewer] opening failed: "+(t||"unknown")),n&&Jh(3e3);try{window.dispatchEvent(new CustomEvent(n?"c4rt:hero-ready":"c4rt:hero-failed"))}catch{}Hp(),Vp().then(oa),oa()}}var $y=()=>zl||!ar?Promise.resolve():Promise.race([Jy,kl(1e4)]);function jy(n){let t=n.viewer,e=n.media&&n.media.tagName==="VIDEO"?n.media:null;new Promise(s=>{t._drawnId===n.sampleId?s():n.onFirstDraw=s}).then(()=>au(!1)).then(()=>Promise.all([!e||e.readyState>=2||e.error?null:Promise.race([new Promise(s=>{e.addEventListener("loadeddata",s,{once:!0}),e.addEventListener("error",s,{once:!0})}),kl(1e3)]),Promise.race([Gp(),kl(1500)])])).then(()=>Ul(!0))}var eu=null;function Gp(){if(!eu){let n=An();eu=n?Kd(n).then(()=>gh("programs-warm"),t=>console.warn("[c4rt viewer] warm-up",t&&t.message)):Promise.resolve()}return eu}var Qy=new Set(["done","skip","skipped","off","none","false","0","hidden"]);function Fp(){let n=document.documentElement.dataset.c4Splash;if(Qy.has(n)||performance.now()>15e3)return!1;let t=document.querySelector(".c4-splash, #c4-splash, [data-c4-splash-el]");if(!t)return n!=null;if(!t.getClientRects().length)return!1;let e=getComputedStyle(t);return e.visibility!=="hidden"&&e.display!=="none"&&+e.opacity>.05}var Bl=0;function tM(){return Fp()?(Bl||(Bl=setInterval(()=>{Fp()||Wp()},400)),!0):!1}function Wp(){clearInterval(Bl),Bl=0;let n=ar;n&&n.viewer&&n.viewer.ready&&en()===n.viewer&&lr(n)>=.5&&n.viewer.maybeAutoplay()}window.addEventListener("c4rt:splash-done",()=>{Jh(2500),Wp()});function eM(n,t){return t.split(".").reduce((e,i)=>e&&typeof e=="object"?e[i]:void 0,n)}function nM(n){let t=n.copy||{};return(e,i)=>{let s=e?eM(t,e):void 0;return typeof s=="string"?s:i}}function iM(n,t){return n("methods."+t,t==="ours"?"Ours":t)}function Vl(n,t){if(!n||n.__c4v)return n&&n.__c4v;t=t||window.C4RT_DATA||{},t.packBase&&up(t.packBase);let e=nM(t),i=n.dataset.c4Block==="compare"?"compare":n.dataset.c4Block==="hero"?"hero":"demo",s=n.dataset.set,r=((t.sets||{})[s]||[]).filter(c=>t.samples&&t.samples[c]),a={el:n,kind:i,set:s,ids:r,data:t,t:e,sampleId:null,loading:null,viewer:null,readyP:null};if(n.__c4v=a,a.feat=Ip(a),Ze.push(a),Ze.sort((c,l)=>c.el.compareDocumentPosition(l.el)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1),n.classList.add("c4v","c4v-"+i),!r.length)return i==="hero"?(Ul(!1,"no sample"),a):(n.classList.add("c4v-skel"),n.append(dt("p",{class:"c4v-empty",text:e("ui.empty","Samples coming soon.")})),a);let o=t.samples[r[0]];if(n.dataset.mode=o.mode,i==="compare"&&(n.dataset.n=String((o.methods||["ours"]).length+1)),!tu){tu=new IntersectionObserver(l=>{Hl();for(let h of l){let u=h.target.__c4v;u&&(u.visible=h.isIntersecting),h.isIntersecting&&u&&cM(u)}},{threshold:[0,.15,.3,.5,.7,.9,1]});let c=0;window.addEventListener("scroll",()=>{c||(c=setTimeout(()=>{c=0,Hl()},150)),clearTimeout(or),or=setTimeout(ou,400)},{passive:!0})}return tu.observe(n),i==="hero"?(ar=a,o.packs&&o.packs.ours&&aa(o.packs.ours,{lod:zn.lod,maxPts:zn.maxPts,prio:0}).catch(()=>{}),a.shellP=nu(300).then(()=>(au(!0),qi("hero webgl",ei))).then(Ky).then(()=>qi("hero shell",()=>Up(a,o))),a.readyP=a.shellP.then(()=>rr(a,r[0])).then(c=>(c?jy(a):Ul(!1,ei()?"load":"no webgl2"),c),c=>(Ul(!1,c&&c.message),!1)),a):(a.shellP=Vp().then($y).then(()=>wp(a)).then(()=>Up(a,o)),a.readyP=a.shellP.then(()=>rr(a,r[0])),a)}function Up(n,t){let{el:e,t:i,kind:s}=n,r=s==="hero",a=Ol(t)&&!(r&&/[?&]c4v-noinset\b/.test(location.search)),o=s==="demo"&&n.ids.some(M=>Ol(n.data.samples[M]))&&n.ids.some(M=>!Ol(n.data.samples[M])),c=null;if(!r||a){c=dt("figure",{class:"c4v-input"+(r?" c4v-hero-inset":"")});let M=T=>{let v=T?dt("video",{class:"c4v-media",muted:!0,playsinline:!0,loop:!0,preload:"auto","aria-label":i("ui.inputVideo","Input video")}):dt("img",{class:"c4v-media",alt:i("ui.inputImage","Input image"),decoding:"async"});return T&&(v.muted=!0,v.defaultMuted=!0),v.addEventListener("error",()=>{v===n.media&&(v.classList.add("is-missing"),c.classList.add("is-empty"))}),v.addEventListener(T?"loadedmetadata":"load",()=>{let b=v.videoWidth||v.naturalWidth,z=v.videoHeight||v.naturalHeight;v===n.media&&b&&z&&(n.mediaAR=b/z,iu(n,b/z))}),T&&!r&&v.addEventListener("click",()=>{let b=n.viewer;b&&!(b.f6a&&b.f6a.inputAt)&&b.togglePlay()}),v};n.media=M(a);let C=dt("div",{class:"c4v-frame"},n.media);if(o&&(n.mediaAlt=M(!a),n.mediaAlt.hidden=!0,C.append(n.mediaAlt)),c.append(C),r&&e.style.setProperty("--c4v-input-ar",String(t.input.aspect||16/9)),n.tagA=dt("span",{class:"c4v-input-tag",text:i("ui.input","Input")}),C.append(n.tagA),s==="demo"&&(t.mode==="tracks"||t.mode==="fusion")&&a){let T=dt("canvas",{class:"c4v-overlay2d","aria-hidden":"true"}),v=dt("div",{class:"c4v-frame c4v-frame-t2d",role:"img","aria-label":i("ui.tracks2dLabel","Projected 3D tracks")},T,dt("span",{class:"c4v-input-tag",text:i("ui.tracks2dLabel","Projected 3D tracks")}));c.append(v),n.t2d={canvas:T,frame:v},new ResizeObserver(()=>{n.viewer&&n.viewer.t2d&&n.viewer.ready&&n.viewer._draw2d()}).observe(v)}}let l=dt("div",{class:"c4v-stage",tabindex:"0",role:"application","aria-roledescription":i("ui.roledesc","3D viewer"),"aria-label":r?i("hero.viewerAria","Interactive 3D view"):i("ui.viewerAria","Interactive 3D view: {name}").replace(": {name}","")}),h=r?e.querySelector(".c4-hero-poster"):null;h&&h.tagName==="IMG"?(n.poster=h,n.poster.classList.add("c4v-poster"),n.poster.setAttribute("aria-hidden","true")):(h&&h.remove(),n.poster=dt("img",{class:"c4v-poster",alt:"","aria-hidden":"true",decoding:"async"})),n.poster.addEventListener("error",()=>{n.poster.hidden=!0}),n.snap=dt("canvas",{class:"c4v-snap",hidden:!0,"aria-hidden":"true"}),n.host=dt("div",{class:"c4v-host"}),n.loader=dt("div",{class:"c4v-loader","aria-hidden":"true"},dt("span")),n.msg=dt("p",{class:"c4v-msg",role:"status",hidden:!0}),l.append(n.poster,n.snap,n.host),r&&c&&l.append(c);let u;if(s==="compare"){c.classList.add("c4v-pane","c4v-pane-input"),u=md(l,t.methods||["ours"],T=>Jp(n,T),c).panes;let M=n.ids.map(T=>qp(n.data.samples[T],null)),C=n.ids.map(T=>(n.data.samples[T].methods||["ours"]).length);e.style.setProperty("--c4v-in-ar",Math.max(...M).toFixed(4)),e.style.setProperty("--c4v-nmax",String(Math.max(...C))),l.querySelector(".c4v-panes").style.setProperty("--c4v-nm",String((t.methods||["ours"]).length))}else u=[{method:"ours",el:l,rect:{x:0,y:0,width:1,height:1}}];let f=dt("div",{class:"c4v-tools"});if(s==="demo"&&c){let M=i("ui.input","Input"),C=dt("button",{type:"button",class:"c4v-inset-toggle","aria-pressed":"true","aria-label":i("ui.inputToggle","Show input"),title:i("ui.inputToggle","Show input")},dt("span",{class:"c4v-inset-chip",text:M}));C.addEventListener("click",T=>{T.stopPropagation(),Ks(C,!e.classList.toggle("c4v-noinset"))}),c.append(C)}let d=t.mode==="tracks",p=vn?i("ui.resetHintTouch","double-tap to reset"):i("ui.resetHint","double-click to reset");n.hint=dt("p",{class:"c4v-hint"+(d?" c4v-hint-pick":""),"aria-hidden":"true",text:d?i("ui.trackPick","Click or tap a point to follow its track"):(vn?i("ui.orbitHintTouch","Drag to orbit · Pinch to zoom"):i("ui.orbitHint","Drag to orbit"))+" · "+p});let _=i("ui.keys","Keys: arrows orbit · + / − zoom · Space play · I input view")+" · "+i("ui.keyReset","R reset"),g=dt("p",{class:"c4v-sr",id:"c4v-keys-"+n.set.replace(/\W+/g,"-"),text:_});l.append(g),l.setAttribute("aria-describedby",g.id),l.addEventListener("focus",()=>{!l.matches(":focus-visible")||!n.hint||(n.hintSaved=[n.hint.textContent,n.hint.classList.contains("is-gone")],n.hint.textContent=_,n.hint.classList.remove("is-gone"))}),l.addEventListener("blur",()=>{if(!n.hintSaved||!n.hint)return;let[M,C]=n.hintSaved;n.hintSaved=null,n.hint.textContent===_&&(n.hint.textContent=M,n.hint.classList.toggle("is-gone",C))}),r||(n.legends=[dt("p",{class:"c4v-legend c4v-legend-a","aria-live":"polite"})],s==="demo"&&(n.legends.push(dt("p",{class:"c4v-legend c4v-legend-b","aria-hidden":"true"})),l.append(n.legends[1]))),l.append(...[f.childElementCount?f:null,n.hint,n.loader,n.msg].filter(Boolean));let m=dt("div",{class:"c4v-body"});s!=="demo"&&m.append(...[l,s==="compare"&&n.legends?n.legends[0]:null].filter(Boolean)),n.toolbar=dt("div",{class:"c4v-toolbar",role:"toolbar","aria-label":i("ui.controls","Viewer controls")});let y=null;if(r||(n.picker=dt("div",{class:"c4v-picker",role:"radiogroup","aria-label":i("ui.samplesAria","Choose a sample")}),n.caption=null,n.ids.forEach((M,C)=>{let T=n.data.samples[M],v=Yp(n,M);C&&T.mode==="image"&&T.kind==="scene"!=(n.data.samples[n.ids[C-1]].kind==="scene")&&n.picker.append(dt("span",{class:"c4v-pick-div","aria-hidden":"true"}));let b=dt("button",{type:"button",role:"radio",class:"c4v-thumb","aria-checked":"false",tabindex:"-1","aria-label":v,title:v,"data-id":M,onclick:()=>rr(n,M,!0)},T.thumb?dt("img",{src:T.thumb,alt:"",loading:"lazy",decoding:"async",onerror:z=>z.target.replaceWith(dt("span",{class:"c4v-thumb-ph",text:v}))}):dt("span",{class:"c4v-thumb-ph",text:v}));n.picker.append(b)}),n.picker.addEventListener("keydown",M=>{let C=M.key==="ArrowRight"||M.key==="ArrowDown"?1:M.key==="ArrowLeft"||M.key==="ArrowUp"?-1:0;if(!C)return;M.preventDefault();let T=n.ids.indexOf(n.sampleId),v=(T+C+n.ids.length)%n.ids.length;rr(n,n.ids[v],!0),n.picker.querySelectorAll(".c4v-thumb")[v].focus()}),y=dt("div",{class:"c4v-foot"},n.ids.length>1?n.picker:null)),s==="demo"?(n.side=dt("div",{class:"c4v-side"},c,n.ids.length>1?n.picker:null),m.append(n.side,l,n.legends[0],n.toolbar),e.append(m)):e.append(...[m,n.toolbar,y].filter(Boolean)),s==="compare"&&t.overlay2d){let M=["input",...t.methods||["ours"]];n.ov=M.map(C=>dt("div",{class:"c4v-ov-cell"+(C==="ours"?" is-ours":""),role:"img","data-method":C,"aria-label":i("ui.overlay."+C,C)},dt("span",{class:"c4v-pane-label",text:i("ui.overlay."+C,C)}))),l.after(dt("div",{class:"c4v-ov"},...n.ov)),e.classList.add("c4v-has-ov")}e.classList.add("c4v-built"),n.stage=l,n.ui={root:e,stage:l,canvasHost:n.host,snap:n.snap,poster:n.poster,toolbar:n.toolbar,hint:n.hint,inputVideo:a?n.media:null,t2d:n.t2d||null,ov:n.ov||null,panes:u,t:i,crop:()=>n.crop||null,legends:n.legends||[],viewButtons:!!(n.data.target&&n.data.target.viewerButtons===!0),select:M=>rr(n,M,!0)},n.ui.viewButtons&&e.classList.add("c4v-has-vb"),n.feat&&n.feat.shell&&n.feat.shell(),Wd(n,t);let A=M=>!!(M&&M.closest&&(M.closest(".c4v-play")||n.media&&n.media.tagName==="VIDEO"&&n.media.contains(M)&&!(n.viewer&&n.viewer.f6a&&n.viewer.f6a.inputAt)));e.addEventListener("pointerdown",M=>{zp(n),l.contains(M.target)&&sr(!0),yn(e,{noPlay:A(M.target)})},!0),e.addEventListener("focusin",M=>{zp(n),yn(e,{noPlay:A(M.target)})}),l.addEventListener("wheel",()=>{sr(!0),sr(!1,400)},{passive:!0}),ei()||(e.classList.add("c4v-nogl"),n.msg.textContent=i("ui.noWebgl","Interactive 3D needs WebGL. Showing a still image instead."),a&&(n.media.controls=!0),n.msg.hidden=!1)}function Ol(n){return!!(n&&n.input&&n.input.type==="video"&&n.input.src)}function Xp(n){let t=n&&n.input&&n.input.crop;return Array.isArray(t)&&t.length===4&&t[2]-t[0]>.05&&t[3]-t[1]>.05?t:null}function qp(n,t){let e=Xp(n),i=t||n.input&&+n.input.aspect||1;return e?i*(e[2]-e[0])/(e[3]-e[1]):i}function iu(n,t){n.el.style.setProperty("--c4v-input-ar",String(qp(n.data.samples[n.sampleId],t)))}function sM(n,t){let e=Xp(t),i=n.media.style;if(n.crop=e,n.el.classList.toggle("c4v-cropped",!!e),!e){i.width=i.height=i.left=i.top="";return}let s=e[2]-e[0],r=e[3]-e[1];i.width=100/s+"%",i.height=100/r+"%",i.left=-100*e[0]/s+"%",i.top=-100*e[1]/r+"%"}function Yp(n,t){let e=n.data.samples[t];return n.t("names."+t,null)||n.t((e.caption||"")+"_short",null)||t}function rr(n,t,e){if(n.sampleId===t&&n.readyP)return n.readyP;let i=n.data.samples[t];if(n.sampleId&&n.sampleId!==t&&(n.prevId=n.sampleId),n.sampleId=t,n.picker&&n.picker.querySelectorAll(".c4v-thumb").forEach(d=>{let p=d.dataset.id===t;d.setAttribute("aria-checked",String(p)),d.tabIndex=p?0:-1}),n.caption&&(n.caption.textContent=n.t(i.caption,"")),n.t2d){let d=(i.mode==="tracks"||i.mode==="fusion")&&!!(i.view&&i.view.tracks2d);n.el.classList.toggle("c4v-t2d",d),n.tagA.textContent=d?n.t("ui.inputLabel",n.t("ui.input","Input")):n.t("ui.input","Input")}if(n.kind!=="hero"&&n.stage.setAttribute("aria-label",n.t("ui.viewerAria","Interactive 3D view: {name}").replace("{name}",Yp(n,t))),n.ov)for(let d of n.ov){let p=i.overlay2d&&i.overlay2d[d.dataset.method];d.style.backgroundImage=p?`url("${new URL(p,document.baseURI).href}")`:"",d.style.backgroundPosition="0% 0%"}let s=i.posters||{},r=s.ours||i.poster;if(n.kind!=="compare"&&r&&n.poster.getAttribute("src")!==r&&(n.poster.removeAttribute("srcset"),n.poster.src=r),n.kind!=="compare"&&r&&(n.poster.hidden=!1),n.kind==="compare")for(let d of n.ui.panes){let p=d.el.querySelector(".c4v-pane-poster"),_=s[d.method]||(d.method==="ours"?i.poster:null);if(!_){p&&(p.hidden=!0);continue}p||(p=dt("img",{class:"c4v-pane-poster",alt:"","aria-hidden":"true",decoding:"async"}),p.addEventListener("error",()=>{p.hidden=!0}),d.el.prepend(p)),p.hidden=!1,p.src=_}if(n.viewer&&n.viewer.sample&&n.viewer.sample.id!==t&&i.switchPoster!==!1){n.switching=t;let d=n.kind==="compare"?n.ui.panes.map(p=>p.el.querySelector(".c4v-pane-poster")).filter(p=>p&&!p.hidden):[n.poster];Promise.all(d.map(p=>p.complete||!p.decode?null:p.decode().catch(()=>null))).then(()=>{n.switching===t&&n.el.classList.add("is-switching")})}else n.switching=null;clearTimeout(n.slowTimer),n.slowTimer=setTimeout(()=>{n.sampleId===t&&!(n.viewer&&n.viewer.ready&&n.viewer.sample&&n.viewer.sample.id===t)&&n.el.classList.add("is-loading")},n.viewer?150:0);let a=i.input||{};if(n.mediaAlt&&n.media.tagName==="VIDEO"!==Ol(i)){let d=n.media;d.tagName==="VIDEO"&&d.pause(),d.hidden=!0,n.media=n.mediaAlt,n.mediaAlt=d,n.media.hidden=!1,n.ui.inputVideo=n.media.tagName==="VIDEO"?n.media:null}if(n.media&&(n.media.classList.remove("is-missing"),n.mediaAR=0,n.media.closest(".c4v-input").classList.toggle("is-empty",!a.src),a.src?n.media.tagName==="VIDEO"?(a.poster&&n.kind!=="hero"&&(n.media.poster=a.poster),a.src&&n.media.getAttribute("src")!==a.src&&(n.media.src=a.src)):a.src&&(n.media.src=a.src):(n.media.removeAttribute("src"),n.media.classList.add("is-missing")),n.kind!=="hero"&&(sM(n,i),iu(n,i.input&&+i.input.aspect||0))),!ei())return n.el.classList.remove("is-loading"),n.readyP=Promise.resolve(!1),n.readyP;let o=n.kind==="compare"?i.methods||["ours"]:["ours"],c=zn.lod,l={};n.loading=l;let h=Zp(n.kind,i),u=()=>e||n.kind==="hero"||n.visible?0:2,f=bd({set:n.set,id:t,user:!!e,hit:o.every(d=>$h(i.packs[d],c,h))});return n.diagSw=f,e&&Ll(n,!0),n.readyP=(e?Promise.resolve():Ap(n)).then(()=>n.loading===l?Promise.all(o.map(d=>aa(i.packs[d],{lod:c,maxPts:h,prio:u()}).then(p=>[d,p]))):[]).then(d=>{if(Ll(n,!1),n.loading!==l)return!1;f.loaded=performance.now();let p=Object.fromEntries(d);n.viewer||(n.viewer=new El(n.ui,n.kind),n.viewer.onDrawn=m=>{if(m===n.sampleId){if(n.diagSw&&n.diagSw.id===m&&n.diagSw.drawn==null){let y=n.diagSw;y.drawn=performance.now(),y.compiled=n.viewer.compiledAt||y.builtAt,kn("drawn",n.set+" "+m+" "+Math.round(y.drawn-y.t)+" ms")}if(n.switching===m&&(n.switching=null,n.el.classList.remove("is-switching")),n.onFirstDraw){let y=n.onFirstDraw;n.onFirstDraw=null,y()}}},n.kind==="hero"&&(n.viewer.holdAutoplay=tM)),n.kind!=="hero"&&Gp(),n.kind==="compare"&&oM(n,o);let _=p.ours||d[0][1];n.media&&n.kind!=="hero"&&!(i.input&&i.input.aspect)&&!n.mediaAR&&_.W&&_.H&&iu(n,_.W/_.H),n.mediaAR&&_.W&&Math.abs(n.mediaAR-_.W/_.H)>.02*(_.W/_.H)&&console.warn("[c4rt viewer] "+t+": input media aspect "+n.mediaAR.toFixed(3)+" ≠ pack camera "+(_.W/_.H).toFixed(3));let g=performance.now();return n.kind==="hero"?qi("hero setSample",()=>n.viewer.setSample({...i,id:t},p)):n.viewer.setSample({...i,id:t},p),n.feat&&n.feat.onSample&&n.feat.onSample(n.viewer),f.builtAt=performance.now(),f.built=f.builtAt-g,f.built>50&&kn("slow setSample",t+" "+Math.round(f.built)+" ms"),clearTimeout(n.slowTimer),n.el.classList.remove("is-loading"),n.msg.hidden=!0,oa(),en()===n.viewer||e||!en()?yn(n.el):(Hl(),en()!==n.viewer&&lM(n)),en()===n.viewer&&lr(n)>=.25&&n.viewer.maybeAutoplay(),!0}).catch(d=>(Ll(n,!1),n.loading!==l||(clearTimeout(n.slowTimer),n.el.classList.remove("is-loading"),n.msg.textContent=n.t("ui.loadError","This 3D view could not load. Showing a still image instead."),n.msg.hidden=!1,console.warn("[c4rt viewer]",d&&d.message)),!1)),n.readyP}var Zp=(n,t)=>t.fullRes?0:zn.maxPts/(n==="compare"?(t.methods||["ours"]).length:1);function _s(n,t,e){let i=n.samples[e];if(!i)return[];let s=t==="compare"?i.methods||["ours"]:["ours"],r=Zp(t,i);return s.filter(a=>i.packs&&i.packs[a]).map(a=>({id:i.packs[a],lod:zn.lod,maxPts:r}))}var Op=0,kp=null,rM='.ix-item[href^="#"], .c4v-thumb[data-id]';function Kp(n,t){let e=n&&n.closest?n.closest(rM):null;e!==kp&&(kp=e,clearTimeout(Op),e&&(Op=setTimeout(()=>aM(e),t)))}function aM(n){let t=Ze[0]&&Ze[0].data||window.C4RT_DATA||{};if(!t.samples||!ru||!ei())return;let e=n.classList.contains("c4v-thumb"),i=e?null:document.getElementById(n.getAttribute("href").slice(1)),s=e?n.closest(".c4-block"):i&&i.querySelector(".c4-block[data-set]");if(!s)return;let r=s.__c4v,a=e?n.dataset.id:r&&r.sampleId||((t.sets||{})[s.dataset.set]||[])[0],o=_s(t,s.dataset.c4Block==="compare"?"compare":"demo",a);Il("want",o);for(let c of o)aa(c.id,{lod:c.lod,maxPts:c.maxPts,prio:2}).catch(()=>{})}document.addEventListener("pointerover",n=>{n.pointerType==="mouse"&&Kp(n.target,120)},{passive:!0});document.addEventListener("focusin",n=>Kp(n.target,300));var or=0;function oa(){clearTimeout(or),or=setTimeout(ou,60)}function ou(){let n=Ze[0]&&Ze[0].data||window.C4RT_DATA||{};if(!n.samples||!ru||ar&&!zl)return;let t=Bp-performance.now();if(t>0){clearTimeout(or),or=setTimeout(ou,t+20);return}let e=[],i=new Set,s=(h,u,f="decode")=>{let d=f+h.id+"@"+h.maxPts;i.has(d)||(i.add(d),e.push({...h,prio:u,kind:f}))},r=en(),a=innerHeight||800,o=[...document.querySelectorAll(".c4-block[data-c4-block][data-set]")].map(h=>{let u=h.__c4v||null,f=h.getBoundingClientRect(),d=u?u.ids:((n.sets||{})[h.dataset.set]||[]).filter(p=>n.samples[p]);return{B:u,ids:d,kind:h.dataset.c4Block==="compare"?"compare":"demo",cur:u&&u.sampleId||d[0],act:!!(r&&u&&u.viewer===r),d:(f.bottom<0?-f.bottom:f.top>a?f.top-a:0)/a,top:f.top,shown:f.width>0&&f.height>0&&!h.closest("[inert]"),el:h}}).filter(h=>h.ids.length);for(let h of o)h.shown||(h.d=9);o.sort((h,u)=>u.act-h.act||h.d-u.d||h.top-u.top);let c=h=>h.act||h.d===0,l=[];for(let h of o){if(!h.shown)continue;let u=h.act?1:h.d===0?2:tn!=="phone"&&h.d<(Nl?1.5:.8)?5:0;if(u)for(let f of _s(n,h.kind,h.cur))s(f,u),u===5&&l.push(f)}if(Nl){for(let h of o)if(!h.shown&&tn!=="phone"&&Cp(h.el).near)for(let u of _s(n,h.kind,h.cur))s(u,5),l.push(u)}for(let h of o){if(!(h.act&&h.kind!=="compare"||Nl&&c(h))||h.ids.length<2)continue;let u=h.ids.indexOf(h.cur),f=h.ids[(u+1)%h.ids.length];if(!(n.samples[f]||{}).noPreload)for(let d of _s(n,h.kind,f))s(d,h.act?3:4)}if(Il("ahead",l),tn!=="phone"){let h=Nl?o.slice().sort((u,f)=>u.d-f.d||u.top-f.top):o.filter(u=>u.act&&(n.samples[u.cur]||{}).switchPoster===!1);for(let u of h)for(let f of[u.cur,...u.ids.filter(d=>d!==u.cur&&!(n.samples[d]||{}).noPreload)])for(let d of _s(n,u.kind,f))s({id:d.id,lod:0,maxPts:0},6,"put")}Sp(e);for(let h of o){let u=h.B;if(!u||!u.sampleId)continue;let f=u.ids.indexOf(u.sampleId),d=[u.sampleId];u.ids.length>1&&c(h)&&d.push(u.ids[(f+1)%u.ids.length]),h.act&&u.prevId&&!d.includes(u.prevId)&&d.push(u.prevId),Il(u,d.flatMap(p=>_s(n,h.kind,p)))}}function Jp(n,t){if(n.feat&&n.feat.paneLabel)return n.feat.paneLabel(t);let e=n.t("compare.sublabels."+t,null);return dt("span",{class:"c4v-pane-label"},dt("span",{text:iM(n.t,t)}),e?dt("span",{class:"c4v-pane-sub",text:e}):null)}function oM(n,t){let e=n.ui.panes.map(s=>s.method).join(",");if(n.stage.querySelector(".c4v-panes").style.setProperty("--c4v-nm",String(t.length)),e===t.join(","))return;n.ui.panes.forEach(s=>s.el.remove());let i=n.stage.querySelector(".c4v-panes");n.ui.panes=t.map(s=>{let r=dt("div",{class:"c4v-pane"+(s==="ours"?" is-ours":""),"data-method":s},Jp(n,s));return i.append(r),{method:s,el:r,rect:{x:0,y:0,width:1,height:1}}}),i.dataset.n=String(t.length+1)}function lM(n){n.visible?(n.needPrime=!1,Qs(n.viewer)):n.needPrime=!0}function cM(n){(n.needPrime||n.viewer&&n.viewer.snapStale)&&n.viewer&&n.viewer.ready&&en()!==n.viewer&&(n.needPrime=!1,Qs(n.viewer)),hM(n)}function hM(n){if(!(!n.sampleId||!n.loading||n.viewer&&n.viewer.sample&&n.viewer.sample.id===n.sampleId||!ei())&&!lu(n))for(let t of _s(n.data,n.kind,n.sampleId))aa(t.id,{lod:t.lod,maxPts:t.maxPts,prio:0}).catch(()=>{})}function yn(n,{noPlay:t=!1}={}){let e=n&&n.__c4v;if(!(!e||!e.viewer||!e.viewer.ready||!ei())&&!(en()===e.viewer||!Zi(n))&&!lu(e)){for(let i of Ze)i!==e&&i.media&&i.media.tagName==="VIDEO"&&!i.media.paused&&i.media.pause();Th(e.viewer),lr(e)>=.5&&e.viewer.maybeAutoplay(t),oa()}}var su={B:null,t:0};function zp(n){su={B:n,t:performance.now()}}var lu=n=>!!(n&&n.el.closest("[inert]"));function lr(n){if(lu(n))return 0;let t=(n.stage||n.el).getBoundingClientRect(),e=innerHeight||1;return!t.height||!t.width?0:Math.max(0,Math.min(t.bottom,e)-Math.max(t.top,0))/Math.min(t.height,e)}function Hl(){let n=Xi();if(n&&n.__c4v){n.__c4v.viewer&&en()!==n.__c4v.viewer&&yn(n);return}let t=en(),e=t&&Ze.find(a=>a.viewer===t),i=e?lr(e):0;if(e&&su.B===e&&performance.now()-su.t<6e3&&i>=.25)return;let s=null,r=0;for(let a of Ze){if(!a.viewer||!a.viewer.ready||a===e)continue;let o=lr(a);o>r&&(s=a,r=o)}s&&r>.3&&(r>=i+.2||i<.15&&r>i)&&yn(s.el)}function $p(){let n=Xi();for(let t of Ze){let e=n===t.el;t.el.classList.contains("c4v-fs")!==e&&(t.el.classList.toggle("c4v-fs",e),t.viewer&&(t.viewer.rig.freeWheel=e,t.viewer._syncView()),e&&yn(t.el))}}document.addEventListener("fullscreenchange",$p);document.addEventListener("webkitfullscreenchange",$p);function jp(){for(let n of Ze)n.viewer&&n.viewer.ready&&(n.viewer.onTheme(),en()!==n.viewer&&Qs(n.viewer))}window.addEventListener("themechange",()=>requestAnimationFrame(jp));document.addEventListener("themechange",()=>requestAnimationFrame(jp));function xn(n){if(typeof n=="number")return Ze[n];if(typeof n=="string"){let t=Ze.find(i=>i.set===n);if(t)return t;let e=document.querySelector(`.c4-block[data-c4-block][data-set="${n}"]`);return e?Vl(e):void 0}return n&&(n.__c4v||Vl(n))}window.C4RT_QA=Object.assign(window.C4RT_QA||{},{blocks:()=>Ze.map((n,t)=>({i:t,set:n.set,kind:n.kind,mode:n.el.dataset.mode,samples:n.ids.slice(),sample:n.sampleId,ready:!!(n.viewer&&n.viewer.ready),active:!!(n.viewer&&en()===n.viewer)})),samples:n=>xn(n)?xn(n).ids.slice():[],select:(n,t)=>{let e=xn(n);return e&&Tp(e),e&&e.shellP?e.shellP.then(()=>rr(e,t,!0)):Promise.resolve(!1)},ready:n=>{let t=xn(n);return t&&t.readyP?t.readyP:Promise.resolve(!1)},allReady:()=>Promise.all(Ze.map(n=>n.readyP||Promise.resolve(!1))),activate:n=>{let t=xn(n);return t&&yn(t.el),!!(t&&t.viewer&&en()===t.viewer)},state:n=>{let t=xn(n);return t&&t.viewer?Object.assign(t.viewer.state(),t.feat&&t.feat.state?t.feat.state():{}):null},controls:n=>{let t=xn(n);return t&&t.viewer&&t.viewer.ready?t.viewer.controls().concat(t.feat&&t.feat.controls?t.feat.controls():[]):null},control:(n,t,e)=>{let i=xn(n),s=i&&i.viewer;if(i&&i.feat&&i.feat.control){let r=i.feat.control(t,e);if(r!==void 0)return r}if(!s)return!1;switch(t){case"inputView":s.toggleInputView();break;case"reset":s.resetView();break;case"zoomIn":s.zoomStep(1);break;case"zoomOut":s.zoomStep(-1);break;case"autoRotate":s.toggleAutoRotate(e==null?null:!!e);break;case"fullscreen":s.toggleFullscreen(e==null?null:!!e);break;case"turntable":s.rig.setTurntable(!!e);break;case"play":s.userPaused=!e,e?s.timeline.play():s.timeline.pause();break;case"frame":s.timeline.seek(e);break;case"trails":s.setTrails(!!e);break;case"footCap":s.footCap=e,s._applySize();break;case"view":{let r=s.rig.inputView(s._inputFov());s.rig.anim=null,s.rig.setTurntable(!1),s.rig.target.copy(r.target),s.rig.r=r.r/(e.zoom||1),s.rig.theta=(e.az||0)*Math.PI/180,s.rig.phi=Math.PI/2-(e.el||0)*Math.PI/180,s.rig.fov=r.fov,s.rig.apply();break}case"orbit":{let r=s.rig.home,a=Math.PI/180;s.rig.anim=null,s.rig.setTurntable(!1),s.rig.target.copy(r.target),s.rig.r=r.r/(e.zoom||1),s.rig.theta=r.theta+(e.az||0)*a,s.rig.phi=r.phi-(e.el||0)*a,s.rig.fov=r.fov,s.rig.apply();break}case"pointSize":s.baseSize=e,s._applySize();break;case"bgPointSize":s.bgSize=1.2*e,s._applySize();break;case"pick":{let r=s.panes.find(a=>a.tracks);r&&(r.tracks.select(e),s.applyOpts(),s.t2d&&s._draw2d());break}default:if(s.f6a&&s.f6a.control(t,e))break;if(t in s.opts)s.opts[t]=e,s.applyOpts();else return!1}return ge(s),!0},stats:()=>({...Ah(),device:tn,budget:zn,loader:{...Be,resident:jh()}}),programs:()=>{let n=An();return n?n.info.programs.length:0},diag:()=>Mh(),diagRec:()=>ue,splats:n=>{let t=xn(n);return t&&t.viewer&&t.viewer.ready?t.viewer.splatStats():null},webgl:()=>ei(),extent:(n,t=1)=>{let e=xn(n),i=e&&e.viewer,s=i&&i.panes[0];if(!s||!s.D.track)return null;let{pos:r,N:a}=s.D.track,o=s.D.T,c=new q,l=[[],[]],h=[];s.root.updateMatrixWorld(),i.camera.updateMatrixWorld(),i._offAxis();for(let d=0;d<o;d+=t){let p=[],_=[];for(let g=0;g<a;g+=7)c.set(r[3*(d*a+g)],r[3*(d*a+g)+1],r[3*(d*a+g)+2]).applyMatrix4(s.root.matrixWorld).project(i.camera),p.push(c.x),_.push(c.y),l[0].push(c.x),l[1].push(c.y);p.sort((g,m)=>g-m),_.sort((g,m)=>g-m),h.push([d,+p[0].toFixed(3),+p[p.length-1].toFixed(3),+_[0].toFixed(3),+_[_.length-1].toFixed(3)])}let u=(d,p)=>+d[Math.floor(p*(d.length-1))].toFixed(4);l.forEach(d=>d.sort((p,_)=>p-_));let f=[[],[],[]];for(let d=0;d<r.length/3;d+=11)for(let p=0;p<3;p++)f[p].push(r[3*d+p]);return f.forEach(d=>d.sort((p,_)=>p-_)),{x:[u(l[0],0),u(l[0],.02),u(l[0],.98),u(l[0],1)],y:[u(l[1],0),u(l[1],.02),u(l[1],.98),u(l[1],1)],per:h,cv:f.map(d=>[u(d,.02),u(d,.5),u(d,.98)]),cam:{pos:i.camera.position.toArray(),fov:i.camera.fov,aspect:i.camera.aspect}}},capture:(n,t,e)=>{let i=xn(n),s=i&&i.viewer;return!s||!s.ready?null:(yn(i.el),s.posterState(),Eh(t,e))},captureNow:(n,t=1,e="image/png")=>{let i=xn(n);return!i||!i.viewer||!i.viewer.ready?null:(yn(i.el),Eh(t,e))},bench:(n,t)=>{let e=xn(n);return e&&yn(e.el),Ld(t)}});var Fl=null;wd(()=>{let n=An(),t=n&&n.getContext();if(t&&Fl===null)try{let l=t.getExtension("WEBGL_debug_renderer_info");Fl=String(t.getParameter(l?l.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{Fl="?"}let e=jh(),i=ue.marks["splash-done"]??ue.marks["hero-ready"],s=ar&&ar.viewer,r=s&&s._diagFrames||[],a=[];for(let l=1;l<r.length;l++)r[l-1][0]>=(i??1/0)&&r[l][0]-r[l-1][0]>300&&!(r[l][1]===0&&r[l-1][1]>=(s.T||1)-1)&&a.push([r[l-1][0],r[l][0]-r[l-1][0]]);let o=yl(),c=Ah();return{gpu:Fl,parallel:!!(n&&n.extensions.has("KHR_parallel_shader_compile")),programs:n?n.info.programs.length:null,canvas:o.w+"×"+o.h+" (allocated "+(c.bufAllocs||0)+"×, dpr "+c.dpr+")",device:tn,fallback:Be.fallback,decodedMB:e.decoded,workerMB:e.worker,decodes:Be.decodes,queue:bp(),heroGaps:s?a:null}});ms&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Sh,{once:!0}):Sh());Ep({blocks:Ze,setActive:yn,getActive:en,release:Id,prime:Qs,pickActive:Hl,score:lr,schedulePlan:oa});window.C4RT_VIEWER={initBlock:Vl,setActive:yn};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
