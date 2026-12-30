var ec=Object.defineProperty;var tc=(n,e,t)=>e in n?ec(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ar=(n,e,t)=>tc(n,typeof e!="symbol"?e+"":e,t);import{j as V,r as qe,u as nc,a as ic,b as rc,p as sc}from"./index-D3OmRrZw.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ca="180",ac=0,Ya=1,oc=2,tl=1,lc=2,un=3,Dn=0,bt=1,$t=2,Rn=0,vi=1,Za=2,Ka=3,$a=4,cc=5,Wn=100,uc=101,fc=102,hc=103,dc=104,pc=200,mc=201,gc=202,_c=203,Is=204,Ns=205,Mc=206,xc=207,vc=208,Sc=209,Ec=210,yc=211,Tc=212,bc=213,Ac=214,Fs=0,Os=1,Bs=2,Ti=3,zs=4,ks=5,Hs=6,Vs=7,nl=0,Lc=1,wc=2,Cn=0,Rc=1,Cc=2,Pc=3,Dc=4,Uc=5,Ic=6,Nc=7,il=300,bi=301,Ai=302,Gs=303,Ws=304,qr=306,Xs=1e3,jn=1001,js=1002,jt=1003,Fc=1004,or=1005,Qt=1006,Qr=1007,qn=1008,dn=1009,rl=1010,sl=1011,ji=1012,Pa=1013,Kn=1014,fn=1015,er=1016,Da=1017,Ua=1018,qi=1020,al=35902,ol=35899,ll=1021,cl=1022,Xt=1023,Yi=1026,Zi=1027,ul=1028,Ia=1029,fl=1030,Na=1031,Fa=1033,Or=33776,Br=33777,zr=33778,kr=33779,qs=35840,Ys=35841,Zs=35842,Ks=35843,$s=36196,Js=37492,Qs=37496,ea=37808,ta=37809,na=37810,ia=37811,ra=37812,sa=37813,aa=37814,oa=37815,la=37816,ca=37817,ua=37818,fa=37819,ha=37820,da=37821,pa=36492,ma=36494,ga=36495,_a=36283,Ma=36284,xa=36285,va=36286,Oc=3200,Bc=3201,zc=0,kc=1,Ln="",Bt="srgb",Li="srgb-linear",Gr="linear",it="srgb",ti=7680,Ja=519,Hc=512,Vc=513,Gc=514,hl=515,Wc=516,Xc=517,jc=518,qc=519,Qa=35044,eo="300 es",en=2e3,Wr=2001;class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],es=Math.PI/180,Sa=180/Math.PI;function tr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[i&255]+Mt[i>>8&255]+Mt[i>>16&255]+Mt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Yc(n,e){return(n%e+e)%e}function ts(n,e,t){return(1-t)*n+t*e}function Ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],u=i[r+3];const f=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==p||d!==g){let m=1-o;const h=c*f+l*p+d*g+u*v,A=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const R=Math.sqrt(y),w=Math.atan2(R,h*A);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const S=o*A;if(c=c*m+f*S,l=l*m+p*S,d=d*m+g*S,u=u*m+v*S,m===1-o){const R=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=R,l*=R,d*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],u=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+d*u+c*p-l*f,e[t+1]=c*g+d*f+l*u-o*p,e[t+2]=l*g+d*p+o*f-c*u,e[t+3]=d*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),u=o(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*d*u+l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u-f*p*g;break;case"YXZ":this._x=f*d*u+l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u+f*p*g;break;case"ZXY":this._x=f*d*u-l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u-f*p*g;break;case"ZYX":this._x=f*d*u-l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u+f*p*g;break;case"YZX":this._x=f*d*u+l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u-f*p*g;break;case"XZY":this._x=f*d*u-l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,i=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(to.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(to.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-s*u,this.z=r+c*u+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ns.copy(this).projectOnVector(e),this.sub(ns)}reflect(e){return this.sub(ns.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ns=new $,to=new nr;class Xe{constructor(e,t,i,r,s,a,o,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=r[0],m=r[3],h=r[6],A=r[1],y=r[4],S=r[7],R=r[2],w=r[5],P=r[8];return s[0]=a*v+o*A+c*R,s[3]=a*m+o*y+c*w,s[6]=a*h+o*S+c*P,s[1]=l*v+d*A+u*R,s[4]=l*m+d*y+u*w,s[7]=l*h+d*S+u*P,s[2]=f*v+p*A+g*R,s[5]=f*m+p*y+g*w,s[8]=f*h+p*S+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*s,p=l*s-a*c,g=t*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-d*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(d*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(is.makeScale(e,t)),this}rotate(e){return this.premultiply(is.makeRotation(-e)),this}translate(e,t){return this.premultiply(is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const is=new Xe;function dl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zc(){const n=Xr("canvas");return n.style.display="block",n}const no={};function Ki(n){n in no||(no[n]=!0,console.warn(n))}function Kc(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const io=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $c(){const n={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(r.r=hn(r.r),r.g=hn(r.g),r.b=hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?Gr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Li]:{primaries:e,whitePoint:i,transfer:Gr,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}const Qe=$c();function hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Si(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ni;class Jc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ni===void 0&&(ni=Xr("canvas")),ni.width=e.width,ni.height=e.height;const r=ni.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ni}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hn(t[i]/255)*255):t[i]=hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qc=0;class Oa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rs(r[a].image)):s.push(rs(r[a]))}else s=rs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function rs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;const ss=new $;class At extends Ci{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,i=jn,r=jn,s=Qt,a=qn,o=Xt,c=dn,l=At.DEFAULT_ANISOTROPY,d=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=tr(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=il;At.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,S=(p+1)/2,R=(h+1)/2,w=(d+f)/4,P=(u+v)/4,L=(g+m)/4;return y>S&&y>R?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=P/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=L/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=P/s,r=L/s),this.set(i,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-d)*(f-d));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-v)/A,this.z=(f-d)/A,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tu extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new At(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pl extends At{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nu extends At{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kt):kt.fromBufferAttribute(s,a),kt.applyMatrix4(e.matrixWorld),this.expandByPoint(kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lr.copy(i.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kt),kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ii),cr.subVectors(this.max,Ii),ii.subVectors(e.a,Ii),ri.subVectors(e.b,Ii),si.subVectors(e.c,Ii),gn.subVectors(ri,ii),_n.subVectors(si,ri),Fn.subVectors(ii,si);let t=[0,-gn.z,gn.y,0,-_n.z,_n.y,0,-Fn.z,Fn.y,gn.z,0,-gn.x,_n.z,0,-_n.x,Fn.z,0,-Fn.x,-gn.y,gn.x,0,-_n.y,_n.x,0,-Fn.y,Fn.x,0];return!as(t,ii,ri,si,cr)||(t=[1,0,0,0,1,0,0,0,1],!as(t,ii,ri,si,cr))?!1:(ur.crossVectors(gn,_n),t=[ur.x,ur.y,ur.z],as(t,ii,ri,si,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sn=[new $,new $,new $,new $,new $,new $,new $,new $],kt=new $,lr=new Jn,ii=new $,ri=new $,si=new $,gn=new $,_n=new $,Fn=new $,Ii=new $,cr=new $,ur=new $,On=new $;function as(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){On.fromArray(n,s);const o=r.x*Math.abs(On.x)+r.y*Math.abs(On.y)+r.z*Math.abs(On.z),c=e.dot(On),l=t.dot(On),d=i.dot(On);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const iu=new Jn,Ni=new $,os=new $;class Ba{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):iu.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ni.subVectors(e,this.center);const t=Ni.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ni,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ni.copy(e.center).add(os)),this.expandByPoint(Ni.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const an=new $,ls=new $,fr=new $,Mn=new $,cs=new $,hr=new $,us=new $;class ml{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ls.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(ls);const s=e.distanceTo(t)*.5,a=-this.direction.dot(fr),o=Mn.dot(this.direction),c=-Mn.dot(fr),l=Mn.lengthSq(),d=Math.abs(1-a*a);let u,f,p,g;if(d>0)if(u=a*c-o,f=a*o-c,g=s*d,u>=0)if(f>=-g)if(f<=g){const v=1/d;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ls).addScaledVector(fr,f),p}intersectSphere(e,t){an.subVectors(e.center,this.origin);const i=an.dot(this.direction),r=an.dot(an)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,i,r,s){cs.subVectors(t,e),hr.subVectors(i,e),us.crossVectors(cs,hr);let a=this.direction.dot(us),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);const c=o*this.direction.dot(hr.crossVectors(Mn,hr));if(c<0)return null;const l=o*this.direction.dot(cs.cross(Mn));if(l<0||c+l>a)return null;const d=-o*Mn.dot(us);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,r,s,a,o,c,l,d,u,f,p,g,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,u,f,p,g,v,m)}set(e,t,i,r,s,a,o,c,l,d,u,f,p,g,v,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=u,h[14]=f,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ai.setFromMatrixColumn(e,0).length(),s=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*d,p=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*u,g=l*d,v=l*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*u,g=l*d,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+v,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ru,e,su)}lookAt(e,t,i){const r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),xn.crossVectors(i,Rt),xn.lengthSq()===0&&(Math.abs(i.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),xn.crossVectors(i,Rt)),xn.normalize(),dr.crossVectors(Rt,xn),r[0]=xn.x,r[4]=dr.x,r[8]=Rt.x,r[1]=xn.y,r[5]=dr.y,r[9]=Rt.y,r[2]=xn.z,r[6]=dr.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],h=i[14],A=i[3],y=i[7],S=i[11],R=i[15],w=r[0],P=r[4],L=r[8],M=r[12],_=r[1],b=r[5],D=r[9],F=r[13],I=r[2],k=r[6],B=r[10],Q=r[14],z=r[3],ne=r[7],ie=r[11],de=r[15];return s[0]=a*w+o*_+c*I+l*z,s[4]=a*P+o*b+c*k+l*ne,s[8]=a*L+o*D+c*B+l*ie,s[12]=a*M+o*F+c*Q+l*de,s[1]=d*w+u*_+f*I+p*z,s[5]=d*P+u*b+f*k+p*ne,s[9]=d*L+u*D+f*B+p*ie,s[13]=d*M+u*F+f*Q+p*de,s[2]=g*w+v*_+m*I+h*z,s[6]=g*P+v*b+m*k+h*ne,s[10]=g*L+v*D+m*B+h*ie,s[14]=g*M+v*F+m*Q+h*de,s[3]=A*w+y*_+S*I+R*z,s[7]=A*P+y*b+S*k+R*ne,s[11]=A*L+y*D+S*B+R*ie,s[15]=A*M+y*F+S*Q+R*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+s*c*u-r*l*u-s*o*f+i*l*f+r*o*p-i*c*p)+v*(+t*c*p-t*l*f+s*a*f-r*a*p+r*l*d-s*c*d)+m*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*d-i*l*d)+h*(-r*o*d-t*c*u+t*o*f+r*a*u-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],h=e[15],A=u*m*l-v*f*l+v*c*p-o*m*p-u*c*h+o*f*h,y=g*f*l-d*m*l-g*c*p+a*m*p+d*c*h-a*f*h,S=d*v*l-g*u*l+g*o*p-a*v*p-d*o*h+a*u*h,R=g*u*c-d*v*c-g*o*f+a*v*f+d*o*m-a*u*m,w=t*A+i*y+r*S+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/w;return e[0]=A*P,e[1]=(v*f*s-u*m*s-v*r*p+i*m*p+u*r*h-i*f*h)*P,e[2]=(o*m*s-v*c*s+v*r*l-i*m*l-o*r*h+i*c*h)*P,e[3]=(u*c*s-o*f*s-u*r*l+i*f*l+o*r*p-i*c*p)*P,e[4]=y*P,e[5]=(d*m*s-g*f*s+g*r*p-t*m*p-d*r*h+t*f*h)*P,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*h-t*c*h)*P,e[7]=(a*f*s-d*c*s+d*r*l-t*f*l-a*r*p+t*c*p)*P,e[8]=S*P,e[9]=(g*u*s-d*v*s-g*i*p+t*v*p+d*i*h-t*u*h)*P,e[10]=(a*v*s-g*o*s+g*i*l-t*v*l-a*i*h+t*o*h)*P,e[11]=(d*o*s-a*u*s-d*i*l+t*u*l+a*i*p-t*o*p)*P,e[12]=R*P,e[13]=(d*v*r-g*u*r+g*i*f-t*v*f-d*i*m+t*u*m)*P,e[14]=(g*o*r-a*v*r-g*i*c+t*v*c+a*i*m-t*o*m)*P,e[15]=(a*u*r-d*o*r+d*i*c-t*u*c-a*i*f+t*o*f)*P,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,u=o+o,f=s*l,p=s*d,g=s*u,v=a*d,m=a*u,h=o*u,A=c*l,y=c*d,S=c*u,R=i.x,w=i.y,P=i.z;return r[0]=(1-(v+h))*R,r[1]=(p+S)*R,r[2]=(g-y)*R,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(f+h))*w,r[6]=(m+A)*w,r[7]=0,r[8]=(g+y)*P,r[9]=(m-A)*P,r[10]=(1-(f+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ai.set(r[0],r[1],r[2]).length();const a=ai.set(r[4],r[5],r[6]).length(),o=ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ht.copy(this);const l=1/s,d=1/a,u=1/o;return Ht.elements[0]*=l,Ht.elements[1]*=l,Ht.elements[2]*=l,Ht.elements[4]*=d,Ht.elements[5]*=d,Ht.elements[6]*=d,Ht.elements[8]*=u,Ht.elements[9]*=u,Ht.elements[10]*=u,t.setFromRotationMatrix(Ht),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=en,c=!1){const l=this.elements,d=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===en)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Wr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=en,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===en)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Wr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ai=new $,Ht=new pt,ru=new $(0,0,0),su=new $(1,1,1),xn=new $,dr=new $,Rt=new $,so=new pt,ao=new nr;class pn{constructor(e=0,t=0,i=0,r=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ao.setFromEuler(this),this.setFromQuaternion(ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let au=0;const oo=new $,oi=new nr,on=new pt,pr=new $,Fi=new $,ou=new $,lu=new nr,lo=new $(1,0,0),co=new $(0,1,0),uo=new $(0,0,1),fo={type:"added"},cu={type:"removed"},li={type:"childadded",child:null},fs={type:"childremoved",child:null};class Dt extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new $,t=new pn,i=new nr,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(lo,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(uo,e)}translateOnAxis(e,t){return oo.copy(e).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lo,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(uo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Fi,pr,this.up):on.lookAt(pr,Fi,this.up),this.quaternion.setFromRotationMatrix(on),r&&(on.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(on),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fo),li.child=e,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cu),fs.child=e,this.dispatchEvent(fs),fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fo),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,e,ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Dt.DEFAULT_UP=new $(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vt=new $,ln=new $,hs=new $,cn=new $,ci=new $,ui=new $,ho=new $,ds=new $,ps=new $,ms=new $,gs=new ft,_s=new ft,Ms=new ft;class Wt{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vt.subVectors(e,t),r.cross(Vt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vt.subVectors(r,t),ln.subVectors(i,t),hs.subVectors(e,t);const a=Vt.dot(Vt),o=Vt.dot(ln),c=Vt.dot(hs),l=ln.dot(ln),d=ln.dot(hs),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(l*c-o*d)*f,g=(a*d-o*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cn.x),c.addScaledVector(a,cn.y),c.addScaledVector(o,cn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return gs.setScalar(0),_s.setScalar(0),Ms.setScalar(0),gs.fromBufferAttribute(e,t),_s.fromBufferAttribute(e,i),Ms.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gs,s.x),a.addScaledVector(_s,s.y),a.addScaledVector(Ms,s.z),a}static isFrontFacing(e,t,i,r){return Vt.subVectors(i,t),ln.subVectors(e,t),Vt.cross(ln).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vt.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Vt.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ci.subVectors(r,i),ui.subVectors(s,i),ds.subVectors(e,i);const c=ci.dot(ds),l=ui.dot(ds);if(c<=0&&l<=0)return t.copy(i);ps.subVectors(e,r);const d=ci.dot(ps),u=ui.dot(ps);if(d>=0&&u<=d)return t.copy(r);const f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(ci,a);ms.subVectors(e,s);const p=ci.dot(ms),g=ui.dot(ms);if(g>=0&&p<=g)return t.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ui,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return ho.subVectors(s,r),o=(u-d)/(u-d+(p-g)),t.copy(r).addScaledVector(ho,o);const h=1/(m+v+f);return a=v*h,o=f*h,t.copy(i).addScaledVector(ci,a).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function xs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class rt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=Yc(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xs(a,s,e+1/3),this.g=xs(a,s,e),this.b=xs(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const i=_l[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Qe.workingToColorSpace(xt.copy(this),e),Math.round(Ke(xt.r*255,0,255))*65536+Math.round(Ke(xt.g*255,0,255))*256+Math.round(Ke(xt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(xt.copy(this),t);const i=xt.r,r=xt.g,s=xt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=Bt){Qe.workingToColorSpace(xt.copy(this),e);const t=xt.r,i=xt.g,r=xt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(mr);const i=ts(vn.h,mr.h,t),r=ts(vn.s,mr.s,t),s=ts(vn.l,mr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xt=new rt;rt.NAMES=_l;let uu=0;class Yr extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=vi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Is,this.blendDst=Ns,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(i.blending=this.blending),this.side!==Dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Is&&(i.blendSrc=this.blendSrc),this.blendDst!==Ns&&(i.blendDst=this.blendDst),this.blendEquation!==Wn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ml extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ht=new $,gr=new et;let fu=0;class Ut{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qa,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),r=yt(r,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}}class xl extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vl extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zn extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}}let hu=0;const Ft=new pt,vs=new Dt,fi=new $,Ct=new Jn,Oi=new Jn,_t=new $;class Un extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dl(e)?vl:xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,i){return Ft.makeTranslation(e,t,i),this.applyMatrix4(Ft),this}scale(e,t,i){return Ft.makeScale(e,t,i),this.applyMatrix4(Ft),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ct.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Ct.min,Oi.min),Ct.expandByPoint(_t),_t.addVectors(Ct.max,Oi.max),Ct.expandByPoint(_t)):(Ct.expandByPoint(Oi.min),Ct.expandByPoint(Oi.max))}Ct.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)_t.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_t));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)_t.fromBufferAttribute(o,l),c&&(fi.fromBufferAttribute(e,l),_t.add(fi)),r=Math.max(r,i.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new $,c[L]=new $;const l=new $,d=new $,u=new $,f=new et,p=new et,g=new et,v=new $,m=new $;function h(L,M,_){l.fromBufferAttribute(i,L),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,_),d.sub(l),u.sub(l),p.sub(f),g.sub(f);const b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(b),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(b),o[L].add(v),o[M].add(v),o[_].add(v),c[L].add(m),c[M].add(m),c[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,M=A.length;L<M;++L){const _=A[L],b=_.start,D=_.count;for(let F=b,I=b+D;F<I;F+=3)h(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new $,S=new $,R=new $,w=new $;function P(L){R.fromBufferAttribute(r,L),w.copy(R);const M=o[L];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),S.crossVectors(w,M);const b=S.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,b)}for(let L=0,M=A.length;L<M;++L){const _=A[L],b=_.start,D=_.count;for(let F=b,I=b+D;F<I;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new $,s=new $,a=new $,o=new $,c=new $,l=new $,d=new $,u=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let h=0;h<d;h++)f[g++]=l[p++]}return new Ut(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Un,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,u=l.length;d<u;d++){const f=l[d],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];d.push(p.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],u=s[l];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const po=new pt,Bn=new ml,_r=new Ba,mo=new $,Mr=new $,xr=new $,vr=new $,Ss=new $,Sr=new $,go=new $,Er=new $;class tn extends Dt{constructor(e=new Un,t=new Ml){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Sr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],u=s[c];d!==0&&(Ss.fromBufferAttribute(u,e),a?Sr.addScaledVector(Ss,d):Sr.addScaledVector(Ss.sub(t),d))}t.add(Sr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(s),Bn.copy(e.ray).recast(e.near),!(_r.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(_r,mo)===null||Bn.origin.distanceToSquared(mo)>(e.far-e.near)**2))&&(po.copy(s).invert(),Bn.copy(e.ray).applyMatrix4(po),!(i.boundingBox!==null&&Bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],h=a[m.materialIndex],A=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,R=y;S<R;S+=3){const w=o.getX(S),P=o.getX(S+1),L=o.getX(S+2);r=yr(this,h,e,i,l,d,u,w,P,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const A=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);r=yr(this,a,e,i,l,d,u,A,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],h=a[m.materialIndex],A=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,R=y;S<R;S+=3){const w=S,P=S+1,L=S+2;r=yr(this,h,e,i,l,d,u,w,P,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const A=m,y=m+1,S=m+2;r=yr(this,a,e,i,l,d,u,A,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function du(n,e,t,i,r,s,a,o){let c;if(e.side===bt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Dn,o),c===null)return null;Er.copy(o),Er.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Er);return l<t.near||l>t.far?null:{distance:l,point:Er.clone(),object:n}}function yr(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Mr),n.getVertexPosition(c,xr),n.getVertexPosition(l,vr);const d=du(n,e,t,i,Mr,xr,vr,go);if(d){const u=new $;Wt.getBarycoord(go,Mr,xr,vr,u),r&&(d.uv=Wt.getInterpolatedAttribute(r,o,c,l,u,new et)),s&&(d.uv1=Wt.getInterpolatedAttribute(s,o,c,l,u,new et)),a&&(d.normal=Wt.getInterpolatedAttribute(a,o,c,l,u,new $),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new $,materialIndex:0};Wt.getNormal(Mr,xr,vr,f.normal),d.face=f,d.barycoord=u}return d}class ir extends Un{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Zn(l,3)),this.setAttribute("normal",new Zn(d,3)),this.setAttribute("uv",new Zn(u,2));function g(v,m,h,A,y,S,R,w,P,L,M){const _=S/P,b=R/L,D=S/2,F=R/2,I=w/2,k=P+1,B=L+1;let Q=0,z=0;const ne=new $;for(let ie=0;ie<B;ie++){const de=ie*b-F;for(let ge=0;ge<k;ge++){const _e=ge*_-D;ne[v]=_e*A,ne[m]=de*y,ne[h]=I,l.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[h]=w>0?1:-1,d.push(ne.x,ne.y,ne.z),u.push(ge/P),u.push(1-ie/L),Q+=1}}for(let ie=0;ie<L;ie++)for(let de=0;de<P;de++){const ge=f+de+k*ie,_e=f+de+k*(ie+1),Fe=f+(de+1)+k*(ie+1),Z=f+(de+1)+k*ie;c.push(ge,_e,Z),c.push(_e,Fe,Z),z+=6}o.addGroup(p,z,M),p+=z,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function St(n){const e={};for(let t=0;t<n.length;t++){const i=wi(n[t]);for(const r in i)e[r]=i[r]}return e}function pu(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const mu={clone:wi,merge:St};var gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class za extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sn=new $,_o=new et,Mo=new et;class Gt extends za{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sn.x,Sn.y).multiplyScalar(-e/Sn.z),Sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sn.x,Sn.y).multiplyScalar(-e/Sn.z)}getViewSize(e,t){return this.getViewBounds(e,_o,Mo),t.subVectors(Mo,_o)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hi=-90,di=1;class Mu extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gt(hi,di,e,t);r.layers=this.layers,this.add(r);const s=new Gt(hi,di,e,t);s.layers=this.layers,this.add(s);const a=new Gt(hi,di,e,t);a.layers=this.layers,this.add(a);const o=new Gt(hi,di,e,t);o.layers=this.layers,this.add(o);const c=new Gt(hi,di,e,t);c.layers=this.layers,this.add(c);const l=new Gt(hi,di,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class El extends At{constructor(e=[],t=bi,i,r,s,a,o,c,l,d){super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xu extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ir(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:wi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bt,blending:Rn});s.uniforms.tEquirect.value=t;const a=new tn(r,s),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Qt),new Mu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Tr extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vu={type:"move"};class Es{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Tr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Su extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ys=new $,Eu=new $,yu=new Xe;class Vn{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ys.subVectors(i,t).cross(Eu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ys),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yu.getNormalMatrix(e),r=this.coplanarPoint(ys).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new Ba,Tu=new et(.5,.5),br=new $;class yl{constructor(e=new Vn,t=new Vn,i=new Vn,r=new Vn,s=new Vn,a=new Vn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],u=s[5],f=s[6],p=s[7],g=s[8],v=s[9],m=s[10],h=s[11],A=s[12],y=s[13],S=s[14],R=s[15];if(r[0].setComponents(l-a,p-d,h-g,R-A).normalize(),r[1].setComponents(l+a,p+d,h+g,R+A).normalize(),r[2].setComponents(l+o,p+u,h+v,R+y).normalize(),r[3].setComponents(l-o,p-u,h-v,R-y).normalize(),i)r[4].setComponents(c,f,m,S).normalize(),r[5].setComponents(l-c,p-f,h-m,R-S).normalize();else if(r[4].setComponents(l-c,p-f,h-m,R-S).normalize(),t===en)r[5].setComponents(l+c,p+f,h+m,R+S).normalize();else if(t===Wr)r[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){zn.center.set(0,0,0);const t=Tu.distanceTo(e.center);return zn.radius=.7071067811865476+t,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(br.x=r.normal.x>0?e.max.x:e.min.x,br.y=r.normal.y>0?e.max.y:e.min.y,br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tl extends At{constructor(e,t,i=Kn,r,s,a,o=jt,c=jt,l,d=Yi,u=1){if(d!==Yi&&d!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bl extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}function bu(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Al(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=Cu(n,e,s,t)),n.length>80*t){o=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>d&&(d=p),g>u&&(u=g)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return $i(s,a,t,o,c,l,0),a}function Al(n,e,t,i,r){let s;if(r===Hu(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=xo(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=xo(a/i|0,n[a],n[a+1],s);return s&&Ri(s,s.next)&&(Qi(s),s=s.next),s}function Qn(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ri(t,t.next)||ct(t.prev,t,t.next)===0)){if(Qi(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $i(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Nu(n,i,r,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?Lu(n,i,r,s):Au(n)){e.push(c.i,n.i,l.i),Qi(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=wu(Qn(n),e),$i(n,e,t,i,r,s,2)):a===2&&Ru(n,e,t,i,r,s):$i(Qn(n),e,t,i,r,s,1);break}}}function Au(n){const e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(r,s,a),u=Math.min(o,c,l),f=Math.max(r,s,a),p=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=p&&Hi(r,o,s,c,a,l,g.x,g.y)&&ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lu(n,e,t,i){const r=n.prev,s=n,a=n.next;if(ct(r,s,a)>=0)return!1;const o=r.x,c=s.x,l=a.x,d=r.y,u=s.y,f=a.y,p=Math.min(o,c,l),g=Math.min(d,u,f),v=Math.max(o,c,l),m=Math.max(d,u,f),h=Ea(p,g,e,t,i),A=Ea(v,m,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=h&&S&&S.z<=A;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Hi(o,d,c,u,l,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Hi(o,d,c,u,l,f,S.x,S.y)&&ct(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=h;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Hi(o,d,c,u,l,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=A;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Hi(o,d,c,u,l,f,S.x,S.y)&&ct(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function wu(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ri(i,r)&&wl(i,t,t.next,r)&&Ji(i,r)&&Ji(r,i)&&(e.push(i.i,t.i,r.i),Qi(t),Qi(t.next),t=n=r),t=t.next}while(t!==n);return Qn(t)}function Ru(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bu(a,o)){let c=Rl(a,o);a=Qn(a,a.next),c=Qn(c,c.next),$i(a,e,t,i,r,s,0),$i(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Cu(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,l=Al(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Ou(l))}r.sort(Pu);for(let s=0;s<r.length;s++)t=Du(r[s],t);return t}function Pu(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Du(n,e){const t=Uu(n,e);if(!t)return e;const i=Rl(t,n);return Qn(i,i.next),Qn(t,t.next)}function Uu(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(Ri(n,t))return t;do{if(Ri(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Ll(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const u=Math.abs(r-t.y)/(i-t.x);Ji(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Iu(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Iu(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function Nu(n,e,t,i){let r=n;do r.z===0&&(r.z=Ea(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Fu(r)}function Fu(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Ea(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ou(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ll(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Hi(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&Ll(n,e,t,i,r,s,a,o)}function Bu(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zu(n,e)&&(Ji(n,e)&&Ji(e,n)&&ku(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||Ri(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ri(n,e){return n.x===e.x&&n.y===e.y}function wl(n,e,t,i){const r=Lr(ct(n,e,t)),s=Lr(ct(n,e,i)),a=Lr(ct(t,i,n)),o=Lr(ct(t,i,e));return!!(r!==s&&a!==o||r===0&&Ar(n,t,e)||s===0&&Ar(n,i,e)||a===0&&Ar(t,n,i)||o===0&&Ar(t,e,i))}function Ar(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Lr(n){return n>0?1:n<0?-1:0}function zu(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&wl(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ji(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function ku(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rl(n,e){const t=ya(n.i,n.x,n.y),i=ya(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function xo(n,e,t,i){const r=ya(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qi(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ya(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hu(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Vu{static triangulate(e,t,i=2){return bu(e,t,i)}}class jr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return jr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];vo(e),So(i,e);let a=e.length;t.forEach(vo);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,So(i,t[c]);const o=Vu.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function vo(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function So(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Zr extends Un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,u=e/o,f=t/c,p=[],g=[],v=[],m=[];for(let h=0;h<d;h++){const A=h*f-a;for(let y=0;y<l;y++){const S=y*u-s;g.push(S,-A,0),v.push(0,0,1),m.push(y/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let A=0;A<o;A++){const y=A+l*h,S=A+l*(h+1),R=A+1+l*(h+1),w=A+1+l*h;p.push(y,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Zn(g,3)),this.setAttribute("normal",new Zn(v,3)),this.setAttribute("uv",new Zn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gu extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wu extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xu extends za{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ju extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Eo(n,e,t,i){const r=qu(i);switch(t){case ll:return n*e;case ul:return n*e/r.components*r.byteLength;case Ia:return n*e/r.components*r.byteLength;case fl:return n*e*2/r.components*r.byteLength;case Na:return n*e*2/r.components*r.byteLength;case cl:return n*e*3/r.components*r.byteLength;case Xt:return n*e*4/r.components*r.byteLength;case Fa:return n*e*4/r.components*r.byteLength;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ys:case Ks:return Math.max(n,16)*Math.max(e,8)/4;case qs:case Zs:return Math.max(n,8)*Math.max(e,8)/2;case $s:case Js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ra:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _a:case Ma:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xa:case va:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qu(n){switch(n){case dn:case rl:return{byteLength:1,components:1};case ji:case sl:case er:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Kn:case Pa:case fn:return{byteLength:4,components:1};case al:case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ca);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cl(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Yu(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Vf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,th=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ih=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sh=`#if defined( USE_POINTS_UV )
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
#endif`,ah=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ch=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fh=`#ifdef USE_MORPHTARGETS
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
#endif`,hh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ph=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_h=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mh=`#ifdef USE_NORMALMAP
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
#endif`,xh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Th=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ah=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ch=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ph=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Uh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ih=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Nh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fh=`#ifdef USE_SKINNING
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
#endif`,Oh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bh=`#ifdef USE_SKINNING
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
#endif`,zh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gh=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wh=`#ifdef USE_TRANSMISSION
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
#endif`,Xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kh=`uniform sampler2D t2D;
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
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,nd=`#if DEPTH_PACKING == 3200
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
}`,id=`#define DISTANCE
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
}`,rd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ad=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`uniform float scale;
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
}`,ld=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,ud=`uniform vec3 diffuse;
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
}`,fd=`#define LAMBERT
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
}`,hd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dd=`#define MATCAP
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
}`,pd=`#define MATCAP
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
}`,md=`#define NORMAL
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
}`,gd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_d=`#define PHONG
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
}`,Md=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xd=`#define STANDARD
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
}`,vd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Sd=`#define TOON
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
}`,Ed=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yd=`uniform float size;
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
}`,Td=`uniform vec3 diffuse;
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
}`,bd=`#include <common>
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
}`,Ad=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ld=`uniform float rotation;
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
}`,wd=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Zu,alphahash_pars_fragment:Ku,alphamap_fragment:$u,alphamap_pars_fragment:Ju,alphatest_fragment:Qu,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:nf,batching_pars_vertex:rf,batching_vertex:sf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:df,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:_f,color_vertex:Mf,common:xf,cube_uv_reflection_fragment:vf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:Ef,displacementmap_vertex:yf,emissivemap_fragment:Tf,emissivemap_pars_fragment:bf,colorspace_fragment:Af,colorspace_pars_fragment:Lf,envmap_fragment:wf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Vf,envmap_vertex:Df,fog_vertex:Uf,fog_pars_vertex:If,fog_fragment:Nf,fog_pars_fragment:Ff,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Bf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:kf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:jf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:Kf,lights_fragment_end:$f,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:eh,logdepthbuf_vertex:th,map_fragment:nh,map_pars_fragment:ih,map_particle_fragment:rh,map_particle_pars_fragment:sh,metalnessmap_fragment:ah,metalnessmap_pars_fragment:oh,morphinstance_vertex:lh,morphcolor_vertex:ch,morphnormal_vertex:uh,morphtarget_pars_vertex:fh,morphtarget_vertex:hh,normal_fragment_begin:dh,normal_fragment_maps:ph,normal_pars_fragment:mh,normal_pars_vertex:gh,normal_vertex:_h,normalmap_pars_fragment:Mh,clearcoat_normal_fragment_begin:xh,clearcoat_normal_fragment_maps:vh,clearcoat_pars_fragment:Sh,iridescence_pars_fragment:Eh,opaque_fragment:yh,packing:Th,premultiplied_alpha_fragment:bh,project_vertex:Ah,dithering_fragment:Lh,dithering_pars_fragment:wh,roughnessmap_fragment:Rh,roughnessmap_pars_fragment:Ch,shadowmap_pars_fragment:Ph,shadowmap_pars_vertex:Dh,shadowmap_vertex:Uh,shadowmask_pars_fragment:Ih,skinbase_vertex:Nh,skinning_pars_vertex:Fh,skinning_vertex:Oh,skinnormal_vertex:Bh,specularmap_fragment:zh,specularmap_pars_fragment:kh,tonemapping_fragment:Hh,tonemapping_pars_fragment:Vh,transmission_fragment:Gh,transmission_pars_fragment:Wh,uv_pars_fragment:Xh,uv_pars_vertex:jh,uv_vertex:qh,worldpos_vertex:Yh,background_vert:Zh,background_frag:Kh,backgroundCube_vert:$h,backgroundCube_frag:Jh,cube_vert:Qh,cube_frag:ed,depth_vert:td,depth_frag:nd,distanceRGBA_vert:id,distanceRGBA_frag:rd,equirect_vert:sd,equirect_frag:ad,linedashed_vert:od,linedashed_frag:ld,meshbasic_vert:cd,meshbasic_frag:ud,meshlambert_vert:fd,meshlambert_frag:hd,meshmatcap_vert:dd,meshmatcap_frag:pd,meshnormal_vert:md,meshnormal_frag:gd,meshphong_vert:_d,meshphong_frag:Md,meshphysical_vert:xd,meshphysical_frag:vd,meshtoon_vert:Sd,meshtoon_frag:Ed,points_vert:yd,points_frag:Td,shadow_vert:bd,shadow_frag:Ad,sprite_vert:Ld,sprite_frag:wd},Te={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Kt={basic:{uniforms:St([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:St([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new rt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:St([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:St([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:St([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new rt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:St([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:St([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:St([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:St([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:St([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:St([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:St([Te.common,Te.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:St([Te.lights,Te.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Kt.physical={uniforms:St([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const wr={r:0,b:0,g:0},kn=new pn,Rd=new pt;function Cd(n,e,t,i,r,s,a){const o=new rt(0);let c=s===!0?0:1,l,d,u=null,f=0,p=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function v(y){let S=!1;const R=g(y);R===null?h(o,c):R&&R.isColor&&(h(R,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===qr)?(d===void 0&&(d=new tn(new ir(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:wi(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),kn.copy(S.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Rd.makeRotationFromEuler(kn)),d.material.toneMapped=Qe.getTransfer(R.colorSpace)!==it,(u!==R||f!==R.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=R,f=R.version,p=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new tn(new Zr(2,2),new mn({name:"BackgroundMaterial",uniforms:wi(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(R.colorSpace)!==it,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,S){y.getRGB(wr,Sl(n)),i.buffers.color.setClear(wr.r,wr.g,wr.b,S,a)}function A(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),c=S,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:v,addToRenderList:m,dispose:A}}function Pd(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(_,b,D,F,I){let k=!1;const B=u(F,D,b);s!==B&&(s=B,l(s.object)),k=p(_,F,D,I),k&&g(_,F,D,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(_,b,D,F),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,b,D){const F=D.wireframe===!0;let I=i[_.id];I===void 0&&(I={},i[_.id]=I);let k=I[b.id];k===void 0&&(k={},I[b.id]=k);let B=k[F];return B===void 0&&(B=f(c()),k[F]=B),B}function f(_){const b=[],D=[],F=[];for(let I=0;I<t;I++)b[I]=0,D[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function p(_,b,D,F){const I=s.attributes,k=b.attributes;let B=0;const Q=D.getAttributes();for(const z in Q)if(Q[z].location>=0){const ie=I[z];let de=k[z];if(de===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(de=_.instanceColor)),ie===void 0||ie.attribute!==de||de&&ie.data!==de.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function g(_,b,D,F){const I={},k=b.attributes;let B=0;const Q=D.getAttributes();for(const z in Q)if(Q[z].location>=0){let ie=k[z];ie===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));const de={};de.attribute=ie,ie&&ie.data&&(de.data=ie.data),I[z]=de,B++}s.attributes=I,s.attributesNum=B,s.index=F}function v(){const _=s.newAttributes;for(let b=0,D=_.length;b<D;b++)_[b]=0}function m(_){h(_,0)}function h(_,b){const D=s.newAttributes,F=s.enabledAttributes,I=s.attributeDivisors;D[_]=1,F[_]===0&&(n.enableVertexAttribArray(_),F[_]=1),I[_]!==b&&(n.vertexAttribDivisor(_,b),I[_]=b)}function A(){const _=s.newAttributes,b=s.enabledAttributes;for(let D=0,F=b.length;D<F;D++)b[D]!==_[D]&&(n.disableVertexAttribArray(D),b[D]=0)}function y(_,b,D,F,I,k,B){B===!0?n.vertexAttribIPointer(_,b,D,I,k):n.vertexAttribPointer(_,b,D,F,I,k)}function S(_,b,D,F){v();const I=F.attributes,k=D.getAttributes(),B=b.defaultAttributeValues;for(const Q in k){const z=k[Q];if(z.location>=0){let ne=I[Q];if(ne===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){const ie=ne.normalized,de=ne.itemSize,ge=e.get(ne);if(ge===void 0)continue;const _e=ge.buffer,Fe=ge.type,Z=ge.bytesPerElement,H=Fe===n.INT||Fe===n.UNSIGNED_INT||ne.gpuType===Pa;if(ne.isInterleavedBufferAttribute){const K=ne.data,fe=K.stride,ve=ne.offset;if(K.isInstancedInterleavedBuffer){for(let Se=0;Se<z.locationSize;Se++)h(z.location+Se,K.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Se=0;Se<z.locationSize;Se++)m(z.location+Se);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Se=0;Se<z.locationSize;Se++)y(z.location+Se,de/z.locationSize,Fe,ie,fe*Z,(ve+de/z.locationSize*Se)*Z,H)}else{if(ne.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)h(z.location+K,ne.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let K=0;K<z.locationSize;K++)y(z.location+K,de/z.locationSize,Fe,ie,de*Z,de/z.locationSize*K*Z,H)}}else if(B!==void 0){const ie=B[Q];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(z.location,ie);break;case 3:n.vertexAttrib3fv(z.location,ie);break;case 4:n.vertexAttrib4fv(z.location,ie);break;default:n.vertexAttrib1fv(z.location,ie)}}}}A()}function R(){L();for(const _ in i){const b=i[_];for(const D in b){const F=b[D];for(const I in F)d(F[I].object),delete F[I];delete b[D]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const D in b){const F=b[D];for(const I in F)d(F[I].object),delete F[I];delete b[D]}delete i[_.id]}function P(_){for(const b in i){const D=i[b];if(D[_.id]===void 0)continue;const F=D[_.id];for(const I in F)d(F[I].object),delete F[I];delete D[_.id]}}function L(){M(),a=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function Dd(n,e,t){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,i,1)}function c(l,d,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,d,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ud(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==Xt&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const L=P===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==dn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==fn&&!L)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:R,maxSamples:w}}function Id(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Vn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):l();else{const A=s?0:i,y=A*4;let S=h.clippingState||null;c.value=S,S=d(g,f,y,p);for(let R=0;R!==y;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=p+v*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,S=p;y!==v;++y,S+=4)a.copy(u[y]).applyMatrix4(A,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Nd(n){let e=new WeakMap;function t(a,o){return o===Gs?a.mapping=bi:o===Ws&&(a.mapping=Ai),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gs||o===Ws)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new xu(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Mi=4,yo=[.125,.215,.35,.446,.526,.582],Xn=20,Ts=new Xu,To=new rt;let bs=null,As=0,Ls=0,ws=!1;const Gn=(1+Math.sqrt(5))/2,pi=1/Gn,bo=[new $(-Gn,pi,0),new $(Gn,pi,0),new $(-pi,0,Gn),new $(pi,0,Gn),new $(0,Gn,-pi),new $(0,Gn,pi),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Fd=new $;class Ao{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Fd}=s;bs=this._renderer.getRenderTarget(),As=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ro(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bs,As,Ls),this._renderer.xr.enabled=ws,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bs=this._renderer.getRenderTarget(),As=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:er,format:Xt,colorSpace:Li,depthBuffer:!1},r=Lo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lo(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Od(s)),this._blurMaterial=Bd(s,e,t)}return r}_compileMaterial(e){const t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,Ts)}_sceneToCubeUV(e,t,i,r,s){const c=new Gt(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(To),u.toneMapping=Cn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new Ml({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),m=new tn(new ir,v);let h=!1;const A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,h=!0):(v.color.copy(To),h=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[y],s.y,s.z)):S===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[y]));const R=this._cubeSize;Rr(r,S*R,y>2?R:0,R,R),u.setRenderTarget(r),h&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===bi||e.mapping===Ai;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ro()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wo());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new tn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ts)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bo[(r-s-1)%bo.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new tn(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Xn-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):Xn;m>Xn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xn}`);const h=[];let A=0;for(let P=0;P<Xn;++P){const L=P/v,M=Math.exp(-L*L/2);h.push(M),P===0?A+=M:P<m&&(A+=2*M)}for(let P=0;P<h.length;P++)h[P]=h[P]/A;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const S=this._sizeLods[r],R=3*S*(r>y-Mi?r-y+Mi:0),w=4*(this._cubeSize-S);Rr(t,R,w,3*S,2*S),c.setRenderTarget(t),c.render(u,Ts)}}function Od(n){const e=[],t=[],i=[];let r=n;const s=n-Mi+1+yo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Mi?c=yo[a-n+Mi-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,v=3,m=2,h=1,A=new Float32Array(v*g*p),y=new Float32Array(m*g*p),S=new Float32Array(h*g*p);for(let w=0;w<p;w++){const P=w%3*2/3-1,L=w>2?0:-1,M=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];A.set(M,v*g*w),y.set(f,m*g*w);const _=[w,w,w,w,w,w];S.set(_,h*g*w)}const R=new Un;R.setAttribute("position",new Ut(A,v)),R.setAttribute("uv",new Ut(y,m)),R.setAttribute("faceIndex",new Ut(S,h)),e.push(R),r>Mi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lo(n,e,t){const i=new $n(n,e,t);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Bd(n,e,t){const i=new Float32Array(Xn),r=new $(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function wo(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ro(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ka(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zd(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Gs||c===Ws,d=c===bi||c===Ai;if(l||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ao(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new Ao(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function kd(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ki("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hd(n,e,t,i){const r={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const A=p.array;v=p.version;for(let y=0,S=A.length;y<S;y+=3){const R=A[y+0],w=A[y+1],P=A[y+2];f.push(R,w,w,P,P,R)}}else if(g!==void 0){const A=g.array;v=g.version;for(let y=0,S=A.length/3-1;y<S;y+=3){const R=y+0,w=y+1,P=y+2;f.push(R,w,w,P,P,R)}}else return;const m=new(dl(f)?vl:xl)(f,1);m.version=v;const h=s.get(u);h&&e.remove(h),s.set(u,m)}function d(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Vd(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*a,g),t.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/a,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,g);let h=0;for(let A=0;A<g;A++)h+=p[A]*v[A];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Gd(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wd(n,e,t){const i=new WeakMap,r=new ft;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let S=o.attributes.position.count*y,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*R*4*u),P=new pl(w,S,R,u);P.type=fn,P.needsUpdate=!0;const L=y*4;for(let _=0;_<u;_++){const b=m[_],D=h[_],F=A[_],I=S*R*4*_;for(let k=0;k<b.count;k++){const B=k*L;p===!0&&(r.fromBufferAttribute(b,k),w[I+B+0]=r.x,w[I+B+1]=r.y,w[I+B+2]=r.z,w[I+B+3]=0),g===!0&&(r.fromBufferAttribute(D,k),w[I+B+4]=r.x,w[I+B+5]=r.y,w[I+B+6]=r.z,w[I+B+7]=0),v===!0&&(r.fromBufferAttribute(F,k),w[I+B+8]=r.x,w[I+B+9]=r.y,w[I+B+10]=r.z,w[I+B+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new et(S,R)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Xd(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Pl=new At,Co=new Tl(1,1),Dl=new pl,Ul=new nu,Il=new El,Po=[],Do=[],Uo=new Float32Array(16),Io=new Float32Array(9),No=new Float32Array(4);function Pi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Po[r];if(s===void 0&&(s=new Float32Array(r),Po[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kr(n,e){let t=Do[e];t===void 0&&(t=new Int32Array(e),Do[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jd(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function Yd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function Zd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function Kd(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;No.set(i),n.uniformMatrix2fv(this.addr,!1,No),gt(t,i)}}function $d(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Io.set(i),n.uniformMatrix3fv(this.addr,!1,Io),gt(t,i)}}function Jd(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Uo.set(i),n.uniformMatrix4fv(this.addr,!1,Uo),gt(t,i)}}function Qd(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ep(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function np(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function ip(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function sp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function op(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Co.compareFunction=hl,s=Co):s=Pl,t.setTexture2D(e||s,r)}function lp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ul,r)}function cp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Il,r)}function up(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dl,r)}function fp(n){switch(n){case 5126:return jd;case 35664:return qd;case 35665:return Yd;case 35666:return Zd;case 35674:return Kd;case 35675:return $d;case 35676:return Jd;case 5124:case 35670:return Qd;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return rp;case 36295:return sp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return up}}function hp(n,e){n.uniform1fv(this.addr,e)}function dp(n,e){const t=Pi(e,this.size,2);n.uniform2fv(this.addr,t)}function pp(n,e){const t=Pi(e,this.size,3);n.uniform3fv(this.addr,t)}function mp(n,e){const t=Pi(e,this.size,4);n.uniform4fv(this.addr,t)}function gp(n,e){const t=Pi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _p(n,e){const t=Pi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mp(n,e){const t=Pi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xp(n,e){n.uniform1iv(this.addr,e)}function vp(n,e){n.uniform2iv(this.addr,e)}function Sp(n,e){n.uniform3iv(this.addr,e)}function Ep(n,e){n.uniform4iv(this.addr,e)}function yp(n,e){n.uniform1uiv(this.addr,e)}function Tp(n,e){n.uniform2uiv(this.addr,e)}function bp(n,e){n.uniform3uiv(this.addr,e)}function Ap(n,e){n.uniform4uiv(this.addr,e)}function Lp(n,e,t){const i=this.cache,r=e.length,s=Kr(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Pl,s[a])}function wp(n,e,t){const i=this.cache,r=e.length,s=Kr(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ul,s[a])}function Rp(n,e,t){const i=this.cache,r=e.length,s=Kr(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Il,s[a])}function Cp(n,e,t){const i=this.cache,r=e.length,s=Kr(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Dl,s[a])}function Pp(n){switch(n){case 5126:return hp;case 35664:return dp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return _p;case 35676:return Mp;case 5124:case 35670:return xp;case 35667:case 35671:return vp;case 35668:case 35672:return Sp;case 35669:case 35673:return Ep;case 5125:return yp;case 36294:return Tp;case 36295:return bp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Cp}}class Dp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fp(t.type)}}class Up{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pp(t.type)}}class Ip{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Rs=/(\w+)(\])?(\[|\.)?/g;function Fo(n,e){n.seq.push(e),n.map[e.id]=e}function Np(n,e,t){const i=n.name,r=i.length;for(Rs.lastIndex=0;;){const s=Rs.exec(i),a=Rs.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Fo(t,l===void 0?new Dp(o,n,e):new Up(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Ip(o),Fo(t,u)),t=u}}}class Hr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Np(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Oo(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Fp=37297;let Op=0;function Bp(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Bo=new Xe;function zp(n){Qe._getMatrix(Bo,Qe.workingColorSpace,n);const e=`mat3( ${Bo.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Gr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zo(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Bp(n.getShaderSource(e),o)}else return s}function kp(n,e){const t=zp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hp(n,e){let t;switch(e){case Rc:t="Linear";break;case Cc:t="Reinhard";break;case Pc:t="Cineon";break;case Dc:t="ACESFilmic";break;case Ic:t="AgX";break;case Nc:t="Neutral";break;case Uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cr=new $;function Vp(){Qe.getLuminanceCoefficients(Cr);const n=Cr.x.toFixed(4),e=Cr.y.toFixed(4),t=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function Wp(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Vi(n){return n!==""}function ko(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ho(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(n){return n.replace(jp,Yp)}const qp=new Map;function Yp(n,e){let t=je[e];if(t===void 0){const i=qp.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ta(t)}const Zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(n){return n.replace(Zp,Kp)}function Kp(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Go(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $p(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function Jp(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bi:case Ai:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qp(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ai:e="ENVMAP_MODE_REFRACTION";break}return e}function em(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case Lc:e="ENVMAP_BLENDING_MIX";break;case wc:e="ENVMAP_BLENDING_ADD";break}return e}function tm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function nm(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=$p(t),l=Jp(t),d=Qp(t),u=em(t),f=tm(t),p=Gp(t),g=Wp(s),v=r.createProgram();let m,h,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vi).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vi).join(`
`),h.length>0&&(h+=`
`)):(m=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),h=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?je.tonemapping_pars_fragment:"",t.toneMapping!==Cn?Hp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,kp("linearToOutputTexel",t.outputColorSpace),Vp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vi).join(`
`)),a=Ta(a),a=ko(a,t),a=Ho(a,t),o=Ta(o),o=ko(o,t),o=Ho(o,t),a=Vo(a),o=Vo(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=A+m+a,S=A+h+o,R=Oo(r,r.VERTEX_SHADER,y),w=Oo(r,r.FRAGMENT_SHADER,S);r.attachShader(v,R),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(b){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(R)||"",I=r.getShaderInfoLog(w)||"",k=D.trim(),B=F.trim(),Q=I.trim();let z=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,w);else{const ie=zo(r,R,"vertex"),de=zo(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+ie+`
`+de)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||Q==="")&&(ne=!1);ne&&(b.diagnostics={runnable:z,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:Q,prefix:h}})}r.deleteShader(R),r.deleteShader(w),L=new Hr(r,v),M=Xp(r,v)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Fp)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Op++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let im=0;class rm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sm(e),t.set(e,i)),i}}class sm{constructor(e){this.id=im++,this.code=e,this.usedTimes=0}}function am(n,e,t,i,r,s,a){const o=new gl,c=new rm,l=new Set,d=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,b,D,F){const I=D.fog,k=F.geometry,B=M.isMeshStandardMaterial?D.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),z=Q&&Q.mapping===qr?Q.image.height:null,ne=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=ie!==void 0?ie.length:0;let ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let _e,Fe,Z,H;if(ne){const Ze=Kt[ne];_e=Ze.vertexShader,Fe=Ze.fragmentShader}else _e=M.vertexShader,Fe=M.fragmentShader,c.update(M),Z=c.getVertexShaderID(M),H=c.getFragmentShaderID(M);const K=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ve=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,Ie=!!M.map,ke=!!M.matcap,C=!!Q,Oe=!!M.aoMap,G=!!M.lightMap,le=!!M.bumpMap,oe=!!M.normalMap,Ce=!!M.displacementMap,ue=!!M.emissiveMap,se=!!M.metalnessMap,Be=!!M.roughnessMap,O=M.anisotropy>0,E=M.clearcoat>0,x=M.dispersion>0,N=M.iridescence>0,j=M.sheen>0,q=M.transmission>0,Y=O&&!!M.anisotropyMap,xe=E&&!!M.clearcoatMap,ce=E&&!!M.clearcoatNormalMap,Ae=E&&!!M.clearcoatRoughnessMap,we=N&&!!M.iridescenceMap,ae=N&&!!M.iridescenceThicknessMap,ye=j&&!!M.sheenColorMap,Ne=j&&!!M.sheenRoughnessMap,Re=!!M.specularMap,te=!!M.specularColorMap,Ee=!!M.specularIntensityMap,U=q&&!!M.transmissionMap,he=q&&!!M.thicknessMap,me=!!M.gradientMap,be=!!M.alphaMap,pe=M.alphaTest>0,re=!!M.alphaHash,Pe=!!M.extensions;let We=Cn;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=n.toneMapping);const tt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Fe,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:ve,instancingColor:ve&&F.instanceColor!==null,instancingMorph:ve&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Li,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:ke,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:z,aoMap:Oe,lightMap:G,bumpMap:le,normalMap:oe,displacementMap:f&&Ce,emissiveMap:ue,normalMapObjectSpace:oe&&M.normalMapType===kc,normalMapTangentSpace:oe&&M.normalMapType===zc,metalnessMap:se,roughnessMap:Be,anisotropy:O,anisotropyMap:Y,clearcoat:E,clearcoatMap:xe,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:x,iridescence:N,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:j,sheenColorMap:ye,sheenRoughnessMap:Ne,specularMap:Re,specularColorMap:te,specularIntensityMap:Ee,transmission:q,transmissionMap:U,thicknessMap:he,gradientMap:me,opaque:M.transparent===!1&&M.blending===vi&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:pe,alphaHash:re,combine:M.combine,mapUv:Ie&&v(M.map.channel),aoMapUv:Oe&&v(M.aoMap.channel),lightMapUv:G&&v(M.lightMap.channel),bumpMapUv:le&&v(M.bumpMap.channel),normalMapUv:oe&&v(M.normalMap.channel),displacementMapUv:Ce&&v(M.displacementMap.channel),emissiveMapUv:ue&&v(M.emissiveMap.channel),metalnessMapUv:se&&v(M.metalnessMap.channel),roughnessMapUv:Be&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:xe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(M.sheenRoughnessMap.channel),specularMapUv:Re&&v(M.specularMap.channel),specularColorMapUv:te&&v(M.specularColorMap.channel),specularIntensityMapUv:Ee&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:he&&v(M.thicknessMap.channel),alphaMapUv:be&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ie||be),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function h(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)_.push(b),_.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(A(_,M),y(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function A(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){const _=g[M.type];let b;if(_){const D=Kt[_];b=mu.clone(D.uniforms)}else b=M.uniforms;return b}function R(M,_){let b;for(let D=0,F=d.length;D<F;D++){const I=d[D];if(I.cacheKey===_){b=I,++b.usedTimes;break}}return b===void 0&&(b=new nm(n,_,M,s),d.push(b)),b}function w(M){if(--M.usedTimes===0){const _=d.indexOf(M);d[_]=d[d.length-1],d.pop(),M.destroy()}}function P(M){c.remove(M)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:d,dispose:L}}function om(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wo(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xo(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,f,p,g,v,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=v,h.group=m),e++,h}function o(u,f,p,g,v,m){const h=a(u,f,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(u,f,p,g,v,m){const h=a(u,f,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,f){t.length>1&&t.sort(u||lm),i.length>1&&i.sort(f||Wo),r.length>1&&r.sort(f||Wo)}function d(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function cm(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Xo,n.set(i,[a])):r>=s.length?(a=new Xo,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function um(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new rt};break;case"SpotLight":t={position:new $,direction:new $,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function fm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hm=0;function dm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pm(n){const e=new um,t=fm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new $);const r=new $,s=new pt,a=new pt;function o(l){let d=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,A=0,y=0,S=0,R=0,w=0,P=0;l.sort(dm);for(let M=0,_=l.length;M<_;M++){const b=l[M],D=b.color,F=b.intensity,I=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=D.r*F,u+=D.g*F,f+=D.b*F;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],F);P++}else if(b.isDirectionalLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Q=b.shadow,z=t.get(b);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=b.shadow.matrix,A++}i.directional[p]=B,p++}else if(b.isSpotLight){const B=e.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(D).multiplyScalar(F),B.distance=I,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[v]=B;const Q=b.shadow;if(b.map&&(i.spotLightMap[R]=b.map,R++,Q.updateMatrices(b),b.castShadow&&w++),i.spotLightMatrix[v]=Q.matrix,b.castShadow){const z=t.get(b);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=k,S++}v++}else if(b.isRectAreaLight){const B=e.get(b);B.color.copy(D).multiplyScalar(F),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=B,m++}else if(b.isPointLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const Q=b.shadow,z=t.get(b);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=b.shadow.matrix,y++}i.point[g]=B,g++}else if(b.isHemisphereLight){const B=e.get(b);B.skyColor.copy(b.color).multiplyScalar(F),B.groundColor.copy(b.groundColor).multiplyScalar(F),i.hemi[h]=B,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==A||L.numPointShadows!==y||L.numSpotShadows!==S||L.numSpotMaps!==R||L.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=S+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=P,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=A,L.numPointShadows=y,L.numSpotShadows=S,L.numSpotMaps=R,L.numLightProbes=P,i.version=hm++)}function c(l,d){let u=0,f=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let h=0,A=l.length;h<A;h++){const y=l[h];if(y.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),u++}else if(y.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function jo(n){const e=new pm(n),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function mm(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new jo(n),e.set(r,[o])):s>=a.length?(o=new jo(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Mm(n,e,t){let i=new yl;const r=new et,s=new et,a=new ft,o=new Gu({depthPacking:Bc}),c=new Wu,l={},d=t.maxTextureSize,u={[Dn]:bt,[bt]:Dn,[$t]:$t},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:gm,fragmentShader:_m}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Un;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new tn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let h=this.type;this.render=function(w,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Rn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=h!==un&&this.type===un,I=h===un&&this.type!==un;for(let k=0,B=w.length;k<B;k++){const Q=w[k],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ne=z.getFrameExtents();if(r.multiply(ne),s.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ne.x),r.x=s.x*ne.x,z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ne.y),r.y=s.y*ne.y,z.mapSize.y=s.y)),z.map===null||F===!0||I===!0){const de=this.type!==un?{minFilter:jt,magFilter:jt}:{};z.map!==null&&z.map.dispose(),z.map=new $n(r.x,r.y,de),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const ie=z.getViewportCount();for(let de=0;de<ie;de++){const ge=z.getViewport(de);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),D.viewport(a),z.updateMatrices(Q,de),i=z.getFrustum(),S(P,L,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===un&&A(z,L),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,_,b)};function A(w,P){const L=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $n(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,L,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,L,p,v,null)}function y(w,P,L,M){let _=null;const b=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)_=b;else if(_=L.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=_.uuid,F=P.uuid;let I=l[D];I===void 0&&(I={},l[D]=I);let k=I[F];k===void 0&&(k=_.clone(),I[F]=k,P.addEventListener("dispose",R)),_=k}if(_.visible=P.visible,_.wireframe=P.wireframe,M===un?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=n.properties.get(_);D.light=L}return _}function S(w,P,L,M,_){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===un)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const F=e.update(w),I=w.material;if(Array.isArray(I)){const k=F.groups;for(let B=0,Q=k.length;B<Q;B++){const z=k[B],ne=I[z.materialIndex];if(ne&&ne.visible){const ie=y(w,ne,M,_);w.onBeforeShadow(n,w,P,L,F,ie,z),n.renderBufferDirect(L,null,F,ie,w,z),w.onAfterShadow(n,w,P,L,F,ie,z)}}}else if(I.visible){const k=y(w,I,M,_);w.onBeforeShadow(n,w,P,L,F,k,null),n.renderBufferDirect(L,null,F,k,w,null),w.onAfterShadow(n,w,P,L,F,k,null)}}const D=w.children;for(let F=0,I=D.length;F<I;F++)S(D[F],P,L,M,_)}function R(w){w.target.removeEventListener("dispose",R);for(const L in l){const M=l[L],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const xm={[Fs]:Os,[Bs]:Hs,[zs]:Vs,[Ti]:ks,[Os]:Fs,[Hs]:Bs,[Vs]:zs,[ks]:Ti};function vm(n,e){function t(){let U=!1;const he=new ft;let me=null;const be=new ft(0,0,0,0);return{setMask:function(pe){me!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),me=pe)},setLocked:function(pe){U=pe},setClear:function(pe,re,Pe,We,tt){tt===!0&&(pe*=We,re*=We,Pe*=We),he.set(pe,re,Pe,We),be.equals(he)===!1&&(n.clearColor(pe,re,Pe,We),be.copy(he))},reset:function(){U=!1,me=null,be.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,me=null,be=null,pe=null;return{setReversed:function(re){if(he!==re){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=re;const We=pe;pe=null,this.setClear(We)}},getReversed:function(){return he},setTest:function(re){re?K(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(re){me!==re&&!U&&(n.depthMask(re),me=re)},setFunc:function(re){if(he&&(re=xm[re]),be!==re){switch(re){case Fs:n.depthFunc(n.NEVER);break;case Os:n.depthFunc(n.ALWAYS);break;case Bs:n.depthFunc(n.LESS);break;case Ti:n.depthFunc(n.LEQUAL);break;case zs:n.depthFunc(n.EQUAL);break;case ks:n.depthFunc(n.GEQUAL);break;case Hs:n.depthFunc(n.GREATER);break;case Vs:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=re}},setLocked:function(re){U=re},setClear:function(re){pe!==re&&(he&&(re=1-re),n.clearDepth(re),pe=re)},reset:function(){U=!1,me=null,be=null,pe=null,he=!1}}}function r(){let U=!1,he=null,me=null,be=null,pe=null,re=null,Pe=null,We=null,tt=null;return{setTest:function(Ze){U||(Ze?K(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Ze){he!==Ze&&!U&&(n.stencilMask(Ze),he=Ze)},setFunc:function(Ze,rn,qt){(me!==Ze||be!==rn||pe!==qt)&&(n.stencilFunc(Ze,rn,qt),me=Ze,be=rn,pe=qt)},setOp:function(Ze,rn,qt){(re!==Ze||Pe!==rn||We!==qt)&&(n.stencilOp(Ze,rn,qt),re=Ze,Pe=rn,We=qt)},setLocked:function(Ze){U=Ze},setClear:function(Ze){tt!==Ze&&(n.clearStencil(Ze),tt=Ze)},reset:function(){U=!1,he=null,me=null,be=null,pe=null,re=null,Pe=null,We=null,tt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let d={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,h=null,A=null,y=null,S=null,R=null,w=null,P=new rt(0,0,0),L=0,M=!1,_=null,b=null,D=null,F=null,I=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Q>=2);let ne=null,ie={};const de=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),_e=new ft().fromArray(de),Fe=new ft().fromArray(ge);function Z(U,he,me,be){const pe=new Uint8Array(4),re=n.createTexture();n.bindTexture(U,re),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<me;Pe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(he+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return re}const H={};H[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Ti),le(!1),oe(Ya),K(n.CULL_FACE),Oe(Rn);function K(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function fe(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function ve(U,he){return u[U]!==he?(n.bindFramebuffer(U,he),u[U]=he,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Se(U,he){let me=p,be=!1;if(U){me=f.get(he),me===void 0&&(me=[],f.set(he,me));const pe=U.textures;if(me.length!==pe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Pe=pe.length;re<Pe;re++)me[re]=n.COLOR_ATTACHMENT0+re;me.length=pe.length,be=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,be=!0);be&&n.drawBuffers(me)}function Ie(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const ke={[Wn]:n.FUNC_ADD,[uc]:n.FUNC_SUBTRACT,[fc]:n.FUNC_REVERSE_SUBTRACT};ke[hc]=n.MIN,ke[dc]=n.MAX;const C={[pc]:n.ZERO,[mc]:n.ONE,[gc]:n.SRC_COLOR,[Is]:n.SRC_ALPHA,[Ec]:n.SRC_ALPHA_SATURATE,[vc]:n.DST_COLOR,[Mc]:n.DST_ALPHA,[_c]:n.ONE_MINUS_SRC_COLOR,[Ns]:n.ONE_MINUS_SRC_ALPHA,[Sc]:n.ONE_MINUS_DST_COLOR,[xc]:n.ONE_MINUS_DST_ALPHA,[yc]:n.CONSTANT_COLOR,[Tc]:n.ONE_MINUS_CONSTANT_COLOR,[bc]:n.CONSTANT_ALPHA,[Ac]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,he,me,be,pe,re,Pe,We,tt,Ze){if(U===Rn){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(K(n.BLEND),v=!0),U!==cc){if(U!==m||Ze!==M){if((h!==Wn||S!==Wn)&&(n.blendEquation(n.FUNC_ADD),h=Wn,S=Wn),Ze)switch(U){case vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.ONE,n.ONE);break;case Ka:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $a:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $a:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,y=null,R=null,w=null,P.set(0,0,0),L=0,m=U,M=Ze}return}pe=pe||he,re=re||me,Pe=Pe||be,(he!==h||pe!==S)&&(n.blendEquationSeparate(ke[he],ke[pe]),h=he,S=pe),(me!==A||be!==y||re!==R||Pe!==w)&&(n.blendFuncSeparate(C[me],C[be],C[re],C[Pe]),A=me,y=be,R=re,w=Pe),(We.equals(P)===!1||tt!==L)&&(n.blendColor(We.r,We.g,We.b,tt),P.copy(We),L=tt),m=U,M=!1}function G(U,he){U.side===$t?fe(n.CULL_FACE):K(n.CULL_FACE);let me=U.side===bt;he&&(me=!me),le(me),U.blending===vi&&U.transparent===!1?Oe(Rn):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function oe(U){U!==ac?(K(n.CULL_FACE),U!==b&&(U===Ya?n.cullFace(n.BACK):U===oc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),b=U}function Ce(U){U!==D&&(B&&n.lineWidth(U),D=U)}function ue(U,he,me){U?(K(n.POLYGON_OFFSET_FILL),(F!==he||I!==me)&&(n.polygonOffset(he,me),F=he,I=me)):fe(n.POLYGON_OFFSET_FILL)}function se(U){U?K(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function Be(U){U===void 0&&(U=n.TEXTURE0+k-1),ne!==U&&(n.activeTexture(U),ne=U)}function O(U,he,me){me===void 0&&(ne===null?me=n.TEXTURE0+k-1:me=ne);let be=ie[me];be===void 0&&(be={type:void 0,texture:void 0},ie[me]=be),(be.type!==U||be.texture!==he)&&(ne!==me&&(n.activeTexture(me),ne=me),n.bindTexture(U,he||H[U]),be.type=U,be.texture=he)}function E(){const U=ie[ne];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){_e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function Ne(U){Fe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Fe.copy(U))}function Re(U,he){let me=l.get(he);me===void 0&&(me=new WeakMap,l.set(he,me));let be=me.get(U);be===void 0&&(be=n.getUniformBlockIndex(he,U.name),me.set(U,be))}function te(U,he){const be=l.get(he).get(U);c.get(he)!==be&&(n.uniformBlockBinding(he,be,U.__bindingPointIndex),c.set(he,be))}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ne=null,ie={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,h=null,A=null,y=null,S=null,R=null,w=null,P=new rt(0,0,0),L=0,M=!1,_=null,b=null,D=null,F=null,I=null,_e.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:fe,bindFramebuffer:ve,drawBuffers:Se,useProgram:Ie,setBlending:Oe,setMaterial:G,setFlipSided:le,setCullFace:oe,setLineWidth:Ce,setPolygonOffset:ue,setScissorTest:se,activeTexture:Be,bindTexture:O,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:we,texImage3D:ae,updateUBOMapping:Re,uniformBlockBinding:te,texStorage2D:ce,texStorage3D:Ae,texSubImage2D:j,texSubImage3D:q,compressedTexSubImage2D:Y,compressedTexSubImage3D:xe,scissor:ye,viewport:Ne,reset:Ee}}function Sm(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Xr("canvas")}function v(E,x,N){let j=1;const q=O(E);if((q.width>N||q.height>N)&&(j=N/Math.max(q.width,q.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(j*q.width),xe=Math.floor(j*q.height);u===void 0&&(u=g(Y,xe));const ce=x?g(Y,xe):u;return ce.width=Y,ce.height=xe,ce.getContext("2d").drawImage(E,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Y+"x"+xe+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function m(E){return E.generateMipmaps}function h(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,x,N,j,q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===n.RED&&(N===n.FLOAT&&(Y=n.R32F),N===n.HALF_FLOAT&&(Y=n.R16F),N===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.R8UI),N===n.UNSIGNED_SHORT&&(Y=n.R16UI),N===n.UNSIGNED_INT&&(Y=n.R32UI),N===n.BYTE&&(Y=n.R8I),N===n.SHORT&&(Y=n.R16I),N===n.INT&&(Y=n.R32I)),x===n.RG&&(N===n.FLOAT&&(Y=n.RG32F),N===n.HALF_FLOAT&&(Y=n.RG16F),N===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RG8UI),N===n.UNSIGNED_SHORT&&(Y=n.RG16UI),N===n.UNSIGNED_INT&&(Y=n.RG32UI),N===n.BYTE&&(Y=n.RG8I),N===n.SHORT&&(Y=n.RG16I),N===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),N===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),N===n.UNSIGNED_INT&&(Y=n.RGB32UI),N===n.BYTE&&(Y=n.RGB8I),N===n.SHORT&&(Y=n.RGB16I),N===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),N===n.UNSIGNED_INT&&(Y=n.RGBA32UI),N===n.BYTE&&(Y=n.RGBA8I),N===n.SHORT&&(Y=n.RGBA16I),N===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const xe=q?Gr:Qe.getTransfer(j);N===n.FLOAT&&(Y=n.RGBA32F),N===n.HALF_FLOAT&&(Y=n.RGBA16F),N===n.UNSIGNED_BYTE&&(Y=xe===it?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(E,x){let N;return E?x===null||x===Kn||x===qi?N=n.DEPTH24_STENCIL8:x===fn?N=n.DEPTH32F_STENCIL8:x===ji&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===qi?N=n.DEPTH_COMPONENT24:x===fn?N=n.DEPTH_COMPONENT32F:x===ji&&(N=n.DEPTH_COMPONENT16),N}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==Qt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function w(E){const x=E.target;x.removeEventListener("dispose",w),L(x),x.isVideoTexture&&d.delete(x)}function P(E){const x=E.target;x.removeEventListener("dispose",P),_(x)}function L(E){const x=i.get(E);if(x.__webglInit===void 0)return;const N=E.source,j=f.get(N);if(j){const q=j[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(E),Object.keys(j).length===0&&f.delete(N)}i.remove(E)}function M(E){const x=i.get(E);n.deleteTexture(x.__webglTexture);const N=E.source,j=f.get(N);delete j[x.__cacheKey],a.memory.textures--}function _(E){const x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let q=0;q<x.__webglFramebuffer[j].length;q++)n.deleteFramebuffer(x.__webglFramebuffer[j][q]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=E.textures;for(let j=0,q=N.length;j<q;j++){const Y=i.get(N[j]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(N[j])}i.remove(E)}let b=0;function D(){b=0}function F(){const E=b;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),b+=1,E}function I(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function k(E,x){const N=i.get(E);if(E.isVideoTexture&&se(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+x)}function B(E,x){const N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){H(N,E,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+x)}function Q(E,x){const N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){H(N,E,x);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+x)}function z(E,x){const N=i.get(E);if(E.version>0&&N.__version!==E.version){K(N,E,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+x)}const ne={[Xs]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[js]:n.MIRRORED_REPEAT},ie={[jt]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Qr]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},de={[Hc]:n.NEVER,[qc]:n.ALWAYS,[Vc]:n.LESS,[hl]:n.LEQUAL,[Gc]:n.EQUAL,[jc]:n.GEQUAL,[Wc]:n.GREATER,[Xc]:n.NOTEQUAL};function ge(E,x){if(x.type===fn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Qt||x.magFilter===Qr||x.magFilter===or||x.magFilter===qn||x.minFilter===Qt||x.minFilter===Qr||x.minFilter===or||x.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ne[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ne[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ne[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ie[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,de[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===jt||x.minFilter!==or&&x.minFilter!==qn||x.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function _e(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let q=f.get(j);q===void 0&&(q={},f.set(j,q));const Y=I(x);if(Y!==E.__cacheKey){q[Y]===void 0&&(q[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),q[Y].usedTimes++;const xe=q[E.__cacheKey];xe!==void 0&&(q[E.__cacheKey].usedTimes--,xe.usedTimes===0&&M(x)),E.__cacheKey=Y,E.__webglTexture=q[Y].texture}return N}function Fe(E,x,N){return Math.floor(Math.floor(E/N)/x)}function Z(E,x,N,j){const Y=E.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,N,j,x.data);else{Y.sort((ae,ye)=>ae.start-ye.start);let xe=0;for(let ae=1;ae<Y.length;ae++){const ye=Y[xe],Ne=Y[ae],Re=ye.start+ye.count,te=Fe(Ne.start,x.width,4),Ee=Fe(ye.start,x.width,4);Ne.start<=Re+1&&te===Ee&&Fe(Ne.start+Ne.count-1,x.width,4)===te?ye.count=Math.max(ye.count,Ne.start+Ne.count-ye.start):(++xe,Y[xe]=Ne)}Y.length=xe+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ae=0,ye=Y.length;ae<ye;ae++){const Ne=Y[ae],Re=Math.floor(Ne.start/4),te=Math.ceil(Ne.count/4),Ee=Re%x.width,U=Math.floor(Re/x.width),he=te,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ee,U,he,me,N,j,x.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function H(E,x,N){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const q=_e(E,x),Y=x.source;t.bindTexture(j,E.__webglTexture,n.TEXTURE0+N);const xe=i.get(Y);if(Y.version!==xe.__version||q===!0){t.activeTexture(n.TEXTURE0+N);const ce=Qe.getPrimaries(Qe.workingColorSpace),Ae=x.colorSpace===Ln?null:Qe.getPrimaries(x.colorSpace),we=x.colorSpace===Ln||ce===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=v(x.image,!1,r.maxTextureSize);ae=Be(x,ae);const ye=s.convert(x.format,x.colorSpace),Ne=s.convert(x.type);let Re=y(x.internalFormat,ye,Ne,x.colorSpace,x.isVideoTexture);ge(j,x);let te;const Ee=x.mipmaps,U=x.isVideoTexture!==!0,he=xe.__version===void 0||q===!0,me=Y.dataReady,be=R(x,ae);if(x.isDepthTexture)Re=S(x.format===Zi,x.type),he&&(U?t.texStorage2D(n.TEXTURE_2D,1,Re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,ye,Ne,null));else if(x.isDataTexture)if(Ee.length>0){U&&he&&t.texStorage2D(n.TEXTURE_2D,be,Re,Ee[0].width,Ee[0].height);for(let pe=0,re=Ee.length;pe<re;pe++)te=Ee[pe],U?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ye,Ne,te.data):t.texImage2D(n.TEXTURE_2D,pe,Re,te.width,te.height,0,ye,Ne,te.data);x.generateMipmaps=!1}else U?(he&&t.texStorage2D(n.TEXTURE_2D,be,Re,ae.width,ae.height),me&&Z(x,ae,ye,Ne)):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,ye,Ne,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,Ee[0].width,Ee[0].height,ae.depth);for(let pe=0,re=Ee.length;pe<re;pe++)if(te=Ee[pe],x.format!==Xt)if(ye!==null)if(U){if(me)if(x.layerUpdates.size>0){const Pe=Eo(te.width,te.height,x.format,x.type);for(const We of x.layerUpdates){const tt=te.data.subarray(We*Pe/te.data.BYTES_PER_ELEMENT,(We+1)*Pe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,We,te.width,te.height,1,ye,tt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ae.depth,ye,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Re,te.width,te.height,ae.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ae.depth,ye,Ne,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Re,te.width,te.height,ae.depth,0,ye,Ne,te.data)}else{U&&he&&t.texStorage2D(n.TEXTURE_2D,be,Re,Ee[0].width,Ee[0].height);for(let pe=0,re=Ee.length;pe<re;pe++)te=Ee[pe],x.format!==Xt?ye!==null?U?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Re,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ye,Ne,te.data):t.texImage2D(n.TEXTURE_2D,pe,Re,te.width,te.height,0,ye,Ne,te.data)}else if(x.isDataArrayTexture)if(U){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,ae.width,ae.height,ae.depth),me)if(x.layerUpdates.size>0){const pe=Eo(ae.width,ae.height,x.format,x.type);for(const re of x.layerUpdates){const Pe=ae.data.subarray(re*pe/ae.data.BYTES_PER_ELEMENT,(re+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ae.width,ae.height,1,ye,Ne,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ne,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ae.width,ae.height,ae.depth,0,ye,Ne,ae.data);else if(x.isData3DTexture)U?(he&&t.texStorage3D(n.TEXTURE_3D,be,Re,ae.width,ae.height,ae.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ne,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ae.width,ae.height,ae.depth,0,ye,Ne,ae.data);else if(x.isFramebufferTexture){if(he)if(U)t.texStorage2D(n.TEXTURE_2D,be,Re,ae.width,ae.height);else{let pe=ae.width,re=ae.height;for(let Pe=0;Pe<be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Re,pe,re,0,ye,Ne,null),pe>>=1,re>>=1}}else if(Ee.length>0){if(U&&he){const pe=O(Ee[0]);t.texStorage2D(n.TEXTURE_2D,be,Re,pe.width,pe.height)}for(let pe=0,re=Ee.length;pe<re;pe++)te=Ee[pe],U?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ye,Ne,te):t.texImage2D(n.TEXTURE_2D,pe,Re,ye,Ne,te);x.generateMipmaps=!1}else if(U){if(he){const pe=O(ae);t.texStorage2D(n.TEXTURE_2D,be,Re,pe.width,pe.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ne,ae)}else t.texImage2D(n.TEXTURE_2D,0,Re,ye,Ne,ae);m(x)&&h(j),xe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function K(E,x,N){if(x.image.length!==6)return;const j=_e(E,x),q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);const Y=i.get(q);if(q.version!==Y.__version||j===!0){t.activeTexture(n.TEXTURE0+N);const xe=Qe.getPrimaries(Qe.workingColorSpace),ce=x.colorSpace===Ln?null:Qe.getPrimaries(x.colorSpace),Ae=x.colorSpace===Ln||xe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const we=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let re=0;re<6;re++)!we&&!ae?ye[re]=v(x.image[re],!0,r.maxCubemapSize):ye[re]=ae?x.image[re].image:x.image[re],ye[re]=Be(x,ye[re]);const Ne=ye[0],Re=s.convert(x.format,x.colorSpace),te=s.convert(x.type),Ee=y(x.internalFormat,Re,te,x.colorSpace),U=x.isVideoTexture!==!0,he=Y.__version===void 0||j===!0,me=q.dataReady;let be=R(x,Ne);ge(n.TEXTURE_CUBE_MAP,x);let pe;if(we){U&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ee,Ne.width,Ne.height);for(let re=0;re<6;re++){pe=ye[re].mipmaps;for(let Pe=0;Pe<pe.length;Pe++){const We=pe[Pe];x.format!==Xt?Re!==null?U?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,We.width,We.height,Re,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Ee,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,We.width,We.height,Re,te,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Ee,We.width,We.height,0,Re,te,We.data)}}}else{if(pe=x.mipmaps,U&&he){pe.length>0&&be++;const re=O(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ee,re.width,re.height)}for(let re=0;re<6;re++)if(ae){U?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ye[re].width,ye[re].height,Re,te,ye[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ee,ye[re].width,ye[re].height,0,Re,te,ye[re].data);for(let Pe=0;Pe<pe.length;Pe++){const tt=pe[Pe].image[re].image;U?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,tt.width,tt.height,Re,te,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Ee,tt.width,tt.height,0,Re,te,tt.data)}}else{U?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re,te,ye[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ee,Re,te,ye[re]);for(let Pe=0;Pe<pe.length;Pe++){const We=pe[Pe];U?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Re,te,We.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Ee,Re,te,We.image[re])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),Y.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function fe(E,x,N,j,q,Y){const xe=s.convert(N.format,N.colorSpace),ce=s.convert(N.type),Ae=y(N.internalFormat,xe,ce,N.colorSpace),we=i.get(x),ae=i.get(N);if(ae.__renderTarget=x,!we.__hasExternalTextures){const ye=Math.max(1,x.width>>Y),Ne=Math.max(1,x.height>>Y);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,Y,Ae,ye,Ne,x.depth,0,xe,ce,null):t.texImage2D(q,Y,Ae,ye,Ne,0,xe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ue(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,q,ae.__webglTexture,0,Ce(x)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,q,ae.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(E,x,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){const j=x.depthTexture,q=j&&j.isDepthTexture?j.type:null,Y=S(x.stencilBuffer,q),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Ce(x);ue(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Y,x.width,x.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,E)}else{const j=x.textures;for(let q=0;q<j.length;q++){const Y=j[q],xe=s.convert(Y.format,Y.colorSpace),ce=s.convert(Y.type),Ae=y(Y.internalFormat,xe,ce,Y.colorSpace),we=Ce(x);N&&ue(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Ae,x.width,x.height):ue(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),k(x.depthTexture,0);const q=j.__webglTexture,Y=Ce(x);if(x.depthTexture.format===Yi)ue(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(x.depthTexture.format===Zi)ue(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ie(E){const x=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=j}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const j=E.texture.mipmaps;j&&j.length>0?Se(x.__webglFramebuffer[0],E):Se(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),ve(x.__webglDepthbuffer[j],E,!1);else{const q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Y)}}else{const j=E.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ve(x.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(E,x,N){const j=i.get(E);x!==void 0&&fe(j.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ie(E)}function C(E){const x=E.texture,N=i.get(E),j=i.get(x);E.addEventListener("dispose",P);const q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,xe=q.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,a.memory.textures++),Y){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let Ae=0;Ae<x.mipmaps.length;Ae++)N.__webglFramebuffer[ce][Ae]=n.createFramebuffer()}else N.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)N.__webglFramebuffer[ce]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ce=0,Ae=q.length;ce<Ae;ce++){const we=i.get(q[ce]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ue(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<q.length;ce++){const Ae=q[ce];N.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);const we=s.convert(Ae.format,Ae.colorSpace),ae=s.convert(Ae.type),ye=y(Ae.internalFormat,we,ae,Ae.colorSpace,E.isXRRenderTarget===!0),Ne=Ce(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ye,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ge(n.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ae=0;Ae<x.mipmaps.length;Ae++)fe(N.__webglFramebuffer[ce][Ae],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae);else fe(N.__webglFramebuffer[ce],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ce=0,Ae=q.length;ce<Ae;ce++){const we=q[ce],ae=i.get(we);let ye=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ye=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ae.__webglTexture),ge(ye,we),fe(N.__webglFramebuffer,E,we,n.COLOR_ATTACHMENT0+ce,ye,0),m(we)&&h(ye)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),ge(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let Ae=0;Ae<x.mipmaps.length;Ae++)fe(N.__webglFramebuffer[Ae],E,x,n.COLOR_ATTACHMENT0,ce,Ae);else fe(N.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,ce,0);m(x)&&h(ce),t.unbindTexture()}E.depthBuffer&&Ie(E)}function Oe(E){const x=E.textures;for(let N=0,j=x.length;N<j;N++){const q=x[N];if(m(q)){const Y=A(E),xe=i.get(q).__webglTexture;t.bindTexture(Y,xe),h(Y),t.unbindTexture()}}}const G=[],le=[];function oe(E){if(E.samples>0){if(ue(E)===!1){const x=E.textures,N=E.width,j=E.height;let q=n.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(E),ce=x.length>1;if(ce)for(let we=0;we<x.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const Ae=E.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let we=0;we<x.length;we++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[we]);const ae=i.get(x[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,N,j,0,0,N,j,q,n.NEAREST),c===!0&&(G.length=0,le.length=0,G.push(n.COLOR_ATTACHMENT0+we),E.depthBuffer&&E.resolveDepthBuffer===!1&&(G.push(Y),le.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let we=0;we<x.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,xe.__webglColorRenderbuffer[we]);const ae=i.get(x[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ce(E){return Math.min(r.maxSamples,E.samples)}function ue(E){const x=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function se(E){const x=a.render.frame;d.get(E)!==x&&(d.set(E,x),E.update())}function Be(E,x){const N=E.colorSpace,j=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Li&&N!==Ln&&(Qe.getTransfer(N)===it?(j!==Xt||q!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function O(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=ke,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ue}function Em(n,e){function t(i,r=Ln){let s;const a=Qe.getTransfer(r);if(i===dn)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===al)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ol)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rl)return n.BYTE;if(i===sl)return n.SHORT;if(i===ji)return n.UNSIGNED_SHORT;if(i===Pa)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===ll)return n.ALPHA;if(i===cl)return n.RGB;if(i===Xt)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===Ia)return n.RED_INTEGER;if(i===fl)return n.RG;if(i===Na)return n.RG_INTEGER;if(i===Fa)return n.RGBA_INTEGER;if(i===Or||i===Br||i===zr||i===kr)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qs||i===Ys||i===Zs||i===Ks)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ys)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ks)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$s||i===Js||i===Qs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$s||i===Js)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qs)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ea||i===ta||i===na||i===ia||i===ra||i===sa||i===aa||i===oa||i===la||i===ca||i===ua||i===fa||i===ha||i===da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ea)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ta)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===na)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ia)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ra)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===aa)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oa)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===la)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ca)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ua)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fa)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ha)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===da)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===ma||i===ga)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pa)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_a||i===Ma||i===xa||i===va)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_a)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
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

}`;class bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new mn({vertexShader:ym,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Am extends Ci{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new bm,h={},A=t.getContextAttributes();let y=null,S=null;const R=[],w=[],P=new et;let L=null;const M=new Gt;M.viewport=new ft;const _=new Gt;_.viewport=new ft;const b=[M,_],D=new ju;let F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=R[H];return K===void 0&&(K=new Es,R[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=R[H];return K===void 0&&(K=new Es,R[H]=K),K.getGripSpace()},this.getHand=function(H){let K=R[H];return K===void 0&&(K=new Es,R[H]=K),K.getHandSpace()};function k(H){const K=w.indexOf(H.inputSource);if(K===-1)return;const fe=R[K];fe!==void 0&&(fe.update(H.inputSource,H.frame,l||a),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Q);for(let H=0;H<R.length;H++){const K=w[H];K!==null&&(w[H]=null,R[H].disconnect(K))}F=null,I=null,m.reset();for(const H in h)delete h[H];e.setRenderTarget(y),p=null,f=null,u=null,r=null,S=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ve=null,Se=null;A.depth&&(Se=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=A.stencil?Zi:Yi,ve=A.stencil?qi:Kn);const Ie={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $n(f.textureWidth,f.textureHeight,{format:Xt,type:dn,depthTexture:new Tl(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const fe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $n(p.framebufferWidth,p.framebufferHeight,{format:Xt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(H){for(let K=0;K<H.removed.length;K++){const fe=H.removed[K],ve=w.indexOf(fe);ve>=0&&(w[ve]=null,R[ve].disconnect(fe))}for(let K=0;K<H.added.length;K++){const fe=H.added[K];let ve=w.indexOf(fe);if(ve===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=w.length){w.push(fe),ve=Ie;break}else if(w[Ie]===null){w[Ie]=fe,ve=Ie;break}if(ve===-1)break}const Se=R[ve];Se&&Se.connect(fe)}}const z=new $,ne=new $;function ie(H,K,fe){z.setFromMatrixPosition(K.matrixWorld),ne.setFromMatrixPosition(fe.matrixWorld);const ve=z.distanceTo(ne),Se=K.projectionMatrix.elements,Ie=fe.projectionMatrix.elements,ke=Se[14]/(Se[10]-1),C=Se[14]/(Se[10]+1),Oe=(Se[9]+1)/Se[5],G=(Se[9]-1)/Se[5],le=(Se[8]-1)/Se[0],oe=(Ie[8]+1)/Ie[0],Ce=ke*le,ue=ke*oe,se=ve/(-le+oe),Be=se*-le;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Be),H.translateZ(se),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const O=ke+se,E=C+se,x=Ce-Be,N=ue+(ve-Be),j=Oe*C/E*O,q=G*C/E*O;H.projectionMatrix.makePerspective(x,N,j,q,O,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function de(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let K=H.near,fe=H.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),D.near=_.near=M.near=K,D.far=_.far=M.far=fe,(F!==D.near||I!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,I=D.far),D.layers.mask=H.layers.mask|6,M.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;const ve=H.parent,Se=D.cameras;de(D,ve);for(let Ie=0;Ie<Se.length;Ie++)de(Se[Ie],ve);Se.length===2?ie(D,M,_):D.projectionMatrix.copy(M.projectionMatrix),ge(H,D,ve)};function ge(H,K,fe){fe===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Sa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return h[H]};let _e=null;function Fe(H,K){if(d=K.getViewerPose(l||a),g=K,d!==null){const fe=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ve=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let C=0;C<fe.length;C++){const Oe=fe[C];let G=null;if(p!==null)G=p.getViewport(Oe);else{const oe=u.getViewSubImage(f,Oe);G=oe.viewport,C===0&&(e.setRenderTargetTextures(S,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(S))}let le=b[C];le===void 0&&(le=new Gt,le.layers.enable(C),le.viewport=new ft,b[C]=le),le.matrix.fromArray(Oe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Oe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(G.x,G.y,G.width,G.height),C===0&&(D.matrix.copy(le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(le)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const C=u.getDepthInformation(fe[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<fe.length;C++){const Oe=fe[C].camera;if(Oe){let G=h[Oe];G||(G=new bl,h[Oe]=G);const le=u.getCameraImage(Oe);G.sourceTexture=le}}}}for(let fe=0;fe<R.length;fe++){const ve=w[fe],Se=R[fe];ve!==null&&Se!==void 0&&Se.update(ve,K,l||a)}_e&&_e(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Z=new Cl;Z.setAnimationLoop(Fe),this.setAnimationLoop=function(H){_e=H},this.dispose=function(){}}}const Hn=new pn,Lm=new pt;function wm(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Sl(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,A,y,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),d(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,A,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===bt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===bt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const A=e.get(h),y=A.envMap,S=A.envMapRotation;y&&(m.envMap.value=y,Hn.copy(S),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(Hn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,A,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*A,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,A){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const A=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Rm(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){const S=y.program;i.uniformBlockBinding(A,S)}function l(A,y){let S=r[A.id];S===void 0&&(g(A),S=d(A),r[A.id]=S,A.addEventListener("dispose",m));const R=y.program;i.updateUBOMapping(A,R);const w=e.render.frame;s[A.id]!==w&&(f(A),s[A.id]=w)}function d(A){const y=u();A.__bindingPointIndex=y;const S=n.createBuffer(),R=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,S),S}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const y=r[A.id],S=A.uniforms,R=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,P=S.length;w<P;w++){const L=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,_=L.length;M<_;M++){const b=L[M];if(p(b,w,M,R)===!0){const D=b.__offset,F=Array.isArray(b.value)?b.value:[b.value];let I=0;for(let k=0;k<F.length;k++){const B=F[k],Q=v(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+I,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,y,S,R){const w=A.value,P=y+"_"+S;if(R[P]===void 0)return typeof w=="number"||typeof w=="boolean"?R[P]=w:R[P]=w.clone(),!0;{const L=R[P];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return R[P]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(A){const y=A.uniforms;let S=0;const R=16;for(let P=0,L=y.length;P<L;P++){const M=Array.isArray(y[P])?y[P]:[y[P]];for(let _=0,b=M.length;_<b;_++){const D=M[_],F=Array.isArray(D.value)?D.value:[D.value];for(let I=0,k=F.length;I<k;I++){const B=F[I],Q=v(B),z=S%R,ne=z%Q.boundary,ie=z+ne;S+=ne,ie!==0&&R-ie<Q.storage&&(S+=R-ie),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=Q.storage}}}const w=S%R;return w>0&&(S+=R-w),A.__size=S,A.__cache={},this}function v(A){const y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function m(A){const y=A.target;y.removeEventListener("dispose",m);const S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const A in r)n.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:c,update:l,dispose:h}}class Cm{constructor(e={}){const{canvas:t=Zc(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const A=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let R=!1;this._outputColorSpace=Bt;let w=0,P=0,L=null,M=-1,_=null;const b=new ft,D=new ft;let F=null;const I=new rt(0);let k=0,B=t.width,Q=t.height,z=1,ne=null,ie=null;const de=new ft(0,0,B,Q),ge=new ft(0,0,B,Q);let _e=!1;const Fe=new yl;let Z=!1,H=!1;const K=new pt,fe=new $,ve=new ft,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function ke(){return L===null?z:1}let C=i;function Oe(T,W){return t.getContext(T,W)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ca}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",pe,!1),C===null){const W="webgl2";if(C=Oe(W,T),C===null)throw Oe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let G,le,oe,Ce,ue,se,Be,O,E,x,N,j,q,Y,xe,ce,Ae,we,ae,ye,Ne,Re,te,Ee;function U(){G=new kd(C),G.init(),Re=new Em(C,G),le=new Ud(C,G,e,Re),oe=new vm(C,G),le.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Ce=new Gd(C),ue=new om,se=new Sm(C,G,oe,ue,le,Re,Ce),Be=new Nd(S),O=new zd(S),E=new Yu(C),te=new Pd(C,E),x=new Hd(C,E,Ce,te),N=new Xd(C,x,E,Ce),ae=new Wd(C,le,se),ce=new Id(ue),j=new am(S,Be,O,G,le,te,ce),q=new wm(S,ue),Y=new cm,xe=new mm(G),we=new Cd(S,Be,O,oe,N,p,c),Ae=new Mm(S,N,le),Ee=new Rm(C,Ce,le,oe),ye=new Dd(C,G,Ce),Ne=new Vd(C,G,Ce),Ce.programs=j.programs,S.capabilities=le,S.extensions=G,S.properties=ue,S.renderLists=Y,S.shadowMap=Ae,S.state=oe,S.info=Ce}U();const he=new Am(S,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const T=G.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=G.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(B,Q,!1))},this.getSize=function(T){return T.set(B,Q)},this.setSize=function(T,W,J=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,Q=W,t.width=Math.floor(T*z),t.height=Math.floor(W*z),J===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(B*z,Q*z).floor()},this.setDrawingBufferSize=function(T,W,J){B=T,Q=W,z=J,t.width=Math.floor(T*J),t.height=Math.floor(W*J),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,W,J,ee){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,W,J,ee),oe.viewport(b.copy(de).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(ge)},this.setScissor=function(T,W,J,ee){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,W,J,ee),oe.scissor(D.copy(ge).multiplyScalar(z).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){oe.setScissorTest(_e=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,J=!0){let ee=0;if(T){let X=!1;if(L!==null){const Me=L.texture.format;X=Me===Fa||Me===Na||Me===Ia}if(X){const Me=L.texture.type,Le=Me===dn||Me===Kn||Me===ji||Me===qi||Me===Da||Me===Ua,Ue=we.getClearColor(),De=we.getClearAlpha(),Ve=Ue.r,Ge=Ue.g,ze=Ue.b;Le?(g[0]=Ve,g[1]=Ge,g[2]=ze,g[3]=De,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Ve,v[1]=Ge,v[2]=ze,v[3]=De,C.clearBufferiv(C.COLOR,0,v))}else ee|=C.COLOR_BUFFER_BIT}W&&(ee|=C.DEPTH_BUFFER_BIT),J&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),we.dispose(),Y.dispose(),xe.dispose(),ue.dispose(),Be.dispose(),O.dispose(),N.dispose(),te.dispose(),Ee.dispose(),j.dispose(),he.dispose(),he.removeEventListener("sessionstart",qt),he.removeEventListener("sessionend",Va),In.stop()};function me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=Ce.autoReset,W=Ae.enabled,J=Ae.autoUpdate,ee=Ae.needsUpdate,X=Ae.type;U(),Ce.autoReset=T,Ae.enabled=W,Ae.autoUpdate=J,Ae.needsUpdate=ee,Ae.type=X}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){const W=T.target;W.removeEventListener("dispose",re),Pe(W)}function Pe(T){We(T),ue.remove(T)}function We(T){const W=ue.get(T).programs;W!==void 0&&(W.forEach(function(J){j.releaseProgram(J)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,J,ee,X,Me){W===null&&(W=Se);const Le=X.isMesh&&X.matrixWorld.determinant()<0,Ue=Yl(T,W,J,ee,X);oe.setMaterial(ee,Le);let De=J.index,Ve=1;if(ee.wireframe===!0){if(De=x.getWireframeAttribute(J),De===void 0)return;Ve=2}const Ge=J.drawRange,ze=J.attributes.position;let Ye=Ge.start*Ve,nt=(Ge.start+Ge.count)*Ve;Me!==null&&(Ye=Math.max(Ye,Me.start*Ve),nt=Math.min(nt,(Me.start+Me.count)*Ve)),De!==null?(Ye=Math.max(Ye,0),nt=Math.min(nt,De.count)):ze!=null&&(Ye=Math.max(Ye,0),nt=Math.min(nt,ze.count));const ut=nt-Ye;if(ut<0||ut===1/0)return;te.setup(X,ee,Ue,J,De);let at,st=ye;if(De!==null&&(at=E.get(De),st=Ne,st.setIndex(at)),X.isMesh)ee.wireframe===!0?(oe.setLineWidth(ee.wireframeLinewidth*ke()),st.setMode(C.LINES)):st.setMode(C.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),oe.setLineWidth(He*ke()),X.isLineSegments?st.setMode(C.LINES):X.isLineLoop?st.setMode(C.LINE_LOOP):st.setMode(C.LINE_STRIP)}else X.isPoints?st.setMode(C.POINTS):X.isSprite&&st.setMode(C.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))st.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const He=X._multiDrawStarts,ot=X._multiDrawCounts,$e=X._multiDrawCount,Lt=De?E.get(De).bytesPerElement:1,ei=ue.get(ee).currentProgram.getUniforms();for(let wt=0;wt<$e;wt++)ei.setValue(C,"_gl_DrawID",wt),st.render(He[wt]/Lt,ot[wt])}else if(X.isInstancedMesh)st.renderInstances(Ye,ut,X.count);else if(J.isInstancedBufferGeometry){const He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ot=Math.min(J.instanceCount,He);st.renderInstances(Ye,ut,ot)}else st.render(Ye,ut)};function tt(T,W,J){T.transparent===!0&&T.side===$t&&T.forceSinglePass===!1?(T.side=bt,T.needsUpdate=!0,sr(T,W,J),T.side=Dn,T.needsUpdate=!0,sr(T,W,J),T.side=$t):sr(T,W,J)}this.compile=function(T,W,J=null){J===null&&(J=T),h=xe.get(J),h.init(W),y.push(h),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const ee=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Me=X.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){const Ue=Me[Le];tt(Ue,J,X),ee.add(Ue)}else tt(Me,J,X),ee.add(Me)}),h=y.pop(),ee},this.compileAsync=function(T,W,J=null){const ee=this.compile(T,W,J);return new Promise(X=>{function Me(){if(ee.forEach(function(Le){ue.get(Le).currentProgram.isReady()&&ee.delete(Le)}),ee.size===0){X(T);return}setTimeout(Me,10)}G.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ze=null;function rn(T){Ze&&Ze(T)}function qt(){In.stop()}function Va(){In.start()}const In=new Cl;In.setAnimationLoop(rn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(T){Ze=T,he.setAnimationLoop(T),T===null?In.stop():In.start()},he.addEventListener("sessionstart",qt),he.addEventListener("sessionend",Va),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,W,L),h=xe.get(T,y.length),h.init(W),y.push(h),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Fe.setFromProjectionMatrix(K,en,W.reversedDepth),H=this.localClippingEnabled,Z=ce.init(this.clippingPlanes,H),m=Y.get(T,A.length),m.init(),A.push(m),he.enabled===!0&&he.isPresenting===!0){const Me=S.xr.getDepthSensingMesh();Me!==null&&$r(Me,W,-1/0,S.sortObjects)}$r(T,W,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ne,ie),Ie=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ie&&we.addToRenderList(m,T),this.info.render.frame++,Z===!0&&ce.beginShadows();const J=h.state.shadowsArray;Ae.render(J,T,W),Z===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,X=m.transmissive;if(h.setupLights(),W.isArrayCamera){const Me=W.cameras;if(X.length>0)for(let Le=0,Ue=Me.length;Le<Ue;Le++){const De=Me[Le];Wa(ee,X,T,De)}Ie&&we.render(T);for(let Le=0,Ue=Me.length;Le<Ue;Le++){const De=Me[Le];Ga(m,T,De,De.viewport)}}else X.length>0&&Wa(ee,X,T,W),Ie&&we.render(T),Ga(m,T,W);L!==null&&P===0&&(se.updateMultisampleRenderTarget(L),se.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(S,T,W),te.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(h=y[y.length-1],Z===!0&&ce.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function $r(T,W,J,ee){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Fe.intersectsSprite(T)){ee&&ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);const Le=N.update(T),Ue=T.material;Ue.visible&&m.push(T,Le,Ue,J,ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Fe.intersectsObject(T))){const Le=N.update(T),Ue=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ve.copy(T.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ve.copy(Le.boundingSphere.center)),ve.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(Ue)){const De=Le.groups;for(let Ve=0,Ge=De.length;Ve<Ge;Ve++){const ze=De[Ve],Ye=Ue[ze.materialIndex];Ye&&Ye.visible&&m.push(T,Le,Ye,J,ve.z,ze)}}else Ue.visible&&m.push(T,Le,Ue,J,ve.z,null)}}const Me=T.children;for(let Le=0,Ue=Me.length;Le<Ue;Le++)$r(Me[Le],W,J,ee)}function Ga(T,W,J,ee){const X=T.opaque,Me=T.transmissive,Le=T.transparent;h.setupLightsView(J),Z===!0&&ce.setGlobalState(S.clippingPlanes,J),ee&&oe.viewport(b.copy(ee)),X.length>0&&rr(X,W,J),Me.length>0&&rr(Me,W,J),Le.length>0&&rr(Le,W,J),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wa(T,W,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ee.id]===void 0&&(h.state.transmissionRenderTarget[ee.id]=new $n(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?er:dn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const Me=h.state.transmissionRenderTarget[ee.id],Le=ee.viewport||b;Me.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);const Ue=S.getRenderTarget(),De=S.getActiveCubeFace(),Ve=S.getActiveMipmapLevel();S.setRenderTarget(Me),S.getClearColor(I),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),Ie&&we.render(J);const Ge=S.toneMapping;S.toneMapping=Cn;const ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),h.setupLightsView(ee),Z===!0&&ce.setGlobalState(S.clippingPlanes,ee),rr(T,J,ee),se.updateMultisampleRenderTarget(Me),se.updateRenderTargetMipmap(Me),G.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let nt=0,ut=W.length;nt<ut;nt++){const at=W[nt],st=at.object,He=at.geometry,ot=at.material,$e=at.group;if(ot.side===$t&&st.layers.test(ee.layers)){const Lt=ot.side;ot.side=bt,ot.needsUpdate=!0,Xa(st,J,ee,He,ot,$e),ot.side=Lt,ot.needsUpdate=!0,Ye=!0}}Ye===!0&&(se.updateMultisampleRenderTarget(Me),se.updateRenderTargetMipmap(Me))}S.setRenderTarget(Ue,De,Ve),S.setClearColor(I,k),ze!==void 0&&(ee.viewport=ze),S.toneMapping=Ge}function rr(T,W,J){const ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Me=T.length;X<Me;X++){const Le=T[X],Ue=Le.object,De=Le.geometry,Ve=Le.group;let Ge=Le.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Ue.layers.test(J.layers)&&Xa(Ue,W,J,De,Ge,Ve)}}function Xa(T,W,J,ee,X,Me){T.onBeforeRender(S,W,J,ee,X,Me),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(S,W,J,ee,T,Me),X.transparent===!0&&X.side===$t&&X.forceSinglePass===!1?(X.side=bt,X.needsUpdate=!0,S.renderBufferDirect(J,W,ee,X,T,Me),X.side=Dn,X.needsUpdate=!0,S.renderBufferDirect(J,W,ee,X,T,Me),X.side=$t):S.renderBufferDirect(J,W,ee,X,T,Me),T.onAfterRender(S,W,J,ee,X,Me)}function sr(T,W,J){W.isScene!==!0&&(W=Se);const ee=ue.get(T),X=h.state.lights,Me=h.state.shadowsArray,Le=X.state.version,Ue=j.getParameters(T,X.state,Me,W,J),De=j.getProgramCacheKey(Ue);let Ve=ee.programs;ee.environment=T.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(T.isMeshStandardMaterial?O:Be).get(T.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",re),Ve=new Map,ee.programs=Ve);let Ge=Ve.get(De);if(Ge!==void 0){if(ee.currentProgram===Ge&&ee.lightsStateVersion===Le)return qa(T,Ue),Ge}else Ue.uniforms=j.getUniforms(T),T.onBeforeCompile(Ue,S),Ge=j.acquireProgram(Ue,De),Ve.set(De,Ge),ee.uniforms=Ue.uniforms;const ze=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ce.uniform),qa(T,Ue),ee.needsLights=Kl(T),ee.lightsStateVersion=Le,ee.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Ge,ee.uniformsList=null,Ge}function ja(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function qa(T,W){const J=ue.get(T);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Yl(T,W,J,ee,X){W.isScene!==!0&&(W=Se),se.resetTextureUnits();const Me=W.fog,Le=ee.isMeshStandardMaterial?W.environment:null,Ue=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Li,De=(ee.isMeshStandardMaterial?O:Be).get(ee.envMap||Le),Ve=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ge=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!J.morphAttributes.position,Ye=!!J.morphAttributes.normal,nt=!!J.morphAttributes.color;let ut=Cn;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ut=S.toneMapping);const at=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,st=at!==void 0?at.length:0,He=ue.get(ee),ot=h.state.lights;if(Z===!0&&(H===!0||T!==_)){const vt=T===_&&ee.id===M;ce.setState(ee,T,vt)}let $e=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==ot.state.version||He.outputColorSpace!==Ue||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==De||ee.fog===!0&&He.fog!==Me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ce.numPlanes||He.numIntersection!==ce.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==Ge||He.morphTargets!==ze||He.morphNormals!==Ye||He.morphColors!==nt||He.toneMapping!==ut||He.morphTargetsCount!==st)&&($e=!0):($e=!0,He.__version=ee.version);let Lt=He.currentProgram;$e===!0&&(Lt=sr(ee,W,X));let ei=!1,wt=!1,Di=!1;const lt=Lt.getUniforms(),It=He.uniforms;if(oe.useProgram(Lt.program)&&(ei=!0,wt=!0,Di=!0),ee.id!==M&&(M=ee.id,wt=!0),ei||_!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(C,"projectionMatrix",T.projectionMatrix),lt.setValue(C,"viewMatrix",T.matrixWorldInverse);const Et=lt.map.cameraPosition;Et!==void 0&&Et.setValue(C,fe.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&lt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&lt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,wt=!0,Di=!0)}if(X.isSkinnedMesh){lt.setOptional(C,X,"bindMatrix"),lt.setOptional(C,X,"bindMatrixInverse");const vt=X.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),lt.setValue(C,"boneTexture",vt.boneTexture,se))}X.isBatchedMesh&&(lt.setOptional(C,X,"batchingTexture"),lt.setValue(C,"batchingTexture",X._matricesTexture,se),lt.setOptional(C,X,"batchingIdTexture"),lt.setValue(C,"batchingIdTexture",X._indirectTexture,se),lt.setOptional(C,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(C,"batchingColorTexture",X._colorsTexture,se));const Nt=J.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&ae.update(X,J,Lt),(wt||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,lt.setValue(C,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(It.envMap.value=De,It.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(It.envMapIntensity.value=W.environmentIntensity),wt&&(lt.setValue(C,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&Zl(It,Di),Me&&ee.fog===!0&&q.refreshFogUniforms(It,Me),q.refreshMaterialUniforms(It,ee,z,Q,h.state.transmissionRenderTarget[T.id]),Hr.upload(C,ja(He),It,se)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Hr.upload(C,ja(He),It,se),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&lt.setValue(C,"center",X.center),lt.setValue(C,"modelViewMatrix",X.modelViewMatrix),lt.setValue(C,"normalMatrix",X.normalMatrix),lt.setValue(C,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const vt=ee.uniformsGroups;for(let Et=0,Jr=vt.length;Et<Jr;Et++){const Nn=vt[Et];Ee.update(Nn,Lt),Ee.bind(Nn,Lt)}}return Lt}function Zl(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Kl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,W,J){const ee=ue.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=W,ue.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const J=ue.get(T);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const $l=C.createFramebuffer();this.setRenderTarget=function(T,W=0,J=0){L=T,w=W,P=J;let ee=!0,X=null,Me=!1,Le=!1;if(T){const De=ue.get(T);if(De.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(De.__webglFramebuffer===void 0)se.setupRenderTarget(T);else if(De.__hasExternalTextures)se.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(De.__boundDepthTexture!==ze){if(ze!==null&&ue.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);const Ge=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[W])?X=Ge[W][J]:X=Ge[W],Me=!0):T.samples>0&&se.useMultisampledRTT(T)===!1?X=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[J]:X=Ge,b.copy(T.viewport),D.copy(T.scissor),F=T.scissorTest}else b.copy(de).multiplyScalar(z).floor(),D.copy(ge).multiplyScalar(z).floor(),F=_e;if(J!==0&&(X=$l),oe.bindFramebuffer(C.FRAMEBUFFER,X)&&ee&&oe.drawBuffers(T,X),oe.viewport(b),oe.scissor(D),oe.setScissorTest(F),Me){const De=ue.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,De.__webglTexture,J)}else if(Le){const De=W;for(let Ve=0;Ve<T.textures.length;Ve++){const Ge=ue.get(T.textures[Ve]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,J,De)}}else if(T!==null&&J!==0){const De=ue.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(T,W,J,ee,X,Me,Le,Ue=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){oe.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ve=T.textures[Ue],Ge=Ve.format,ze=Ve.type;if(!le.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-ee&&J>=0&&J<=T.height-X&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ue),C.readPixels(W,J,ee,X,Re.convert(Ge),Re.convert(ze),Me))}finally{const Ve=L!==null?ue.get(L).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,W,J,ee,X,Me,Le,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De)if(W>=0&&W<=T.width-ee&&J>=0&&J<=T.height-X){oe.bindFramebuffer(C.FRAMEBUFFER,De);const Ve=T.textures[Ue],Ge=Ve.format,ze=Ve.type;if(!le.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.bufferData(C.PIXEL_PACK_BUFFER,Me.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ue),C.readPixels(W,J,ee,X,Re.convert(Ge),Re.convert(ze),0);const nt=L!==null?ue.get(L).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,nt);const ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kc(C,ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Me),C.deleteBuffer(Ye),C.deleteSync(ut),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,J=0){const ee=Math.pow(2,-J),X=Math.floor(T.image.width*ee),Me=Math.floor(T.image.height*ee),Le=W!==null?W.x:0,Ue=W!==null?W.y:0;se.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,Le,Ue,X,Me),oe.unbindTexture()};const Jl=C.createFramebuffer(),Ql=C.createFramebuffer();this.copyTextureToTexture=function(T,W,J=null,ee=null,X=0,Me=null){Me===null&&(X!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=X,X=0):Me=0);let Le,Ue,De,Ve,Ge,ze,Ye,nt,ut;const at=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(J!==null)Le=J.max.x-J.min.x,Ue=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,Ge=J.min.y,ze=J.isBox3?J.min.z:0;else{const Nt=Math.pow(2,-X);Le=Math.floor(at.width*Nt),Ue=Math.floor(at.height*Nt),T.isDataArrayTexture?De=at.depth:T.isData3DTexture?De=Math.floor(at.depth*Nt):De=1,Ve=0,Ge=0,ze=0}ee!==null?(Ye=ee.x,nt=ee.y,ut=ee.z):(Ye=0,nt=0,ut=0);const st=Re.convert(W.format),He=Re.convert(W.type);let ot;W.isData3DTexture?(se.setTexture3D(W,0),ot=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(se.setTexture2DArray(W,0),ot=C.TEXTURE_2D_ARRAY):(se.setTexture2D(W,0),ot=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);const $e=C.getParameter(C.UNPACK_ROW_LENGTH),Lt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ei=C.getParameter(C.UNPACK_SKIP_PIXELS),wt=C.getParameter(C.UNPACK_SKIP_ROWS),Di=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,at.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,at.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ve),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const lt=T.isDataArrayTexture||T.isData3DTexture,It=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const Nt=ue.get(T),vt=ue.get(W),Et=ue.get(Nt.__renderTarget),Jr=ue.get(vt.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Et.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let Nn=0;Nn<De;Nn++)lt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,X,ze+Nn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ue.get(W).__webglTexture,Me,ut+Nn)),C.blitFramebuffer(Ve,Ge,Le,Ue,Ye,nt,Le,Ue,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||ue.has(T)){const Nt=ue.get(T),vt=ue.get(W);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Jl),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ql);for(let Et=0;Et<De;Et++)lt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nt.__webglTexture,X,ze+Et):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nt.__webglTexture,X),It?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.__webglTexture,Me,ut+Et):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,Me),X!==0?C.blitFramebuffer(Ve,Ge,Le,Ue,Ye,nt,Le,Ue,C.COLOR_BUFFER_BIT,C.NEAREST):It?C.copyTexSubImage3D(ot,Me,Ye,nt,ut+Et,Ve,Ge,Le,Ue):C.copyTexSubImage2D(ot,Me,Ye,nt,Ve,Ge,Le,Ue);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else It?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(ot,Me,Ye,nt,ut,Le,Ue,De,st,He,at.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(ot,Me,Ye,nt,ut,Le,Ue,De,st,at.data):C.texSubImage3D(ot,Me,Ye,nt,ut,Le,Ue,De,st,He,at):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Me,Ye,nt,Le,Ue,st,He,at.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Me,Ye,nt,at.width,at.height,st,at.data):C.texSubImage2D(C.TEXTURE_2D,Me,Ye,nt,Le,Ue,st,He,at);C.pixelStorei(C.UNPACK_ROW_LENGTH,$e),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ei),C.pixelStorei(C.UNPACK_SKIP_ROWS,wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Di),Me===0&&W.generateMipmaps&&C.generateMipmap(ot),oe.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?se.setTextureCube(T,0):T.isData3DTexture?se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?se.setTexture2DArray(T,0):se.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){w=0,P=0,L=null,oe.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Pr=Math.PI/180,En=(n,e,t)=>Math.min(t,Math.max(e,n));function qo(n,e,t){const i=new Cm({canvas:e,context:n,alpha:!0,antialias:!0});i.setClearColor(0,0);const r=new za,s=new Su,a=new mn({side:$t,vertexShader:"attribute vec3 tint; varying vec3 vTint; void main(){vTint=tint; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec3 vTint; void main(){gl_FragColor=vec4(vTint,1.0);}"}),o=t.map(d=>{const u=new Un;u.setAttribute("position",new Ut(d.mesh.position,3)),u.setAttribute("tint",new Ut(d.mesh.rgb,3,!0)),u.setIndex(new Ut(d.mesh.indices,1));const f=new tn(u,a);return f.frustumCulled=!1,s.add(f),f});let c=0,l=0;return{draw(d,u,f){(u!==c||f!==l)&&(i.setSize(u,f,!1),c=u,l=f),r.projectionMatrix.fromArray(d),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.forEach((p,g)=>{const v=t[g];p.visible=v.visible,v.drawCount!==void 0&&p.geometry.setDrawRange(0,v.drawCount),p.position.set(...v.offset),p.scale.set(...v.scale),p.rotation.y=v.yaw}),i.render(s,r)},dispose(){for(const d of o)d.geometry.dispose();a.dispose(),i.dispose()}}}function Pm(n){const e=n.filter(c=>c.visible),t=e.reduce((c,l)=>c+l.mesh.position.length,0),i=new Float32Array(t),r=new Uint8Array(t),s=new Uint32Array(e.reduce((c,l)=>c+(l.drawCount??l.mesh.indices.length),0));let a=0,o=0;for(const c of e){const l=Math.cos(c.yaw),d=Math.sin(c.yaw),u=c.mesh.position;r.set(c.mesh.rgb,a);for(let p=0;p<u.length;p+=3){const g=u[p]*c.scale[0],v=u[p+2]*c.scale[2];i[a+p]=l*g+d*v+c.offset[0],i[a+p+1]=u[p+1]*c.scale[1]+c.offset[1],i[a+p+2]=-d*g+l*v+c.offset[2]}const f=c.drawCount??c.mesh.indices.length;for(let p=0;p<f;p++)s[o++]=c.mesh.indices[p]+a/3;a+=u.length}return{position:i,rgb:r,indices:s}}function Yo(n,e){const{position:t,rgb:i,indices:r}=e,s=new Float32Array(t.length);let a,o=new Float32Array(0);return{draw(c,l,d){(!a||a.width!==l||a.height!==d)&&(a=n.createImageData(l,d),o=new Float32Array(l*d));const u=a.data;u.fill(0),o.fill(1/0);for(let f=0;f<t.length;f+=3){const p=t[f],g=t[f+1],v=t[f+2];s[f]=(1+c[0]*p+c[4]*g+c[8]*v+c[12])*l/2-.5,s[f+1]=(1-c[1]*p-c[5]*g-c[9]*v-c[13])*d/2-.5,s[f+2]=c[2]*p+c[6]*g+c[10]*v+c[14]}for(let f=0;f<r.length;f+=3){const p=3*r[f],g=3*r[f+1],v=3*r[f+2],m=s[p],h=s[p+1],A=s[p+2],y=s[g],S=s[g+1],R=s[v],w=s[v+1],P=y-m,L=S-h,M=R-m,_=w-h,b=P*_-M*L;if(Math.abs(b)<1e-7)continue;const D=Math.max(0,Math.ceil(Math.min(m,y,R))),F=Math.min(l-1,Math.floor(Math.max(m,y,R))),I=Math.max(0,Math.ceil(Math.min(h,S,w))),k=Math.min(d-1,Math.floor(Math.max(h,S,w))),B=_/b,Q=-L/b,z=s[g+2]-A,ne=s[v+2]-A,ie=i[p]===i[g]&&i[p]===i[v]&&i[p+1]===i[g+1]&&i[p+1]===i[v+1]&&i[p+2]===i[g+2]&&i[p+2]===i[v+2];for(let de=I;de<=k;++de){let ge=((D-m)*_-(de-h)*M)/b,_e=((de-h)*P-(D-m)*L)/b,Fe=de*l+D;for(let Z=D;Z<=F;++Z,++Fe,ge+=B,_e+=Q){if(ge<-1e-7||_e<-1e-7||ge+_e>1.0000001)continue;const H=A+ge*z+_e*ne;if(H>o[Fe])continue;o[Fe]=H;const K=4*Fe;if(ie)u[K]=i[p],u[K+1]=i[p+1],u[K+2]=i[p+2];else for(let fe=0;fe<3;fe++)u[K+fe]=(1-ge-_e)*i[p+fe]+ge*i[g+fe]+_e*i[v+fe];u[K+3]=255}}}n.putImageData(a,0,0)},dispose(){a=void 0,o=new Float32Array(0)}}}function Dm(n,e,t=()=>({top:0,bottom:0,side:0})){const i=n.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,preserveDrawingBuffer:!0}),r=i?null:n.getContext("2d");if(!i&&!r)throw Error("No drawing context available.");let s,a,o,c,l=0;const d={yaw:21,tilt:53,zoom:1,dx:0,dy:0,auto:1,cx:0,cy:0,cz:0},u={...d},f=Object.keys(d),p=new Map,g=new AbortController,v=n.style.touchAction;n.style.touchAction="none";let m=0,h=0,A=0,y=0,S=!1,R=!1,w=1,P=1,L=0,M;function _(Z,H,K){const fe=Math.cos(H*Pr),ve=Math.sin(H*Pr),Se=Math.cos(K*Pr),Ie=Math.sin(K*Pr);let ke=1/0,C=-1/0,Oe=1/0,G=-1/0,le=1/0,oe=-1/0;for(let ue=0;ue<Z.length;ue+=3){const se=Z[ue]*ve+Z[ue+2]*fe,Be=Z[ue]*fe-Z[ue+2]*ve,O=Z[ue+1]*Se-se*Ie,E=se*Se+Z[ue+1]*Ie;ke=Math.min(ke,Be),C=Math.max(C,Be),Oe=Math.min(Oe,O),G=Math.max(G,O),le=Math.min(le,E),oe=Math.max(oe,E)}const Ce=.924*Math.min(w/(C-ke||1),P/(G-Oe||1));return{c:fe,s:ve,ct:Se,st:Ie,x0:ke,x1:C,y0:Oe,y1:G,z0:le,z1:oe,scale:Ce}}let b;function D(Z,H){return(!b||b.mesh!==a||b.yaw!==Z||b.tilt!==H)&&(b={yaw:Z,tilt:H,mesh:a,data:_(a.fitPosition??a.position,Z,H)}),b.data}function F(Z){const H=m,K=h;if(!a||R||S||!H||!K||(!i&&o&&(s==null||s.dispose(),s=Yo(r,Pm(o))),!s))return;const{yaw:fe,tilt:ve,zoom:Se,dx:Ie,dy:ke,auto:C,cx:Oe,cy:G,cz:le}=d,{c:oe,s:Ce,ct:ue,st:se,x0:Be,x1:O,y0:E,y1:x,z0:N,z1:j,scale:q}=D(fe,ve),Y=2*q*Se/H,xe=2*q*Se/K,ce=-1.95/Math.max(1,j-N),Ae=C*(Be+O)/2+Oe*oe-le*Ce,we=C*(E+x)/2+G*ue-(Oe*Ce+le*oe)*se,ae=new Float32Array([Y*oe,-xe*Ce*se,ce*Ce*ue,0,0,xe*ue,ce*se,0,-Y*Ce,-xe*oe*se,ce*oe*ue,0,-2*q*Ae/H+2*Ie,-2*q*we/K-2*ke-2*L/K,-ce*(N+j)/2,1]),ye=Math.min(i?En(window.devicePixelRatio||1,1.25,2.5):Z?1:2,Math.sqrt((i?7e6:Z?75e4:35e5)/(H*K)),4096/Math.max(H,K)),Ne=Math.max(1,Math.round(ye*H)),Re=Math.max(1,Math.round(ye*K));n.width!==Ne&&(n.width=Ne),n.height!==Re&&(n.height=Re),s.draw(ae,Ne,Re),e({yaw:fe,tilt:ve,zoom:Se,atHeight:(te,Ee,U)=>{const he=(2*te/H-1-ae[12])/Y,me=(U*ue-(1-2*Ee/K-ae[13])/xe)/se;return[he*oe+me*Ce,-he*Ce+me*oe]},project:(te,Ee,U)=>({x:H*(1+ae[0]*te+ae[4]*Ee+ae[8]*U+ae[12])/2,y:K*(1-ae[1]*te-ae[5]*Ee-ae[9]*U-ae[13])/2})})}function I(){m=n.clientWidth,h=n.clientHeight;const Z=t(m,h);w=Math.max(m*.55,m-2*Z.side),P=Math.max(h*.5,h-Z.top-Z.bottom),L=(Z.top-Z.bottom)/2,b=void 0,M!=null&&M.fit&&a&&ie(M),F(!1)}function k(Z){if(!S){if(Z.position.length<3||Z.position.length%3||Z.rgb.length!==Z.position.length||Z.indices.length%3)throw Error("Expected XYZ and RGB triples with triangle indices.");a=Z,o=void 0,c=void 0,!R&&(s==null||s.dispose(),s=void 0,s=i?qo(i,n,[{mesh:Z,visible:!0,offset:[0,0,0],scale:[1,1,1],yaw:0}]):Yo(r,Z),I())}}function B(Z,H){S||!Z.length||(o=Z,c=H,a=Z[0].mesh,s==null||s.dispose(),s=i?qo(i,n,Z):void 0,H(0),I(),z())}function Q(Z){if(A=0,S)return;if(document.hidden){y=0;return}const H=y?Math.max(1,Z-y):16;y=Z;const K=p.size?1:1-Math.exp(-Math.min(H,80)/104);let fe=!1;for(const Se of f){const Ie=u[Se]-d[Se];Math.abs(Ie)<5e-5||K===1?d[Se]=u[Se]:(d[Se]+=Ie*K,fe=!0)}const ve=(c==null?void 0:c(Math.min(H,100)/1e3))??!1;(i||!ve||Z-l>60)&&(F(fe||p.size>0||ve),l=Z),fe||ve?z():y=0}function z(){!A&&!S&&(A=requestAnimationFrame(Q))}function ne(){u.tilt=En(u.tilt,10,90);const Z=.15+Math.max(0,(u.zoom-1)*.48);u.dx=En(u.dx,-Z,Z),u.dy=En(u.dy,-Z,Z),z()}function ie(Z){var Se;M=Z;let H=En(Z.zoom,.55,24),[K,fe,ve]=Z.center||[0,0,0];if(a&&((Se=Z.fit)!=null&&Se.length)){const{c:Ie,s:ke,st:C,x0:Oe,x1:G,y0:le,y1:oe,scale:Ce}=_(Z.fit,Z.yaw,Z.tilt);H=En(Ce/D(Z.yaw,Z.tilt).scale*Z.zoom,1.13,24);const ue=(Oe+G)/2,se=-(le+oe)/(2*C);K=ue*Ie+se*ke,fe=0,ve=-ue*ke+se*Ie}u.yaw=Z.yaw,d.yaw-=Math.round((d.yaw-u.yaw)/360)*360,u.tilt=Z.tilt,u.dx=u.dy=0,u.auto=Z.center||Z.fit?0:H,u.cx=K*H,u.cy=fe*H,u.cz=ve*H,u.zoom=H,ne()}function de(Z,H=0,K=0){if(!Number.isFinite(Z)||Z<=0)return;M=void 0;const fe=En(u.zoom*Z,.55,24),ve=fe/u.zoom;u.dx=H+(u.dx-H)*ve,u.dy=K+(u.dy-K)*ve,u.auto*=ve,u.cx*=ve,u.cy*=ve,u.cz*=ve,u.zoom=fe,ne()}const ge={signal:g.signal,passive:!1};n.addEventListener("wheel",Z=>{Z.preventDefault();const H=n.getBoundingClientRect();!H.width||!H.height||de(Math.exp(-En(Z.deltaY*(Z.deltaMode===1?16:Z.deltaMode===2?h:1),-160,160)*.0019),(Z.clientX-H.left)/H.width-.5,(Z.clientY-H.top)/H.height-.5)},ge),n.addEventListener("pointerdown",Z=>{Z.button!==0&&Z.button!==1||(n.setPointerCapture(Z.pointerId),p.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}))},ge),n.addEventListener("pointermove",Z=>{const H=p.get(Z.pointerId),K=m,fe=h;if(!H||!K||!fe)return;const ve=Z.clientX-H.x,Se=Z.clientY-H.y;if((ve||Se)&&(M=void 0),p.size===2){const Ie=Array.from(p.values()).find(G=>G!==H),ke=Math.hypot(Ie.x-H.x,Ie.y-H.y),C=Math.hypot(Ie.x-Z.clientX,Ie.y-Z.clientY),Oe=n.getBoundingClientRect();ke>1&&C>1&&Oe.width&&Oe.height&&de(C/ke,((H.x+Ie.x)/2-Oe.left)/Oe.width-.5,((H.y+Ie.y)/2-Oe.top)/Oe.height-.5),u.dx+=ve/(2*K),u.dy+=Se/(2*fe)}else Z.shiftKey||Z.buttons&4?(u.dx+=ve/K,u.dy+=Se/fe):p.size===1&&(u.yaw-=ve*360/Math.max(450,K),u.tilt+=Se*180/Math.max(550,fe));H.x=Z.clientX,H.y=Z.clientY,ne()},ge);function _e(Z){p.delete(Z.pointerId)&&z()}n.addEventListener("pointerup",_e,ge),n.addEventListener("pointercancel",_e,ge),n.addEventListener("lostpointercapture",_e,ge),n.addEventListener("keydown",Z=>{if(!(Z.altKey||Z.metaKey||Z.ctrlKey)){switch(Z.key.startsWith("Arrow")&&(M=void 0),Z.key){case"ArrowLeft":u.yaw-=10;break;case"ArrowRight":u.yaw+=10;break;case"ArrowUp":u.tilt+=6;break;case"ArrowDown":u.tilt-=6;break;case"+":case"=":de(1.2);break;case"-":case"_":de(1/1.2);break;default:return}Z.preventDefault(),ne()}},ge),i&&(n.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),R=!0,s=void 0},ge),n.addEventListener("webglcontextrestored",()=>{R=!1,o&&c?B(o,c):a&&k(a)},ge)),document.addEventListener("visibilitychange",()=>{document.hidden?y=0:o&&c&&(y=0,z())},{signal:g.signal});const Fe=new ResizeObserver(I);return Fe.observe(n),{setMesh:k,setParts:B,invalidate:z,focus:ie,zoomBy:de,resize:I,destroy(){S||(S=!0,g.abort(),Fe.disconnect(),cancelAnimationFrame(A),p.forEach((Z,H)=>{n.hasPointerCapture(H)&&n.releasePointerCapture(H)}),p.clear(),n.style.touchAction=v,s==null||s.dispose(),a=s=void 0)}}}function Um([n,e],t){let i=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const[a,o]=t[r],[c,l]=t[s];o>e!=l>e&&n<a+(c-a)*(e-o)/(l-o)&&(i=!i)}return i}const Im=[{yaw:28,tilt:35},{yaw:30,tilt:41},{yaw:22,tilt:36},{yaw:-24,tilt:39}];function Nm(n,e){return e==="Top view"?{yaw:0,tilt:90,zoom:1}:e==="Road view"?{yaw:[-9,-13,-8,11][n],tilt:14,zoom:1}:{...Im[n],zoom:1}}function Fm(n,e){const t=e.filter(g=>g.parcel).map(g=>({part:g,box:new Jn().setFromArray(g.mesh.position)})),i=new Jn,r=new ml,s=new $,a=new $,o=new $,c=new $,l=n.plots.slice().reverse(),d=new Map;function u(g,v,m){var P;const[h,A]=g.atHeight(v,m,0),[y,S]=g.atHeight(v,m,200);r.origin.set(y,200,S),r.direction.set(h-y,-200,A-S).normalize();let R=0,w=0;for(const{box:L,part:M}of t){if(!M.visible)continue;const _=M.scale[1];if(i.copy(L),i.max.y*=_,i.min.y*=_,i.max.y<=w||!r.intersectsBox(i))continue;const{position:b,indices:D}=M.mesh;for(let F=0;F<D.length;F+=3)s.fromArray(b,3*D[F]),s.y*=_,a.fromArray(b,3*D[F+1]),a.y*=_,o.fromArray(b,3*D[F+2]),o.y*=_,r.intersectTriangle(s,a,o,!1,c)&&c.y>w&&(w=c.y,R=M.parcel)}return R||((P=l.find(L=>Um([h,A],L.outline)))==null?void 0:P.id)||0}function f(g){if(!d.has(g)){const v=n.plots.find(h=>h.id===g),m=v.outline.flatMap(([h,A])=>[h,0,A,h,v.kind==="build"?13:0,A]);for(const{box:h,part:A}of t)if(A.parcel===g)for(const y of[h.min.x,h.max.x])for(const S of[h.min.z,h.max.z])m.push(y,h.max.y,S);d.set(g,new Float32Array(m))}return d.get(g)}function p(g,v,m,h){const A=Nm(g,v);return h&&(A.yaw=h.yaw,A.tilt=h.tilt),m&&(A.fit=f(m),A.zoom=.775),A}return{pick:u,view:p}}function Zo(n,e){return e.map(([t,i],r)=>{const s=n.project(t,.48,i);return(r?"L":"M")+s.x.toFixed(2)+" "+s.y.toFixed(2)}).join("")+"Z"}const dt=[248,249,241],yn=[233,234,223],Bi=[199,207,202],mi=[119,147,159],zi=[26,53,75],Cs=[29,78,112],Ko=[69,132,163],Dr=[52,68,78],Om=[203,206,196],$o=[[37,82,115],[42,99,135],[44,106,141],[48,116,150],[34,79,112]],ki=[[51,115,80],[78,148,82],[114,165,78],[72,143,99]],Tn=[-1,1],Ur=2*Math.PI,Ir=(n,e)=>n.map(t=>Math.min(255,Math.round(t*e)));function Bm(n,e,t,i,r,s){const a=i/144,o=r/90,c=[[42,112,143],[204,111,66],[189,145,74],[38,165,158]][s]||Cs;function l(L,M,_,b,D,F,I){n.box(e+a*L,t+o*M,a*_,o*b,D,F,I)}function d(L,M){n.face(L.map(([_,b,D])=>[e+a*_,b,t+o*D]),M)}function u(L,M,_,b,D,F){const I=L-_/2,k=L+_/2,B=M-b/2,Q=M+b/2;d([[I,D,B],[k,D,B],[k,D,Q],[I,D,Q]],F)}function f(L,M,_,b,D,F=12){return Array.from({length:F},(I,k)=>[L+b*Math.cos(k*Ur/F),_,M+D*Math.sin(k*Ur/F)])}function p(L,M,_,b,D,F,I=12){const k=f(L,M,_+D,b,b,I),B=f(L,M,_,b,b,I);for(let Q=0;Q<I;Q++){const z=(Q+1)%I;d([B[Q],B[z],k[z],k[Q]],Ir(F,.78+.16*Math.cos(Ur*(Q+.5)/I+1)))}d(k,F)}function g(L,M,_){l(L,M,_,3.4,.41,.7,Bi),l(L,M,_-.4,3.1,1.11,1.16,ki[0]);const b=Math.max(2,Math.round(_/3)),D=(_-2.8)/(b-1);for(let F=0;F<b;F++){const I=L-_/2+1.4+F*D,k=f(I,M,2.15,1.57,1.57,6),B=[I-.22,3.45+F%3*.28,M-.15];for(let Q=0;Q<6;Q++)d([k[Q],k[(Q+1)%6],B],Ir(ki[(F+1)%4],Q<3?.86:1.06))}}function v(L,M,_){u(L+.52,M+.6,3.56,6.92,.54,[53,63,66]),l(L,M,3.04,6.65,.59,1.28,_),l(L,M-.19,2.84,3.57,1.87,.94,zi),l(L,M-.29,2.78,2.7,2.81,.14,_);for(const b of Tn)l(L+b*1.52,M-1.83,.27,1.18,.51,.97,Dr),l(L+b*1.52,M+1.92,.27,1.18,.51,.97,Dr),u(L+b*.96,M+3.05,.72,.35,1.89,dt)}u(1,1.3,140,86,.082,[111,140,82]),l(0,0,137,84,.1,.24,Om),u(0,0,135,82,.355,[173,184,178]),u(0,-6,130,66,.367,[193,201,192]),u(0,31.9,134,18.2,.395,[85,100,106]),u(0,33,18,22,.415,yn),u(0,33,12,22,.44,[192,199,191]);for(const L of Tn){const M=[dt,[180,84,62],[39,86,131],[233,188,84],[149,172,179],yn];for(let _=0;_<=8;_++){const b=(15.3+_*5.78)*L;u(b,27.27,.25,7.83,.47,[220,225,211]),_<8&&(_+s+(L===1?1:0))%4!==0&&v(b+2.89*L,27.32,M[(_+s+(L===1?2:0))%6])}for(let _=0;_<6;_++)u((15.5+_*8.65)*L,36.4,4.13,.3,.47,yn);u(L*63.55,29.8,5.83,14,.43,Bi);for(let _=0;_<3;_++)g(L*63.55,25.7+_*4,5);g(L*39.3,20,40),g(L*39.3,-36.1,40)}function m(L,M,_,b,D){const F=L-_/2,I=L+_/2,k=M-b/2,B=M+b/2;for(const Q of[0,1,2]){const z=Math.min(68-I,D*(.21-.055*Q)),ne=Math.min(17.8-B,D*(.17-.04*Q)),ie=.45+.009*Q;d([[F,ie,k],[I,ie,k],[I+z,ie,k+ne],[I+z,ie,B+ne],[F+z,ie,B+ne],[F,ie,B]],[[164,174,166],[138,154,154],[122,138,143]][Q])}}function h(L,M,_,b,D,F="office",I=1){const B=I+D*6.2,Q=F==="atrium",z=F==="screen",ne=L-_/2,ie=L+_/2,de=M-b/2,ge=M+b/2;I<2&&m(L,M,_,b,B),l(L,M,_+.8,b+.8,I-.54,.57,mi),l(L,M,_,b,I,B-I,zi);for(const _e of Tn)for(const Fe of[!1,!0]){let Z=function(ke,C,Oe=0){return Fe?[ve+_e*Oe,C,ke]:[ke,C,ve+_e*Oe]},H=function(ke,C,Oe,G,le,oe=0){d([Z(ke,Oe,oe),Z(C,Oe,oe),Z(C,G,oe),Z(ke,G,oe)],le)};const K=Fe?b:_,fe=Fe?de:ne,ve=(Fe?L:M)+_e*((Fe?_:b)/2+.07),Se=Math.max(2,Math.round(K/(Q?4.2:6.1))),Ie=(K-1.5)/Se;for(let ke=0;ke<Se;ke++){const C=fe+.75+ke*Ie,Oe=C+Ie-.22,G=(ke+(_e===1?1:0)+(Fe?2:0))%$o.length,le=$o[G];H(C,Oe,I+.25,B-.1,Fe?Ir(le,.87):le);const oe=I+(B-I)*(.13+.41*ke/Se),Ce=oe+.41*(B-I)/Se;if(d([Z(C,oe,.023),Z(Oe,Ce,.023),Z(Oe,Ce+.22*(B-I),.023),Z(C,oe+.22*(B-I),.023)],Ir(le,1.23)),!Q&&(ke===0||ke%2===1||z)){const ue=z?.58:.78;Fe?l(ve,C,.74,ue,I,B-I,yn):l(C,ve,ue,.74,I,B-I,dt)}}for(let ke=1;ke<D;ke++){const C=I+6.2*ke;H(fe+.46,fe+K-.46,C-.77,C+.02,zi,.05),Q&&H(fe+.45,fe+K-.45,C-.17,C+.08,mi,.09)}}for(const _e of[ne,ie])for(const Fe of[de,ge])l(_e,Fe,1.38,1.38,I,B-I,dt);for(let _e=1;_e<D;_e++)if(!Q){const Fe=z&&_e%2===1;l(L,M,_+(Fe?2.64:1.22),b+(Fe?2.64:1.22),I+_e*6.2-.63,Fe?1.23:.94,dt)}if(Q)for(const _e of Tn)l(L+_e*(_/2-.46),ge+.4,1.9,1.68,I,B-I,dt),l(L+_e*(_/2-1.68),ge+.6,.53,.68,I,B-I,c);return l(L,M,_+1,b+1,B-.61,.7,c),l(L,M,_+2.16,b+2.16,B+.09,1.23,dt),u(L,M,_-.8,b-.8,B+1.34,Bi),u(L+.34,M+.34,_-1.6,b-1.6,B+1.37,[209,218,213]),B+1.4}function A(L,M,_,b){const D=4.9*b+1;u(L+.87,M+.93,D+.9,6,_+.03,[131,149,151]),l(L,M,D,5.6,_+.055,2.51,[171,190,194]),l(L,M,D+.27,5.8,_+2.565,.32,dt);for(let F=0;F<b;F++){const I=L+(F-(b-1)/2)*4.9;d(f(I,M,_+2.91,2,2,8),Dr),d(f(I,M,_+2.94,1.37,1.37,8),mi),d(f(I,M,_+2.965,.61,.61,6),Dr)}}function y(L,M,_,b,D){const F=b*4.6;for(let I=0;I<D;I++){const k=M+3.8*(I-(D-1)/2);u(L+.64,k+.51,F,3.2,_+.08,mi);for(let B=0;B<b;B++){const Q=L-F/2+B*4.6;d([[Q,_+1.2,k-1.54],[Q+4.32,_+1.2,k-1.54],[Q+4.32,_+.36,k+1.54],[Q,_+.36,k+1.54]],B%2?Cs:[44,91,131])}}}function S(L,M,_,b,D){u(L+1.3,M+1.59,b+1.4,D+.95,_+.04,mi),l(L,M,b,D,_+.12,3.36,[216,226,224]),l(L,M,b+.71,D+.71,_+3.48,.42,dt);for(let F=0;F<4;F++)u(L+(F-1.5)*b*.207,M,b*.165,D*.77,_+3.94,[97,147,167])}let R=12;switch(s){case 0:{for(const M of Tn){const _=h(M*29,-10.5,24.8,29,4),b=h(M*50,-11.4,17,43.6,5,"screen");A(M*50,-21,b,2),y(M*50,-4,b,3,4),S(M*29,-11,_,12,5),l(M*44,10.86,4,1.67,1,30.98,dt),l(M*44,11.73,1.6,.24,4,24.6,zi)}const L=h(0,-8.4,33.8,40.8,6,"atrium");S(0,-10,L,19,13),A(0,-22,L,3);break}case 1:{for(const M of Tn){const _=h(M*29.25,-18,27.8,23.2,3),b=h(M*51.2,-10,16,46,4);y(M*51.2,-10,b,3,6),S(M*29.25,-18,_,17,5),l(M*29,-5.2,26.8,3.6,7.4,.87,yn);for(let D=0;D<4;D++)l(M*(19+D*7),-3.95,1.12,1.12,.37,7.04,dt);g(M*29,10.6,15),g(M*29,3.2,15)}R=8;const L=h(0,-11,31,38,5,"atrium");h(0,-12,19.2,19,1,"screen",L),p(0,-12,L+7.59,6.2,1.9,Cs,12),p(0,-12,L+9.49,6.73,.7,dt,12);break}case 2:{const L=h(0,-6.5,36,37,4,"atrium");S(1,-1,L,19,9);const M=h(-34,-11,31,41.2,8,"office");l(-45,10,4.1,1.5,1,49.2,dt),S(-34,-16,M,18,12),A(-34,0,M,3);const _=h(32.6,-16,28.6,32,6,"screen");y(32.6,-14,_,4,5),h(0,-18.2,40,11.3,1,"atrium",L+5);const b=h(47.5,7,22,12.7,3);A(47.5,7,b,3);for(const D of[-54,55])g(D,-34,7);break}default:{for(const b of Tn){const D=h(b*37,-15.5,42,33,3,"screen"),F=h(b*44,-19.2,23,21,3,"atrium",D);A(b*44,-22,F,3),y(b*44,-14,F,3,1);const I=h(b*44,7.3,23,11.3,2,"office");S(b*44,7.3,I,12,4),l(b*23,-13.4,8.5,19.8,D+.05,.45,ki[1]);for(const k of[-19,-13,-7])l(b*23,k,7.4,1.5,D+.5,1.3,ki[0])}const L=h(0,-22,31.52,19,5);A(0,-26,L,3);const M=6.35,_=16.7;m(0,-3.3,2*_,2*_,45),p(0,-3.3,.86,_,44.45,[55,131,165],16);for(let b=0;b<16;b++){const D=Ur*b/16;l(_*Math.cos(D),_*Math.sin(D)-3.3,.59,.6,.86,44.45,yn)}for(let b=0;b<=7;b++)p(0,-3.3,.75+b*M,_+1.04,b===7?1.55:.87,dt,16);p(0,-3.3,46.78,14.86,.28,mi,16),p(0,-3.3,47.06,11.02,.71,yn,16),p(0,-3.3,47.77,9.65,1.5,Ko,16),p(0,-3.3,49.27,7.82,.45,dt,16),R=13.4;break}}const w=s===1?23:20,P=R+7.5;for(let L=0;L<4;L++)l(0,P+1-L*.95,w+2.4,1.2,.43,.21*(L+1),yn);l(0,R+2.65,w+1.95,5.45,.4,.87,Bi),l(0,R,11.8,1.12,1.25,5.43,zi);for(const L of[-3.85,0,3.85])l(L,R+.67,3.48,.34,1.31,4.52,Ko);for(const L of Tn)l(L*(w/2-1.16),P-1.21,1.27,1.2,.4,7.63,dt),l(L*(w/2-1.16),P-1.21,1.7,1.69,.4,.79,Bi),l(L*14.7,R+4.2,4.48,7.84,.35,.62,dt),l(L*14.7,R+4.2,4.15,7.46,.97,1.51,ki[1]);l(0,R+3.73,w,8.32,7.89,.65,c),l(0,R+3.73,w+.42,8.46,8.54,.66,dt);for(let L=-2;L<=2;L++)u(L*3.28,R+3.7,3.07,6.33,9.26,[144,190,202]);for(let L=-2;L<=2;L++)u(L*2.53,36.7,1.28,7.86,.49,dt)}const zt=[240,240,218],zm=[57,66,73],Nl=[189,192,176],km=[205,75,53],Gi=[131,154,163],Yn=[49,70,86];function Fl(n,e,t,i){const r=t[0]-e[0],s=t[1]-e[1],a=n.x-e[0],o=n.z-e[1],c=n.w/2+i,l=n.d/2+i;return Math.max(a,a-r)<-c||Math.min(a,a-r)>c||Math.max(o,o-s)<-l||Math.min(o,o-s)>l?!1:Math.abs(a*s-o*r)<=c*Math.abs(s)+l*Math.abs(r)}function Hm(n,e){for(const{a:t,b:i,width:r}of e)n.strip(t,i,r,.255,Nl),n.strip(t,i,.89*r,.275,Yn),n.strip(t,i,r*.852,.31,zm);for(const t of e){const{a:i,b:r,width:s}=t,a=Math.hypot(r[0]-i[0],r[1]-i[1]),o=(r[0]-i[0])/a,c=(r[1]-i[1])/a,l=(f,p=0)=>[i[0]+o*f-c*p,i[1]+c*f+o*p],d=[];for(const f of e){const p=f.b[0]-f.a[0],g=f.b[1]-f.a[1],v=o*g-c*p;if(Math.abs(v)<.38*Math.hypot(p,g))continue;const m=f.a[0]-i[0],h=f.a[1]-i[1],A=(m*g-h*p)/v,y=(m*c-h*o)/v;if(A<-1||A>a+1||y<-.01||y>1.01)continue;const S=.48*f.width;d.push({pos:A,r:S});for(const R of[-1,1]){const w=A+R*(S+.12*s),P=w+R*.18*s;if(!(P<0||P>a))for(let L=-3;L<=3;L++)n.strip(l(w,L*s*.098),l(P,L*s*.098),s*.05,.362,zt)}}if(a>190&&d.length===0){for(let f=-3;f<=3;f++)n.strip(l(a*.5,f*s*.098),l(a*.5+s*.22,f*s*.098),s*.05,.362,zt);d.push({pos:a*.5+s*.11,r:s*.19})}d.sort((f,p)=>f.pos-p.pos);let u=0;for(const{pos:f,r:p}of[...d,{pos:a,r:0}]){if(f-p>u){for(const v of[-1,1]){const m=v*s*.38;n.strip(l(u,m),l(f-p,m),s*.022,.337,[214,215,193])}const g=Math.max(7,s*.68);for(let v=u+g*.6;v<f-p-g*.68;v+=g)n.strip(l(v),l(v+g*.49),Math.max(.36,s*.032),.352,zt)}u=Math.max(u,f+p)}}}function Vm(n,e,t,i,r,s,a,o){const[c,l,d,u]=t,f=(d-c)/i,p=(u-l)/r,g=[];function v(m,h,A,y,S,R,w=!1){const P=_=>m?[h,_]:[_,h],L=Math.max(1,Math.ceil((y-A)/2.1));let M=-1;for(let _=0;_<=L+1;_++){const b=A+(y-A)*_/L,D=P(b);if(_<=L&&a(D,S/2+.4)&&!e.some(k=>!(w&&o&&k.x===o.x&&k.z===o.z)&&Math.abs(D[0]-k.x)<k.w/2-2+S*.5&&Math.abs(D[1]-k.z)<k.d/2-2+S*.5)){M<0&&(M=b);continue}if(M<0)continue;const I=b-(y-A)/L;if(I-M>=R){const k=P(M),B=P(I);n.strip(k,B,S,.079,Nl),n.strip(k,B,S*.76,.095,[109,119,117]),g.push({x:(k[0]+B[0])*.5,z:(k[1]+B[1])*.5,w:m?S:I-M,d:m?I-M:S})}M=-1}}for(let m=1;m<r;m++)v(!1,l+m*p,c,d,s,f*.83);for(let m=1;m<i;m+=2)v(!0,c+f*m,l,u,s,p*.85);if(o){const m=o.z+o.d/2+s*.84;v(!1,m,c,d,s,8),v(!0,o.x,o.z+o.d*.49,u,s*1.25,3,!0)}e.push(...g)}function Tt(n,e,t,i,r,s,a,o=r){const c=(u,f)=>Array.from({length:10},(p,g)=>[e+Math.cos(g*Math.PI/5)*u,f,t+Math.sin(g*Math.PI/5)*u]),l=c(r,i),d=c(o,i+s);for(let u=0;u<10;u++){const f=(u+1)%10,p=.79-.18*Math.cos((u+.5)*Math.PI/5-.66);n.face([l[u],l[f],d[f],d[u]],a.map(g=>Math.round(g*p)))}n.face(d,a)}function Gm(n,e,t,i,r){const s=Math.min(i*.22,r*.118);n.box(e,t,i,r,.12,.3,[148,158,156]);for(const a of[-1,1]){const o=e+a*i*.235,c=t-r*.24,l=Math.min(51,r*.89+12);Tt(n,o,c,.42,s*.68,3.4,Gi),Tt(n,o,c,3.82,s*.51,l*.6,[201,208,204],s*.4);for(let u=0;u<5;u++)Tt(n,o,c,3.82+l*(.6+.08*u),s*.4,l*.08,u%2?zt:km);Tt(n,o,c,3.82+l,s*.32,.05,Yn);const d=t+r*.18;Tt(n,o,d,.42,s,12,zt),Tt(n,o,d,12.42,s*1.02,.52,Gi),Tt(n,o,d,12.94,s,1.76,[223,230,222],s*.34),Tt(n,o,d,14.7,s*.33,.56,Yn)}n.box(e,t,i*.88,.97,5,.95,Gi)}function Wm(n,e,t){n.box(e,t,24,22,.18,.42,[164,170,155]);for(const i of[-1,1])for(const r of[-1,1]){n.box(e+i*5,t+r*5,1.6,1.6,.6,26,Gi);for(const s of[7,15,23])n.box(e,t+r*5,11.4,.88,s,.75,zt),n.box(e+i*5,t,.88,11.4,s,.75,zt)}Tt(n,e,t,26,6.9,3.8,zt,10.1),Tt(n,e,t,29.8,10.1,5.5,zt),Tt(n,e,t,35.3,10.2,1.6,[56,108,145]),Tt(n,e,t,36.9,10.1,3.2,zt,7.5),Tt(n,e,t,40.1,7.5,2.4,[226,234,232],2.3),Tt(n,e,t,42.5,2.3,1.1,Gi)}function Xm(n,e,t){const i=e==="car",r=e==="bus",s=i?6.2:11.5;if(n.box(0,0,s,3,.36,.82,Yn),i)n.box(0,0,s,3.05,.77,.94,t),n.box(-.26,0,3.48,2.78,1.7,.87,Yn),n.box(-.26,0,3.36,2.75,2.57,.22,t);else if(r){n.box(0,0,s,3.22,1.12,1.56,t),n.box(0,0,s,3.18,2.68,1.24,Yn);for(let a=-5;a<6;a+=2)n.box(a,0,.21,3.22,2.68,1.24,t);n.box(0,0,s,3.22,3.92,.32,t)}else n.box(-1.8,0,7.9,3.22,1.14,3.5,t),n.box(4.14,0,3.08,3.19,1.13,1.66,zt),n.box(4.05,0,3.06,3.15,2.79,1.01,Yn),n.box(4.05,0,3.06,3.18,3.8,.24,zt);for(const a of[-1,1]){for(const o of[-1,1])n.box(o*s*.32,a*1.51,1.34,.39,.04,1.36,[35,38,41]);n.box(s*.5,a*.98,.1,.63,1,.3,[250,224,160])}}const Wi=[239,240,226],Ei=[36,67,81],jm=[93,110,70],ba=[227,138,73],Aa=[64,115,136],yi=(n,e)=>n.map(t=>Math.min(255,Math.round(t*e)));function Ol(n,e){const t=Math.imul(Math.round(n*32),73856093)^Math.imul(Math.round(e*32),19349663);return Math.abs(t^t>>>13)}function Bl(n,e,t,i,r){const s=e-i/2,a=e+i/2,o=t-r/2,c=t+r/2;n.face([[s,.12,o],[a,.12,o],[a+2.4,.12,o+1.9],[a+2.4,.12,c+2.4],[s+2.3,.12,c+2.4],[s,.12,c]],jm),n.box(e,t,i+1,r+1,.15,.19,[190,191,174]),n.box(e,t,i,r,.34,.08,[148,157,151])}function Jt(n,e,t,i,r,s,a,o=!1){o?n.face([[e,r,t-i/2],[e,r,t+i/2],[e,r+s,t+i/2],[e,r+s,t-i/2]],a):n.face([[e-i/2,r,t],[e+i/2,r,t],[e+i/2,r+s,t],[e-i/2,r+s,t]],a)}function zl(n,e,t,i,r){n.box(e+r*.14,t+r*.14,r*1.2,r,i+.04,.13,[100,118,122]),n.box(e,t,r*1.2,r,i+.15,r*.43,[212,220,216]),n.box(e,t,r*.78,r*.69,i+.17+r*.43,.09,[77,99,111])}function qm(n,e,t,i,r,s){const a=[[104,163,182],[74,151,161],[126,167,184],[78,133,163],[146,180,186]],o=a[s%a.length],c=s%3===1?ba:yi(o,.68),l=i*.92,d=r*.78,u=t-r*.061,f=e-l/2,p=e+l/2,g=u-d/2,v=u+d/2,m=Math.max(6.3,Math.min(19,d*(.35+s%4*.042))),h=.42+m;n.box(e,u,l,d,.42,m,[219,225,219]),n.box(e,u,l+.18,d+.18,.43,m*.15,[119,142,149]),n.box(e,u,l+.31,d+.31,h-.8,.7,c);const A=l>43?s%2===0?2:3:l>27&&s%2?2:1,y=l/A,S=Math.min(4.3,y*.16);for(let M=0;M<A;M++){const _=f+M*y,b=_+y/2,D=_+y;for(const F of[v,g])n.face([[_,h,F],[b,h+S,F],[D,h,F]],F===v?[157,173,175]:[182,198,196]);for(const F of[-1,1]){const I=(k,B,Q,z,ne,ie)=>{const de=(ge,_e)=>[b+ge*F*y/2,h+S*(1-ge)+ne,g+_e*d];n.face([de(k,Q),de(B,Q),de(B,z),de(k,z)],ie)};if(I(0,1,-.008,1.008,0,yi(o,F<0?1.06:.78)),s%3===0&&F===1)for(let k=0;k<4;k++)I(.15,.84,.08+k*.213,.278+k*.213,.09,[44,83,114]),I(.488,.507,.08+k*.213,.278+k*.213,.115,[125,171,187]);else{for(const k of[.24,.71])I(k,k+.05,.01,.99,.05,yi(o,F<0?1.13:.9));for(const k of[.16,.46,.76])I(.29,.65,k,k+.095,.07,[194,226,224])}}n.box(b,u,.46,d*1.01,h+S-.04,.18,[216,229,218])}const R=Math.min(5,Math.max(2,Math.floor(l/11))),w=l/R,P=Math.min(7,w*.62),L=Math.min(6.1,m*.62);for(let M=0;M<R;M++){const _=f+(M+.5)*w;Jt(n,_,v+.16,P+.8,.44,L+.45,Ei),Jt(n,_,v+.19,P-.4,.45,L-.2,[103,132,143]),Jt(n,_,v+.22,P-.6,L*.65,.56,[50,79,95]),n.box(_,v+.39,P+1,1.2,L+.84,.41,c);for(const b of[-1,1])n.strip([_+b*P*.6,v+.2],[_+b*P*.6,t+r/2-.35],.25,.46,[248,214,131])}for(const M of[f-.03,p+.03]){Jt(n,M,u,d*.86,m*.57,m*.21,Ei,!0);for(const _ of[-1,0,1])Jt(n,M+(M<e?-.04:.04),u+_*d*.28,d*.245,m*.62,m*.12,Aa,!0)}if(s%5===0&&l>24){const M=f+y*.18,_=g+d*.21,b=h+S;n.box(M,_,2.2,2.2,h-.1,S+7,[198,211,203]),n.box(M,_,2.3,2.3,b+4.5,1,ba),n.box(M,_,2.48,2.48,b+6.7,.43,Ei)}}function Ym(n,e,t,i,r,s){const a=[[249,227,188],[245,218,166],[250,237,210]],c=[[197,99,64],[225,148,80],[48,132,138]][s%3],l=r>22?2+s%2:2,d=5.1,u=(m,h,A,y,S)=>{const R=.42+d*S;n.box(m,h,A,y,.42,S*d,a[s%3]),n.box(m,h,A+.48,y+.48,R-.6,.72,Wi),n.box(m,h,A-.72,y-.72,R+.12,.18,[184,178,153]);for(const w of[-1,1])for(let P=0;P<S;P++){const L=P*d+1.87,M=Math.max(2,Math.floor(A/5)),_=A/M;for(let b=0;b<M;b++){const D=m-A/2+_*(b+.5);Jt(n,D,h+w*(y/2+.04),_*.64,L,2.43,Ei),Jt(n,D,h+w*(y/2+.07),_*.53,L+.12,1.65,Aa)}Jt(n,m+w*(A/2+.04),h,y*.75,L,2.15,Aa,!0)}},f=r*.42,p=i*.24,g=t-r*.21;u(e,g,i*.9,f,l);for(const m of[-1,1]){const h=m>0&&s%2?r*.24:r*.39;u(e+m*(i*.45-p/2),t+h/2+.01,p,h,l-1)}n.box(e,t+r*.19,i*.39,r*.38,.43,.17,[222,208,179]),n.box(e,t+.1,i*.24,1.45,.44,l*d+.6,c),n.box(e,t+1,i*.16,1.05,.45,3.8,Ei),n.box(e,t+1.4,i*.32,3.4,4.15,.52,Wi);const v=.42+l*d+.38;n.box(e+i*.14,g,i*.32,f*.57,v,1.8,c),n.box(e+i*.14,g,i*.33,f*.59,v+1.74,.29,yi(c,1.15)),zl(n,e-i*.28,g,v,Math.min(3.4,r*.14))}function Jo(n,e,t,i,r,s,a){Bl(n,e,t,i,r);const o=Ol(e,t);s?Ym(n,e,t,i,r,o):qm(n,e,t,i,r,o)}function Zm(n,e,t,i,r,s){const a=Ol(e,t),c=[[70,129,153],[71,152,158],[64,113,144]][a%3],l=i*.76,d=r*.73,u=4+a%3,f=3.8+u*4.7;Bl(n,e,t,i,r),n.box(e,t,i*.91,r*.89,.42,3.21,[152,169,171]),n.box(e,t,i*.94,r*.92,3.63,.42,Wi),n.box(e,t,l,d,3.8,f-3.8,c);for(let p=0;p<u;p++){const g=3.8+p*4.7;n.box(e,t,l+.53,d+.53,g,.9,[225,230,218]);for(const v of[-1,1])Jt(n,e,t+v*(d/2+.03),l-.75,g+.93,.86,yi(c,.48)),Jt(n,e+v*(l/2+.03),t,d-.75,g+.93,.86,yi(c,.61),!0)}n.box(e+l*.29,t,l*.135,d+1.13,3.78,f-1.58,a%2?ba:Wi),n.box(e,t,l+1.05,d+1.05,f,1.19,Wi),n.box(e,t,l-1.2,d-1.2,f+1.19,.25,[158,174,175]),n.box(e+l*.21,t,l*.32,d*.45,f+1.44,2.7,[221,225,213]);for(const p of[-.21,.21])zl(n,e-l*.22,t+d*p,f+1.44,Math.min(l*.22,d*.3));n.box(e,t+r*.448,i*.28,.4,.44,2.85,Ei),n.box(e,t+r*.45,i*.37,r*.18,3.19,.45,[231,177,102])}function Km(n,e,t,i,r){const s=[247,249,225],a=[188,97,69],o=i*.405,c=r*.39,l=Math.min(.47,c*.065),d=(f,p,g,v)=>n.strip([e+f,t+p],[e+g,t+v],l,.55,s);n.box(e,t,i,r,.16,.19,a),n.box(e,t,i*.88,r*.865,.35,.06,[48,119,73]);const u=10;for(let f=0;f<u;f++)n.box(e-o+o*2*(f+.5)/u,t,2*o/u,c*2,.41,.05,f%2?[67,151,87]:[70,161,92]);d(0,-c,0,c);for(const f of[-1,1]){d(-o,f*c,o,f*c),d(f*o,-c,f*o,c),d(f*o*.73,-c*.51,f*o*.73,c*.51);for(const p of[-1,1])d(f*o*.73,p*c*.51,f*o,p*c*.51),n.box(e+f*o,t+p*c*.19,l,l,.55,c*.2,s);n.box(e+f*o,t,l,c*.41,c*.2+.55,l,s)}for(let f=0;f<16;f++){const p=f*Math.PI/8,g=(f+1)*Math.PI/8,v=.249*c;d(v*Math.cos(p),v*Math.sin(p),v*Math.cos(g),v*Math.sin(g))}}const Xi=2*Math.PI;function kl(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ot(n,e){return[Math.round(n[0]*e),Math.round(n[1]*e),Math.round(n[2]*e)]}function gi(n,e,t,i){const r=[];for(let s=0;s<n.length;s++){const a=n[s],o=n[(s+1)%n.length],c=(a[e]-t)*i,l=(o[e]-t)*i;if(c>=0&&r.push(a),c>0&&l<0||c<0&&l>0){const d=c/(c-l);r.push([a[0]+(o[0]-a[0])*d,a[1]+(o[1]-a[1])*d])}}return r}function $m(n,e,t,i,r){const s=kl(r*19+500),[a,o,c,l]=t;for(let d=o;d<l;){const u=d+28+36*s(),f=e.map(p=>gi(gi(p,1,d,1),1,u,-1)).filter(p=>p.length>2);for(let p=a;p<c;){const g=p+40+57*s(),v=Ot(i,.945+s()*.114),m=s()<.22;for(const h of f){const A=gi(gi(h,0,p,1),0,g,-1);if(!(A.length<3)&&(n.face(A.map(([y,S])=>[y,0,S]),v),m))for(let y=p+2;y<g-3;y+=5){const S=gi(gi(A,0,y,1),0,y+1.8,-1);S.length>=3&&n.face(S.map(([R,w])=>[R,.012,w]),Ot(v,1.044))}}p=g}d=u}}function Jm(n,e,t){const i=[0,-1.6,-3.2,-8.5,-9.6,-13],r=[Ot(t,.69),[130,91,56],[164,118,76],[184,135,88],[111,74,49]];for(let s=0;s<e.length;s++){const[a,o]=e[s],[c,l]=e[(s+1)%e.length],d=.87+.12*(l-o-.65*(c-a))/Math.max(1,Math.hypot(l-o,c-a));for(let u=0;u<r.length;u++){const f=i[u],p=i[u+1];n.face([[a,p,o],[c,p,l],[c,f,l],[a,f,o]],Ot(r[u],d))}}}const Qm=[[71,133,73],[89,151,77],[48,120,80],[110,164,76],[78,145,89],[127,172,75]],e0=[[39,109,81],[36,97,74],[54,124,79],[43,116,92]];function t0(n,e,t,i){const{x:r,z:s,radius:a,height:o,angle:c,pine:l,tint:d}=e,u=(h,A,y,S)=>Array.from({length:h},(R,w)=>{const P=S+w*Xi/h;return[r+A*Math.cos(P),y,s+A*Math.sin(P)]}),f=i?.7:.21,p=u(7,a*.89,.031,c);for(const h of p)h[0]+=f*a,h[2]+=f*a*.77;n.face(p,Ot(t,.725)),n.face(u(6,a*.5,.048,c),Ot(t,.56));const g=u(4,a*.15,0,c),v=u(4,a*.118,o*.5,c);for(let h=0;h<4;h++){const A=(h+1)%4;n.face([g[h],g[A],v[A],v[h]],h%2?[100,72,47]:[83,60,37])}const m=(h,A)=>-Math.cos(c+(h+.5)*Xi/A-.65);if(l){const h=u(6,a,o*.21,c),A=u(6,a*.754,o*.45,c);for(let y=0;y<6;y++){const S=(y+1)%6,R=m(y,6);n.face([h[y],h[S],[r,o*.84,s]],Ot(d,.86+.255*R)),n.face([A[y],A[S],[r,o,s]],Ot(d,1.075+.255*R))}}else{const h=u(5,a*.96,o*.43,c),A=u(5,a*.82,o*.81,c+Math.PI/5);for(let y=0;y<5;y++){const S=(y+1)%5,R=m(y,5),w=-Math.cos(c+(y+1)*Xi/5-.65);n.face([[r,o*.244,s],h[y],h[S]],Ot(d,.61+.1*R)),n.face([h[y],h[S],A[y]],Ot(d,.84+.195*R)),n.face([h[S],A[y],A[S]],Ot(d,.942+.19*w)),n.face([A[y],A[S],[r+a*.13,o,s-a*.12]],Ot(d,1.154+.113*w))}}}function n0({outline:n,extent:e,base:t,seed:i,scale:r,permanent:s,wild:a,pads:o,clear:c}){const l=kl(i),[d,u,f,p]=e,g=[];let v=0;const m=new Map,h=14*r,A=(R,w,P=!1)=>{const L=l()<.285,M=r*(L?.83:1)*(3.55+2.92*l()),_=M*(L?3.4+l()*.85:2.16+l()*.47),b=L?e0:Qm,D=b[Math.floor(l()*b.length)],F=l()*Xi;if(!c([R,w],M+1))return;const I=Math.floor(R/h),k=Math.floor(w/h);for(let ie=I-1;ie<=I+1;ie++)for(let de=k-1;de<=k+1;de++){const ge=m.get(ie*8192+de);if(ge!=null&&ge.some(_e=>(_e.x-R)**2+(_e.z-w)**2<((_e.radius+M)*.96)**2))return}const B=I*8192+k,Q={x:R,z:w,radius:M,height:_,angle:F,pine:L,tint:D};m.has(B)||m.set(B,[]),m.get(B).push(Q),g.push(Q);const z=!o.some(ie=>Math.abs(R-ie.x)<ie.w*.5+M&&Math.abs(w-ie.z)<ie.d*.5+M),ne=!P&&c([R,w],M*1.87);t0(z?s:a,Q,t,ne),z&&v++};let y=0;for(let R=0;R<n.length;R++){const w=n[R],P=n[(R+1)%n.length];y+=w[0]*P[1]-P[0]*w[1]}for(let R=0;R<n.length;R++){const[w,P]=n[R],[L,M]=n[(R+1)%n.length],_=Math.hypot(L-w,M-P),b=(L-w)/_,D=(M-P)/_;for(let F=(6+l()*4)*r;F<_-3;F+=(11+l()*6)*r){const I=Math.sign(y)*(7.6+l()*3.2)*r;l()>.12&&A(w+b*F-D*I,P+D*F+b*I,!0)}}const S=(f-d)*(p-u)/(r*r);for(let R=0;R<S/1760;R++){const w=d+l()*(f-d),P=u+l()*(p-u),L=4+Math.floor(l()*6);for(let M=0;M<L;M++){const _=l()*Xi,b=M===0?0:(6+Math.sqrt(l())*20)*r;A(w+b*Math.cos(_),P+b*Math.sin(_))}}for(let R=0;R<S/1950;R++)A(d+l()*(f-d),u+l()*(p-u));return{retained:v,total:g.length,fit:g.map(R=>[R.x,R.height,R.z])}}const wn={trees:!0,boundary:!1,building:!1,vehicles:!1,labels:!1},Vr={trees:!0,boundary:!0,building:!0,vehicles:!0,labels:!0},i0=[[574,326],[629,332],[706,333],[707,366],[726,368],[739,358],[778,320],[839,323],[944,328],[995,334],[1104,324],[1190,316],[1284,327],[1352,335],[1563,350],[1585,487],[1553,487],[1559,541],[1559,591],[1573,619],[1550,666],[1544,673],[1522,688],[1468,691],[1461,668],[1417,663],[1409,666],[1361,660],[1302,663],[1134,679],[1038,689],[1027,726],[1e3,720],[950,721],[947,748],[928,851],[882,838],[869,838],[860,891],[933,934],[923,947],[892,959],[848,962],[813,979],[804,990],[794,981],[764,939],[752,937],[754,874],[770,789],[731,782],[733,740],[743,681],[759,672],[750,571],[683,553],[688,498],[687,470],[689,452],[677,450],[672,412],[650,370],[601,375],[570,351]],r0=[[[715,321],[882,333],[875.5,851]],[[881,511],[1570,519.5]]],s0=[{id:1,acres:14,center:[775,425],outline:[[739,358],[726,368],[707,366],[706,333],[629,332],[574,326],[570,351],[601,375],[650,370],[672,412],[677,450],[689,452],[687,470],[687.84,493.6],[872.19,497.49],[874.16,340.22],[765.06,332.61]],factory:[806,433,.54,90,879.6]},{id:2,acres:17,center:[1012,421],outline:[[1104,324],[995,334],[944,328],[873.71,324.65],[882.54,325.27],[887.7,327.75],[889.75,333.1],[887.61,503.33],[1135.54,506.39],[1137.69,320.87]],factory:[1016,425,1,0,512.8]},{id:3,acres:16.8,center:[1256,424],outline:[[1352,335],[1284,327],[1190,316],[1139.94,320.66],[1137.79,506.42],[1372.77,509.32],[1374.7,336.61]],factory:[1250,428,.94,0,515.6]},{id:4,acres:12.6,center:[1465,428],outline:[[1553,487],[1585,487],[1563,350],[1376.95,336.77],[1375.02,509.34],[1555.73,511.57]],factory:[1468,437,.75,0,518.3]},{id:5,acres:10,center:[800,580],outline:[[688,498],[683,553],[750,571],[759,672],[745.51,679.59],[869.88,681.28],[872.16,499.74],[687.92,495.86]],factory:[814,590,.64,90,878.7]},{id:6,acres:20.6,center:[988,610],outline:[[928,851],[947,748],[950,721],[1e3,720],[1027,726],[1038,689],[1133.54,679.05],[1135.36,521.89],[887.42,518.83],[883.41,838.4]],factory:[1002,599,.93,180,512.5]},{id:7,acres:13.3,center:[1245,594],outline:[[1302,663],[1361,660],[1371.07,661.26],[1372.6,524.82],[1137.61,521.92],[1135.79,678.83]],factory:[1250,589,.82,180,515.5]},{id:8,acres:10.7,center:[1463,590],outline:[[1409,666],[1417,663],[1461,668],[1468,691],[1522,688],[1544,673],[1550,666],[1573,619],[1559,591],[1559,541],[1557.46,527.1],[1374.85,524.84],[1373.32,661.54]],factory:[1466,589,.77,180,518]},{id:9,acres:14,center:[813,794],outline:[[733,740],[731,782],[770,789],[754,874],[752,937],[764,939],[794,981],[804,990],[813,979],[848,962],[892,959],[923,947],[933,934],[860,891],[867.83,844.92],[869.85,683.53],[742.86,681.8]],factory:[816,757,.56,90,876.6]}],La={outline:i0,roads:r0,plots:s0},Je=(n,e,t,i,r="build")=>({id:n,name:e,outline:t,acres:i,kind:r}),a0=[Je(1,"Academic north-west",[[166,478],[214,478],[242,483],[241,491],[256,492],[258,485],[272,492],[289,492],[290,489],[308,493],[313,485],[348,499],[383,497],[394,493],[394,574],[137,574],[136,560],[157,535]],11.5),Je(2,"Academic north-east",[[407,449],[500,511],[510,539],[505,545],[512,590],[407,590]],6),Je(3,"Research and learning",[[137,575],[394,575],[394,651],[144,651],[145,634],[137,631]],10.4),Je(4,"Sports and student life",[[144,652],[394,652],[394,727],[174,727],[176,708],[158,710],[157,696],[143,694],[144,688],[139,685]],10),Je(5,"Teaching and administration",[[407,591],[512,591],[529,588],[533,610],[546,611],[543,676],[548,709],[543,720],[407,720]],10),Je(6,"Residential campus",[[407,721],[543,721],[546,737],[553,746],[554,785],[558,792],[560,817],[556,826],[565,826],[588,835],[582,860],[548,854],[537,864],[542,876],[536,881],[538,900],[528,922],[523,923],[524,940],[505,936],[477,926],[449,914],[432,907],[422,909],[414,905],[415,894],[387,885],[381,876],[394,834],[407,833]],17),Je(7,"Innovation and athletic campus",[[103,732],[394,728],[394,833],[383,862],[368,858],[359,867],[297,868],[239,858],[234,861],[222,858],[221,846],[168,844],[159,848],[88,855],[97,748]],21.5),Je(8,"Private land — excluded",[[169,425],[298,417],[370,421],[394,441],[394,493],[383,498],[348,499],[313,485],[308,493],[290,489],[289,492],[272,492],[258,485],[256,492],[241,491],[242,483],[214,478],[166,478]],8.4,"private"),Je(9,"Water body — protected",[[203,578],[236,575],[228,604],[192,607],[196,584]],void 0,"water")],o0=[[230,183],[276,180],[302,181],[304,175],[314,168],[326,169],[345,177],[378,199],[397,203],[414,213],[424,226],[427,234],[422,234],[421,247],[427,257],[438,262],[439,271],[484,264],[521,252],[527,244],[544,248],[559,248],[569,305],[562,306],[575,374],[577,418],[585,476],[589,554],[588,575],[593,626],[575,622],[567,629],[535,629],[520,623],[494,626],[480,591],[478,574],[515,570],[516,551],[512,534],[477,539],[440,537],[435,465],[398,468],[397,487],[381,491],[383,505],[401,503],[405,540],[369,543],[366,512],[360,497],[341,479],[337,483],[316,481],[287,462],[281,432],[281,401],[242,407],[238,380],[276,374],[269,308],[266,198],[229,201]],l0=[[575,308],[681,298],[700,295],[714,296],[750,291],[789,289],[785,273],[796,271],[791,266],[798,264],[801,273],[818,270],[821,275],[844,267],[851,258],[864,255],[864,245],[890,242],[893,255],[903,263],[905,275],[897,279],[900,308],[906,372],[907,385],[926,385],[927,393],[920,400],[934,400],[935,419],[930,455],[945,457],[938,477],[932,493],[921,504],[938,526],[947,539],[956,537],[966,564],[972,578],[972,591],[920,576],[811,551],[737,554],[598,558],[597,526]],c0=[Je(3,"Marked blue parcel",[[471,484],[496,481],[497,490],[472,494]],.28,"reserve"),Je(4,"Marked green parcel",[[609,379],[647,375],[649,384],[609,391]],void 0,"reserve"),Je(5,"Marked green parcel",[[617,446],[653,444],[654,451],[617,453]],void 0,"reserve"),Je(6,"Marked green parcel",[[693,482],[730,479],[731,488],[694,490]],void 0,"reserve"),Je(7,"Marked green parcel",[[749,355],[774,351],[778,361],[749,365]],void 0,"reserve"),Je(8,"Marked green parcel",[[807,307],[813,306],[814,315],[808,316]],void 0,"reserve"),Je(9,"Marked yellow parcel",[[863,315],[890,314],[891,332],[866,335]],void 0,"reserve"),Je(10,"Marked yellow parcel",[[593,517],[624,515],[626,543],[596,545]],void 0,"reserve"),Je(11,"Marked yellow parcel",[[659,522],[694,516],[698,536],[661,542]],void 0,"reserve"),Je(12,"Marked yellow parcel",[[698,534],[735,530],[736,549],[700,553]],void 0,"reserve"),Je(13,"Marked green parcel",[[807,505],[834,501],[837,512],[809,516]],void 0,"reserve"),Je(14,"Marked green parcel",[[845,521],[861,519],[864,538],[845,540]],void 0,"reserve"),Je(15,"Marked green parcel",[[877,461],[892,461],[893,502],[881,505]],void 0,"reserve"),Je(16,"Marked yellow parcel",[[883,553],[918,553],[921,564],[885,563]],void 0,"reserve")],u0=[Je(1,"Plot 01",[[252,402],[294,404],[294,385],[312,387],[315,351],[303,334],[312,282],[320,251],[352,276],[403,295],[450,291],[566,319],[568,565],[268,568.5]],9.87),Je(2,"Plot 02",[[566,319],[577,339],[740,371],[752,407],[803,396],[838,396],[838,415],[866,422],[866,568],[864,564],[860,561.5],[568,565]],7.07),Je(3,"Plot 03",[[866,422],[914,435],[1050,432],[1156,433],[1259,463],[1241,566.5],[1213,562],[1206,603],[1172,687],[1094,672],[1088,702],[1106,707],[1101,751],[866,751]],13.03),Je(4,"Plot 04",[[352,592.5],[834,587],[838,588],[841,592],[841,823],[528,823],[530,778],[572,780],[571,743],[531,742],[481,744],[484.5,817.5],[336,819],[345,800],[360,714],[362,684],[376,682],[376,665],[400,668],[401,638],[396,600],[354,606]],13.05),Je(5,"Plot 05",[[528,823],[841,823],[841,1181],[781,1195],[726.5,1188.5],[742,1066],[735,1035],[682,1035],[678,1055.5],[606,1047.5],[516,1045],[520,1015]],10.75),Je(6,"Plot 06",[[866,751],[1101,751],[1236,768],[1245,779],[1215,847],[1202,901],[1022,887],[1027,931],[968,939.5],[976.5,974],[970,1075],[956,1195],[866,1184]],10.34)],f0=[[[257,581],[853.5,574],[853.5,1182.5]],[[231,82],[231,195],[239.5,402],[257,581],[277.5,772],[284,926],[283.5,1059],[295,1241],[295,1352]],[[291,1178.5],[330,1178.5],[490,1183],[650,1212.5],[714,1239.5],[755,1247],[772,1256],[916,1268.5],[1337,1368]]],nn=[{name:"Mannur",description:"Sriperumbudur Taluk · Kancheepuram",concept:"Industrial & logistics park",area:"137.26 acres",reference:"/progression/mannur.webp",plots:La.plots.map(n=>Je(n.id,"Plot "+String(n.id).padStart(2,"0"),n.outline,n.acres)),roads:La.roads,roadWidth:16.5,proposed:[],bounds:[552,296,1054,715],imageSize:[1600,1131]},{name:"Valasaivettikadu",description:"Thiruvallur Taluk · Thiruvallur",concept:"Integrated educational campus",area:"98 acres (plan title)",plots:a0,roads:[[[400,833],[400,449],[412,392],[370,384],[370,198],[346,187],[230,123]],[[215,196],[370,196],[483,217]],[[193,335],[370,335]],[[262,199],[263,419]]],roadWidth:12,proposed:[],bounds:[70,115,535,840],imageSize:[711,1e3]},{name:"Varanavasi & Kunnavakkam",description:"Walajabad Taluk · Kanchipuram",concept:"Industrial & commercial campus",area:"Area unverified",plots:[Je(1,"West development zone",o0),Je(2,"East development zone",l0),...c0],roads:[[[1e3,744],[1022,653],[1021,607],[1164,604],[1218,570]],[[1021,607],[1026,558],[1068,405]],[[1e3,744],[1218,570]]],roadWidth:8,proposed:[[[284,306],[563,306]],[[292,414],[575,414]],[[392,205],[402,463]],[[581,352],[901,352]],[[583,432],[932,432]],[[581,515],[925,515]],[[672,301],[677,555]],[[790,291],[800,551]]],bounds:[210,155,1030,610],imageSize:[1417,1e3]},{name:"Melnallathur",description:"Thiruvallur",concept:"Industrial & technology campus",area:"68 acres",plots:u0,roads:f0,roadWidth:25,proposed:[],bounds:[197,63,1162,1330],imageSize:[1930,1476]}],Ps={grass:[151,181,105],earth:[122,86,57],edge:[255,187,87]},xi=(n,e)=>n.map(t=>Math.min(255,Math.round(t*e))),_i=(n,e)=>{let t=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[s,a]=e[i],[o,c]=e[r];a>n[1]!=c>n[1]&&n[0]<(o-s)*(n[1]-a)/(c-a)+s&&(t=!t)}return t},Hl=(n,e,t)=>{const i=t[0]-e[0],r=t[1]-e[1],s=Math.max(0,Math.min(1,((n[0]-e[0])*i+(n[1]-e[1])*r)/(i*i+r*r||1)));return(n[0]-e[0]-s*i)**2+(n[1]-e[1]-s*r)**2},Nr=(n,e)=>{let t=1/0;for(let i=0,r=e.length-1;i<e.length;r=i++)t=Math.min(t,Hl(n,e[i],e[r]));return Math.sqrt(t)},wa=n=>[Math.min(...n.map(e=>e[0])),Math.min(...n.map(e=>e[1])),Math.max(...n.map(e=>e[0])),Math.max(...n.map(e=>e[1]))];class Yt{constructor(){ar(this,"p",[]);ar(this,"rgb",[]);ar(this,"i",[])}face(e,t){const i=this.p.length/3;for(const r of e)this.p.push(...r),this.rgb.push(...t);for(let r=1;r<e.length-1;r++)this.i.push(i,i+r,i+r+1)}poly(e,t,i){const r=e.map(([s,a])=>new et(s,a));for(const s of jr.triangulateShape(r,[]))this.face(s.map(a=>[e[a][0],t,e[a][1]]),i)}strip(e,t,i,r,s){const a=Math.hypot(t[0]-e[0],t[1]-e[1]);if(a<.01)return;const o=-(t[1]-e[1])*i/(2*a),c=(t[0]-e[0])*i/(2*a);this.face([[e[0]+o,r,e[1]+c],[t[0]+o,r,t[1]+c],[t[0]-o,r,t[1]-c],[e[0]-o,r,e[1]-c]],s)}box(e,t,i,r,s,a,o){const c=e-i/2,l=e+i/2,d=t-r/2,u=t+r/2,f=s+a;this.face([[c,f,d],[l,f,d],[l,f,u],[c,f,u]],o),this.face([[c,s,d],[l,s,d],[l,f,d],[c,f,d]],xi(o,.75)),this.face([[l,s,d],[l,s,u],[l,f,u],[l,f,d]],xi(o,.85)),this.face([[l,s,u],[c,s,u],[c,f,u],[l,f,u]],xi(o,.62)),this.face([[c,s,u],[c,s,d],[c,f,d],[c,f,u]],xi(o,.79))}slab(e,t,i){if(i!==void 0){const r=e.map(([a,o])=>new et(a,o)),s=jr.triangulateShape(r,[]).map(a=>a.map(o=>e[o]));$m(this,s,wa(e),t,i)}else this.poly(e,0,t);Jm(this,e,t)}mesh(){return{position:new Float32Array(this.p),rgb:new Uint8Array(this.rgb),indices:new Uint32Array(this.i)}}}const bn=(n,e)=>({parcel:e,mesh:n.mesh(),visible:!0,offset:[0,0,0],scale:[1,1,1],yaw:0}),h0=[{parcel:2,x:1016,z:443,w:165,d:100},{parcel:5,x:477,z:662,w:114,d:86},{parcel:1,x:482,z:360,w:134,d:82},{parcel:2,x:716,z:484,w:165,d:100}],d0=(n,e,t)=>Math.abs(n.x-e.x)<(n.w+e.w)*.5+t&&Math.abs(n.z-e.z)<(n.d+e.d)*.5+t,Qo=(n,e,t)=>{for(let i=0,r=e.length-1;i<e.length;r=i++)if(Fl(n,e[r],e[i],t))return!0;return!1};function p0(n){const e=nn[n],t=e.plots,i=t.filter(G=>G.kind==="build"),r=e.plots.filter(G=>G.kind!=="build"),s=new Yt,a=new Yt,o=new Yt,c=[],l=[],d=new Yt,u=new Yt,f=[],p=[],g={...h0[n],height:0},v=n===1,m=n===2,h=n===3,A=[...e.roads,...e.proposed].flatMap((G,le)=>G.slice(1).map((oe,Ce)=>({a:G[Ce],b:oe,width:h&&le===2?11:e.roadWidth,surveyed:le<e.roads.length}))),y=(G,le=0)=>A.some(({a:oe,b:Ce,width:ue})=>Hl(G,oe,Ce)<(ue*.5+le)**2),S=r.map(G=>({ring:G.outline,box:wa(G.outline)})),R=(G,le=0)=>S.some(({ring:oe,box:Ce})=>G[0]>=Ce[0]-le&&G[0]<=Ce[2]+le&&G[1]>=Ce[1]-le&&G[1]<=Ce[3]+le&&(_i(G,oe)||Nr(G,oe)<le)),w=(G,le)=>{const oe=[G.x,G.z];return _i(oe,le.outline)&&!Qo(G,le.outline,4.2)&&!A.some(({a:Ce,b:ue,width:se})=>Fl(G,Ce,ue,se*.5+5))&&!S.some(({ring:Ce,box:ue})=>G.x+G.w/2+5>=ue[0]&&G.x-G.w/2-5<=ue[2]&&G.z+G.d/2+5>=ue[1]&&G.z-G.d/2-5<=ue[3]&&(_i(oe,Ce)||Qo(G,Ce,5)))},P=[],L={landscaped:0,undeveloped:0};let M=0;for(const G of t){const le=G.kind==="private"?[172,126,121]:G.kind==="water"?[71,152,189]:G.kind==="reserve"?[163,151,91]:xi(Ps.grass,.96+G.id%3*.035),oe=(n+1)*1511+G.id*337;s.slab(G.outline,le,G.kind==="build"?oe:void 0);for(let te=0;te<G.outline.length;te++)a.strip(G.outline[te],G.outline[(te+1)%G.outline.length],1.4,.2,Ps.edge);if(G.kind!=="build")continue;const Ce=wa(G.outline),[ue,se,Be,O]=Ce,E=m?48:v?58:h?110:87,x=m?43:v?56:h?88:70,N=Math.max(1,Math.round((Be-ue)/E)),j=Math.max(1,Math.round((O-se)/x)),q=(Be-ue)/N,Y=(O-se)/j,xe=[],ce=(te,Ee,U=!1)=>{f.push(bn(te,G.id)),c.push([Ee.x,Ee.z]),xe.push({x:Ee.x,z:Ee.z,w:Ee.w+7,d:Ee.d+7}),U||M++},Ae=G.id===g.parcel;if(Ae){if(!w(g,G))throw new Error("Central building overlaps a protected site feature in "+e.name);const te=new Yt;Bm(te,g.x,g.z,g.w,g.d,n);for(let Ee=1;Ee<te.p.length;Ee+=3)g.height=Math.max(g.height,te.p[Ee]);ce(te,g)}if(n===0&&G.id===1){const te={x:624,z:351,w:32,d:26};if(w(te,G)){const Ee=new Yt;Wm(Ee,te.x,te.z),ce(Ee,te)}}let we=!1;const ae=te=>!xe.some(Ee=>d0(te,Ee,3))&&w(te,G),ye=(te,Ee,U)=>{const{x:he,z:me,w:be,d:pe}=te,re=new Yt,Pe=Ee+U*3+G.id*5,We=v&&(G.id===4||G.id===7)&&(Ee+U)%3===0,tt=n===0?G.id===4:h?G.id===3:m&&G.id===2;if(We)Km(re,he,me,be,pe);else if(tt&&!we&&be>=27&&pe>=21){const Ze=be*.32;Jo(re,he-Ze*.5,me,be-Ze-2,pe,!1),Gm(re,he+(be-Ze)*.5,me,Ze,pe),we=!0}else!v&&(h||m?Pe%5<2:Pe%4===1)?Zm(re,he,me,be,pe):Jo(re,he,me,be,pe,v||h&&Pe%7===0);ce(re,te,We)};for(let te=0;te<j;te++)for(let Ee=0;Ee<N;Ee++){const U={x:ue+(Ee+.5)*q,z:se+(te+.5)*Y,w:q*(h?.705:.735),d:Y*(h?.61:.651)};for(;U.w>=17&&U.d>=14;){if(ae(U)){ye(U,Ee,te);break}U.w*=.84,U.d*=.84}}if(m||Ae){const te=m?[[42,26],[28,20]]:h?[[54,37],[36,25]]:[[42,27],[32,22]];for(const[Ee,U]of te)for(let he=se+U/2+5;he<O-U/2;he+=10)for(let me=ue+Ee/2+5;me<Be-Ee/2;me+=10){const be={x:me,z:he,w:Ee,d:U};ae(be)&&ye(be,Math.floor(me/10),Math.floor(he/10))}}m||Vm(u,xe,Ce,N,j,h?9:v?4.6:6.5,(te,Ee)=>_i(te,G.outline)&&(Nr(te,G.outline)>Ee||y(te,Ee+1))&&!R(te,Ee+1),Ae?g:void 0);const Ne=new Yt,Re=n0({outline:G.outline,extent:Ce,base:le,seed:oe,scale:h?1.12:Math.max(.79,e.roadWidth/16.5),permanent:o,wild:Ne,pads:xe,clear:(te,Ee)=>_i(te,G.outline)&&Nr(te,G.outline)>Ee&&!y(te,Ee)&&!R(te,Ee)});Ne.i.length&&l.push({part:bn(Ne),distance:Math.hypot((ue+Be)/2-g.x,(se+O)/2-g.z)}),L.landscaped+=Re.retained,L.undeveloped+=Re.total,P.push(...Re.fit)}for(const G of r){const le=G.kind==="water"?[64,150,185]:G.kind==="private"?[174,126,121]:G.id===3?[85,100,191]:[4,5,6,7,8,13,14,15].includes(G.id)?[71,168,90]:[198,179,81];s.poly(G.outline,.16,le);for(let oe=0;oe<G.outline.length;oe++)a.strip(G.outline[oe],G.outline[(oe+1)%G.outline.length],1,.24,xi(le,1.3))}const _=[],b=[[239,231,207],[211,110,71],[95,164,180],[214,161,66],[211,225,226]];for(const{a:G,b:le,width:oe,surveyed:Ce}of A){let ue=function(){if(!O||!E)return;const x=Math.hypot(E[0]-O[0],E[1]-O[1]);if(x<2.6||(_.push({a:O,b:E,width:oe}),s.strip(O,E,oe,-.1,Ps.earth),x<25))return;const N=Math.max(1,Math.floor(x/94));for(let j=0;j<N;j++){const q=new Yt,Y=p.length,xe=v&&Y%3===0?"bus":v||Y%3===1?"car":"truck";Xm(q,xe,xe==="bus"?[239,174,58]:b[Y%b.length]),p.push({p:bn(q),a:O,b:E,t:(j*.61+.13+Y*.17)%1,speed:(xe==="car"?23:17)/x,lane:oe*.208,size:Math.min(1.39,oe*.083)})}};const se=Math.hypot(le[0]-G[0],le[1]-G[1]),Be=Math.max(1,Math.ceil(se/2.8));let O,E;for(let x=0;x<=Be;x++){const N=x/Be,j=[G[0]+(le[0]-G[0])*N,G[1]+(le[1]-G[1])*N],q=Ce?m?14:h?27:55:0;!R(j,oe*.5-.001)&&i.some(xe=>_i(j,xe.outline)||q>0&&Nr(j,xe.outline)<q)?(O??(O=j),E=j):(ue(),O=E=void 0)}ue()}Hm(d,_);const D=bn(s),F=bn(d),I=bn(a),k=bn(o),B=bn(u),Q=[D,F,I,B,k,...l.map(G=>G.part),...f,...p.map(G=>G.p)].filter(G=>G.mesh.indices.length);D.mesh.fitPosition=new Float32Array([D,F,...f].flatMap(G=>Array.from(G.mesh.position)).concat(P.flat()));let z=wn,ne=0,ie=1,de=1,ge="idle",_e;const Fe=6,Z=1.8,H=c.map(([G,le])=>Math.hypot(G-g.x,le-g.z)),K=Math.max(1,...H),fe=G=>{const le=Math.max(0,Math.min(1,G));return le*le*(3-2*le)},ve=G=>{const le=Math.max(0,Math.min(1,G));return 1-(1-le)*(1-le)};function Se(G){return G<2/6?"preparing":G<4.5/6?"constructing":G<1?"activatingVehicles":"completed"}function Ie(G){G!==z&&((_e||ge==="resetting")&&(_e=void 0,ie=1,de=1,ne=G.building?1:0,ge=G.trees&&G.boundary&&G.building&&G.vehicles&&G.labels?"completed":"idle"),!z.building&&G.building&&(ne=0),z=G)}function ke(){_e&&ge!=="resetting"||(_e=z.trees&&z.boundary&&z.building&&z.vehicles&&z.labels?wn:z,z=Vr,ie=0,de=1,ne=1,ge="preparing")}function C(){ge!=="resetting"&&(_e=void 0,z=wn,de=0,ie=1,ne=0,ge="resetting")}function Oe(G){if(ge==="resetting"){de=Math.min(1,de+G/Z);const se=(q,Y)=>fe((de-q)/(Y-q)),Be=1-se(0,1),O=1-se(0,.3);p.forEach(q=>{const Y=q.t<.5?1:-1,xe=q.t<.5?q.t*2:2-q.t*2,ce=q.b[0]-q.a[0],Ae=q.b[1]-q.a[1],we=Math.hypot(ce,Ae),ae=Math.min(1,xe*we/8,(1-xe)*we/8)*q.size*O;q.p.visible=ae>.001,q.p.scale=[ae,ae,ae],q.p.offset=[q.a[0]+ce*xe-Ae/we*q.lane*Y,.39,q.a[1]+Ae*xe+ce/we*q.lane*Y],q.p.yaw=-Math.atan2(Ae,ce)+(Y<0?Math.PI:0)}),f.forEach((q,Y)=>{const xe=.05+.2*(1-H[Y]/K),ce=1-se(xe,xe+.45);q.visible=ce>.005,q.scale[1]=Math.max(.001,ce),q.offset[1]=-.35*(1-ce)});for(const{part:q,distance:Y}of l){const xe=.35+.2*(Y/K),ce=se(xe,xe+.4);q.visible=ce>.005,q.scale[1]=Math.max(.001,ce),q.offset[1]=-.28*(1-ce)}const E=1-se(.5,.95),x=1-se(.2,.7),N=I.mesh.indices.length;I.drawCount=E>=1?N:Math.floor(N*E/6)*6,I.visible=I.drawCount>0;const j=B.mesh.indices.length;return B.drawCount=x>=1?j:Math.floor(j*x/6)*6,B.visible=B.drawCount>0,k.visible=!0,k.scale[1]=1,de>=1?(ge="idle",ie=1,!1):Be>=0}_e&&(ie=Math.min(1,ie+G/Fe),ge=Se(ie),ie>=1&&(_e=void 0,ge="completed")),z.building?ne=Math.min(1,ne+G*.5):ne=0;const le=(se,Be)=>fe((ie-se)/(Be-se)),oe=(se,Be)=>ve((ie-se)/(Be-se));function Ce(se,Be){const O=se.mesh.indices.length;se.drawCount=Be>=1?O:Math.floor(O*Be/6)*6,se.visible=se.drawCount>0}Ce(I,z.boundary?_e&&!_e.boundary?le(0,1/6):1:0),Ce(B,z.building?_e&&!_e.building?le(1/6,2/6):1:0),k.visible=z.trees,k.scale[1]=_e&&!_e.trees?le(0,1/6):1;for(const{part:se,distance:Be}of l){const O=.16666666666666666+.06*Be/K,E=_e&&_e.trees&&!_e.building?1-le(O,O+.1):z.building?0:1;se.visible=z.trees&&E>.005,se.scale[1]=Math.max(.001,E),se.offset[1]=-.28*(1-E)}f.forEach((se,Be)=>{const O=H[Be]===0,E=O?2/6:2.3/6+1.2/6*(H[Be]/K),x=O?1.2/6:1/6,N=_e&&!_e.building?oe(E,E+x):ve((ne-Be/Math.max(1,f.length)*.35)/.65);se.visible=z.building&&N>.005,se.scale[1]=Math.max(.001,N),se.offset[1]=-.35*(1-N)});const ue=_e&&!_e.vehicles?le(4.5/6,5.5/6):1;return p.forEach(se=>{z.vehicles&&ue>0&&(se.t=(se.t+G*se.speed)%1);const Be=se.t<.5?1:-1,O=se.t<.5?se.t*2:2-se.t*2,E=se.b[0]-se.a[0],x=se.b[1]-se.a[1],N=Math.hypot(E,x),j=Math.min(1,O*N/8,(1-O)*N/8)*se.size*ue;se.p.visible=z.vehicles&&j>.001,se.p.scale=[j,j,j],se.p.offset=[se.a[0]+E*O-x/N*se.lane*Be,.39,se.a[1]+x*O+E/N*se.lane*Be],se.p.yaw=-Math.atan2(x,E)+(Be<0?Math.PI:0)}),!!_e||ge==="resetting"||z.building&&ne<1||z.vehicles&&p.length>0}return{parts:Q,update:Oe,setLayers:Ie,play:ke,reset:C,count:M,selected:t,treeCount:L,hub:g,get state(){return ge},get progress(){return ge==="resetting"?1-de:ie},get labelOpacity(){return ge==="resetting"?Math.max(0,1-fe(de/.35)):_e&&!_e.labels?fe((ie-5.5/6)/(.5/6)):1}}}const Vl=[[[779,419],[1009,418],[1254,419],[1465,430],[807,580],[1007,612],[1255,596],[1464,597],[813,762]],[[268,532],[457,548],[307,613],[270,690],[474,655],[477,802],[244,791],[279,453],[214,591]],[[413,353],[752,408],[484,486]],[[440,434],[710,473],[1041,550],[654,687],[694,923],[1e3,826]]],m0=["Academic NW","Academic NE","Research","Student life","Teaching","Residential","Innovation","Private land","Pond"],Gl=(n,e)=>n===1?m0[e.id-1]:n===2&&["West zone","East zone","Blue parcel"][e.id-1]||e.name;function Wl(n){return n.kind==="water"?"Protected pond":n.kind==="private"?"Private land":n.kind==="reserve"?n.name.replace("Marked ","").replace(/^./,e=>e.toUpperCase())+" "+String(n.id).padStart(2,"0"):n.name}const Ha=n=>n.acres!==void 0?n.acres+" "+(n.acres===1?"acre":"acres"):"Area unlisted",Pn=n=>Wl(n)+" · "+Ha(n),Xl=n=>nn[n].plots.filter(e=>e.kind==="build"||e.acres!==void 0);function jl(n,e){return Math.ceil(Math.max(78,n.length*7.25+21,e.length*6.6+19))}function ql({name:n,area:e,active:t=!1}){const i=jl(n,e);return V.jsxs("g",{textAnchor:"middle",fontFamily:"DM, Arial, sans-serif",fontWeight:"700",children:[V.jsx("rect",{x:-i/2,y:"-21",width:i,height:"42",rx:"10",fill:t?"#112528":"#12292a",fillOpacity:t?"1":".94",stroke:t?"#ffd383":"#e4f6ea",strokeOpacity:t?"1":".34",strokeWidth:t?1.45:1}),V.jsx("text",{x:"0",y:"-4",fontSize:"13",fill:"#fffef9",children:n}),V.jsx("text",{x:"0",y:"12",fontSize:"12",fill:"#ffdc91",children:e})]})}function g0({index:n,choose:e}){const t=[1.04,1.02,1.03,1.83][n];return V.jsx("g",{"data-labels":n,"aria-hidden":"true",pointerEvents:"none",children:Xl(n).map(i=>{const[r,s]=Vl[n][i.id-1],a=n===1&&i.id===2?.86:t,o=n===2&&i.id===3;return V.jsxs("g",{"data-lot":i.id,transform:"translate("+r+" "+s+") scale("+a+")",children:[o&&V.jsx("path",{d:"M0 6V27",stroke:"#314a4a",strokeWidth:"1.6"}),V.jsx("g",{transform:o?"translate(0 46)":void 0,children:V.jsxs("g",{className:"plan-badge",pointerEvents:"all",onClick:()=>e(i.id),children:[V.jsx("title",{children:Pn(i)}),V.jsx(ql,{name:Gl(n,i),area:Ha(i)})]})})]},i.id)})})}function _0({index:n,plot:e,active:t,choose:i}){const r=t?Wl(e):Gl(n,e),s=Ha(e);return V.jsxs("g",{role:"button","aria-label":Pn(e),tabIndex:0,"data-lot":e.id,"data-width":jl(r,s),className:"model-badge",onClick:()=>i(e.id),onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),i(e.id))},children:[V.jsx("title",{children:Pn(e)}),V.jsx("path",{"data-leader":"",fill:"none",stroke:t?"#ffcf71":"#f5f3db",strokeWidth:"1.3",strokeOpacity:".86"}),V.jsx(ql,{name:r,area:s,active:t})]})}const Ds=(n,e,t)=>Math.min(t,Math.max(e,n));function M0(n,e,t,i,r,s,a,o){var p;const c=i?r<540?.95:1.1:r<480?.76:r<770?.81:r<1100||s<650?.9:1,l=[],d=r>s&&s<=530,u=o?8:d?54:r<=760?116:Math.min(36,Math.max(17,r*.0215))+58,f=s-(o?8:d?54:r<=760?65:u);for(const g of Array.from(n.children)){const v=Number(g.dataset.lot),m=nn[t].plots.find(B=>B.id===v),h=Number(g.dataset.width)*c,A=42*c,y=Vl[t][v-1]||m.outline[0],[S,R]=y;let w=e.project(S,a&&m.kind==="build"?22:2,R);if(i){const B=m.outline.map(([ne,ie])=>e.project(ne,0,ie)),Q=B.map(ne=>ne.x),z=Math.min(...B.map(ne=>ne.y));w={x:Ds((Math.min(...Q)+Math.max(...Q))/2,h/2+8,r-h/2-8),y:Math.max(u+A/2+3,z-A/2-18)}}else a&&[2,5,1,2][t]===v&&(w=e.project(S,54,R-25));if(!i&&(w.x<0||w.x>r||w.y<0||w.y>s)){g.style.display="none";continue}g.style.display="";const P=u+A/2+2,L=f-A/2-2;let M=0,_=0,b=1/0;for(const[B,Q]of[[0,0],[0,-1],[0,1],[-1,0],[1,0],[-.6,-1],[.6,-1],[-.6,1],[.6,1],[0,2],[0,-2],[-1.15,-1],[1.15,1],[0,3],[0,-3]]){const z=Ds(w.y+Q*(A+6),P,L),ne=!o&&(r<=760&&!d?z>s-251:Math.abs(z-s/2)<115),ie=Ds(w.x+B*(h+6),h/2+5,r-h/2-(ne?r<=760?62:84:6));let de=Math.hypot(ie-w.x,z-w.y);for(const ge of l){const _e=Math.max(0,(h+ge.w)/2+4-Math.abs(ge.x-ie)),Fe=Math.max(0,(A+ge.h)/2+4-Math.abs(ge.y-z));de+=_e*Fe*4}if(de<b&&(M=ie,_=z,b=de),!de)break}l.push({x:M,y:_,w:h,h:A});const D="translate("+M.toFixed(1)+" "+_.toFixed(1)+") scale("+c+")";g.getAttribute("transform")!==D&&g.setAttribute("transform",D);const F=Math.hypot(w.x-M,w.y-_),I=!i&&F>A*.7?"M0 0L"+((w.x-M)/c).toFixed(1)+" "+((w.y-_)/c).toFixed(1):"",k=(p=g.firstElementChild)==null?void 0:p.nextElementSibling;k&&k.getAttribute("d")!==I&&k.setAttribute("d",I)}}const x0=["M345,180.3L341.5,196.9L350.5,199.7L352.6,201.7L351.9,205.9L353.3,207.3M301.4,184.4L301.4,192L299.3,196.9M299.3,196.9L300.7,229.4","M299.3,196.9L276.5,196.9L268.2,199M377.5,206.6L380.3,248.1M377.5,206.6L353.3,207.3","M353.3,207.3L354,212.8L356.7,217L359.5,250.9M300.7,229.4L302.1,232.9L311.1,232.2L317.3,237L317.3,252.9M300.7,229.4L295.2,230.1L291.7,234.3L288.9,234.9L270.9,234.9","M422.5,230.8L420.4,221.8L411.4,216.3L404.5,214.9L405.9,233.6L407.3,234.9L408.7,246M408.7,246L418.3,248.1M408.7,246L397.6,246.7","M397.6,246.7L399,253.6L417.6,257.8M397.6,246.7L380.3,248.1M380.3,248.1L380.3,262.6","M359.5,250.9L361.6,268.9L360.9,285.5M359.5,250.9L354.7,251.6M354.7,251.6L352.6,250.9L348.4,252.9L317.3,252.9","M554,251.6L554.7,261.9L554,273.7L552.6,275.8L514.5,276.5M273,252.9L302.8,250.9L304.8,253.6M317.3,252.9L304.8,253.6","M304.8,253.6L304.8,269.6M889.6,257.1L892.4,257.8L893.1,259.9L893.1,275.8L875.8,277.2L873.7,278.5L860.6,278.5L859.2,279.9M417.6,257.8L417,263.3L409.3,274.4L409.3,281.3L411.4,285.5","M380.3,262.6L385.1,262.6L395.5,258.5L398.3,258.5L399.7,260.6L399.7,271.6L401.7,282L398.3,283.4L396.2,292.4L396.9,297.9L394.8,302.1M380.3,262.6L379.6,268.9L381,270.2L381.7,284.1L376.8,286.2L360.9,285.5M424.6,262.6L426,270.2","M483.4,268.2L483.4,273.7L488.2,275.1M305.5,269.6L340.8,268.2L342.9,272.3L343.6,286.9M304.8,270.2L270.9,271.6","M305.5,270.2L305.5,288.9M426,270.2L434.9,270.2L435.6,289.6M426,270.2L423.9,276.5","M488.2,275.1L495.2,271.6L512.5,269.6L514.5,271.6L514.5,276.5M488.2,275.1L487.5,283.4L488.2,286.2L489.6,286.2M423.9,276.5L421.1,278.5L421.1,280.6","M514.5,276.5L510.4,281.3L489.6,286.2M810,276.5L805.9,286.2L792,288.2M859.2,279.9L861.9,289.6","M859.2,279.9L848.8,279.9L847.4,281.3L832.2,282.7L823.9,281.3M421.1,280.6L416.3,284.8L411.4,285.5M823.9,281.3L824.6,295.8","M360.9,285.5L343.6,286.9M489.6,286.2L490.3,293.1M343.6,286.9L342.2,305.5","M305.5,288.9L306.9,306.9L308.3,308.3M305.5,288.9L273,289.6M435.6,289.6L434.9,293.8L430.1,297.2","M861.9,289.6L863.3,313.1L864.7,320.8L866.1,320.1M787.9,292.4L788.6,305.5M490.3,293.1L521.5,291L524.2,307.6L523.5,312.5L528.4,314.5L531.1,325.6L530.4,329.8","M490.3,293.1L490.3,296.5M750.5,293.1L750.5,302.8M490.3,296.5L490.3,313.1","M490.3,296.5L453.6,300L452.9,305.5L455,318M430.1,297.2L430.8,319.4M430.1,297.2L426,295.8L423.2,297.2L419,304.8L412.1,311.8L411.4,318.7","M825.3,298.6L826.6,322.8L828,323.5L829.4,333.9M714.5,299.3L714.5,315.2M695.2,300.7L698.6,323.5L698.6,333.9","M394.8,302.1L389.3,302.8L387.9,306.9L383,309M677.2,302.1L681.3,335.3M750.5,302.8L750.5,308.3","M342.2,305.5L376.8,304.8L380.3,305.5L383,309M342.2,306.2L345.7,323.5M342.2,306.2L318,306.2L308.3,308.3","M601,307.6L602.4,323.5M308.3,308.3L309,324.9M750.5,308.3L752.6,315.9L754,334.6L755.4,335.3","M750.5,308.3L736.7,310.4L733.9,312.5L729.8,311.8M789.3,308.3L790.7,324.9M383,309L382.4,315.9L383.7,316.6","M490.3,313.1L495.2,333.2M490.3,313.1L455,318M725.6,313.1L714.5,315.2","M896.5,313.1L891,315.2L889.6,318.7M383.7,316.6L383.7,322.8M411.4,318.7L419.7,324.2","M411.4,318.7L398.3,320.1L396.2,322.1L383.7,322.8M454.3,318.7L459.2,356.1M454.3,318.7L430.8,319.4","M640.5,318.7L643.3,338.8M430.8,319.4L430.1,322.1L419.7,324.2M383.7,322.8L385.1,340.8","M383.7,322.8L346.4,323.5M345.7,323.5L328.4,324.9M346.4,323.5L348.4,359.5","M602.4,323.5L603.8,327.7M602.4,323.5L580.3,326.3M419.7,324.2L423.9,356.7","M309,324.9L328.4,324.9M309,324.9L295.2,327M328.4,324.9L329.8,359.5L348.4,359.5","M790.7,324.9L808.7,323.5L811.4,336.7M790.7,324.9L790.7,333.2M288.9,327.7L277.2,328.4","M603.8,327.7L604.5,341.5M530.4,329.8L531.8,331.1L531.8,349.1M530.4,329.8L521.5,329.8L520.1,331.1L512.5,329.8L508.3,330.4L506.9,332.5L495.2,333.2","M890.3,331.8L899.3,331.8M890.3,331.8L884.1,332.5M715.2,332.5L717.3,336L720.1,367.8","M715.2,332.5L699.3,334.6M884.1,332.5L875.8,333.9M495.2,333.2L494.5,349.8","M790.7,333.2L792.7,342.2L792.7,359.5M790.7,333.2L763.7,336L755.4,335.3M825.3,333.9L829.4,333.9","M825.3,333.9L811.4,336.7M829.4,333.9L829.4,338.1M865.4,333.9L848.1,336L846.7,337.4L829.4,338.1","M875.8,333.9L867.5,334.6M699.3,334.6L700.7,356.1M867.5,334.6L866.8,345.7L868.9,349.8L868.2,356.1","M755.4,335.3L755.4,354.7M681.3,336L681.3,345M681.3,336L643.3,338.8","M811.4,336.7L812.1,358.8M829.4,338.1L830.1,350.5M643.3,339.4L646.7,376.8","M643.3,339.4L619,339.4L605.2,341.5M385.1,340.8L386.5,342.9L385.8,353.3M385.1,340.8L380.3,341.5L380.3,349.8L381.7,353.3L385.8,353.3","M604.5,341.5L582.4,344.3M605.2,341.5L605.2,349.1L607.3,354L606.6,360.2L608.7,364.4L608,372L609.3,372.7L610,377.5M682.7,347.8L682.7,358.1L684.1,359.5L683.4,372.7","M531.8,349.1L535.3,366.4M531.8,349.1L514.5,352.6M494.5,349.8L514.5,352.6","M494.5,349.8L488.2,352.6L479.2,353.3L477.2,355.4L479.9,372M830.1,350.5L829.4,356.7M514.5,352.6L519.4,385.1","M385.8,353.3L387.2,358.8M755.4,354.7L769.2,354L771.3,355.4L772,359.5M755.4,354.7L755.4,362.3","M755.4,354.7L750.5,354.7L749.1,356.1L749.1,360.2L751.2,362.3M459.2,356.1L461.2,363M459.2,356.1L423.9,356.7","M700.7,356.1L703.5,370.6M868.2,356.1L868.2,364.4L869.6,365.1M829.4,356.7L830.8,358.1L831.5,372.7L832.9,374","M829.4,356.7L816.3,359.5L812.1,358.8M423.9,357.4L423.9,367.8M423.9,357.4L387.2,358.8","M812.1,358.8L794.8,361.6M772,359.5L775.4,361.6L792.7,359.5M772,359.5L768.5,362.3L757.4,363","M792.7,359.5L794.8,361.6M349.8,360.2L374.7,359.5L386.5,360.9M349.8,360.2L349.1,368.5","M386.5,360.9L387.9,369.9M794.8,361.6L794.8,379.6M751.2,362.3L755.4,362.3","M751.2,362.3L749.8,364.4L745.7,364.4L743.6,366.4L735.3,365.7L720.1,367.8M461.2,363L462.6,374M757.4,363L757.4,374.7L759.5,382.4","M567.8,365.1L559.5,364.4L555.4,366.4L535.3,366.4M869.6,365.1L870.2,380.3M535.3,366.4L536,384.4","M423.9,367.8L427.3,374M423.9,367.8L404.5,368.5L396.2,370.6L387.9,369.9M711.1,369.2L720.1,369.2","M711.1,369.2L703.5,370.6M720.1,369.2L722.1,376.1L721.5,383L723.5,388.6L723.5,396.2M387.9,369.9L390.7,396.2","M296.5,370.6L296.5,363.7L311.1,362.3L312.5,365.1L313.1,380.3L311.8,381.7L297.9,382.4L295.8,374.7M479.9,372L483.4,383L483.4,388.6M479.9,372L475.8,372.7","M703.5,372L703.5,383L704.8,386.5L703.5,393.4M350.5,372.7L353.3,396.2M475.8,372.7L464,374","M683.4,372.7L655,374.7L646.7,376.8M427.3,374L462.6,374M427.3,374L429.4,392.7","M464,374L465.4,391.3M832.9,374L844.6,374L847.4,382.4L870.2,380.3M832.9,374L832.2,386.5L834.3,387.2L834.3,402.4","M275.8,376.8L277.9,380.3L278.5,391.3M646.7,376.8L644.6,379.6M610,377.5L635.6,377.5L639.1,381","M903.5,378.2L870.9,381M609.3,378.9L609.3,386.5L611.4,388.6M609.3,378.9L602.4,378.2L601,379.6L585.8,381","M644.6,379.6L650.2,385.1L650.9,399M644.6,379.6L639.1,381M794.8,379.6L796.2,381.7L799,408","M794.8,379.6L786.5,380.3M570.6,381L562.3,383.7L537.4,384.4M639.1,381L637,385.1L632.9,387.2L611.4,388.6","M870.9,381L873,408.7M781,381.7L759.5,382.4M759.5,382.4L760.2,399.7","M685.5,383.7L685.5,395.5L687.5,403.1L685.5,408M536,384.4L519.4,385.1M537.4,384.4L537.4,401.7","M519.4,385.1L514.5,387.9L508.3,387.9L501.4,390.7M483.4,388.6L498.6,389.3L501.4,390.7M483.4,388.6L473.7,391.3L465.4,391.3","M611.4,388.6L608.7,396.2M908.3,389.3L909,404.5M501.4,390.7L502.1,407.3","M465.4,391.3L429.4,392.7M429.4,392.7L429.4,399L432.9,412.1M353.3,396.2L338.1,396.2L336,398.3L322.8,397.6L316.6,399","M390.7,396.2L392,403.1M390.7,396.2L354,396.9M608.7,396.2L610.7,397.6L612.8,403.8","M608.7,396.2L587.2,397.6M354,396.9L355.4,403.1M705.5,397.6L705.5,403.8L711.8,405.2","M316.6,399L317.3,404.5M316.6,399L298.6,399L297.2,400.3L284.1,401.7M650.9,399L651.6,406.6","M650.9,399L613.5,403.8M760.2,399.7L762.3,402.4L763,412.1M760.2,399.7L724.9,403.8","M537.4,401.7L520.8,405.2M538.8,402.4L538.8,410M834.3,402.4L835.6,404.5L836.3,429.4","M834.3,402.4L799,408M355.4,403.1L359.5,404.5L367.1,403.1L392,403.1M355.4,403.1L354.7,404.5L331.1,406.6","M392,403.1L396.9,422.5L396.2,429.4L392.7,431.5L388.6,430.8L376.1,434.3M317.3,404.5L319.4,405.2L319.4,407.3M612.8,404.5L588.6,406.6","M613.5,404.5L613.5,412.1M716.6,404.5L724.9,404.5M724.9,404.5L725.6,422.5","M909,404.5L910.4,410M909,404.5L873,408.7M515.9,405.9L502.8,408","M331.1,406.6L319.4,407.3M651.6,406.6L685.5,408M319.4,407.3L318.7,418.3","M502.1,407.3L472.3,409.3M651.6,407.3L652.2,432.2M651.6,407.3L613.5,412.1","M502.8,408L503.5,414.9M685.5,408L688.2,426.6M799,408L799,414.9","M873,408.7L874.4,421.1M472.3,409.3L465.4,410.7M572,409.3L538.8,410","M910.4,410L914.5,410M910.4,410L911.1,414.9M914.5,410L913.8,414.2L911.1,414.9","M465.4,410.7L466.8,418.3M465.4,410.7L446,410L443.9,411.4L432.9,412.1M538.8,411.4L540.8,436.3","M538.8,411.4L503.5,414.9M432.9,412.1L434.3,428M763,412.1L763,417.6","M613.5,413.5L614.2,434.3M613.5,413.5L590,415.6M799,414.9L801,419L801,432.2L803.1,433.6L836.3,430.1","M799,414.9L764.4,417.6M911.1,414.9L912.5,435.6M502.1,416.3L493.8,415.6L484.8,417.6L479.2,417L474.4,419L466.8,418.3","M502.1,416.3L501.4,425.3M763,417.6L760.9,419L725.6,422.5M764.4,417.6L767.1,447.4","M318.7,418.3L320.8,432.9L320.8,457.1M466.8,418.3L466.1,426.6M874.4,421.1L873.7,426.6","M725.6,423.9L727,441.2M725.6,423.9L719.4,423.2L717.3,424.6L688.2,426.6M501.4,425.3L504.8,440.5","M501.4,425.3L466.1,426.6M466.1,426.6L434.3,428M688.2,426.6L652.2,432.2","M873.7,426.6L875.1,441.9L876.5,443.3M873.7,426.6L837,429.4M434.3,428L434.3,441.2","M837,430.1L839.1,448.1M652.2,432.9L653.6,443.3L651.6,447.4M652.2,432.9L614.9,434.3","M372,434.3L376.1,434.3M372,434.3L377.5,471.6M372,434.3L358.1,433.6L342.9,434.3L341.5,435.6L341.5,441.9L345,444.6L347.1,450.2L347.8,482.7","M614.2,434.3L591.3,435.6M614.9,434.3L614.9,445.3L619.7,448.1M912.5,435.6L912.5,439.1","M541.5,436.3L574,436.3M540.8,437L518.7,439.1L515.2,441.2L504.8,440.5M541.5,437L542.2,450.9L544.3,455.7L576.8,454.3","M912.5,439.1L913.1,447.4M912.5,439.1L876.5,443.3M504.8,440.5L502.8,442.6L470.9,446L469.6,448.8L470.9,461.2","M727,441.2L729.8,458.5M727,441.2L695.8,443.3L663.3,450.2L655,450.2M876.5,443.3L877.2,461.9L880.6,466.1","M434.9,445.3L435.6,461.2M651.6,447.4L655,450.2M651.6,447.4L619.7,448.1","M767.1,447.4L802.4,441.2L803.1,451.6M767.1,447.4L765.7,453.6L763.7,455L729.8,458.5M619.7,448.1L617.6,450.9L617.6,457.8","M839.1,448.1L839.1,464M839.1,448.1L803.1,451.6M292.4,450.2L302.8,452.9L311.1,457.8L320.8,457.1","M655,450.2L655.7,454.3L653.6,460.6L655.7,467.5M803.1,451.6L804.5,468.9M924.9,453.6L923.5,457.1L914.5,457.1","M320.8,457.1L322.8,461.9L324.2,477.9M914.5,457.1L913.8,469.6L910.4,471.6M729.8,458.5L731.1,477.2","M729.8,458.5L699.3,461.2L673.7,465.4L663.3,468.9L657.1,468.9M470.9,461.2L482,461.9L506.2,459.9L509,470.9M470.9,461.2L469.6,465.4","M578.9,464L544.3,466.1M839.1,464L841.2,466.1L841.9,475.8M839.1,464L804.5,468.9","M440.5,464.7L469.6,465.4M469.6,465.4L470.2,480.6M542.9,466.1L532.5,467.5","M544.3,466.1L545.7,474.4M880.6,466.1L888.9,467.5L888.9,475.1M880.6,466.1L877.2,471.6","M532.5,467.5L509,470.9M655.7,467.5L651.6,468.9L619,469.6M394.1,468.9L377.5,471.6","M657.1,468.9L656.4,476.5M804.5,469.6L805.2,485.5M804.5,469.6L767.1,474.4","M619,470.2L619.7,478.5M619,470.2L595.5,472.3M509,470.9L510.4,499.3","M377.5,471.6L378.2,486.9M877.2,471.6L878.5,476.5M877.2,471.6L841.9,475.8","M910.4,471.6L909,477.9M910.4,471.6L904.8,471.6L895.8,475.1L888.9,475.1M579.6,473.7L545.7,474.4","M545.7,474.4L548.4,488.9M767.1,474.4L769.2,487.5L769.9,509.7M767.1,474.4L731.1,477.2","M888.9,475.1L884.8,481.3M656.4,476.5L658.5,495.8M656.4,476.5L651.6,477.9","M878.5,476.5L884.8,481.3M731.1,477.2L728.4,480.6M651.6,477.9L619.7,478.5","M909,477.9L906.9,478.5L902.8,485.5L902.8,488.2M619.7,478.5L623.2,500.7L622.5,515.9M728.4,480.6L728.4,484.8","M728.4,480.6L694.5,481.3L693.8,488.9M884.8,481.3L885.5,498.6M728.4,484.8L731.8,487.5L731.8,492.4","M728.4,484.8L721.5,488.2L693.8,488.9M842.6,486.2L843.9,500M693.8,488.9L686.2,491.7L658.5,495.8","M806.6,490.3L806.6,505.5M549.1,493.8L548.4,502.8L549.8,509.7M904.2,494.5L917.3,500","M471.6,495.8L472.3,501.4L474.4,502.8M658.5,495.8L659.2,511.1L660.6,513.1M732.5,497.9L732.5,513.8","M885.5,498.6L895.2,505.5L907.6,523.5M885.5,498.6L881.3,503.5L881.3,518M510.4,499.3L511.8,505.5","M510.4,499.3L474.4,502.8M474.4,502.8L476.5,520.1M843.9,504.2L845.3,506.9L844.6,511.1","M511.8,505.5L513.1,515.2M806.6,505.5L769.9,509.7M808.7,506.2L832.2,504.8L833.6,511.1","M808.7,506.2L810,513.1L823.9,513.1L833.6,511.1M583.7,508.3L582.4,509.7L549.8,509.7M769.9,509.7L772,528.4","M769.9,509.7L733.9,513.8M549.8,511.1L551.2,547.1M549.8,511.1L513.1,515.2","M833.6,511.1L844.6,511.1M844.6,511.1L845.3,521.5M660.6,513.1L694.5,508.3L695.2,515.2","M660.6,513.1L659.9,522.1M732.5,513.8L713.1,515.9L695.2,515.2M733.9,513.8L734.6,530.4","M513.1,515.9L513.1,530.4M513.1,515.9L477.2,520.8M622.5,515.9L623.9,524.9","M622.5,515.9L599.7,517.3M693.8,517.3L688.9,516.6L688.2,518M688.2,518L660.6,522.1","M881.3,518L883.4,536M881.3,518L864.7,518.7L860.6,520.1L858.5,523.5M445.3,520.1L476.5,520.1","M477.2,520.8L475.8,533.9M845.3,521.5L847.4,523.5M845.3,521.5L838.4,521.5L837,522.8L826,522.1L822.5,524.2L810.7,523.5L808.7,524.9","M659.9,522.1L623.9,524.9M660.6,522.1L660.6,529.8L663.3,540.1M847.4,523.5L858.5,523.5","M847.4,523.5L848.1,534.6M858.5,523.5L859.9,524.9L859.2,533.9L848.1,534.6M907.6,523.5L909.7,533.2","M623.9,524.9L623.9,533.2M808.7,524.9L809.3,547.1M808.7,524.9L772,528.4","M772,529.1L772.7,549.1M772,529.1L735.3,531.1M734.6,530.4L729.8,531.1","M725.6,531.1L729.8,531.1M725.6,531.1L693.1,534.6M735.3,531.1L736,544.3L734.6,547.8","M623.9,533.2L626.6,543.6M909.7,533.2L914.5,533.2L917.3,536L919.4,559.5L921.5,562.3L922.1,570.6L928.4,569.9L931.8,567.8L934.6,569.2L944.3,567.8L945.7,564.4M909.7,533.2L905.5,535.3L883.4,536","M693.1,534.6L692.4,536L685.5,537.4L663.3,540.1M848.1,534.6L844.6,539.4M883.4,536L884.8,558.8","M844.6,539.4L846.7,554M844.6,539.4L838.4,538.8L826,542.2L826,550.5M663.3,540.1L626.6,543.6","M942.9,540.8L942.9,542.9L936.7,546.4L936.7,550.5L938.8,556.1L945.7,564.4M626.6,543.6L625.3,553.3L602.4,553.3M585.1,544.3L551.2,547.1","M551.2,547.1L551.9,563.7M551.2,547.1L520.1,551.9M734.6,547.8L692.4,552.6","M958.1,560.2L955.4,562.3L945.7,564.4M551.9,563.7L569.2,565.1M551.9,563.7L533.9,568.5","M584.4,563.7L569.2,565.1M569.2,565.1L572.7,601M533.9,568.5L535.3,585.1L536.7,587.2L536,593.4L538.8,604.5L572.7,601","M533.9,568.5L523.5,567.8L520.8,569.2M520.8,569.2L522.1,586.5M895.8,570.6L907.6,571.3","M515.9,573.4L517.3,585.1L522.1,586.5M966.4,573.4L966.4,576.1L969.2,579.6L969.2,583.7M522.1,586.5L524.9,621.8","M587.9,599L578.2,601M578.2,601L573.4,601.7M573.4,601.7L574.7,619.7","M924.2,530.4L926.3,530.4L933.9,538.8L933.2,542.9L928.4,542.9L924.9,540.1L922.8,536L924.2,530.4M304.8,269.6L304.8,270.2M305.5,269.6L305.5,270.2","M824.6,295.8L825.3,298.6M788.6,305.5L789.3,308.3M729.8,311.8L725.6,313.1","M295.2,327L288.9,327.7M681.3,345L682.7,347.8M349.1,368.5L350.5,372.7","M703.5,393.4L705.5,397.6M786.5,380.3L781,381.7M612.8,403.8L612.8,404.5","M711.8,405.2L716.6,404.5M613.5,403.8L613.5,404.5M520.8,405.2L515.9,405.9","M836.3,429.4L837,429.4M540.8,436.3L540.8,437M836.3,430.1L837,430.1","M434.3,441.2L434.9,445.3M541.5,436.3L541.5,437M805.2,485.5L806.6,490.3","M548.4,488.9L549.1,493.8M731.8,492.4L732.5,497.9M843.9,500L843.9,504.2","M345,180.3L345.6,177.4M301.4,184.4L301.4,181M268.2,199L266,199.5","M270.9,234.9L267,234.9M422.5,230.8L423.2,234M418.3,248.1L422.2,248.9","M554,251.6L553.8,248M273,252.9L267.5,253.3M483.4,268.2L483.4,264.2","M270.9,271.6L268,271.7M810,276.5L812.3,271M792,288.2L788.9,288.6","M273,289.6L268.5,289.7M787.9,292.4L787.7,289.1M750.5,293.1L750.5,291","M714.5,299.3L714.5,295.9M695.2,300.7L694.5,295.9M677.2,302.1L676.7,298.4","M681.3,335.3L681.4,336M601,307.6L600.8,305.6M896.5,313.1L900.3,311.6","M580.3,326.3L576.9,326.7M277.2,328.4L271.2,328.8M899.3,331.8L902.2,331.8","M582.4,344.3L578.7,344.8M567.8,365.1L573.4,365.6M296.5,370.6L296.5,377.3","M703.5,372L703.5,370.6M275.8,376.8L275.3,374.1M903.5,378.2L906.5,377.9","M585.8,381L582.4,381.3M570.6,381L575.2,379.5M908.3,389.3L908.1,385","M587.2,397.6L584.1,397.8M284.1,401.7L281,402M724.9,403.8L718.9,404.5","M588.6,406.6L585,406.9M572,409.3L576.6,409.2M590,415.6L585.9,416","M347.8,482.7L347.9,485.5M591.3,435.6L587.9,435.8M574,436.3L579.5,436.3","M576.8,454.3L582,454.1M924.9,453.6L930.5,451.7M324.2,477.9L324.5,481.8","M578.9,464L583.3,463.7M440.5,464.7L435,464.6M394.1,468.9L398,468.3","M595.5,472.3L591.6,472.6M579.6,473.7L584.7,473.6M917.3,500L922.7,502.3","M583.7,508.3L586.7,508.2M599.7,517.3L596.1,517.5M445.3,520.1L438.8,520.1","M475.8,533.9L475.3,538.9M809.3,547.1L809.4,550.6M772.7,549.1L772.8,552.5","M846.7,554L847.5,559.4M826,550.5L826,554.4M942.9,540.8L946.2,537.8","M602.4,553.3L597.9,553.3M585.1,544.3L588.5,544M520.1,551.9L515.9,552.5","M958.1,560.2L963.9,558.2M584.4,563.7L588.6,563.3M515.9,573.4L515.5,569.9","M524.9,621.8L525.2,625.1M587.9,599L590.3,598.5M574.7,619.7L574.9,622"].join(""),An=n=>"M"+n.map(e=>e.join(",")).join("L")+"Z",v0=n=>"M"+n.map(e=>e.join(",")).join("L"),S0=[[551,298,1054,710],[73,106,530,849],[211,150,1023,614],nn[3].bounds],E0=[[760,420],[1002,425],[1245,428],[1475,434],[809,580],[1009,614],[1250,596],[1470,585],[817,793]];function Fr({x:n,y:e,w:t,h:i,fromX:r=n,fromY:s,sourceW:a=t,sourceH:o=i}){return V.jsx("g",{transform:`translate(${n} ${e}) scale(${t} ${i})`,children:V.jsx("g",{mask:"url(#feather)",children:V.jsx("svg",{width:1,height:1,overflow:"hidden",viewBox:[r,s,a,o].join(" "),preserveAspectRatio:"none",children:V.jsx("use",{href:"#aerial"})})})})}function y0(){return V.jsxs("g",{clipPath:"url(#landmass)",pointerEvents:"none",opacity:".92",children:[V.jsxs("defs",{children:[V.jsxs("linearGradient",{id:"falloff",children:[V.jsx("stop",{stopColor:"black"}),V.jsx("stop",{offset:".14",stopColor:"white"}),V.jsx("stop",{offset:".86",stopColor:"white"}),V.jsx("stop",{offset:"1",stopColor:"black"})]}),V.jsx("linearGradient",{id:"falloffY",href:"#falloff",x2:"0",y2:"1"}),V.jsx("mask",{id:"featherX",maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"1",height:"1",maskContentUnits:"userSpaceOnUse",children:V.jsx("rect",{width:"1",height:"1",fill:"url(#falloff)"})}),V.jsx("mask",{id:"feather",maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"1",height:"1",maskContentUnits:"userSpaceOnUse",children:V.jsx("rect",{width:"1",height:"1",fill:"url(#falloffY)",mask:"url(#featherX)"})})]}),V.jsxs("g",{filter:"url(#land-colour)",children:[V.jsx("use",{href:"#aerial"}),E0.map(([n,e],t)=>V.jsx(Fr,{x:n-57,y:e-18,w:114,h:36,fromY:e-47,sourceH:31},t)),V.jsx(Fr,{x:1051,y:298,w:274,h:75,fromY:366,sourceH:42}),V.jsx(Fr,{x:634,y:331,w:89,h:69,fromX:767,fromY:353,sourceH:50}),V.jsx(Fr,{x:724,y:924,w:170,h:93,fromX:772,fromY:849,sourceW:81,sourceH:79})]})]})}function Us(n,e){return e.kind==="private"?"url(#private)":e.kind==="water"?"url(#water)":e.kind==="reserve"?e.id===3?"#527dde":e.name.includes("yellow")?"#f6d356":"#54c56a":n===1?[1,2,6,7].includes(e.id)?"url(#sun)":"url(#ochre)":n===2?e.id===1?"url(#sage)":"url(#mint)":n===3?e.id<=2?"url(#sky)":e.id<=4?"url(#periwinkle)":"url(#mauve)":["#83ab63","#9dbb6e","#83a864"][e.id%3]}function T0({index:n}){const e=nn[n],t=n===0?[[[740,323],[882,333],[875.5,843]],[[881,511],[1558,519.5]]]:n===1?[[[400,833],[400,441],[416,391],[370,382],[370,196]],[[230,123],[346,187],[483,217]],[[215,196],[370,196]],[[193,335],[370,335]],[[262,198],[263,419]],[[370,382],[370,421]]]:n===2?[...e.roads,[[590,561],[812,555],[882,567],[923,580],[971,594],[991,601],[1021,603]]]:e.roads,i=s=>n===1?s===0?12:8:n===2&&s===3?5:n===3&&s===2?11.5:e.roadWidth,r=t.map(v0);return V.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"butt",pointerEvents:"none",clipPath:n===0?"url(#landmass)":void 0,children:[r.map((s,a)=>V.jsx("path",{d:s,stroke:"#eee8c5",strokeWidth:i(a)+2},a)),r.map((s,a)=>V.jsx("path",{d:s,stroke:"#3a4749",strokeWidth:i(a)},a)),r.map((s,a)=>V.jsx("path",{d:s,stroke:"#f7f2ce",opacity:".86",strokeWidth:i(a)*.07,strokeDasharray:i(a)*.6+" "+i(a)*.58},a))]})}function b0(n){let e=n*4874+877;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}const i=[];for(const r of nn[n].plots.filter(s=>s.kind==="build"))for(let s=0;s<r.outline.length;s++){const[a,o]=r.outline[s],[c,l]=r.outline[(s+1)%r.outline.length],d=Math.hypot(c-a,l-o),f=r.outline.reduce((p,[g,v],m)=>{const[h,A]=r.outline[(m+1)%r.outline.length];return p+g*A-h*v},0)>0?1:-1;for(let p=t()*26+7;p<d-7;p+=t()*32+24){if(t()<(n===2?.57:.28))continue;const g=2+Math.floor(4*t());for(let v=0;v<g;v++){const m=(n===0?5.5:n===2?2.45:n===3?6.7:3.2)*(.65+t()*.55),h=p+v*m*1.18;if(h>d-3)break;const A=f*m*(1.6+t()*1.7),y=a+((c-a)*h-(l-o)*A)/d,S=o+((l-o)*h+(c-a)*A)/d;i.push(V.jsx("use",{href:"#leaf"+v%3,transform:"translate("+y.toFixed(2)+" "+S.toFixed(2)+") scale("+m.toFixed(2)+")"},i.length))}}}return i}const A0=qe.memo(function({index:e,trees:t,lines:i,labels:r,onOpen:s}){const a=nn[e],o=a.plots.filter(u=>u.kind==="build"),c=e===0?An(La.outline):o.map(u=>An(u.outline)).join(" "),l=e===0?2.2:e===1?1.5:e===3?3:1.25,d=t?b0(e):null;return V.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",className:"artwork",viewBox:S0[e].join(" "),preserveAspectRatio:"xMidYMid meet","aria-label":a.name+" site plan",children:[V.jsxs("defs",{children:[V.jsx("clipPath",{id:"landmass",children:V.jsx("path",{d:c})}),V.jsx("clipPath",{id:"fields",children:o.map(u=>V.jsx("path",{d:An(u.outline)},u.id))}),e===0&&V.jsx("image",{id:"aerial",href:a.reference,width:"1600",height:"1131"}),V.jsx("filter",{id:"land-colour",x:"0%",y:"0%",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:V.jsx("feColorMatrix",{values:"1.93 -.20 -.2 0 -.72  .06 1.93 -.27 0 -.67 -.07 0 1.51 0 -.47 0 0 0 1 0"})}),[["sun","#f3e6a2","#d6dc86"],["ochre","#f8d382","#e2ac63"],["sage","#c6d999","#98bb7f"],["mint","#a2cc99","#7ab59c"],["water","#6ac9df","#2f96c8"],["private","#efac91","#dc8a78"],["sky","#b8e6f5","#7db9dd"],["periwinkle","#c5caf7","#929fdd"],["mauve","#e9bddd","#c38dbd"]].map(([u,f,p])=>V.jsxs("linearGradient",{id:u,x1:"0",x2:".6",y1:"0",y2:"1",children:[V.jsx("stop",{stopColor:f}),V.jsx("stop",{offset:"1",stopColor:p})]},u)),e===3&&V.jsx("pattern",{id:"survey-hatch",width:"9",height:"9",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:V.jsx("path",{d:"M2 0V9",stroke:"#fff",strokeWidth:"1.6",opacity:".22"})}),["#326749","#438357","#5b9251"].map((u,f)=>V.jsxs("g",{id:"leaf"+f,children:[V.jsx("ellipse",{cx:".55",cy:".55",rx:"1.12",ry:".9",fill:"#183b29",fillOpacity:".26"}),V.jsx("path",{d:"M-1 0L-.65-.76 .16-1 .85-.53 1 .23 .45 1 -.53 .86Z",fill:u}),V.jsx("path",{d:"M-1 0L-.65-.76 .16-1 .47-.34 -.06 .4 -.53 .86Z",fill:"#b2d667",fillOpacity:".58"})]},f)),V.jsx("pattern",{id:"protected",width:"8",height:"8",patternUnits:"userSpaceOnUse",patternTransform:"rotate(36)",children:V.jsx("path",{stroke:"#955143",strokeOpacity:".28",strokeWidth:"2",d:"M1 0V8"})})]}),V.jsxs("g",{strokeLinejoin:"round",children:[o.map(u=>V.jsx("path",{d:An(u.outline),fill:Us(e,u),strokeWidth:e===1?1:0,stroke:Us(e,u)},u.id)),e===0&&V.jsx(y0,{}),e===2&&V.jsx("path",{clipPath:"url(#fields)",d:x0,fill:"none",stroke:"#456e55",strokeWidth:".85",opacity:".79"}),e===3&&V.jsx("path",{d:c,fill:"url(#survey-hatch)",pointerEvents:"none"}),V.jsx("g",{clipPath:"url(#fields)",pointerEvents:"none",children:d}),i&&o.map(u=>V.jsx("path",{d:An(u.outline),strokeWidth:l,stroke:e===1?"#b57642":e===3?"#f9faff":"#fff1c2",fill:"none"},u.id)),V.jsx(T0,{index:e}),a.plots.filter(u=>u.kind!=="build").map(u=>V.jsxs("g",{children:[V.jsx("path",{d:An(u.outline),stroke:u.kind==="private"?"#bd7462":"#fff1c2",strokeWidth:l,fill:Us(e,u)}),u.kind==="private"&&V.jsx("path",{d:An(u.outline),fill:"url(#protected)"})]},u.id)),i&&e===0&&V.jsx("path",{d:c,stroke:"#ffce76",strokeWidth:"4.2",fill:"none"}),V.jsx("g",{"data-targets":"true",children:a.plots.map(u=>V.jsx("path",{"data-id":u.id,d:An(u.outline),role:"button","aria-label":Pn(u),tabIndex:0,className:"site-parcel",fill:"transparent",onClick:()=>s(u.id),onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),s(u.id))},children:V.jsx("title",{children:Pn(u)})},u.id))}),r&&V.jsx(g0,{index:e,choose:s})]})]})}),L0=qe.forwardRef((n,e)=>{const t=qe.useRef(null),i=qe.useRef(null),r=qe.useRef({x:0,y:0,k:1}),s=qe.useRef(!1),a=qe.useRef(new Map);function o(){const u=t.current.getBoundingClientRect(),f=r.current,p=(g,v)=>Math.sign(g)*Math.min(Math.abs(g),v*Math.max(0,f.k-1)/2);f.x=p(f.x,u.width),f.y=p(f.y,u.height),i.current.style.setProperty("--label-zoom",String(Math.min(1,1.5/f.k))),i.current.style.transform="translate("+f.x+"px,"+f.y+"px) scale("+f.k+")"}function c(u,f=0,p=0){const g=r.current,v=Math.max(.65,Math.min(8,g.k*u));g.x=f+(g.x-f)*v/g.k,g.y=p+(g.y-p)*v/g.k,g.k=v,o()}function l(){r.current={x:0,y:0,k:1},o()}qe.useImperativeHandle(e,()=>({zoom:c,reset:l})),qe.useEffect(()=>{const u=t.current,f=p=>{p.preventDefault();const g=u.getBoundingClientRect();c(Math.exp(-Math.max(-180,Math.min(180,p.deltaY*(p.deltaMode===1?16:1)))*.002),p.clientX-g.x-g.width/2,p.clientY-g.y-g.height/2)};return u.addEventListener("wheel",f,{passive:!1}),()=>u.removeEventListener("wheel",f)},[]);const d=u=>{a.current.delete(u.pointerId)};return V.jsx("div",{ref:t,className:"map-viewport",onPointerDown:u=>{if(u.button!==0)return;const f=a.current;s.current=!!f.size,f.set(u.pointerId,[u.clientX,u.clientY]),u.target.setPointerCapture(u.pointerId)},onPointerMove:u=>{const f=a.current,p=f.get(u.pointerId);if(!p)return;const g=u.clientX-p[0],v=u.clientY-p[1];if(!(!s.current&&Math.hypot(g,v)<5)){if(s.current=!0,f.size===2){const m=[...f.values()].find(h=>h!==p);c(Math.hypot(m[0]-u.clientX,m[1]-u.clientY)/Math.max(1,Math.hypot(m[0]-p[0],m[1]-p[1])))}r.current.x+=g/f.size,r.current.y+=v/f.size,f.set(u.pointerId,[u.clientX,u.clientY]),o()}},onClickCapture:u=>{s.current&&u.detail&&u.stopPropagation()},onPointerUp:d,onPointerCancel:d,onLostPointerCapture:d,children:V.jsx("div",{ref:i,className:"map-inner",children:V.jsx(A0,{...n})})})});function Ra(n){return new Promise((e,t)=>n.toBlob(i=>i?e(i):t(new Error("PNG export unavailable")),"image/png"))}async function w0(n){var l;const e=n.cloneNode(!0);(l=e.querySelector("[data-targets]"))==null||l.remove();const t=e.querySelector("image");if(t&&!t.href.baseVal.startsWith("data:")){const d=await fetch(t.href.baseVal);if(!d.ok)throw Error("Aerial unavailable");const u=await d.blob(),f=await new Promise((p,g)=>{const v=new FileReader;v.onload=()=>p(v.result),v.onerror=()=>g(v.error),v.readAsDataURL(u)});t.setAttribute("href",f)}const{width:i,height:r}=n.viewBox.baseVal,s=3600/Math.max(i,r),a=document.createElement("canvas");a.width=Math.round(i*s),a.height=Math.round(r*s),e.setAttribute("width",String(a.width)),e.setAttribute("height",String(a.height));const o=new XMLSerializer().serializeToString(e),c=URL.createObjectURL(new Blob([o],{type:"image/svg+xml;charset=utf-8"}));try{const d=new Image;return d.src=c,await d.decode(),a.getContext("2d").drawImage(d,0,0),await Ra(a)}finally{URL.revokeObjectURL(c)}}async function R0(n){var s;const e=(s=document.querySelector("#active-plot"))==null?void 0:s.getAttribute("d"),t=document.querySelector("svg.pins");if(!e&&!t)return Ra(n);const i=document.createElement("canvas");i.width=n.width,i.height=n.height;const r=i.getContext("2d");if(r.drawImage(n,0,0),r.scale(n.width/n.clientWidth,n.height/n.clientHeight),e){const a=new Path2D(e);a.rect(0,0,n.clientWidth,n.clientHeight),r.globalCompositeOperation="source-atop",r.fillStyle="rgba(7,25,28,.43)",r.fill(a,"evenodd"),r.globalCompositeOperation="source-over";const o=new Path2D(e);r.lineJoin="round",r.lineWidth=5,r.strokeStyle="#ffad31",r.stroke(o),r.lineWidth=1.7,r.strokeStyle="#fff8d2",r.stroke(o)}if(t){const a=t.cloneNode(!0);a.setAttribute("viewBox","0 0 "+n.clientWidth+" "+n.clientHeight),a.setAttribute("width",String(i.width)),a.setAttribute("height",String(i.height));const o=new XMLSerializer().serializeToString(a),c=URL.createObjectURL(new Blob([o],{type:"image/svg+xml;charset=utf-8"}));try{const l=new Image;l.src=c,await l.decode(),r.resetTransform(),r.drawImage(l,0,0)}finally{URL.revokeObjectURL(c)}}return Ra(i)}async function C0(n){const e=document.querySelector("svg.artwork"),t=document.querySelector("canvas");if(!e&&!t)throw Error("Map not ready");const i=e?await w0(e):await R0(t),r=document.createElement("a");r.download=n+".png",r.href=URL.createObjectURL(i),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4)}const P0={play:"M6 4Q6 2.7 7.3 3.5L20 11.1Q21.3 12 20 12.9L7.3 20.5Q6 21.3 6 20Z",hub:"M2 21H22M4 21V10H9M15 10H20V21M9 21V3H15V21M12 7V8M12 11V12M12 15V16M6.5 13V14M17.5 13V14M6.5 17V18M17.5 17V18",download:"M12 3V15M7 10 12 15 17 10M4 15V20H20V15",expand:"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14",eye:"M2 12Q6 4 12 4T22 12Q18 20 12 20T2 12ZM15.5 12A3.5 3.5 0 1 0 8.5 12A3.5 3.5 0 1 0 15.5 12",eyeOff:"M3 3L21 21M9 5Q17 3 22 12Q21 14 19 16M15 19Q7 21 2 12Q3 9 6 7M9 10Q7 16 14 15",arrowLeft:"M20 12H4M11 5 4 12 11 19",focus:"M8 3H4V8M16 3H20V8M20 16V21H16M8 21H4V16M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",plan:"M3 5 9 3 15 5 21 3V19L15 21 9 19 3 21ZM9 3V19M15 5V21",cube:"M12 2 21 7V17L12 22 3 17V7ZM12 22V12L3 7M12 12 21 7M7.5 4.5 16.5 9.5",road:"M3 21 8 3M21 21 16 3M12 3V6M12 10V14M12 18V21",top:"M3 3H21V21H3ZM11 3V21M11 14H21M3 9H11",plus:"M5 12H19M12 5V19",minus:"M5 12H19",reset:"M3.5 4V10H9.5M3.5 10A8.5 8.5 0 1 1 5.5 18",full:"M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15",close:"M5 5 19 19M5 19 19 5",exit:"M4 9H9V4M15 4V9H20M4 15H9V20M15 20V15H20",layers:"M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17",growth:"M3 3V21H21M7 17V12M12 17V9M17 17V6M6 8 11 5 14 6 21 2",info:"M21 12A9 9 0 1 0 3 12A9 9 0 1 0 21 12ZM12 11V16M12 7V7.3",tree:"M12 21V12M9 21H15M8.5 16.5A4.5 4.5 0 0 1 6 8.2A6 6 0 0 1 18 8.2A4.5 4.5 0 0 1 15.5 16.5M9 12 12 15 15 12",boundary:"M3 3H7V7H3ZM17 3H21V7H17ZM17 17H21V21H17ZM3 17H7V21H3ZM7 5H17M19 7V17M17 19H7M5 7V17",label:"M3 4H21V17H9L5 21V17H3ZM7 8.5H17M7 12.5H13",factory:"M2 20V4H5L6 12 13 8V12L21 8V20ZM6 16H8M12 16H14M17 16H18",truck:"M3 17H2V5H15V17H8M15 9H19L22 13V17H21M15 17H17M8 17A2.5 2.5 0 1 0 3 17A2.5 2.5 0 1 0 8 17ZM21 17A2 2 0 1 0 17 17A2 2 0 1 0 21 17Z",down:"M6 9 12 15 18 9",check:"M4 12 10 18 20 6",pin:"M12 22C8 17 4 13 4 9A8 8 0 1 1 20 9C20 13 16 17 12 22ZM15 9A3 3 0 1 0 9 9A3 3 0 1 0 15 9Z",mouse:"M12 3C7 3 5 6 5 10V14C5 18 7 21 12 21S19 18 19 14V10C19 6 17 3 12 3ZM12 7V10"};function Pt({name:n}){return V.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",className:"icon",children:V.jsx("path",{d:P0[n]})})}const el=[["trees","Trees","tree"],["boundary","Boundaries","boundary"],["building","Buildings","factory"],["vehicles","Vehicles","truck"],["labels","Plot labels","label"]],D0=[["3D view","cube"],["Top view","top"],["Road view","road"]];function Zt({name:n,icon:e,click:t,pressed:i}){return V.jsx("button",{title:n,"aria-label":n,"aria-pressed":i,onClick:t,children:V.jsx(Pt,{name:e})})}function U0({onBack:n,initialSiteIndex:e=0}){var Be;const[t,i]=qe.useState(e>=0&&e<nn.length?e:0),[r,s]=qe.useState(!0),[a,o]=qe.useState(0),[c,l]=qe.useState("3D view"),[d,u]=qe.useState(wn),[f,p]=qe.useState(Vr),g=r?d:f,v=r?u:p,m=el.every(([O])=>d[O]),h=qe.useRef(null),[A,y]=qe.useState(!1),[S,R]=qe.useState(!1),[w,P]=qe.useState(""),[L,M]=qe.useState(!1),[_,b]=qe.useState(0),D=nn[t],F=qe.useRef(null),I=qe.useRef(null),k=qe.useRef(),B=qe.useRef(),Q=qe.useRef(null),z=qe.useRef(),ne=qe.useRef(),ie=qe.useRef(null),de=qe.useRef(null),ge=qe.useRef(null),_e=qe.useRef({layers:g,id:a,clean:S});_e.current={layers:g,id:a,clean:S};const Fe=qe.useRef(null),Z=D.plots.filter(O=>O.id===a),H=qe.useRef(""),K=qe.useRef({x:0,y:0,drag:!1});function fe(O){var ye,Ne,Re;const E=F.current;if(!E)return;const{id:x,layers:N}=_e.current,j=E.clientWidth,q=E.clientHeight,Y=D.plots.find(te=>te.id===x),xe=ne.current;if(ne.current=O,xe&&(xe.yaw!==O.yaw||xe.tilt!==O.tilt||xe.zoom!==O.zoom)&&ve(),ie.current&&ge.current){const te=Y?Zo(O,Y.outline):"";(ie.current.getAttribute("d")!==te||ge.current.dataset.size!==`${j}x${q}`)&&(ie.current.setAttribute("d",te),ge.current.setAttribute("d",te?`M0 0H${j}V${q}H0Z${te}`:""),ge.current.dataset.size=`${j}x${q}`)}const ce=((ye=B.current)==null?void 0:ye.progress)??1;if(h.current){const te=h.current,Ee=ce<1?`scaleX(${ce.toFixed(4)})`:"scaleX(0)";te.style.transform!==Ee&&(te.style.transform=Ee)}if(!I.current||!N.labels)return;const Ae=(((Ne=B.current)==null?void 0:Ne.labelOpacity)??1).toFixed(3);I.current.getAttribute("opacity")!==Ae&&(I.current.setAttribute("opacity",Ae),I.current.style.visibility=Ae==="0.000"?"hidden":"visible");const we=O.project(0,0,0),ae=[t,x,j,q,O.yaw,O.tilt,O.zoom,we.x,we.y,N.building,_e.current.clean].join("|");H.current===ae&&((Re=I.current.firstElementChild)!=null&&Re.hasAttribute("transform"))||(M0(I.current,O,t,x,j,q,N.building,_e.current.clean),H.current=ae)}function ve(){var O,E;(O=de.current)!=null&&O.hasAttribute("d")&&de.current.removeAttribute("d"),(E=F.current)!=null&&E.style.cursor&&(F.current.style.cursor="")}function Se(O){if(!z.current||!ne.current||!F.current||S)return 0;const E=F.current.getBoundingClientRect();return z.current.pick(ne.current,O.clientX-E.left,O.clientY-E.top)}function Ie(O){var N;if(O.buttons||O.pointerType!=="mouse")return;const E=Se(O),x=E!==a&&D.plots.find(j=>j.id===E);if(!x){ve();return}(N=de.current)==null||N.setAttribute("d",Zo(ne.current,x.outline)),F.current.style.cursor="pointer"}qe.useEffect(()=>{if(!(!r||!F.current)){P("");try{const O=p0(t);B.current=O,O.setLayers(_e.current.layers);const E=Fm(D,O.parts);z.current=E;const x=Dm(F.current,fe,(N,j)=>{if(_e.current.clean)return{side:8,top:8,bottom:8};if(j<=530&&N>j)return{side:46,top:53,bottom:53};if(N<=760)return{side:3,top:115,bottom:80};const q=Math.min(36,Math.max(17,N*.0215))+52;return{side:q,top:q,bottom:q}});return k.current=x,x.setParts(O.parts,O.update),x.focus(ke(E,c,a)),()=>{x.destroy(),k.current=void 0,B.current=void 0,z.current=void 0,ne.current=void 0}}catch(O){console.error(O),P("Unable to render the model.")}}},[t,r,_]),qe.useEffect(()=>{var O,E;(O=B.current)==null||O.setLayers(g),(E=k.current)==null||E.invalidate()},[g,a]),qe.useEffect(()=>{var O;ve(),(O=k.current)==null||O.resize()},[S]),qe.useEffect(()=>{const O=()=>M(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",O),()=>document.removeEventListener("fullscreenchange",O)},[]);function ke(O,E,x,N){const j=O.view(t,E,x,N),q=F.current;return!N&&E==="3D view"&&q&&q.clientHeight>q.clientWidth*1.45&&(j.yaw=[76,17,78,-11][t],j.tilt=[53,49,52,52][t]),j}function C(O){u(wn),p(Vr),i(O),o(0),l("3D view"),y(!1),P("")}function Oe(){var E;const O=B.current;!O||!r||a||(y(!1),ve(),m?(O.reset(),u(wn)):(O.play(),u(Vr)),(E=k.current)==null||E.invalidate())}function G(O,E,x=!1){var j;l(O),ve();const N=z.current;N&&((j=k.current)==null||j.focus(ke(N,O,E,x?ne.current:void 0)))}function le(O){if(o(O),y(!1),P(""),!r){u(wn),l("3D view"),s(!0);return}G(c,O,O!==0)}function oe(){var x,N;const O=(x=B.current)==null?void 0:x.hub;if(!O)return;o(O.parcel),l("3D view"),y(!1),ve(),g.building||v(j=>({...j,building:!0}));const E=[];for(const j of[O.x-O.w/2,O.x+O.w/2])for(const q of[O.z-O.d/2,O.z+O.d/2])E.push(j,0,q,j,O.height,q);(N=k.current)==null||N.focus({yaw:22,tilt:29,zoom:.78,fit:new Float32Array(E)})}function Ce(){var O;r?G(c,a):(O=Q.current)==null||O.reset()}function ue(O){var E,x;r?(E=k.current)==null||E.zoomBy(O):(x=Q.current)==null||x.zoom(O)}qe.useEffect(()=>{const O=E=>{var x;(x=Fe.current)!=null&&x.open||E.altKey||E.metaKey||E.ctrlKey||E.target instanceof HTMLSelectElement||(E.key==="Escape"&&(S?R(!1):A?y(!1):a&&le(0)),(E.key==="Home"||E.key==="0")&&Ce(),E.key.toLowerCase()==="h"&&R(N=>!N),!(E.target instanceof HTMLCanvasElement)&&((E.key==="+"||E.key==="=")&&ue(1.22),E.key==="-"&&ue(.819672131147541)))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)});async function se(){const O=["Mannur","Valasaivettikadu","Varanavasi-Kunnavakkam","Melnallathur"][t]+(a&&r?"-"+a:"")+(r?g.building?"-3D":"-Landscape":"-Plan");try{await C0(O)}catch(E){console.error(E),P("Image export failed."),setTimeout(()=>P(""),3e3)}}return V.jsxs("div",{className:`bx-prog ${S?"clean ":""}${r?"model-mode":"plan-mode"}`,onPointerDown:O=>{K.current={x:O.clientX,y:O.clientY,drag:!O.isPrimary},A&&!O.target.closest(".layer-tools")&&y(!1)},onPointerMove:O=>{Math.hypot(O.clientX-K.current.x,O.clientY-K.current.y)>5&&(K.current.drag=!0)},onClickCapture:O=>{S&&(K.current.drag||R(!1),O.stopPropagation())},children:[V.jsx("div",{className:"grid"}),V.jsx("div",{className:"contours"}),r?V.jsxs("div",{className:"model-space",children:[V.jsx("canvas",{ref:F,tabIndex:0,onPointerMove:Ie,onPointerDown:ve,onPointerLeave:ve,onClick:O=>{if(K.current.drag||S)return;const E=Se(O);(E||a)&&le(E)},"aria-label":"Interactive site model. Tap a plot to focus it. Drag to orbit, pinch or scroll to zoom, Shift and drag to pan."},`${t}-${_}`),V.jsxs("svg",{"aria-hidden":"true",className:"selection",children:[V.jsx("path",{ref:ge,fillRule:"evenodd",fill:"#07191c",opacity:".43"}),V.jsx("defs",{children:V.jsx("path",{ref:ie,id:"active-plot"})}),V.jsx("use",{href:"#active-plot",fill:"none",strokeLinejoin:"round",stroke:"#ffad31",strokeWidth:"5"}),V.jsx("use",{href:"#active-plot",fill:"none",strokeLinejoin:"round",stroke:"#fff8d2",strokeWidth:"1.7"}),V.jsx("path",{ref:de,className:"preview-plot",fill:"#fff6b71a",strokeLinejoin:"round",stroke:"#ffefd3",strokeWidth:"2.1"})]}),g.labels&&V.jsx("svg",{className:"pins",ref:I,opacity:((Be=B.current)==null?void 0:Be.labelOpacity)??1,"aria-label":"Plot names and areas",children:(a?Z:Xl(t)).map(O=>V.jsx(_0,{index:t,plot:O,active:a!==0,choose:le},O.id))})]}):V.jsx(L0,{ref:Q,index:t,onOpen:le,labels:g.labels,trees:g.trees,lines:g.boundary},t),!S&&V.jsxs(V.Fragment,{children:[V.jsxs("header",{children:[V.jsxs("div",{className:"header-left",children:[n&&V.jsxs("button",{type:"button",className:"back-land glass",onClick:n,"aria-label":"Back to Land",children:[V.jsx(Pt,{name:"arrowLeft"}),V.jsx("span",{children:"Land"})]}),V.jsxs("div",{className:"place glass",children:[V.jsx(Pt,{name:"pin"}),V.jsx("span",{children:D.name}),V.jsx(Pt,{name:"down"}),V.jsx("select",{"aria-label":"Choose site",value:t,onChange:O=>{C(+O.target.value),O.target.blur()},children:nn.map((O,E)=>V.jsx("option",{value:E,children:O.name},O.name))})]})]}),V.jsxs("nav",{className:"tabs glass","aria-label":"Site view",children:[V.jsxs("button",{"aria-pressed":!r,onClick:()=>{var O;s(!1),y(!1),P(""),(O=Q.current)==null||O.reset()},children:[V.jsx(Pt,{name:"plan"}),"Site plan"]}),V.jsxs("button",{"aria-pressed":r,onClick:()=>{r||u(wn),s(!0),y(!1),o(0),G("3D view",0)},children:[V.jsx(Pt,{name:"cube"}),"3D model"]})]}),V.jsxs("div",{className:"actions glass",children:[V.jsx(Zt,{name:"Download transparent PNG",icon:"download",click:se}),V.jsx(Zt,{name:"Hide controls · H",icon:"eyeOff",click:()=>{y(!1),R(!0)}}),document.fullscreenEnabled&&V.jsx(Zt,{name:L?"Exit full screen":"Full screen",icon:L?"exit":"full",click:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>R(!0))}})]})]}),V.jsxs("div",{className:"tools glass",children:[V.jsx(Zt,{name:"Zoom in",icon:"plus",click:()=>ue(1.25)}),V.jsx(Zt,{name:"Zoom out",icon:"minus",click:()=>ue(.8)}),V.jsx("span",{}),V.jsx(Zt,{name:"Reset view",icon:"focus",click:Ce}),r&&V.jsx(Zt,{name:"Focus central building",icon:"hub",click:oe})]}),V.jsxs("footer",{children:[V.jsxs("div",{className:"layer-tools",children:[A&&V.jsxs("section",{className:"popup glass",id:"menu",children:[V.jsxs("div",{className:"title",children:[V.jsx("h2",{children:"Layers"}),V.jsx(Zt,{name:"Close panel",icon:"close",click:()=>y(!1)})]}),el.filter(([O])=>r||O==="boundary"||O==="trees"||O==="labels").map(([O,E,x])=>V.jsxs("button",{className:"switch",role:"switch","aria-checked":g[O],onClick:()=>v(N=>({...N,[O]:!N[O]})),children:[V.jsx(Pt,{name:x}),E,V.jsx("span",{className:"toggle"})]},O))]}),V.jsxs("button",{"aria-label":"Layers",className:"layer-trigger glass","aria-expanded":A,onClick:()=>y(!A),children:[V.jsx(Pt,{name:"layers"}),V.jsx("span",{children:"Layers"})]}),r&&!a&&V.jsxs("button",{type:"button",className:`progression glass${m?" complete":""}`,title:m?"Restore the wooded landscape":"Animate the full development and turn on all five layers",onClick:Oe,children:[V.jsx(Pt,{name:m?"reset":"play"}),m?"Reset to trees":"Final progression",V.jsx("span",{"aria-hidden":"true",ref:h})]})]}),r&&V.jsx("nav",{className:"tabs glass camera","aria-label":"Camera",children:D0.map(([O,E])=>V.jsxs("button",{"aria-label":O,title:O,"aria-pressed":c===O,type:"button",onClick:()=>{y(!1),G(O,a)},children:[V.jsx(Pt,{name:E}),V.jsx("span",{children:O})]},O))}),V.jsxs("div",{className:"end",children:[r&&V.jsxs("div",{className:`place plot glass${a?" focused":""}`,children:[a>0?V.jsx("button",{title:"Entire site","aria-label":"Show entire site",onClick:()=>le(0),children:V.jsx(Pt,{name:"arrowLeft"})}):V.jsx(Pt,{name:"boundary"}),V.jsx("span",{title:a?Pn(Z[0]):"Entire site",children:a?Pn(Z[0]):"Entire site"}),V.jsx(Pt,{name:"down"}),V.jsxs("select",{"aria-label":"Choose parcel",value:a,onChange:O=>{le(+O.target.value),O.target.blur()},children:[V.jsx("option",{value:"0",children:"Entire site"}),D.plots.map(O=>V.jsx("option",{value:O.id,children:Pn(O)},O.id))]})]}),V.jsx("div",{className:"glass info",children:V.jsx(Zt,{name:"Site information",icon:"info",click:()=>{var O;return(O=Fe.current)==null?void 0:O.showModal()}})})]})]})]}),w&&V.jsxs("div",{className:"error glass",role:"alert",children:[w,w.includes("render")&&V.jsx("button",{onClick:()=>b(_+1),children:"Retry"})]}),V.jsx("dialog",{ref:Fe,onClick:O=>{var E;O.target===O.currentTarget&&((E=Fe.current)==null||E.close())},children:V.jsxs("section",{children:[V.jsxs("div",{className:"title",children:[V.jsx("h2",{children:D.name}),V.jsx(Zt,{name:"Close information",icon:"close",click:()=>{var O;return(O=Fe.current)==null?void 0:O.close()}})]}),V.jsx("p",{children:D.description}),V.jsx("h3",{children:D.concept}),V.jsxs("p",{children:[D.area,". These illustrative layouts use traced boundaries. Check the original survey for measurements and land status."]}),t===1&&V.jsx("p",{children:"Hatching identifies private land. The blue area is the pond."}),t===2&&V.jsx("p",{children:"Green, blue and yellow parcels remain undeveloped. Fine field lines are approximate. The blue parcel measures 0.28 acres. Yellow parcels total 3.35 acres and green parcels total 2.68 acres. The survey gives no individual sizes for those parcels or the two development zones. The internal roads are proposed."}),t===3&&V.jsx("p",{children:"The six labelled parcels total 64.11 acres. The plan lists 3.7 acres of roads and rounds the total to 68 acres."}),V.jsx("h3",{children:"Map controls"}),V.jsx("p",{children:"Pick a parcel here or on the site plan to zoom to it in 3D. The gold outline marks your selection. Use Entire site or Escape to zoom back out. The building icon takes you to the central building."}),V.jsx("p",{children:"Each 3D site opens with trees and roads. Choose Final progression in Entire site to watch the campus take shape. Reset to trees lets you play it again. The site plan has separate layer controls."}),V.jsx("p",{children:"Drag to rotate, Shift-drag to pan, and pinch or scroll to zoom."}),V.jsx("p",{children:"Press H to hide the controls. Tap the map or press H again to restore them. Downloads keep the visible plot labels. Turn off Plot labels under Layers to export a clean map."}),V.jsx("small",{children:t===0?"Mannur plan and Google Maps imagery supplied by the project team.":"Based on the supplied survey plan."})]})})]})}const I0={mannur:0,valasaivettikadu:1,kunnavakkam:2,melnallathur:3};function O0(){const n=nc(),t=ic().state,i=t!=null&&t.siteSlug?I0[t.siteSlug]??0:0;return rc({title:"Interactive 3D Site Explorer | BhumeX",description:"Explore BhumeX industrial sites in interactive 3D across Mannur, Valasaivettikadu, Varanavasi & Kunnavakkam, and Melnallathur."}),V.jsx(U0,{initialSiteIndex:i,onBack:()=>n((t==null?void 0:t.returnTo)||sc.land)})}export{O0 as default};
