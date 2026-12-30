var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=35899,g=1022,_=1023,v=1026,y=1027,b=1028,x=1029,S=1030,C=1031,w=1033,T=2300,E=2301,D=2302,O=2303,ee=2400,k=2401,A=2402,te=`srgb`,j=`srgb-linear`,M=`linear`,ne=`srgb`,re=7680,ie=2e3;function N(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ae(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function oe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function se(){let e=oe(`canvas`);return e.style.display=`block`,e}var ce={};function le(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ue(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=ue(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=ue(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function de(...e){let t=e.join(` `);t in ce||(ce[t]=!0,P(...e))}function fe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},me=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},he=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ge=Math.PI/180,_e=180/Math.PI;function ve(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(he[e&255]+he[e>>8&255]+he[e>>16&255]+he[e>>24&255]+`-`+he[t&255]+he[t>>8&255]+`-`+he[t>>16&15|64]+he[t>>24&255]+`-`+he[n&63|128]+he[n>>8&255]+`-`+he[n>>16&255]+he[n>>24&255]+he[r&255]+he[r>>8&255]+he[r>>16&255]+he[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function ye(e,t){return(e%t+t)%t}function be(e,t,n){return(1-n)*e+n*t}function xe(e){return 2**Math.floor(Math.log2(e))}function Se(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Ce(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Se(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function we(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Se(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(et.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(et.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ee.copy(this).projectOnVector(e),this.sub(Ee)}reflect(e){return this.sub(Ee.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ee=new R,et=new Te,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return de(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(tt.makeScale(e,t)),this}rotate(e){return de(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(tt.makeRotation(-e)),this}translate(e,t){return de(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(tt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tt=new z,nt=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rt=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),it=function(){let e={enabled:!0,workingColorSpace:j,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=at(e.r),e.g=at(e.g),e.b=at(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ot(e.r),e.g=ot(e.g),e.b=ot(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?M:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[j]:{primaries:t,whitePoint:r,transfer:M,toXYZ:nt,fromXYZ:rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:r,transfer:ne,toXYZ:nt,fromXYZ:rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),e}();function at(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ot(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var st,ct=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{st===void 0&&(st=oe(`canvas`)),st.width=e.width,st.height=e.height;let t=st.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=st}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=at(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(at(t[e]/255)*255):t[e]=at(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},lt=0,ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lt++}),this.uuid=ve(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(dt(r[t].image)):e.push(dt(r[t]))}else e=dt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ct.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var B=0,ft=new R,pt=class r extends me{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=_,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B++}),this.uuid=ve(),this.name=``,this.source=new ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ft).x}get height(){return this.source.getSize(ft).y}get depth(){return this.source.getSize(ft).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pt.DEFAULT_IMAGE=null,pt.DEFAULT_MAPPING=300,pt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ht=class extends me{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gt=class extends ht{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},V=class extends pt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_t=class extends pt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/U.setFromMatrixColumn(e,0).length(),i=1/U.setFromMatrixColumn(e,1).length(),a=1/U.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vt,e,yt)}lookAt(e,t,n){let r=this.elements;return St.subVectors(e,t),St.lengthSq()===0&&(St.z=1),St.normalize(),bt.crossVectors(n,St),bt.lengthSq()===0&&(Math.abs(n.z)===1?St.x+=1e-4:St.z+=1e-4,St.normalize(),bt.crossVectors(n,St)),bt.normalize(),xt.crossVectors(St,bt),r[0]=bt.x,r[4]=xt.x,r[8]=St.x,r[1]=bt.y,r[5]=xt.y,r[9]=St.y,r[2]=bt.z,r[6]=xt.z,r[10]=St.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=U.set(r[0],r[1],r[2]).length(),o=U.set(r[4],r[5],r[6]).length(),s=U.set(r[8],r[9],r[10]).length();i<0&&(a=-a),W.copy(this);let c=1/a,l=1/o,u=1/s;return W.elements[0]*=c,W.elements[1]*=c,W.elements[2]*=c,W.elements[4]*=l,W.elements[5]*=l,W.elements[6]*=l,W.elements[8]*=u,W.elements[9]*=u,W.elements[10]*=u,t.setFromRotationMatrix(W),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},U=new R,W=new H,vt=new R(0,0,0),yt=new R(1,1,1),bt=new R,xt=new R,St=new R,Ct=new H,wt=new Te,Tt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ct.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ct,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wt.setFromEuler(this),this.setFromQuaternion(wt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER=`XYZ`;var Et=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},en=0,tn=new R,nn=new Te,rn=new H,an=new R,on=new R,sn=new R,cn=new Te,ln=new R(1,0,0),un=new R(0,1,0),dn=new R(0,0,1),fn={type:`added`},pn={type:`removed`},mn={type:`childadded`,child:null},hn={type:`childremoved`,child:null},gn=!0,_n=!0,vn=class e extends me{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=ve(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new Tt,r=new Te,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new z}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=gn,this.matrixWorldAutoUpdate=_n,this.matrixWorldNeedsUpdate=!1,this.layers=new Et,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(ln,e)}rotateY(e){return this.rotateOnAxis(un,e)}rotateZ(e){return this.rotateOnAxis(dn,e)}translateOnAxis(e,t){return tn.copy(e).applyQuaternion(this.quaternion),this.position.add(tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ln,e)}translateY(e){return this.translateOnAxis(un,e)}translateZ(e){return this.translateOnAxis(dn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?an.copy(e):an.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),on.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(on,an,this.up):rn.lookAt(an,on,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),nn.setFromRotationMatrix(rn),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(F(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,e,sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return de(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){de(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return de(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_n}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){de(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_n=e}};vn.DEFAULT_UP=new R(0,1,0);var yn=class extends vn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bn={type:`move`},xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Cn={h:0,s:0,l:0},wn={h:0,s:0,l:0};function Tn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=ye(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Tn(i,r,e+1/3),this.g=Tn(i,r,e),this.b=Tn(i,r,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=te){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=te){let n=Sn[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=at(e.r),this.g=at(e.g),this.b=at(e.b),this}copyLinearToSRGB(e){return this.r=ot(e.r),this.g=ot(e.g),this.b=ot(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=te){return it.workingToColorSpace(En.copy(this),e),Math.round(I(En.r*255,0,255))*65536+Math.round(I(En.g*255,0,255))*256+Math.round(I(En.b*255,0,255))}getHexString(e=te){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=te){it.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(wn),Cn.s===0&&(Cn.h=wn.h),wn.s===0&&(wn.h=Cn.h);let n=be(Cn.h,wn.h,t),r=be(Cn.s,wn.s,t),i=be(Cn.l,wn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new G;G.NAMES=Sn;var er=class extends vn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tt,this.environmentIntensity=1,this.environmentRotation=new Tt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=new R,nr=new R,rr=new R,ir=new R,ar=new R,or=new R,sr=new R,cr=new R,lr=new R,ur=new R,dr=new mt,fr=new mt,pr=new mt,mr=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tr.subVectors(e,t),r.cross(tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tr.subVectors(r,t),nr.subVectors(n,t),rr.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(nr),s=tr.dot(rr),c=nr.dot(nr),l=nr.dot(rr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ir)!==null&&ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ir)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ir.x),s.addScaledVector(a,ir.y),s.addScaledVector(o,ir.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dr.setScalar(0),fr.setScalar(0),pr.setScalar(0),dr.fromBufferAttribute(e,t),fr.fromBufferAttribute(e,n),pr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dr,i.x),a.addScaledVector(fr,i.y),a.addScaledVector(pr,i.z),a}static isFrontFacing(e,t,n,r){return tr.subVectors(n,t),nr.subVectors(e,t),tr.cross(nr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),tr.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ar.subVectors(r,n),or.subVectors(i,n),cr.subVectors(e,n);let s=ar.dot(cr),c=or.dot(cr);if(s<=0&&c<=0)return t.copy(n);lr.subVectors(e,r);let l=ar.dot(lr),u=or.dot(lr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ar,a);ur.subVectors(e,i);let f=ar.dot(ur),p=or.dot(ur);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(or,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_r):_r.fromBufferAttribute(r,t),_r.applyMatrix4(e.matrixWorld),this.expandByPoint(_r);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),Er.subVectors(this.max,Tr),yr.subVectors(e.a,Tr),br.subVectors(e.b,Tr),xr.subVectors(e.c,Tr),!ri(ni,yr,br,xr,Er)))return!1;Sr.subVectors(br,yr),Cr.subVectors(xr,br),wr.subVectors(yr,xr);let t=[0,-Sr.z,Sr.y,0,-Cr.z,Cr.y,0,-wr.z,wr.y,Sr.z,0,-Sr.x,Cr.z,0,-Cr.x,wr.z,0,-wr.x,-Sr.y,Sr.x,0,-Cr.y,Cr.x,0,-wr.y,wr.x,0];return ri(t,yr,br,xr,Er)?(ei.crossVectors(Sr,Cr),t=[ei.x,ei.y,ei.z],ri(t,yr,br,xr,Er)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new R,new R,new R,new R,new R,new R,new R,new R],_r=new R,vr=new hr,yr=new R,br=new R,xr=new R,Sr=new R,Cr=new R,wr=new R,Tr=new R,Er=new R,ei=new R,ti=new R,ni=[1,0,0,0,1,0,0,0,1];function ri(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ti.fromArray(e,a);let o=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),s=t.dot(ti),c=n.dot(ti),l=r.dot(ti);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ii=new R,ai=new L,oi=0,si=class extends me{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:Se(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix3(e),this.setXY(t,ai.x,ai.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ce(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?we(e,this.array):Math.round(e*t)}},ci=class extends si{constructor(e,t,n){super(new Uint16Array(e),t,n)}},li=class extends si{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends si{constructor(e,t,n){super(new Float32Array(e),t,n)}},ui=new hr,di=new R,fi=new R,pi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ui.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;di.subVectors(e,this.center);let t=di.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(di,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(di.copy(e.center).add(fi)),this.expandByPoint(di.copy(e.center).sub(fi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=0,hi=new H,gi=new vn,_i=new R,vi=new hr,yi=new hr,bi=new R,xi=new R,Si=new R,Ci=class e extends me{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=ve(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(N(e)?li:ci)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return gi.lookAt(e),gi.updateMatrix(),this.applyMatrix4(gi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vi.setFromBufferAttribute(n),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,vi.min),Si.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(xi),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yi.setFromBufferAttribute(n),this.morphTargetsRelative?(xi.addVectors(vi.min,yi.min),Si.addVectors(vi.max,yi.max),vi.expandByPoint(xi),vi.expandByPoint(Si)):(vi.expandByPoint(yi.min),vi.expandByPoint(yi.max))}vi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bi.fromBufferAttribute(a,t),o&&(_i.fromBufferAttribute(e,t),bi.add(_i)),r=Math.max(r,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new si(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new si(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new si(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wi=new R,Ti=new R,Ei=new z,ea=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wi.subVectors(n,t).cross(Ti.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ei.getNormalMatrix(e),r=this.coplanarPoint(wi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ta=0,na=class extends me{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ta++}),this.uuid=ve(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=re,this.stencilZFail=re,this.stencilZPass=re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ea().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ra=new R,ia=new R,aa=new R,oa=new R,sa=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ra)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ra.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ra.copy(this.origin).addScaledVector(this.direction,t),ra.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ia.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(ia);let i=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),s=-oa.dot(aa),c=oa.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ia).addScaledVector(aa,d),f}intersectSphere(e,t){if(e.radius<0)return null;ra.subVectors(e.center,this.origin);let n=ra.dot(this.direction),r=ra.dot(ra)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ra)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*k,oe=ee-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,P=ae*N-oe*ie;if(r){if(le<0||ue<0||P<0)return null}else if((le<0||ue<0||P<0)&&(le>0||ue>0||P>0))return null;let F=le+ue+P;if(F===0)return null;let de=re*(le*D+ue*k+P*j);return(F>0?de<0:de>0)?null:this.at(de/F,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ca=class extends na{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},la=new H,ua=new sa,da=new pi,fa=new R,pa=new R,ma=new R,ha=new R,ga=new R,_a=new R,va=new R,ya=new L,ba=new L,xa=new L,Sa=new mt,Ca=new mt,wa=new R,Ta=new R,Ea=class extends vn{constructor(e=new Ci,t=new ca){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ca.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sa.fromBufferAttribute(a[e],t),o?Ca.addScaledVector(Sa,r):Ca.addScaledVector(Sa.sub(n),r))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),ua.copy(e.ray).recast(e.near),da.containsPoint(ua.origin)===!1&&(ua.intersectSphere(da,fa)===null||ua.origin.distanceToSquared(fa)>(e.far-e.near)**2)||(la.copy(i).invert(),ua.copy(e.ray).applyMatrix4(la),(n.boundingBox===null||ua.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ua)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=to(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=to(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=to(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=to(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eo(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ta.copy(s),Ta.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ta);return c<n.near||c>n.far?null:{distance:c,point:Ta.clone(),object:e}}function to(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pa),e.getVertexAttribute(`position`,c,ma),e.getVertexAttribute(`position`,l,ha);let u=eo(e,t,n,r,pa,ma,ha,wa);if(u){let t=new R;mr.getBarycoord(wa,pa,ma,ha,t),i&&(e.getVertexAttribute(`uv`,s,ya),e.getVertexAttribute(`uv`,c,ba),e.getVertexAttribute(`uv`,l,xa),u.uv=new L().addScaledVector(ya,t.x).addScaledVector(ba,t.y).addScaledVector(xa,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ya),e.getVertexAttribute(`uv1`,c,ba),e.getVertexAttribute(`uv1`,l,xa),u.uv1=new L().addScaledVector(ya,t.x).addScaledVector(ba,t.y).addScaledVector(xa,t.z)),o&&(e.getVertexAttribute(`normal`,s,ga),e.getVertexAttribute(`normal`,c,_a),e.getVertexAttribute(`normal`,l,va),u.normal=new R().addScaledVector(ga,t.x).addScaledVector(_a,t.y).addScaledVector(va,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};mr.getNormal(pa,ma,ha,n.normal),u.face=n,u.barycoord=t}return u}var no=new mt,ro=new mt,io=new mt,ao=new mt,oo=new mt,so=new R,co=new pi,lo=new H,uo=new sa,fo=class extends Ea{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,so),this.boundingSphere.expandByPoint(so)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(r),e.ray.intersectsSphere(co)!==!1&&(lo.copy(r).invert(),uo.copy(e.ray).applyMatrix4(lo),this.boundingBox===null||uo.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,uo))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(oo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oo),n.x=oo.x,n.y=oo.y,n.z=oo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():P(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ro.fromBufferAttribute(r.attributes.skinIndex,e),io.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(no.copy(t),t.set(0,0,0,0)):(no.set(t.x,t.y,t.z,1),t.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=io.getComponent(e);if(r!==0){let i=ro.getComponent(e);ao.copy(no).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ao,r)}}return t.isVector4&&(t.w=no.w),t.applyMatrix4(this.bindMatrixInverse)}},po=class extends vn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mo=class extends pt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ho=new H,go=new H,_o=class e{constructor(e=[],t=[]){this.uuid=ve(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){P(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:go;ho.multiplyMatrices(i,t[r]),ho.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mo(t,e,e,_,u);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(P(`Skeleton: No bone found with UUID:`,r),i=new po),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vo=class extends si{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yo=new H,bo=new H,xo=[],So=new hr,Co=new H,wo=new Ea,To=new pi,Eo=class extends Ea{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Co)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yo),So.copy(e.boundingBox).applyMatrix4(yo),this.boundingBox.union(So)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yo),To.copy(e.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),e.ray.intersectsSphere(To)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yo),bo.multiplyMatrices(n,yo),wo.matrixWorld=bo,wo.raycast(e,xo);for(let e=0,n=xo.length;e<n;e++){let n=xo[e];n.instanceId=i,n.object=this,t.push(n)}xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(r*this.count),r,this.count,b,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new pi,ts=new L(.5,.5),ns=new R,rs=class{constructor(e=new ea,t=new ea,n=new ea,r=new ea,i=new ea,a=new ea){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ie,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476+ts.distanceTo(e.center),es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ns.x=r.normal.x>0?e.max.x:e.min.x,ns.y=r.normal.y>0?e.max.y:e.min.y,ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},is=new H,as=class e{constructor(){this.coordinateSystem=ie,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];is.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rs),n[e].setFromProjectionMatrix(is,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},os=class extends na{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ss=new R,cs=new R,ls=new H,us=new sa,ds=new pi,fs=new R,ps=new R,ms=class extends vn{constructor(e=new Ci,t=new os){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ss.fromBufferAttribute(t,e-1),cs.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ss.distanceTo(cs);e.setAttribute(`lineDistance`,new K(n,1))}else P(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),ds.radius+=i,e.ray.intersectsSphere(ds)===!1)return;ls.copy(r).invert(),us.copy(e.ray).applyMatrix4(ls);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=hs(this,e,us,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=hs(this,e,us,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=hs(this,e,us,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=hs(this,e,us,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hs(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ss.fromBufferAttribute(s,i),cs.fromBufferAttribute(s,a),n.distanceSqToSegment(ss,cs,fs,ps)>r)return;fs.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(fs);if(!(c<t.near||c>t.far))return{distance:c,point:ps.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var gs=new R,_s=new R,vs=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)gs.fromBufferAttribute(t,e),_s.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+gs.distanceTo(_s);e.setAttribute(`lineDistance`,new K(n,1))}else P(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ys=class extends na{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs=new H,xs=new sa,Ss=new pi,Cs=new R,ws=class extends vn{constructor(e=new Ci,t=new ys){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=i,e.ray.intersectsSphere(Ss)===!1)return;bs.copy(r).invert(),xs.copy(e.ray).applyMatrix4(bs);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cs.fromBufferAttribute(l,n),Ts(Cs,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cs.fromBufferAttribute(l,a),Ts(Cs,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ts(e,t,n,r,i,a,o){let s=xs.distanceSqToPoint(e);if(s<n){let n=new R;xs.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Es=class extends pt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ec=class extends pt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tc=class extends pt{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=v,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nc=class extends tc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=v){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rc=class extends pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ic=class e extends Ci{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ac=class e extends Ci{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new R,g=new R;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},oc=class e extends Ci{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sc=class e extends Ci{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cc=class e extends Ci{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=I(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lc=class e extends Ci{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uc=class e extends Ci{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dc=class e extends Ci{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fc=class e extends Ci{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hc(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mc(e){let t={};for(let n=0;n<e.length;n++){let r=pc(e[n]);for(let e in r)t[e]=r[e]}return t}function hc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _c(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:it.workingColorSpace}var vc={clone:pc,merge:mc},yc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xc=class extends na{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yc,this.fragmentShader=bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pc(e.uniforms),this.uniformsGroups=gc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends xc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cc=class extends na{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends na{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends na{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ec(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function el(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},nl=class extends tl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ee,endingEnd:ee}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case k:i=e,o=2*t-n;break;case A:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case k:a=e,s=2*n-t;break;case A:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rl=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},il=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends tl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cl(n,t,g,y,r);i[p]=ol(x,o,_,b,m)}return i}};function ol(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ol(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ll=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ec(t,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ec(e.times,Array),values:Ec(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),el(e.settings)&&(n.settings={inTangents:Ec(e.settings.inTangents,Array),outTangents:Ec(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case T:t=this.InterpolantFactoryMethodDiscrete;break;case E:t=this.InterpolantFactoryMethodLinear;break;case D:t=this.InterpolantFactoryMethodSmooth;break;case O:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return T;case this.InterpolantFactoryMethodLinear:return E;case this.InterpolantFactoryMethodSmooth:return D;case this.InterpolantFactoryMethodBezier:return O}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;el(this.settings)&&(ul(this.settings.inTangents,e),ul(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;el(this.settings)&&(dl(this.settings.inTangents,e),dl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ae(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===D,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,el(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ul(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function dl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ll.prototype.ValueTypeName=``,ll.prototype.TimeBufferType=Float32Array,ll.prototype.ValueBufferType=Float32Array,ll.prototype.DefaultInterpolation=E;var fl=class extends ll{constructor(e,t,n){super(e,t,n)}};fl.prototype.ValueTypeName=`bool`,fl.prototype.ValueBufferType=Array,fl.prototype.DefaultInterpolation=T,fl.prototype.InterpolantFactoryMethodLinear=void 0,fl.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};pl.prototype.ValueTypeName=`color`;var ml=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};ml.prototype.ValueTypeName=`number`;var hl=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Te.slerpFlat(i,0,a,c-o,a,c,s);return i}},gl=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};gl.prototype.ValueTypeName=`quaternion`,gl.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ll{constructor(e,t,n){super(e,t,n)}};_l.prototype.ValueTypeName=`string`,_l.prototype.ValueBufferType=Array,_l.prototype.DefaultInterpolation=T,_l.prototype.InterpolantFactoryMethodLinear=void 0,_l.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName=`vector`;var yl=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bl=class extends yl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xl=new H,Sl=new R,Cl=new R,wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),Cl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new R,El=new Te,eu=new R,tu=class extends vn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=ie,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,El,eu),eu.x===1&&eu.y===1&&eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,eu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tl,El,eu),eu.x===1&&eu.y===1&&eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,eu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},nu=new R,ru=new L,iu=new L,au=class extends tu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_e*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ge*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _e*2*Math.atan(Math.tan(ge*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nu.x,nu.y).multiplyScalar(-e/nu.z),nu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nu.x,nu.y).multiplyScalar(-e/nu.z)}getViewSize(e,t){return this.getViewBounds(e,ru,iu),t.subVectors(iu,ru)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ge*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ou=class extends tu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends wl{constructor(){super(new ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cu=class extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lu=class extends Ci{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},uu=-90,du=1,fu=class extends vn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new au(uu,du,e,t);r.layers=this.layers,this.add(r);let i=new au(uu,du,e,t);i.layers=this.layers,this.add(i);let a=new au(uu,du,e,t);a.layers=this.layers,this.add(a);let o=new au(uu,du,e,t);o.layers=this.layers,this.add(o);let s=new au(uu,du,e,t);s.layers=this.layers,this.add(s);let c=new au(uu,du,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pu=class extends au{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mu=RegExp(`[\\[\\]\\.:\\/]`,`g`),hu=`[^\\[\\]\\.:\\/]`,gu=`((?:WC+[\\/:])*)`.replace(`WC`,hu),_u=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hu),vu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hu),yu=RegExp(`^`+gu+`([^\\[\\]:\\/]+)?`+_u+vu+`$`),bu=[`material`,`materials`,`bones`,`map`],xu=[`__proto__`,`constructor`,`prototype`],Su=class{constructor(e,t,n){let r=n||Cu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mu,``)}static parseTrackName(e){let t=yu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);bu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(xu.includes(r)||xu.includes(n.objectIndex)||xu.includes(i)||xu.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cu.Composite=Su,Cu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cu.prototype.GetterByBindingType=[Cu.prototype._getValue_direct,Cu.prototype._getValue_array,Cu.prototype._getValue_arrayElement,Cu.prototype._getValue_toArray],Cu.prototype.SetterByBindingTypeAndVersioning=[[Cu.prototype._setValue_direct,Cu.prototype._setValue_direct_setNeedsUpdate,Cu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cu.prototype._setValue_array,Cu.prototype._setValue_array_setNeedsUpdate,Cu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cu.prototype._setValue_arrayElement,Cu.prototype._setValue_arrayElement_setNeedsUpdate,Cu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cu.prototype._setValue_fromArray,Cu.prototype._setValue_fromArray_setNeedsUpdate,Cu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wu=new H,Tu=class{constructor(e,t,n=0,r=1/0){this.ray=new sa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Et,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):F(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(e,t=!0,n=[]){return ed(e,this,n,t),n.sort(Eu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ed(e[r],this,n,t);return n.sort(Eu),n}};function Eu(e,t){return e.distance-t.distance}function ed(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ed(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function td(e,t,n,r){let i=nd(r);switch(n){case 1021:return e*t;case b:case x:return e*t/i.components*i.byteLength;case S:case C:return e*t*2/i.components*i.byteLength;case g:return e*t*3/i.components*i.byteLength;case _:case w:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function nd(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case h:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function rd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function id(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ad={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},od=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Es(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ic(5,5,5),i=new xc({name:`CubemapFromEquirect`,uniforms:pc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new Ea(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new fu(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fu(1,10,null),this._boxMesh=new Ea(new ic(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cd(e,t,n){return new od(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:j,depthBuffer:n})}function ld(e,t,n){return new xc({name:e,uniforms:t,vertexShader:ad.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ud(e){return ld(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function dd(e){return ld(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fd=256,pd=256,md=512,hd=class{constructor(e){this._cubeMapGenerator=new sd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(xe(6/i),16),fd),s=Math.min(2*o,pd),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=cd(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gd());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xe(n),pd),md);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gd(){return ld(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},_d={basic:{uniforms:mc([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:ad.meshbasic_vert,fragmentShader:ad.meshbasic_frag},lambert:{uniforms:mc([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:ad.meshlambert_vert,fragmentShader:ad.meshlambert_frag},phong:{uniforms:mc([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ad.meshphong_vert,fragmentShader:ad.meshphong_frag},standard:{uniforms:mc([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ad.meshphysical_vert,fragmentShader:ad.meshphysical_frag},toon:{uniforms:mc([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:ad.meshtoon_vert,fragmentShader:ad.meshtoon_frag},matcap:{uniforms:mc([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:ad.meshmatcap_vert,fragmentShader:ad.meshmatcap_frag},points:{uniforms:mc([q.points,q.fog]),vertexShader:ad.points_vert,fragmentShader:ad.points_frag},dashed:{uniforms:mc([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ad.linedashed_vert,fragmentShader:ad.linedashed_frag},depth:{uniforms:mc([q.common,q.displacementmap]),vertexShader:ad.depth_vert,fragmentShader:ad.depth_frag},normal:{uniforms:mc([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:ad.meshnormal_vert,fragmentShader:ad.meshnormal_frag},sprite:{uniforms:mc([q.sprite,q.fog]),vertexShader:ad.sprite_vert,fragmentShader:ad.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ad.background_vert,fragmentShader:ad.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:ad.backgroundCube_vert,fragmentShader:ad.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ad.cube_vert,fragmentShader:ad.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ad.equirect_vert,fragmentShader:ad.equirect_frag},distance:{uniforms:mc([q.common,q.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ad.distance_vert,fragmentShader:ad.distance_frag},shadow:{uniforms:mc([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:ad.shadow_vert,fragmentShader:ad.shadow_frag}};_d.physical={uniforms:mc([_d.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:ad.meshphysical_vert,fragmentShader:ad.meshphysical_frag};var vd={r:0,b:0,g:0},yd=new H,bd=new z;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(vd,_c(e)),n.buffers.color.setClear(vd.r,vd.g,vd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ea(new ic(1,1,1),new xc({name:`BackgroundCubeMaterial`,uniforms:pc(_d.backgroundCube.uniforms),vertexShader:_d.backgroundCube.vertexShader,fragmentShader:_d.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=it.getTransfer(i.colorSpace)!==ne,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ea(new lc(2,2),new xc({name:`BackgroundMaterial`,uniforms:pc(_d.background.uniforms),vertexShader:_d.background.vertexShader,fragmentShader:_d.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=it.getTransfer(i.colorSpace)!==ne,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ea,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ed=256,ef=3,tf=20,nf=256,rf=16,af=3,of=new R,sf=new G,cf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=of}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sf));let h=new fu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,xe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cd(e,!1,!1),n=Math.log2(e)-ef;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lf(),this._integrationMaterial=uf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-af)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=df());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lf(){return ld(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function uf(){return ld(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function df(){return ld(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tf}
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
	`)}function ff(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new od(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&de(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?li:ci)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function _f(e,t,n){let r=new WeakMap,i=new mt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new V(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new L(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function vf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bf(e,t,n,r,i,a){let o=new gt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ci;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let f=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ea(u,f),h=new ou(-1,1,1,-1,0,1),g=null,_=null,v=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new gt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new gt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tc(t,n),a===!0&&(l.format=y,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(v||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,v=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},it.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=yf[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var xf=new pt,Sf=new tc(1,1),Cf=new nc(1),wf=new V,Tf=new _t,Ef=new Es,ep=[],tp=[],np=new Float32Array(16),rp=new Float32Array(9),ip=new Float32Array(4);function ap(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ep[i];if(a===void 0&&(a=new Float32Array(i),ep[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function op(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cp(e,t){let n=tp[t];n===void 0&&(n=new Int32Array(t),tp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(op(n,t))return;e.uniform2fv(this.addr,t),sp(n,t)}}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(op(n,t))return;e.uniform3fv(this.addr,t),sp(n,t)}}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(op(n,t))return;e.uniform4fv(this.addr,t),sp(n,t)}}function pp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(op(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sp(n,t)}else{if(op(n,r))return;ip.set(r),e.uniformMatrix2fv(this.addr,!1,ip),sp(n,r)}}function mp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(op(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sp(n,t)}else{if(op(n,r))return;rp.set(r),e.uniformMatrix3fv(this.addr,!1,rp),sp(n,r)}}function hp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(op(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sp(n,t)}else{if(op(n,r))return;np.set(r),e.uniformMatrix4fv(this.addr,!1,np),sp(n,r)}}function gp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(op(n,t))return;e.uniform2iv(this.addr,t),sp(n,t)}}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(op(n,t))return;e.uniform3iv(this.addr,t),sp(n,t)}}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(op(n,t))return;e.uniform4iv(this.addr,t),sp(n,t)}}function bp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(op(n,t))return;e.uniform2uiv(this.addr,t),sp(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(op(n,t))return;e.uniform3uiv(this.addr,t),sp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(op(n,t))return;e.uniform4uiv(this.addr,t),sp(n,t)}}function wp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wp(Sf):xf,n.setTexture2D(t||a,i)}function Ep(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tf,i)}function em(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wp(Cf):Ef,n.setTextureCube(t||a,i)}function tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wf,i)}function nm(e){switch(e){case 5126:return lp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return hp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return bp;case 36294:return xp;case 36295:return Sp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}function rm(e,t){e.uniform1fv(this.addr,t)}function im(e,t){let n=ap(t,this.size,2);e.uniform2fv(this.addr,n)}function am(e,t){let n=ap(t,this.size,3);e.uniform3fv(this.addr,n)}function om(e,t){let n=ap(t,this.size,4);e.uniform4fv(this.addr,n)}function sm(e,t){let n=ap(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cm(e,t){let n=ap(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lm(e,t){let n=ap(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function um(e,t){e.uniform1iv(this.addr,t)}function dm(e,t){e.uniform2iv(this.addr,t)}function fm(e,t){e.uniform3iv(this.addr,t)}function pm(e,t){e.uniform4iv(this.addr,t)}function mm(e,t){e.uniform1uiv(this.addr,t)}function hm(e,t){e.uniform2uiv(this.addr,t)}function gm(e,t){e.uniform3uiv(this.addr,t)}function _m(e,t){e.uniform4uiv(this.addr,t)}function vm(e,t,n){let r=this.cache,i=t.length,a=cp(n,i),o;op(r,a)||(e.uniform1iv(this.addr,a),sp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wp(Sf):xf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ym(e,t,n){let r=this.cache,i=t.length,a=cp(n,i);op(r,a)||(e.uniform1iv(this.addr,a),sp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tf,a[e])}function bm(e,t,n){let r=this.cache,i=t.length,a=cp(n,i),o;op(r,a)||(e.uniform1iv(this.addr,a),sp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wp(Cf):Ef;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xm(e,t,n){let r=this.cache,i=t.length,a=cp(n,i);op(r,a)||(e.uniform1iv(this.addr,a),sp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wf,a[e])}function Sm(e){switch(e){case 5126:return rm;case 35664:return im;case 35665:return am;case 35666:return om;case 35674:return sm;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return hm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}var Cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nm(t.type)}},wm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sm(t.type)}},Tm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Em=/(\w+)(\])?(\[|\.)?/g;function eh(e,t){e.seq.push(t),e.map[t.id]=t}function th(e,t,n){let r=e.name,i=r.length;for(Em.lastIndex=0;;){let a=Em.exec(r),o=Em.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){eh(n,l===void 0?new Cm(s,e,t):new wm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Tm(s),eh(n,e)),n=e}}}var nh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);th(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ih=37297,ah=0;function oh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var sh=new z;function ch(e){it._getMatrix(sh,it.workingColorSpace,e);let t=`mat3( ${sh.elements.map(e=>e.toFixed(4))} )`;switch(it.getTransfer(e)){case M:return[t,`LinearTransferOETF`];case ne:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function lh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+oh(e.getShaderSource(t),r)}return i}var uh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dh=new R;function fh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ph(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mh(e){return e!==``}function hh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _h=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(e){return e.replace(_h,yh)}function yh(e,t){let n=ad[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vh(n)}var bh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(e){return e.replace(bh,Sh)}function Sh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ch(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Th={302:`ENVMAP_MODE_REFRACTION`},Eh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function eg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Th[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Eh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mh).join(`
`),p=fh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mh).join(`
`)).length>0&&(g+=`
`)):(h=[Ch(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mh).join(`
`),g=[Ch(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ad.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uh[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ad.colorspace_pars_fragment,function(e,t){let n=ch(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(it.getLuminanceCoefficients(dh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dh.x.toFixed(4)}, ${dh.y.toFixed(4)}, ${dh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mh).join(`
`)),o=vh(o),o=hh(o,n),o=gh(o,n),s=vh(s),s=hh(s,n),s=gh(s,n),o=xh(o),s=xh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rh(i,i.VERTEX_SHADER,v),x=rh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lh(i,b,`vertex`),n=lh(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nh(i,m),w=ph(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ih)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ah++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tg=0,ng=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rg(e),t.set(e,n)),n}},rg=class{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}};function ig(e,t,n,r,i,a){let o=new Et,s=new ng,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_d[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,F=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,I=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,L=_e&&!!i.iridescenceThicknessMap,Te=ve&&!!i.sheenColorMap,R=ve&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,z=!!i.specularIntensityMap,tt=I&&!!i.transmissionMap,nt=I&&!!i.thicknessMap,rt=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ut.length-1:null,envMapSize:N?ut[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:F,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:L,sheen:ve,sheenColorMap:Te,sheenRoughnessMap:R,specularMap:Ee,specularColorMap:et,specularIntensityMap:z,transmission:I,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:L&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&it.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&it.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_d[t];n=vc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new eg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ag(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function og(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||og),r.length>1&&r.sort(t||sg),i.length>1&&i.sort(t||sg)}}}function lg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cg,e.set(t,[i])):n>=r.length?(i=new cg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ug(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new G};break;case`SpotLight`:n={position:new R,direction:new R,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function dg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fg=0;function pg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mg(e){let t=new ug,n=dg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hg(e){let t=new mg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hg(e),t.set(n,[a])):r>=i.length?(a=new hg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`,yg=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],bg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],xg=new H,Sg=new R,Cg=new R;function wg(e,t,n){let i=new rs,o=new L,s=new L,c=new mt,f=new wc,p=new Tc,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new xc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:_g,fragmentShader:vg}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let b=new Ci;b.setAttribute(`position`,new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ea(b,_),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){P(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;o.copy(g.mapSize);let b=g.getFrameExtents();o.multiply(b),s.copy(g.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/b.x),o.x=s.x*b.x,g.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/b.y),o.y=s.y*b.y,g.mapSize.y=s.y));let x=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=x,g.map===null||y===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new gt(o.x,o.y,{format:S,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new tc(o.x,o.y,u),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=v,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=r,g.map.depthTexture.magFilter=r}else m.isPointLight?(g.map=new od(o.x),g.map.depthTexture=new nc(o.x,l)):(g.map=new gt(o.x,o.y),g.map.depthTexture=new tc(o.x,o.y,l)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=v,this.type===1?(g.map.depthTexture.compareFunction=x?518:515,g.map.depthTexture.minFilter=a,g.map.depthTexture.magFilter=a):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=r,g.map.depthTexture.magFilter=r);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==o.x||g.map.height!==o.y)&&g.map.setSize(o.x,o.y);let C=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,f);let w=g.camera.layers.mask&0xfffffffe?g.camera.layers:f.layers;for(let t=0;t<C;t++){let r=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sg.setFromMatrixPosition(m.matrixWorld),e.position.copy(Sg),Cg.copy(e.position),Cg.add(yg[t]),e.up.copy(bg[t]),e.lookAt(Cg),e.updateMatrixWorld(),n.makeTranslation(-Sg.x,-Sg.y,-Sg.z),xg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(xg,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=g.getFrustum(t),D(n,f,r,m,w,this.type)}g.isPointLightShadow!==!0&&this.type===3&&T(g,f),g.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,g)};function T(n,r){let i=t.update(x);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new gt(o.x,o.y,{format:S,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,x,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,x,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tg(e,t){let n=new function(){let t=!1,n=new mt,r=null,i=new mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new mt().fromArray(ne),N=new mt().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),P(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function P(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:P,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?P(0):P(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Eg(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new L,_=new WeakMap,v=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):oe(`canvas`)}function E(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(e){s.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?M:it.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function A(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function te(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function ne(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function re(e){N(e.target)}function ie(e){ae(e.target)}function N(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function ae(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function ce(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function le(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&N(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let ue=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function me(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let he={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},ge={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},_e={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function ve(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&de(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,he[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,he[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,he[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,ge[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,ge[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,_e[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function I(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),j(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=fe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function xe(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=I(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=it.getPrimaries(it.workingColorSpace),n=t.colorSpace===``?null:it.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=tt(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=k(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);ve(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=te(t,c);if(t.isDepthTexture)m=A(t.format===y,t.type),b&&(_?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){_&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else _?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&be(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(_){if(x){if(t.layerUpdates.size>0){let n=td(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=td(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)_?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(_)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),v.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&b){let e=nt(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(_){if(b){let e=nt(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=I(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=it.getPrimaries(it.workingColorSpace),o=t.colorSpace===``?null:it.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=tt(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),_=f.convert(t.type),v=k(t.internalFormat,g,_,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=te(t,h),w;if(ve(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=A(t.format===y,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,v,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=nt(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,v,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,_,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,m[e].width,m[e].height,0,g,_,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&O(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=k(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),z(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,et(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function we(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=A(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;z(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,et(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=k(i.internalFormat,a,o,i.normalized,i.colorSpace);z(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,et(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?me(t.depthTexture,0):pe(t.depthTexture,0);let o=i.__webglTexture,c=et(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)z(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)z(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function R(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(d.maxSamples,e.samples)}function z(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(it.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=ue;return e>=d.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=pe,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=me,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&R(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,ie),j(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&z(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=et(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),ve(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?O(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),ve(o,r),Ce(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),ve(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?O(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&R(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(z(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(Ee.length=0,Ee.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=z,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):N(t))}S.clear(),v.clear()}}function e_(e,t){return{convert:function(n,r=``){let i,a=it.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,r_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xc({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ea(new lc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i_=class extends me{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,h=null,g=null,b=typeof XRWebGLBinding<`u`,x=new r_,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new L,ee=null,k=null,A=new au;A.viewport=new mt;let te=new au;te.viewport=new mt;let j=[A,te],M=new pu,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new xn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new xn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new xn,E[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ne=null,re=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),h=null,p=null,f=null,r=null,T=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?h:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?y:v,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new gt(p.textureWidth,p.textureHeight,{format:_,type:s,depthTexture:new tc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),T=new gt(h.framebufferWidth,h.framebufferHeight,{format:_,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_e*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||h!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)},this.getCameraTexture=function(e){return S[e]};let ce=null,le=new rd;le.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),g=i,d!==null){let t=d.views;h!==null&&(e.setRenderTargetFramebuffer(T,h.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(h!==null)a=h.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=j[n];o===void 0&&(o=new au,o.layers.enable(n),o.viewport=new mt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new rc,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},a_=new H,o_=new z;o_.set(-1,0,0,0,1,0,0,0,1);function s_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_c(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function c_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u_=null;function d_(){return u_===null&&(u_=new mo(l_,16,16,S,d),u_.name=`DFG_LUT`,u_.minFilter=a,u_.magFilter=a,u_.wrapS=t,u_.wrapT=t,u_.generateMipmaps=!1,u_.needsUpdate=!0),u_}var f_=class{constructor(e={}){let{canvas:t=se(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:b=s}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let T=b,E=new Set([w,C,x]),D=new Set([s,l,c,m,f,p]),O=new Uint32Array(4),ee=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,ce=null,ue=null,de=null;this._outputColorSpace=te;let pe=0,me=0,he=null,ge=-1,_e=null,ve=new mt,I=new mt,ye=null,be=new G(0),xe=0,Se=t.width,Ce=t.height,we=1,L=null,Te=null,Ee=new mt(0,0,Se,Ce),et=new mt(0,0,Se,Ce),z=!1,tt=new rs,nt=new as,rt=!1,at=!1,ot=new H,st=new R,ct=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return he===null?we:1}let B=n;function ft(e,n){return t.getContext(e,n)}let pt,ht,V,_t,U,W,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),B===null){let t=`webgl2`;if((B=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),F(`WebGLRenderer: `+e.message),e}function ln(){pt=new pf(B),pt.init(),on=new e_(B,pt),ht=new wd(B,pt,e,on),V=new Tg(B,pt),ht.reversedDepthBuffer&&y&&V.buffers.depth.setReversed(!0),ce=B.createFramebuffer(),ue=B.createFramebuffer(),de=B.createFramebuffer(),_t=new gf(B),U=new ag,W=new Eg(B,pt,V,U,ht,on,_t),vt=new ff(N),yt=new id(B),sn=new Sd(B,yt),bt=new mf(B,yt,_t,sn),xt=new vf(B,bt,yt,sn,_t),nn=new _f(B,ht,W),Et=new Td(U),St=new ig(N,vt,pt,ht,sn,Et),Ct=new s_(N,U),wt=new lg,Tt=new gg(pt),tn=new xd(N,vt,V,xt,S,h),en=new wg(N,xt,ht),cn=new c_(B,_t,ht,V),rn=new Cd(B,pt,_t),an=new hf(B,pt,_t),_t.programs=St.programs,N.capabilities=ht,N.extensions=pt,N.properties=U,N.renderLists=wt,N.shadowMap=en,N.state=V,N.info=_t}T!==1009&&(re=new bf(T,t.width,t.height,u,r,i));let un=new i_(N,B);this.xr=un,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){un.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ve)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),V.viewport(ve.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),V.scissor(I.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(e){V.setScissorTest(z=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=E.has(t)}if(e){let e=he.texture.type,t=D.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,B.clearBufferuiv(B.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,B.clearBufferiv(B.COLOR,0,ee))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),re!==null&&re.dispose(),tn.dispose(),wt.dispose(),Tt.dispose(),W.dispose(),U.dispose(),vt.dispose(),xt.dispose(),bt.dispose(),sn.dispose(),cn.dispose(),St.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,_n),un.removeEventListener(`sessionend`,vn),yn.stop()};function dn(e){e.preventDefault(),le(`WebGLRenderer: Context Lost.`),ae=!0}function fn(){le(`WebGLRenderer: Context Restored.`),ae=!1;let e=_t.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;ln(),_t.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function pn(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=bt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=yt.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*dt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?yt.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),j=Tt.get(n),j.init(t),ne.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),oe!==null&&oe.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(rt=Et.init(this.clippingPlanes,at))===!0&&Et.setGlobalState(this.clippingPlanes,t),oe!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),j=ne.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new rd;yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,un.setAnimationLoop(e),e===null?yn.stop():yn.start()},un.addEventListener(`sessionstart`,_n),un.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=re!==null&&(he===null||n)&&re.begin(N,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,he),j=Tt.get(e,ne.length),j.init(t),j.state.textureUnits=W.getTextureUnits(),ne.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(ot,ie,t.reversedDepth),at=this.localClippingEnabled,rt=Et.init(this.clippingPlanes,at),A=wt.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),A.finish(),oe!==null&&oe.updateLights(j.state.lightsArray),N.sortObjects===!0&&A.sort(L,Te),(ut=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&tn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Et.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),rt===!0&&Et.endShadows(),(r&&re.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ut&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(A,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ut&&tn.render(e),xn(A,e,t)}he!==null&&me===0&&(W.updateMultisampleRenderTarget(he),W.updateRenderTargetMipmap(he)),r&&re.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),sn.resetDefaultState(),ge=-1,_e=null,ne.pop(),ne.length>0?(j=ne[ne.length-1],W.setTextureUnits(j.state.textureUnits),rt===!0&&Et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,oe!==null&&oe.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=xt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ct.z,s,t)}}else a.visible&&A.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&V.viewport(ve.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new gt(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],c=r.viewport||ve;a.setSize(c.z*N.transmissionResolutionScale,c.w*N.transmissionResolutionScale);let l=N.getRenderTarget(),u=N.getActiveCubeFace(),f=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(be),(xe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ut&&tn.render(n);let p=N.toneMapping;N.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&Et.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}N.setRenderTarget(l,u,f),N.setClearColor(be,xe),m!==void 0&&(r.viewport=m),N.toneMapping=p}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=lt);let r=U.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=St.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=lt),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=he===null?N.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:it.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=vt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=j.state.lights;if(rt===!0&&(at===!0||e!==_e)){let t=e===_e&&r.id===ge;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(V.useProgram(S.program)&&(T=w=C=!0),r.id!==ge&&(ge=r.id,w=!0),C||_e!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,st.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,W),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,W),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=d_()),w){if(E.setValue(B,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ir(D,T),a&&r.fog===!0&&Ct.refreshFogUniforms(D,a),Ct.refreshMaterialUniforms(D,r,we,Ce,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}nh.upload(B,tr(v),D,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nh.upload(B,tr(v),D,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ve.copy(e.viewport),I.copy(e.scissor),ye=e.scissorTest,V.viewport(ve),V.scissor(I),V.setScissorTest(ye),ge=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ve.copy(e.viewport),I.copy(e.scissor),ye=e.scissorTest}else ve.copy(Ee).multiplyScalar(we).round(),I.copy(et).multiplyScalar(we).round(),ye=z;if(n!==0&&(r=ce),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ve),V.scissor(I),V.setScissorTest(ye),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ge=-1};function ar(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ue),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,V.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}},p_={halfW:2.59,doublesHalfW:3.05,halfL:6.7,shortLine:1.98,doublesLong:5.94,netH:1.524,postH:1.55},m_=9.81,h_=6.8,g_=(e,t,n)=>Math.max(t,Math.min(n,e)),__=(e,t,n)=>e+(t-e)*n;function v_(e=Math.random){return Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())}var y_=m_/(h_*h_);function b_(e,t,n){let r=Math.hypot(t.x,t.y,t.z),i=t.x-y_*r*t.x*n/2,a=t.y-(m_+y_*r*t.y)*n/2,o=t.z-y_*r*t.z*n/2,s=Math.hypot(i,a,o);t.x-=y_*s*i*n,t.y-=(m_+y_*s*a)*n,t.z-=y_*s*o*n,e.x+=i*n,e.y+=a*n,e.z+=o*n}function x_(e,t,n,r){let i=0,a=e,o=t*Math.cos(n),s=t*Math.sin(n),c=0,l=null,u=e,d=1/240;for(;a>0&&c<6;){let e=Math.hypot(o,s),t=o-y_*e*o*d/2,n=s-(m_+y_*e*s)*d/2,f=Math.hypot(t,n);o-=y_*f*t*d,s-=(m_+y_*f*n)*d;let p=i+t*d,m=a+n*d;l===null&&p>=r&&(l=__(a,m,(r-i)/Math.max(1e-9,p-i))),i=p,a=m,c+=d,a>u&&(u=a)}return{dist:i,netY:l??-1,t:c,apex:u}}var S_=95;function C_(e,t,n){let r=.5,i=S_;if(x_(e,i,t,1e9).dist<n)return null;for(let a=0;a<18;a++){let a=(r+i)/2;x_(e,a,t,1e9).dist<n?r=a:i=a}return(r+i)/2}function w_(e,t,n){let r=-1.3,i=.4;for(let a=0;a<18;a++){let a=(r+i)/2;x_(e,t,a,1e9).dist<n?r=a:i=a}return(r+i)/2}function T_(e,t,n,r){let i=Math.hypot(t.x-e.x,t.z-e.z),a=i*Math.abs(e.z)/(Math.abs(e.z)+Math.abs(t.z)),o=p_.netH+r;if(n.kind===`smash`)for(let r=n.speed;r>12;r*=.92){let s=a*(1+(n.deepest??Math.abs(t.z))/Math.abs(e.z));for(let t=w_(e.y,r,i);t<.3;t+=.008){let n=x_(e.y,r,t,a);if(n.dist>Math.max(s,i+.05))break;if(n.netY>=o)return{speed:r,elev:t}}}let s=n.kind===`loft`?n.elev:-.5;for(let t=s;t<1.5;t+=.03){let n=C_(e.y,t,i);if(n!==null&&x_(e.y,n,t,a).netY>=o)return{speed:n,elev:t}}for(let t=s-.03;n.kind===`loft`&&t>.1;t-=.03){let n=C_(e.y,t,i);if(n!==null&&x_(e.y,n,t,a).netY>=o)return{speed:n,elev:t}}return{speed:9,elev:1.4}}function E_(e,t,n,r,i=0){let a=Math.atan2(t.x-e.x,t.z-e.z)+i,o=Math.cos(r)*n;return{x:Math.sin(a)*o,y:Math.sin(r)*n,z:Math.cos(a)*o}}function e1(e,t,n){let r={...e},i={...t},a=1/240,o=[{t:n,...r}],s=null;for(let e=1;e<1700&&r.y>.02;e++){let t=r.z;if(b_(r,i,a),!s&&t*r.z<=0&&t!==0&&Math.abs(r.x)<p_.doublesHalfW){let e=r.y-p_.netH;e<-.035?(s=`net`,r.z=Math.sign(t)*.06,i.z*=-.03,i.x*=.05,i.y=Math.min(0,i.y*.1)):e<.02&&(s=`tape`,i.z*=.3,i.x*=.4,i.y=.9)}e%2==0&&o.push({t:n+e*a,...r})}return o.push({t:o.at(-1).t+a,x:r.x,y:.02,z:r.z}),{pts:o,net:s,land:o.at(-1),end:o.at(-1).t,v0:t}}function t1(e,t){let{pts:n}=e,r=(t-n[0].t)*120;if(r<=0)return n[0];let i=Math.floor(r);if(i>=n.length-1)return n.at(-1);let a=n[i],o=n[i+1],s=r-i;return{t,x:__(a.x,o.x,s),y:__(a.y,o.y,s),z:__(a.z,o.z,s)}}var n1={Beginner:{speed:2.3,react:.45,timing:.085,smart:.3,attack:.25},Club:{speed:2.75,react:.31,timing:.055,smart:.62,attack:.4},County:{speed:3.3,react:.22,timing:.043,smart:.84,attack:.55},Elite:{speed:4.05,react:.14,timing:.026,smart:1,attack:.85}};function r1(e,t){let n=e()*t.reduce((e,t)=>e+t[1],0);for(let[e,r]of t)if((n-=r)<=0)return e;return t[0][0]}var i1={smash:{z:4.2,time:.5},drive:{z:4.6,time:.7},drop:{z:1.3,time:.95},clear:{z:6.1,time:1.5}};function a1(e,t,n){let{rng:r}=e,i=e.players[1-t.index],a=Math.abs(n.z),o=i.x+i.vx*.3,s=Math.abs(i.z+i.vz*.3),c=Math.hypot(t.x,Math.abs(t.z)-3.8)>2&&n.y<1.2,l=1-.65*t.level.wits*u1(t),u=null;for(let[e,t]of Object.entries(i1))if((e!==`smash`||(a>2?n.y>1.9&&a<5.4:n.y>1.5))&&!(e===`drive`&&n.y<1.1))for(let n of[-1,1]){let d=n*(.62+r()*.3),f=Math.hypot(d*2.3-o,t.z-s)/(t.time+.4);e===`smash`&&(f*=a<4.4?1.5:1.15),e===`clear`&&(f*=(c?1.8:1)*l),n===-i.side*i.hand&&(f*=1.08),f*=.8+r()*.4,(!u||f>u.worth)&&(u={key:e,x:d,worth:f})}return{key:u.key,aim:{x:u.x,y:v_(r)*.3}}}var o1=(e=0)=>Math.sign(e)*Math.max(0,Math.abs(e)-.4)*1.67;function s1(e,t,n){let r=e.book??={x:0,deep:0,smash:.3},i=g_(t.x/2,-1,1),a=Math.abs(t.z),o=a>4.8?1:a<2.8?-1:0,s=Math.max(0,o1(r.x)*i)*.5+Math.max(0,o1(r.deep)*o)*.5;return r.x+=(i-r.x)*.25,r.deep+=(o-r.deep)*.25,/smash/i.test(n?.name??``)?Math.max(s,u1(e)*c1,l1(r,1)):(/clear|drop/i.test(n?.name??``)&&l1(r,0),s)}var c1=2.2,l1=(e,t)=>(e.smash+=(t-e.smash)*.2,0),u1=e=>g_(((e.book?.smash??0)-.45)/.35,0,1);function d1(e,t,n){if(t.level.corner&&Math.abs(n.z)>1.2&&e.rng()<t.level.corner){let n=e.players[1-t.index];return{key:`clear`,aim:{x:-n.side*n.hand*(.72+e.rng()*.2),y:.1}}}if(t.level.wits&&e.rng()<t.level.wits*.85)return a1(e,t,n);let{rng:r}=e,{level:i}=t,a=e.players[1-t.index],o=Math.abs(n.z),s=Math.abs(a.z),c=1-.65*(i.wits??0)*u1(t),l=g_((4-s)/2,0,1),u=r()<i.smart,d;d=n.y>1.9&&o>2?r1(r,[[`smash`,i.attack*(o<4.4?1.6+2.4*i.smart:o<5.2?1.6:.8)],[`drop`,u?.15+.6*(1-l):.35],[`clear`,(u?.15+.7*l:.35)*c]]):o<2&&n.y>1.62?`smash`:o<3?r1(r,[[`drop`,u?.2+.6*(1-l):.45],[`smash`,(n.y>.8?.35:.1)*(u?.4+2*l:1)],[`clear`,(n.y<.9?.5:.25)*c],[`drive`,n.y>1.2?.1:.02]]):r1(r,[[`clear`,(n.y<1?.75:.35)*c],[`drive`,n.y>1?.5:.1],[`drop`,.35]]);let f=Math.abs(a.vx)>1.5?-Math.sign(a.vx):a.x>0?-1:1,p=u?f*(.5+r()*.42):(r()*2-1)*.8;return{key:d,aim:{x:p,y:v_(r)*.3}}}function f1(e,t){let{rng:n,now:r}=e,{level:i}=t;if(e.phase===`serve`)return t.index===e.server&&(!t.key&&r-e.phaseAt>.8?(e.press(t,r1(n,[[`drop`,.5],[`clear`,.35],[`smash`,.15]])),t.aim={x:(n()*2-1)*.6,y:0},t.serveAt=r+.6+v_(n)*i.timing):t.key&&r>=t.serveAt&&e.release(t)),null;if(e.phase!==`rally`)return null;let a=(e,n,r=.12)=>{let i=e-t.x,a=n-t.z,o=Math.hypot(i,a);return o<r?null:{x:i/o,z:a/o,d:o}};if(e.hitter===t.index){t.judged!==e.traj&&(t.judged=e.traj,n()<(1-i.smart)*.4&&(t.misread=e.traj));let r=e.baseOf(t),{wits:o=0}=i,s={x:o1(t.book?.x),deep:o1(t.book?.deep)};return a(r.x+o*.6*s.x,r.z+t.side*o*(.6*s.deep+.35*u1(t)),.35)}if(t.ai??={reactAt:e.traj.pts[0].t+i.react*(.8+n()*.4),err:v_(n)*i.timing,hold:n()<(i.holds??i.smart*.3)?.12+n()*.16:0,leave:(Math.abs(e.traj.land.x)>2.71||Math.abs(e.traj.land.z)>6.82)&&n()<.35+i.smart*.6,known:i.wits?i.wits*s1(t,e.traj.land,e.last):0},e.traj.net===`net`||r<Math.max(e.traj.pts[0].t+.06,t.ai.reactAt-.1*t.ai.known))return null;let o=e.intercept(t,!!t.step?.dash),s=e.contact(t);if(t.load&&(!o||t.ai.leave?t.load=null:o.t-r<.4+t.ai.err&&e.spring(t),t.load)||t.ai.leave||t.pending)return null;let c=i=>{let a=d1(e,t,i);t.y>0&&t.lift>.3&&i.y>1.9&&a.key!==`smash`&&n()<.7&&(a.key=`smash`),t.key=a.key,t.aim=a.aim,t.keyAt=Math.min(t.keyAt,r-(.3+n()*.15)),e.release(t)};if(t.key&&t.ai.hold&&t.sweet?.traj===e.traj&&t.sweet.set)return r>=t.sweet.t+t.ai.hold&&c(e.shuttle()),null;if(s&&(!t.key&&s.t-r<.42&&e.press(t,`clear`),t.key&&r>=s.t+(t.ai.hold?Math.max(.01,t.ai.err):t.ai.err)))return c(s.pt),null;if(!o)return null;let l=e.intercept(t,!0)??o,u=(l.z-t.z)*t.side,d=Math.hypot(l.x-t.x,l.z-t.z);return u>1&&d>1.3&&o.t-r>.45&&!t.ai.dashed&&!t.key&&(t.ai.dashed=!0,t.stamina>.25&&n()<.12+i.smart*.3&&e.explode(t,l.x-t.x,l.z-t.z)),i.smart>.8&&!t.ai.primed&&!t.key&&o.t-r>.62&&Math.abs(o.pt.z)<5.4&&e.under(t,o,.45)&&(t.ai.primed=!0,t.stamina>.45&&n()<i.attack*.6)?(t.ai.jumped=t.ai.hopped=!0,e.crouch(t),null):(o.pt.y>2.1&&o.t-r<.4&&!t.ai.jumped&&Math.abs(o.pt.z)>2.5&&(t.ai.jumped=!0,t.stamina>.4&&n()<i.attack*.7&&e.jumpOut(t,o.x-t.x,o.z-t.z)),t.can.hops>1&&o.pt.y>2&&o.t-r<.32&&!t.ai.hopped&&Math.hypot(o.x-t.x,o.z-t.z)<.9&&(t.ai.hopped=!0,t.stamina>.4&&n()<t.can.hops-1&&e.hop(t)),o.late>.08&&o.late<.5&&o.t-r<.55&&!t.ai.dived&&(t.ai.dived=!0,t.stamina>.3&&n()<(r-t.fooledAt<1?.9:i.attack*.6)&&e.explode(t,o.x-t.x,o.z-t.z)),a(o.x,o.z))}var p1={sprinter:{stat:`speed`,name:`Sprinter`,tag:`Explodes off the mark, and pays for it.`,play:`runner`,does:{start:1.08,spurt:1.2},good:[`start`,`faster first step`],bad:[`spurt`,`more energy for every push, lunge and dive`]},wall:{stat:`footwork`,name:`Wall`,tag:`Everything comes back. Nothing ends the rally.`,play:`wall`,does:{reachy:.5,power:.97},good:[`reachy`,`less control lost at full stretch`],bad:[`power`,`slower smashes`]},flyer:{stat:`jump`,name:`High Flyer`,tag:`Hits down from higher up. Has to land first.`,play:`smasher`,does:{steep:.86,air:1.1,span:1.1,settle:1.2},good:[`steep`,`steeper jump smashes, and more reach`],bad:[`settle`,`longer pause after a jump`]},heavy:{stat:`smash`,name:`Heavy Hitter`,tag:`Ends rallies early, or runs out of breath.`,play:`smasher`,does:{power:1.08,sting:.88,swing:1.6},good:[`power`,`faster smashes, harder to return`],bad:[`swing`,`more energy for every smash`]},sharp:{stat:`control`,name:`Sharpshooter`,tag:`Paints the lines. Takes the scenic route.`,play:`trickster`,does:{loose:.9,lob:1.08},good:[`loose`,`smaller misses`],bad:[`lob`,`higher clears, which give them time`]},trickster:{stat:`timing`,name:`Trickster`,tag:`Waits, and lets them guess wrong.`,play:`trickster`,does:{linger:1.4,guile:1.3,ease:.98},good:[`linger`,`longer holds, which fool them more`],bad:[`ease`,`smaller green window`]},engine:{stat:`stamina`,name:`Engine`,tag:`Still fresh when they are not.`,play:`runner`,does:{breath:2.2,speed:.992},good:[`breath`,`more energy back between shots`],bad:[`speed`,`lower top speed`]}},m1=e=>[...new Set(Array.isArray(e)?e:[])].filter(e=>Object.hasOwn(p1,e)).slice(0,3),h1={short:{cm:160,name:`Short`,tag:`Jumps and dashes all day without tiring, and hard to smash past.`,guard:1.2,does:{legs:.6,spurt:.75,leap:1.1,settle:.75},stats:{speed:1.5,footwork:1.5,stamina:1,smash:-.5}},compact:{cm:168,name:`Compact`,tag:`Light feet, easy jumps, a good guard, and still a proper smash.`,guard:1.1,does:{legs:.8,spurt:.88,leap:1.05,settle:.88},stats:{speed:.5,footwork:1,smash:-.5}},medium:{cm:176,name:`Medium`,tag:`No weak side.`,guard:1,stats:{}},tall:{cm:184,name:`Tall`,tag:`Long arms and a heavy smash. Slower to get going, and to get down.`,guard:.94,stats:{smash:.25,speed:-.5,footwork:-.5}},towering:{cm:192,name:`Very tall`,tag:`Hits down from the ceiling. Hates a smash at the body.`,guard:.88,stats:{smash:.5,speed:-1,footwork:-1.5}}},g1=`medium`,_1=Object.keys(h1),v1=e=>h1[Object.hasOwn(h1,e??``)?e:g1],y1=e=>v1(e).cm/h1[g1].cm,b1=e=>6+(v1(e).cm-h1[g1].cm)/8,x1=e=>6+Math.round((v1(e).guard-1)*30)/2,S1=(e,t)=>(v1(e).cm-v1(t).cm)/8,C1=e=>{let t=Math.round(e/2.54);return`${Math.floor(t/12)}'${t%12}"`},w1=e=>`${v1(e).cm} cm (${C1(v1(e).cm)})`,T1={speed:`Speed`,footwork:`Footwork`,jump:`Jump`,smash:`Smash`,control:`Control`,timing:`Timing`,stamina:`Stamina`},E1={speed:{speed:[.83,1.11]},footwork:{start:[.85,1.1],retreat:[.86,1.05],turn:[1.5,.75]},jump:{spring:[.86,1.1],leap:[.75,1.18],legs:[1.5,.7],air:[.75,1.25],span:[.85,1.15],airTouch:[.5,1],airSting:[1.15,.48],hops:[1,1.8]},smash:{power:[.7,1.2],sting:[1.25,.65],depth:[.84,1.02]},control:{loose:[1.6,.7]},timing:{ease:[.68,1.32]},stamina:{tire:[1.5,.75]}},e0={spurt:1,swing:1,reachy:1,steep:1,settle:1,linger:1,guile:1,lob:1,breath:1};function t0(e={},t=[],n){let r={...e0,arm:y1(n),guard:v1(n).guard},{stats:i,does:a={}}=v1(n);for(let[t,n]of Object.entries(E1)){let a=Math.max(1,Math.min(10,e[t]??6))+(i[t]??0);for(let[e,[t,i]]of Object.entries(n))r[e]=a<6?1+(t-1)*(6-a)/5:1+(i-1)*(a-6)/4}for(let[e,t]of Object.entries(a))r[e]*=t;for(let e of t)for(let[t,n]of Object.entries(p1[e].does))r[t]*=n;return r}var n0=.62,r0=.3,i0=.95,a0=9,o0=e=>(e=g_(e,0,1))*e*(3-2*e),s0=(e,t,n)=>({x:__(e.x,t.x,n),y:__(e.y,t.y,n),z:__(e.z,t.z,n)});function c0(e,t){e.rest={stage:`down`,spot:t,owner:t.z>0?0:1,at:e.now,hurry:!1};for(let t of e.players)t.face=0,t.idle=9}function l0(e){let t=Math.cos(e.face??0),n=Math.sin(e.face??0),r=e.side,i={x:-r*n,z:-r*t},a={x:r*t,z:-r*n};return{x:e.x+i.x*.27-a.x*.2*e.hand,y:1+e.y,z:e.z+i.z*.27-a.z*.2*e.hand}}var u0=e=>({x:e.x+e.side*e.hand*.32,y:.95,z:e.z-e.side*.5});function d0(e){let t=e.rest,n=e.players[t.owner],r=e.now-t.at;return t.stage===`down`?t.spot:t.stage===`pick`?s0(t.spot,l0(n),o0((r/n0-.45)/.55)):t.stage===`held`?t.from?s0(t.from,l0(n),o0(r/.22)):l0(n):t.stage===`wind`?s0(l0(n),u0(n),o0(r/r0)):t1(t.traj,e.now)}function f0(e,t){let n=e.rest;e.phase!==`point`||!n||e.now-e.phaseAt<.5||(n.stage===`held`&&n.owner===t.index&&t.index!==e.server?p0(e,t):n.hurry=!0)}function p0(e,t){let n=e.rest;n.stage===`held`&&(Object.assign(n,{stage:`wind`,at:e.now}),t.swing={from:e.now,at:e.now+r0,pt:u0(t),feed:!0})}function m0(e,t,n){let r=e.rest,i=e.players[e.server],a=e.places(),o=e.now-e.phaseAt,s=e.now-r.at,c=(t,n)=>Object.assign(r,{stage:t,at:e.now,from:null},n),l=e=>Math.hypot(a[e.index].x-e.x,a[e.index].z-e.z);if(r.stage===`wind`&&s>=r0){let t=e.players[r.owner],n=u0(t),o={x:a[i.index].x,z:a[i.index].z+i.side*.5},s=T_(n,o,{kind:`loft`,elev:.85},.4);t.vx=t.vz=0,c(`over`,{traj:e1(n,E_(n,o,s.speed,s.elev),e.now)}),e.emit(`feed`,{player:t.index,pt:n})}else if(r.stage===`over`){let t=t1(r.traj,e.now);if(t.y<t1(r.traj,e.now-.02).y&&t.y<1.3&&t.z*i.side>0&&Math.hypot(t.x-i.x,t.z-i.z)<i0)c(`held`,{owner:i.index,from:t}),e.emit(`caught`,{player:i.index});else if(e.now>=r.traj.end){let e=r.traj.land;c(`down`,{spot:{x:e.x,y:.04,z:e.z},owner:e.z>0?0:1})}}else r.stage===`pick`&&s>=n0&&c(`held`);for(let s of e.players){if(s.y>0||s.step||e.now<s.lungeUntil||e.now<s.freeAt){e.cpu[s.index]||(s.idle=9);continue}let u=e.cpu[s.index]||o>a0?null:n.stick??{x:n.x||0,y:n.y||0,mag:Math.min(1,Math.hypot(n.x||0,n.y||0))},d=r.owner===s.index,f=d&&(r.stage===`pick`||r.stage===`wind`),p=!!u&&u.mag>.15;s.idle=p?0:s.idle+t;let m=0,h=0,g=null,_=9;if(d&&r.stage===`down`&&(_=Math.hypot(g_(r.spot.x,-6,6)-s.x,g_(Math.abs(r.spot.z),.4,9)*s.side-s.z),o>.5&&_<.72)){c(`pick`),e.emit(`pick`,{player:s.index}),s.vx=s.vz=0,g=r.spot;continue}if(!f){if(p){let e=Math.hypot(u.x,u.y)||1;m=u.x/e*s.side*3.1*u.mag,h=-u.y/e*s.side*3.1*u.mag}else if(o>.75&&s.idle>.3){let e=d&&r.stage===`down`,t=e?r.spot:a[s.index],n=t.x-s.x,i=t.z-s.z,c=Math.hypot(n,i),l=Math.min(r.hurry||o>6?2.9:c>3?2.3:1.6,c*3.5);c>(e?.3:.12)&&(m=n/c*l,h=i/c*l)}}let v=1-Math.exp(-(m||h?7:11)*t);s.vx+=(m-s.vx)*v,s.vz+=(h-s.vz)*v,s.x=g_(s.x+s.vx*t,-6,6),s.z=g_((s.z+s.vz*t)*s.side,.4,9)*s.side;let y=Math.hypot(s.vx,s.vz);f&&r.stage===`pick`&&(g=r.spot);let b=g?g.x-s.x:s.vx,x=g?g.z-s.z:s.vz,S=(y>.5||g&&Math.hypot(b,x)>.15?Math.atan2(-b*s.side,-x*s.side):0)-s.face;if(s.face+=Math.atan2(Math.sin(S),Math.cos(S))*(1-Math.exp(-8*t)),d&&r.stage===`held`&&s!==i){let t=e.now-r.at;t>(e.cpu[s.index]?.4:1.1)&&(l(i)<.8&&Math.abs(s.x)<3||t>2.6)&&p0(e,s)}}if(o>16)return e.emit(`next`),e.newRally();let u=e.players.every(e=>l(e)<(e.idle>.3?.16:.5)&&Math.hypot(e.vx,e.vz)<(e.idle>.3?.5:4)&&e.y<=0);r.stage===`held`&&r.owner===e.server&&e.now-r.at>.4&&o>1.5&&u&&(e.emit(`next`),e.newRally(!0))}var h0=1.3,g0=1.7,_0=1.95,v0=.05,y0=.18,b0=.27,x0=.3,S0=.95,C0=1.4,w0=2.2,T0=2.9,E0=2.1,ev=.1,tv=.14,nv=.55,rv=.12,iv=.95,av={up:.85,cost:.08,pace:.1,steep:.07,land:.16},ov=.63,sv=.12,cv=2,lv=.9,uv=1.9,dv={long:{fwd:1.2,back:1.12,side:.76},square:{fwd:.84,back:.95,side:1.2}},fv=1.32,pv=.8,mv=25,hv=3.2,gv=.45,_v=.55,vv=.11,yv=.65,bv=.27,xv=4,Sv=3.4,Cv=1.5,wv=1.42,Tv=(e,t)=>e.len*((1+e.k/2)*t-e.k/2*t*t),Ev={"jump forehand":{power:1.12,control:1,label:``},forehand:{power:1,control:1,label:``},"round the head":{power:.95,control:.93,label:`Round-the-head`},"late forehand":{power:.78,control:.82,label:`Late`},"high backhand":{power:.66,control:.78,label:`Backhand`},backhand:{power:.95,control:.97,label:`Backhand`}},ey=.2,ty=.5,ny=(e,t)=>!e.moves||e.moves.includes(t),ry=(e,t)=>1-(e.knack[t]?.k??1),iy=e=>1-e,ay=(e,t)=>/smash|drop/i.test(e)&&t.z*t.side>xv,oy=(e,t)=>e+(t<0?.2*g_(-t/.11,0,1):-.42*g_(t/.12,0,1)),sy=class{constructor(e,t,n,r,i,a){this.index=e,this.side=e===0?1:-1,this.hand=1,this.name=t,this.can=t0(r,i,a),this.speed=n*this.can.speed,this.perfect=v0*this.can.ease,this.window=y0*this.can.ease,this.stamina=1,this.reset(0,this.side*3.6)}reset(e,t){this.x=e,this.z=t,this.vx=this.vz=this.ux=this.uz=0,this.y=this.vy=0,this.step=null,this.want=null,this.leap=null,this.load=null,this.jarred=null,this.lift=0,this.restAt=null,this.there=null,this.moved=null,this.stance=`long`,this.started=null,this.backpedal=ov*this.can.retreat,this.push=null,this.lastTap=null,this.splitAt=-9,this.key=null,this.keyAt=0,this.aim={x:0,y:0},this.swing=null,this.pending=null,this.sweet=null,this.fooledAt=-9,this.busyUntil=0,this.freeAt=0,this.went=null,this.wentIn=!1,this.rushFor=null,this.sprint=0,this.way=null,this.lungeUntil=0,this.lungeDir=null,this.diving=!1,this.ai=null,this.face=0,this.idle=9,this.fore=0,this.drv=null,this.boost=null,this.gallop=0,this.paced=0,this.at=null,this.sprung=null}},cy=class{constructor({level:e,target:t=21,assist:n=!1,names:r=[`You`,`Computer`],cpu:i=[!1,!0],rng:a=Math.random,stats:o=[],traits:s=[],heights:c=[],moves:l=[],knacks:u=[],levels:d=[],win:f=2}){Object.assign(this,{level:e,target:t,assist:n,cpu:i,rng:a,win:f}),this.players=r.map((t,n)=>{let r=d[n]??e;return Object.assign(new sy(n,t,i[n]?r.speed:3.7,o[n],s[n],c[n]),{level:r,moves:l[n]??null,knack:u[n]??{},shown:0})}),this.now=0,this.score=[0,0],this.games=[0,0],this.server=a()<.5?0:1,this.events=[],this.newRally()}emit(e,t={}){this.events.push({type:e,...t})}places(){let e=this.score[this.server]%2==0?1:-1;return this.players.map(t=>t.index===this.server?{x:t.side*e*.75,z:t.side*2.5}:{x:t.side*e*1.1,z:t.side*3.7})}newRally(e=!1){let t=this.places();this.phase=`serve`,this.phaseAt=this.now,this.traj=null,this.rest=null,this.hitter=null,this.shots=0,this.serveFlight=!1,this.sting=1,this.box=this.score[this.server]%2==0?1:-1;for(let n of this.players){let r=e?n:t[n.index],i=e?n.face:0;n.reset(r.x,r.z),n.face=i,n.stamina=Math.min(1,n.stamina+.12*n.can.breath)}}serveHold(){let e=this.players[this.server],t=e.side,n=e.fore,r=g_((this.now-this.phaseAt)/.4,0,1),i=r*r*(3-2*r),a=l0(e),o=e.key?{x:__(.06,.28,n),y:__(1.06,1.3,n),z:__(.52,.8,n)}:{x:.1,y:1.12,z:.44},s=e.key?g_((this.now-e.keyAt)/.22,0,1):1,c=s*s*(3-2*s),l=__(.1,o.x,c),u=__(1.12,o.y,c),d=__(.44,o.z,c);return{x:__(a.x,e.x+t*e.hand*l,i),y:__(a.y,u,i),z:__(a.z,e.z-t*d,i)}}serveHand(){let e=this.players[this.server],t=this.serveHold(),n=e.key?Math.max(0,this.now-e.keyAt-b0):0;return t.y=Math.max(.6,t.y-4.9*n*n*e.fore),t}shuttle(){return this.phase===`point`&&this.rest?d0(this):this.traj?t1(this.traj,this.now):this.serveHand()}readStance(e){return this.traj&&Math.abs(e.z)>2.2&&/clear|lift|high serve|flick serve/i.test(this.last?.name)?`square`:`long`}pushOff(e,t,n){if(this.hitter===e.index||e.started===this.traj||!this.traj)return 1;e.started=this.traj;let r=dv[e.stance],i=-n*e.side,a=Math.abs(i),o=(a*a*(i>0?r.fwd:r.back)+t*t*r.side)/(a*a+t*t||1);return o<.92&&this.emit(`stuck`,{player:e.index}),o}baseOf(e){return{x:this.hitter===e.index&&this.traj?g_(this.traj.land.x*.15,-.35,.35):0,z:e.side*(e.stance===`long`?3.35:3.8)}}guard(e){let t=this.last;return this.hitter===e.index||!/mash|kill/i.test(t?.name??``)?1:__(1,e.can.guard,g_((t.kmh-220)/110,0,1))}follow(e){let{land:t,net:n}=this.traj,r=t.z*e.side;e.rushFor=ny(e,`rush`)&&e.wentIn&&n!==`net`&&r>0&&r<Sv&&e.z*e.side-r>Cv?this.traj:null,e.wentIn=!1}rushing(e){return!!this.traj&&e.rushFor===this.traj&&this.phase===`rally`}pace(e){return e.speed*this.guard(e)}reach(e){let t=this.now<e.lungeUntil?e.diving?_0:g0:e.y>0?h0*e.can.span:h0,n=e.can.arm*this.guard(e);return t*(e.can.arm<1?Math.min(1,n):n)}intend(e){if(this.phase!==`rally`||!this.traj||this.hitter===e.index)return void(e.way=null);if(e.way?.traj!==this.traj&&(e.way=null),e.way?.set||e.pending)return;let t=e.way;t?.late&&(e.way={...t,late:!1});let n=this.contact(e)??this.intercept(e);if(e.way=t,!n)return;let r=n.t-this.now,i=e.side*e.hand,a=(n.pt.x-e.x)*i;if(a>-.1&&!e.way)return;let o=!!e.way?.late||n.pt.z*e.side>5&&(n.pt.z-e.z)*e.side>.5,s=!0;if(n.pt.y>1.75){let t=Math.hypot(Math.max(0,-.3-a),Math.max(0,(n.pt.z-e.z)*e.side-.1));o=s=r-ey-t/(this.pace(e)*(e.y>0?1.3:.85))<(ny(e,`round`)?0:.06)+(e.way?e.way.back?.16:-.16:0)}let c=!!e.way&&s!==e.way.back;c&&e.way.again&&(s=e.way.back,o=e.way.late),e.way={traj:this.traj,back:s,late:s&&o,set:r<ty,again:!!e.way?.again||c}}beaten(e){return!!e.way?.late&&e.way.traj===this.traj}stroke(e,t,n=e){let r=(t.x-n.x)*e.side*e.hand,i=(t.z-n.z)*e.side,a=n.y>.05,o=e.way&&e.way.traj===this.traj?e.way:null,s=o?.back;return this.beaten(e)&&r<.2&&t.y>.9&&t.z*e.side>4?`high backhand`:t.y<1.75?r<(s?.2:-.05)?`backhand`:`forehand`:s&&r<.2&&(i>-.2||r<-.95)?`high backhand`:r<-.12?i>(o?.5:.22)||r<(o?-.95:-.65)?`high backhand`:`round the head`:i>.25?`late forehand`:a?`jump forehand`:`forehand`}contact(e){if(!this.traj||this.phase!==`rally`||this.hitter===e.index)return null;let t=this.reach(e),n=e.way?.traj===this.traj&&e.way.back,r=this.beaten(e),i=null,a=1/0,o=this.traj.pts,s=Math.max(0,Math.floor((this.now-e.window-o[0].t)*120));for(let c=s;c<o.length;c++){let s=o[c];if(s.t>this.now+1)break;if(s.z*e.side<.02||s.y<.1)continue;let l=this.ahead(e,s.t-this.now);if(s.y>(r?2:2.85)*e.can.arm+l.y)continue;let u=l.x,d=l.z,f=Math.hypot(s.x-u,s.z-d);if(f>t)continue;let p=(s.x-u)*e.side*e.hand,m=r?p+.7:n?p+.4:s.y>1.75?p-.1:Math.abs(p)-.45,h=Math.hypot(m,s.z-d+e.side*(r?.1:.45))+Math.abs(s.y-(r?1.55:2.5)*e.can.arm-l.y)*.55;h<a&&(a=h,i={t:s.t,pt:s,d:f})}return i}ahead(e,t){if(t<=0)return e;let n=e.step,r=e.y>0?Math.max(0,e.y+e.vy*t-4.905*t*t):0,i=e.drv?.rate??mv,a=Math.exp(-i*t),o=0,s=0,c=0,l=0;if(n){let e=g_((this.now-n.t0)/n.T,0,1),r=g_((this.now+t-n.t0)/n.T,0,1),i=Tv(n,r)-Tv(n,e),a=r<1?n.len/n.T*(1+n.k/2-n.k*r):0;o=n.x*i,s=n.z*i,c=n.x*a,l=n.z*a}else if(e.drv?.v){let n=e.drv,r=n.stop==null?.3:n.stop/n.v,i=Math.min(t,r);o=n.x*n.v*i,s=n.z*n.v*i,t<r&&(c=n.x*n.v,l=n.z*n.v)}return{x:e.x+o+(e.ux-c)*(1-a)/i,z:e.z+s+(e.uz-l)*(1-a)/i,y:r}}intercept(e,t=!1){if(!this.traj||this.hitter===e.index)return null;let n=e.side*e.hand,r=e.way?.traj===this.traj&&e.way.back,i=this.beaten(e),a=null,o=-1/0,s=Math.max(0,Math.floor((this.now-this.traj.pts[0].t)*120));for(let c=s;c<this.traj.pts.length;c+=3){let s=this.traj.pts[c];if(s.t<this.now||s.z*e.side<.05||s.y>(i?1.75:2.5)*e.can.arm||s.y<.25)continue;let l=(s.x-e.x)*n<(r?.1:-.3),u=s.x+n*(i?.75:s.y>1.75?l?r?.5:.22:-.2:l?.5:-.4),d=e.side*g_(s.z*e.side+(i?.05:.45),.45,7.4),f=Math.hypot(u-e.x,d-e.z),p=f>.01?g_((d-e.z)*e.side/f,0,1):0,m=Math.max(0,f-.5)/(this.pace(e)*(e.rushFor===this.traj?1.25:t?1.15:__(1,e.backpedal,p)))+.12-(s.t-this.now),h=m>0?-10-m*10:s.y-(s.t-this.now)*.35;h>o&&(o=h,a={x:u,z:d,t:s.t,pt:s,late:m})}return a}press(e,t){e.key||e.pending||this.now<e.busyUntil||this.phase===`serve`&&(e.index!==this.server||this.now-this.phaseAt<.35)||(this.phase===`serve`||this.phase===`rally`)&&(e.key=t,e.keyAt=this.now,e.aim={x:0,y:0})}release(e){if(!e.key)return;let t=this.phase===`rally`?this.holding(e):0,n=e.key,r=g_((this.now-e.keyAt)/.45,0,1),i=this.phase===`serve`?this.serveHand():null;if(e.key=null,i)return this.serve(e,n,this.now-e.keyAt-.6,i);if(this.phase!==`rally`)return;let a=t>0?this.shuttle():null;if(a&&a.y>.12&&a.z*e.side>0&&Math.hypot(a.x-e.x,a.z-e.z)<1.3*e.can.arm+.15){let i=e.sweet,o=i.key!==n||Math.abs(i.x-e.aim.x)>.8;e.pending={at:this.now,key:n,charge:r,err:Math.max(0,t-x0*e.can.linger),aim:{...e.aim},held:Math.min(t,x0*e.can.linger),turned:o},e.swing={from:e.keyAt,at:this.now,pt:a,stroke:this.stroke(e,a)};return}let o=this.contact(e);!o&&this.reachFor(e,!0)===`lunge`&&(o=this.contact(e));let s=o?this.now-o.t:0;if(!o||s<-e.window*1.4){e.swing={from:e.keyAt,at:this.now+.05,pt:null},e.busyUntil=this.now+.4,this.hitter!==e.index&&this.emit(`whiff`,{player:e.index});return}let c=s<0?Math.max(this.now,o.t+(this.beaten(e)?0:s*.5)):this.now;e.pending={at:c,key:n,charge:r,err:s,aim:{...e.aim}};let l=t1(this.traj,c);e.swing={from:e.keyAt,at:c,pt:l,stroke:this.stroke(e,l,this.ahead(e,c-this.now))}}holding(e){let t=e.sweet;if(!e.key||!t||t.traj!==this.traj||!t.set||!ny(e,`hold`))return 0;let n=this.now-t.t;return n>e.perfect+.015?n:0}watchSweet(e){if(!e.key||this.phase!==`rally`||this.hitter===e.index||e.sweet?.traj===this.traj)return;let t=this.contact(e);if(!t||this.now<t.t)return;let n=e.step,r=e.y<=0&&!(e.diving&&this.now<e.lungeUntil)&&(n?n.len<.5||n.t0+n.T-this.now<.06:!e.drv||Math.hypot(e.vx,e.vz)<1.1);e.sweet={traj:this.traj,t:t.t,key:e.key,x:e.aim.x,set:r&&t.t-e.keyAt>=.18&&t.d<1.35}}split(e){let t=e.step,n=!this.cpu[e.index]&&e.drv;return e.y>0||this.now<e.lungeUntil||this.now<e.freeAt||this.now-e.splitAt<.36||t&&(t.kind!==`step`||t.len/t.T>hv)?!1:(e.step=null,n||(e.vx=e.vz=0),e.splitAt=this.now,e.went=null,this.emit(`split`,{player:e.index}),!0)}fool(e,t,n){if(!this.cpu[e.index]||e.y>0||(e.step=null,e.freeAt=Math.max(e.freeAt,this.now+.06+.16*Math.min(1,t)),this.rng()>t*(1.05-.5*e.level.smart)+(n?.2:0)))return;let r=this.traj.land,i=e.x-r.x,a=e.z-r.z,o=Math.hypot(i,a);o<.6||(e.step={kind:`step`,x:i/o,z:a/o,len:.65,t0:this.now,T:.24,k:.7,ix:i/o,iz:a/o,reflex:!0},e.fooledAt=this.now,this.emit(`fooled`,{player:e.index}))}tap(e,t,n,r){if(this.phase!==`rally`)return;let i=e.lastTap&&e.lastTap.code===t&&this.now-e.lastTap.at<.28;if(e.lastTap=i?null:{code:t,at:this.now},i&&this.explode(e,n,r))return;let a=Math.hypot(n,r)||1;e.want={x:n/a,z:r/a,at:this.now}}steer(e,t,n,r,i=.6,a=!1){if(this.hitter===e.index){let i=-e.x,a=e.side*3.6-e.z,o=Math.hypot(i,a);return o>.3&&(i*t+a*n)/o>.5?{x:i/o,z:a/o,d:o,i:null}:{x:t,z:n,d:r,i:null}}let o=this.intercept(e,a);if(!o)return{x:t,z:n,d:r,i:null};let s=o.x-e.x,c=o.z-e.z,l=Math.hypot(s,c);return l>.05&&(s*t+c*n)/l>i?{x:s/l,z:c/l,d:l,i:o}:{x:t,z:n,d:l<.5?.5:r,i:null}}reachFor(e,t=!1){if(!this.grounded(e)||e.stamina<.05)return null;let n=this.intercept(e,!0);if(!n||n.pt.y>1.75)return null;let r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i),o=n.t-this.now;if(a<.45||a>(this.last.kmh>200?.85:uv))return null;let s=this.pace(e)*(.7+.3*Math.min(1,e.stamina/.6))*1.45,c=Math.min(w0,a)/s;if(c>o+.22)return null;let l={x:r/a,z:i/a,d:a,i:n};return o>c+.1&&!t?{...l,exact:!0,reach:Math.min(1.2,a)}:o>c+.45?null:(this.stretch(e,l,w0,s,!1,.04),`lunge`)}grounded(e){return this.phase===`rally`&&e.y<=0&&this.now>=e.lungeUntil&&this.now>=e.busyUntil}under(e,t=this.intercept(e),n=iv){return!t||!ny(e,`load`)||!this.grounded(e)||this.now<e.freeAt||e.stamina<.2?!1:(this.traj.top??=Math.max(...this.traj.pts.map(e=>e.y)),this.traj.top>3&&t.pt.y>1.9&&t.z*e.side>1.6&&t.late<=0&&Math.hypot(t.x-e.x,t.z-e.z)<n)}loading(e){return e.load?g_((this.now-e.load.at)/nv,0,1):0}crouch(e){e.load={at:this.now-rv},this.emit(`charge`,{player:e.index})}prime(e,t,n){t?(e.restAt??=this.now,e.load?this.under(e,n,1.25)||(e.load=null):this.now-e.restAt>=rv&&n&&n.t-this.now>.15&&this.under(e,n)&&this.crouch(e)):(e.load&&(e.at={traj:this.traj,x:0,z:0,mag:0,free:!0}),e.load=e.restAt=null)}spring(e,t=0){let n=this.loading(e),r=e.load?this.now-e.load.at:0,i=e.load&&this.intercept(e);return e.load=null,!i||r<t||i.t-this.now>1||i.t-this.now<.05?!1:this.hop(e,n)}hop(e,t=0){if(this.phase===`rally`&&this.hitter===e.index&&e.y<=0)return this.split(e);if(!ny(e,`jump`)||!this.grounded(e)||e.stamina<tv)return!1;let n=this.intercept(e),r=n?n.x-e.x:0,i=n?n.z-e.z:0,a=Math.hypot(r,i);return e.vy=(3.75+av.up*t)*e.can.spring,e.y=.001,e.lift=t,e.stamina=Math.max(0,e.stamina-(.07+av.cost*t)*e.can.tire*e.can.legs),e.want=null,e.step={kind:`jump`,x:a?r/a:0,z:a?i/a:0,len:a<.9?Math.min(.35+.2*t,a):0,t0:this.now,T:.7,k:.3},this.emit(`jump`,{player:e.index,charge:t}),!0}aimed(e,t,n){let r=this.steer(e,t,n,1.5,.35,!0);if(r.i||this.hitter===e.index)return r;let i=this.intercept(e,!0);if(!i||i.pt.y<=1.85)return r;let a=i.x-e.x,o=i.z-e.z,s=Math.hypot(a,o);return s<1?{x:s>.02?a/s:0,z:s>.02?o/s:0,d:s,i}:r}react(e,t,n){if(!this.grounded(e))return!1;let r=Math.hypot(t,n)||1,i=this.aimed(e,t/r,n/r),a=Math.min(lv,i.d);return a<.1?!1:(e.step={kind:`step`,x:i.x,z:i.z,len:a,t0:this.now,T:Math.max(.07,a/(this.pace(e)*2.5*this.pushOff(e,i.x,i.z))),k:1.1,ix:i.x,iz:i.z,reflex:!0},e.want=null,e.push&&(e.push.used=!0),e.stamina=Math.max(0,e.stamina-.02*e.can.tire*e.can.spurt),this.emit(`step`,{player:e.index,burst:!0}),!0)}jumpOut(e,t,n){if(!ny(e,`jump`)||!this.grounded(e)||e.stamina<tv)return!1;let r=Math.hypot(t,n)||1,i=this.aimed(e,t/r,n/r);return e.way?.back&&e.way.traj===this.traj?this.stretch(e,i,w0,this.pace(e)*(.7+.3*Math.min(1,e.stamina/.6))*1.7,!1):(e.vy=3.55*e.can.spring,e.y=.001,e.lift=0,e.stamina-=ev*e.can.tire*e.can.legs,e.want=null,e.step={kind:`jump`,x:i.x,z:i.z,len:Math.min(E0*e.can.leap,i.d),t0:this.now,T:.55,k:.9},this.emit(`jump`,{player:e.index,charge:0}),!0)}explode(e,t,n){if(!this.grounded(e))return!1;let r=Math.hypot(t,n)||1,i=this.aimed(e,t/r,n/r),a=this.hitter===e.index?null:i.i;if(e.stamina<tv)return e.want={x:t/r,z:n/r,at:this.now},!1;let o=this.pace(e)*(.7+.3*Math.min(1,e.stamina/.6));if(!a)return e.step={kind:`step`,x:i.x,z:i.z,len:Math.min(1.9,i.d),t0:this.now,T:Math.max(.14,Math.min(1.9,i.d)/(o*1.35)),k:1,ix:i.x,iz:i.z},e.stamina-=.03*e.can.tire*e.can.spurt,e.want=null,this.emit(`step`,{player:e.index}),!0;e.push&&(e.push.used=!0);let s=this.pushOff(e,i.x,i.z),c=Math.abs(i.z)<.6,l=a.t-this.now;if(a.pt.y>(c?1.45:1.85)){if(l<.5)return ny(e,`jump`)?this.jumpOut(e,t,n):this.stretch(e,i,w0,o*s*1.55);if(e.leap={x:i.x,z:i.z,at:this.now},e.want=null,i.d>1.1){let t=Math.min(cv,i.d-.6);e.step={kind:`step`,x:i.x,z:i.z,len:t,t0:this.now,T:Math.max(.16,t/(o*1.4*s)),k:.9,ix:i.x,iz:i.z,dash:!0},e.stamina-=.04*e.can.tire*e.can.spurt,this.emit(`dash`,{player:e.index})}return!0}if(this.rushing(e)&&i.d>2.3&&a.late<.05&&-i.z*e.side>.5){let t=i.d-1.1;return e.step={kind:`step`,x:i.x,z:i.z,len:t,t0:this.now,T:t/(o*wv),k:0,ix:i.x,iz:i.z,dash:!0,rush:!0},e.want=null,e.stamina=Math.max(0,e.stamina-.05*e.can.tire*e.can.spurt),this.emit(`dash`,{player:e.index}),!0}let u=ny(e,`dive`)&&i.d>1.4&&i.z*e.side<.7;return this.stretch(e,i,u?T0:w0,o*s*(u?1.7:1.55),u)}second(e,t,n,r,i){let a=this.phase===`rally`&&this.hitter!==e.index&&e.started===this.traj&&!e.leap&&this.grounded(e)?this.intercept(e,!0):null;if(a){let o=a.x-e.x,s=a.z-e.z,c=Math.hypot(o,s),l=(o*t+s*n)/(c*Math.hypot(t,n)||1);if((a.pt.y>1.85?c<.8||l>.36&&(r||c<1.7):r&&i)&&this.explode(e,t,n))return!0}return e.push=null,!1}stretch(e,t,n,r,i=!1,a=i?.13:.06){let o=Math.min(n,t.d),s=Math.max(.18,o/r);return e.step={kind:i?`dive`:`lunge`,x:t.x,z:t.z,len:o,t0:this.now,T:s,k:1.1},e.want=null,e.diving=i,e.lungeDir={x:t.x,z:t.z},e.lungeUntil=this.now+s+(i?.3:.16),e.stamina=Math.max(0,e.stamina-a*e.can.tire*e.can.spurt),this.emit(i?`dive`:`lunge`,{player:e.index}),!0}startStep(e,t){let n=e.went;if(n&&this.now-n.at<.45&&n.x*t.x+n.z*t.z<-.25){e.went=null,e.freeAt=this.now+sv*e.can.turn,this.emit(`plant`,{player:e.index,hard:!0});return}let r=this.hitter===e.index?-9:this.traj.pts[0].t,i=t.burst??(this.now-(e.lastStep??-9)>.14||this.cpu[e.index]&&e.started!==this.traj);i&&(e.push&&(e.push.used=!0),this.now-r<gv&&this.emit(`quick`,{player:e.index}));let a=t.exact?t:this.steer(e,t.x,t.z,t.d??S0),o=e.stance===`long`&&e.started!==this.traj&&this.hitter!==e.index,s=this.pushOff(e,a.x,a.z),c=.62+.38*Math.min(1,e.stamina/.6),l=this.rushing(e)&&!!a.i&&a.d>.9&&-a.z*e.side>.5,u=l?this.pace(e)*c*wv*(i?.9:1):this.pace(e)*c*(t.pace??1)*(i?(this.now-r<gv?fv:1.08)*e.can.start:pv)*s*(this.now<e.busyUntil?.75:1)*(this.cpu[e.index]&&a.d>1.8&&-a.z*e.side>.7?1.15:1)*__(1,o?1:e.backpedal,g_(a.z*e.side,0,1)),d=a.i?a.i.t-this.now:9;if(a.i&&a.d>.5&&a.d<1.7999999999999998&&d<.7&&(a.i.pt.y<1.5||a.i.late>0))this.stretch(e,a,C0,u*1.25,!1,.025);else{let n=Math.min(l?1.15:t.reach??S0,a.d);if(n<.1){e.want=null;return}let r=this.now-(e.lastStep??-9)<.05;e.step={kind:`step`,x:a.x,z:a.z,len:n,t0:this.now,T:Math.max(.12,n/(u*.95)),k:r||l?0:i?.8:.3,ix:t.x,iz:t.z,burst:i},e.stamina=Math.max(0,e.stamina-.019*n*e.can.tire*(i?e.can.spurt:1)),this.emit(`step`,{player:e.index,burst:i})}e.want=null}serve(e,t,n,r=this.serveHand()){let i=g_(1-Math.max(0,Math.abs(n)-.06)/.4,0,1),a={drop:[`Short serve`,2.3,{kind:`flat`}],clear:[`High serve`,6.15,{kind:`loft`,elev:1.05}],smash:[`Flick serve`,5.9,{kind:`loft`,elev:.72}],drive:[`Drive serve`,5.6,{kind:`flat`}]}[t],o=-e.side*this.box,s={x:o*g_(.75+e.aim.x*o*1.55,.3,2.3),z:-e.side*g_(a[1]+e.aim.y*.35,2.15,6.45)};this.serveFlight=!0,this.phase=`rally`,e.swing={from:this.now-.3,at:this.now,pt:r,serve:e.fore>.5?`fore`:t===`smash`?`flick`:`back`},this.launch(e,r,s,a[2],i,a[0],t===`drop`?.09:.2,n)}strike(e){let{charge:t,err:n,aim:r,held:i=0,turned:a}=e.pending,{key:o}=e.pending;e.pending=null;let s=t1(this.traj,this.now),c=Math.hypot(s.x-e.x,s.z-e.z);if(c>this.reach(e)+.2||s.y<.06||s.z*e.side<0){e.busyUntil=this.now+.35,this.emit(`whiff`,{player:e.index});return}let l=g_(1-Math.max(0,Math.abs(n)-e.perfect)/(e.window-e.perfect),.1,1),u=g_((c-.8)/.85,0,1),d=g_((s.z-e.z)*e.side-.2,0,1),f=e.swing?.stroke??this.stroke(e,s),p=this.now<e.lungeUntil?e.diving?.9:.5:Math.max(0,Math.hypot(e.vx,e.vz)-.9)/4.3,m=f===`high backhand`,h=m?e.knack.backhand?.way:null;m&&!ny(e,`backhand`)?o=`drop`:h&&o===`smash`&&(o=`clear`);let g=t1(this.traj,this.now-1/60),_=Math.hypot(s.x-g.x,s.y-g.y,s.z-g.z)*60,v=g_((_-9)/17,0,1),y=e.y<=0&&!e.step?.dash?g_(e.vz*e.side/2.2,0,1):0,b=(e.stance===`long`&&_>24&&Math.abs(s.x-e.x)>.5?.82:1)*l*(1-.28*y)*(1-.6*v)*(1-.5*u*e.can.reachy)*(e.diving&&this.now<e.lungeUntil?.62-.12*ry(e,`dive`):1)*(1-.3*i)*(1-.3*d)*Ev[f].control*(f===`round the head`&&!ny(e,`round`)?.85:1)*(m&&o!==`drop`?1-.3*ry(e,`backhand`):1)*(e.y>0?1-.25*ry(e,`jump`):1)*(1-.28*p)*(.75+.25*e.stamina),x=Math.min(1,b*(e.y>0?e.can.airTouch:1)*this.sting*this.guard(e));o===`smash`&&(e.stamina=Math.max(0,e.stamina-.035*t*e.can.tire*e.can.swing));let S=Math.abs(s.z),C=s.y>1.9||m&&s.y>1.1,w=e.y>0?e.lift:0,T,E,D,O;if(o===`smash`&&(s.y>1.9||S<2&&s.y>1.62)){let n=S>=2&&t<.5;T=S<2?`Net kill`:n?`Stick smash`:f===`jump forehand`?`Jump smash`:`Smash`,D={kind:`smash`,deepest:(S>=2&&t<.5?4.6:6.1)*(e.y>0?e.can.steep:1)*(1-av.steep*w),speed:(S<2?42:__(60,100,t)*Ev[f].power)*e.can.power*(e.y>0?e.can.air:1)*(1+av.pace*w)*(1-.2*y)*__(.55,1,x)*(.8+.2*e.stamina)},E=((n?3.2:4.3)+r.y*1.1)*(e.y>0?e.can.steep:1)*(1-av.steep*w),O=.06}else if(o===`smash`)T=`Push`,E=6.05+r.y*.3,D={kind:`flat`},O=__(.24,.05,t);else if(o===`drive`)T=`Drive`,E=5.1+r.y*1,D={kind:`flat`},O=.12;else if(o===`drop`)T=S<2.7?`Net shot`:C?`Drop`:`Block`,E=(S<2.7?.75:1.45)+r.y*.45,D={kind:`flat`},O=.07;else{let i=f===`jump forehand`&&t>.4;T=i?`Punch clear`:C?`Clear`:`Lift`,E=__(5,6.05,t)*(m?h?.98-.16*ry(e,`backhand`):.82:f===`late forehand`?.92:1)+r.y*.4,D={kind:`loft`,elev:oy(i?.34:C?__(.86,.72,t):__(1.06,.92,t),n)*e.can.lob},m&&e.shown++,h===`punch`&&(D.elev*=.62),h===`cross`&&(r.x=Math.sign(-s.x)*Math.max(.75,Math.abs(r.x))),O=.3,E*=e.can.depth}let ee=g_(s.x*.75,-1.9,1.9),k=r.x?__(ee,Math.sign(r.x)*2.35,Math.min(1,Math.abs(r.x))):ee,A=1-l,te=Math.sign(n)*A*(f.includes(`backhand`)?-1:1)*e.side*e.hand*.75;D.kind===`loft`?E*=1-.38*A:E*=o===`drop`?1+.8*A:1-.12*A,this.serveFlight=!1,e.busyUntil=this.now+(T.includes(`mash`)?.32:.2);let j=Ev[f].label;j&&T!==`Net kill`&&(T=`${j} ${T.toLowerCase()}`);let M=(e.diving&&this.now<e.lungeUntil?.8:u*.6*e.can.reachy)*e.can.loose,ne={x:k+te+v_(this.rng)*M*.75,z:-e.side*Math.max(.5,E+v_(this.rng)*M*.7)};i&&(T=`Held ${T.toLowerCase()}`);let re=e.knack.spin&&!i&&/net shot$/i.test(T)&&s.y>.85&&x>.72;re&&(T=`Spinning ${T.toLowerCase()}`),this.jar(e,this.traj,this.now,x),this.launch(e,s,ne,D,x,T,O+(1-x)*.4,n,i),re&&(this.sting*=__(.92,.78,e.knack.spin.k)),i&&this.fool(this.players[iy(e.index)],g_((i-v0)/.25,0,1)*e.can.guile*(1-.45*ry(e,`hold`)),a)}jar(e,t,n,r){if(!/mash|kill/i.test(this.last?.name))return;let i=t1(t,n),a=t1(t,n-1/60),o=Math.hypot(i.x-a.x,i.y-a.y,i.z-a.z)*60,s=g_((this.last.kmh-220)/150,0,1)*g_((o-8)/9,0,1)*g_(1.3-r,.4,1);s<.2||(e.jarred={at:n,by:s},this.emit(`jarred`,{player:e.index,by:s}))}launch(e,t,n,r,i,a,o,s,c=0){let l=T_(t,n,r,o),u=(1-i)*e.can.loose,d=.012*e.can.loose,f=()=>v_(this.rng),p=l.speed*(1+f()*(d+.075*u)),m=E_(t,n,p,l.elev+f()*(.006+.05*u),f()*(d+.07*u));this.traj=e1({x:t.x,y:t.y,z:t.z},m,this.now),this.hitter=e.index,this.shots++,this.sting=(/mash|kill/.test(a)?e.can.sting:1)*(e.y>0?e.can.airSting:1),this.last={name:a,kmh:Math.round(p*3.6),q:i,err:s,held:c,player:e.index};for(let e of this.players)e.ai=null;let h=this.players[iy(e.index)];h.pending=null,e.wentIn=ay(a,e),this.follow(h),this.split(h),this.emit(`hit`,{...this.last,pt:t})}step(e,t={}){if(this.now+=e,this.phase===`point`&&m0(this,e,t),this.phase!==`point`)for(let t of this.players)t.face*=Math.exp(-9*e);if(this.phase===`serve`){let t=this.players[this.server],n=+(t.key===`clear`);t.fore+=(n-t.fore)*(1-Math.exp(-22*e)),n&&this.now-t.keyAt>.86&&this.release(t)}for(let n of this.players){n.load&&(!this.grounded(n)||this.hitter===n.index)&&(n.load=null),this.phase===`rally`&&this.hitter===n.index&&(n.stance=this.cpu[n.index]&&n.misread===this.traj?`long`:this.readStance(n)),this.intend(n);let r=this.cpu[n.index]?f1(this,n):this.human(n,t);this.watchSweet(n),this.move(n,r,e),n.pending&&this.now>=n.pending.at&&this.phase===`rally`&&this.strike(n)}this.phase===`rally`&&this.now>=this.traj.end&&this.land()}human(e,t){let n=t.x||0,r=-(t.y||0);if(e.key&&(e.aim.x=g_(e.aim.x+(t.aimX||0)*.026,-1,1),e.aim.y=g_(e.aim.y+(t.aimY||0)*.026,-1,1),this.assist&&this.phase===`rally`)){let t=this.contact(e);t&&this.now>=t.t-.045&&this.now-e.keyAt>.05&&this.release(e)}let i=this.phase===`rally`?this.intercept(e):null,a=i?Math.hypot(i.x-e.x,i.z-e.z):9;if(e.leap){if(!i||this.now-e.leap.at>1.4)e.leap=null;else if(i.t-this.now<.44&&this.grounded(e)&&(e.leap=null,i.pt.y>1.4&&this.jumpOut(e,i.x-e.x||e.side*.01,i.z-e.z)))return null}let o=this.phase===`rally`?t.stick:null;if(this.prime(e,this.phase===`rally`&&(o?o.rest:t.crouch&&!n&&!r),i),e.load)return{drive:!0,x:a>.05?(i.x-e.x)/a:0,z:a>.05?(i.z-e.z)/a:0,v:Math.min(1.1,a*4),rate:16,stop:a};if(e.key&&e.sweet?.traj===this.traj&&e.sweet.set)return o?{drive:!0,x:0,z:0,v:0,rate:16}:null;if(e.key&&i){let t=this.reachFor(e);if(t===`lunge`)return null;if(t&&!(o?.mag>.15))return o?{drive:!0,x:t.x,z:t.z,v:this.pace(e)*.95,rate:16,stop:t.d}:t}if(o)return e.key&&i&&a<.95?{drive:!0,x:a>.02?(i.x-e.x)/a:0,z:a>.02?(i.z-e.z)/a:0,v:Math.min(2.6,a*7),rate:16,stop:a}:this.drive(e,o,i);if(e.want&&this.now-e.want.at<.16)return e.want;if(e.want=null,e.key&&i&&a<.95)return a>.12?{x:(i.x-e.x)/a,z:(i.z-e.z)/a,d:a}:null;if(!n&&!r||a<.25)return null;let s=Math.hypot(n,r);return{x:n/s,z:r/s}}drive(e,t,n){e.backpedal=.88*e.can.retreat;let r=this.now,i=this.hitter===e.index,a=t.x*e.side,o=-t.y*e.side,s=t.mag>=_v,c=this.traj.pts[0].t,l=.62+.38*Math.min(1,e.stamina/.6),u=this.pace(e)*pv*l;if(t.mag<.12){if(e.push=null,e.gallop=0,!i||r-c<.12)return{drive:!0,x:0,z:0,v:0,rate:15};let t=this.baseOf(e),n=t.x-e.x,a=t.z-e.z,o=Math.hypot(n,a);return{drive:!0,x:o?n/o:0,z:o?a/o:0,v:o<.12?0:Math.min(u*.8,o*3),rate:9,stop:o}}let d=a,f=o,p=null,m=!1,h=9,g=0;if(n){let t=n.x-e.x,r=n.z-e.z;h=Math.hypot(t,r),g=h>.02?(t*a+r*o)/h:1}t.mag<.4600000000000001&&(e.push=null);let _=!i&&e.splitAt>=c&&r-e.splitAt>=vv&&e.sprung!==this.traj,v=!1;if(s&&(!e.push||e.push.x*a+e.push.z*o<.6)?(v=!e.boost||r-e.boost.at>.2,e.push={x:a,z:o,at:r}):e.push&&(e.push.x+=(a-e.push.x)*.06,e.push.z+=(o-e.push.z)*.06),_&&(s&&g>.3&&e.started!==this.traj&&(v=!0),e.sprung=this.traj),v){let t=!i&&r-c<yv,n=this.pushOff(e,a,o);e.boost={at:r,amp:t?.55:.15,kick:n},e.stamina=Math.max(0,e.stamina-.012*e.can.tire*e.can.spurt),t&&n>=.92&&this.emit(`quick`,{player:e.index}),this.emit(`step`,{player:e.index,burst:!0}),e.paced=0}let y=s?u*__(.86,1,(t.mag-_v)/.44999999999999996):__(.5,2,t.mag/_v)*l,b=-o*e.side,x=n&&g>.6?h>.9:Math.abs(e.z)>2.7;e.gallop+=((s&&b>.7&&x?1:0)-e.gallop)*.06,y*=1+bv*e.gallop,y*=__(1,.93*e.can.retreat,g_(-b,0,1))*(r<e.busyUntil?.85:1)*(r-e.splitAt<vv?.8:1);let S=e.boost,C=S?r-S.at:9;C<.45&&(y*=(1+S.amp*e.can.start**3*g_((.45-C)/.3,0,1))*__(1,S.kick,.6));let w=s&&!!n&&g>.4&&h>.35&&this.rushing(e)&&(n.z-e.z)*e.side<0;if(e.sprint=w?(e.sprint??0)+(1-(e.sprint??0))*.14:0,w&&(y=Math.max(y,this.pace(e)*l*__(pv,wv,e.sprint)*(C<.45?1.15:1)*(r<e.busyUntil?.85:1))),n&&g>(w?.4:.7)||h<.35){if(h<.35)e.at?.traj!==this.traj&&(e.at={traj:this.traj,x:a,z:o,mag:t.mag,free:!1}),(e.at.x*a+e.at.z*o<.8||Math.abs(e.at.mag-t.mag)>.3)&&(e.at.free=!0),e.at.free||(m=!0,y=Math.min(y,h*6),d=h>.02?(n.x-e.x)/h:0,f=h>.02?(n.z-e.z)/h:0,p=h);else if(!e.at?.free||e.at.traj!==this.traj){let t=w?.85:.65*g_((g-.7)/.2,0,1);d=a*(1-t)+(n.x-e.x)/h*t,f=o*(1-t)+(n.z-e.z)/h*t;let i=Math.hypot(d,f)||1;d/=i,f/=i,p=h,y=Math.min(y,.6+h*7);let c=n.t-r;if(s&&h>.5&&h<1.7999999999999998&&n.pt.y<1.85&&(n.pt.y<1.5||n.late>0)&&c<Math.max(.2,h/(u*1.35))+.16&&this.grounded(e))return this.stretch(e,{x:(n.x-e.x)/h,z:(n.z-e.z)/h,d:h,i:n},C0,Math.max(u*1.35,y),!1,.025),null}}return{drive:!0,x:d,z:f,v:y,stop:p,rate:m?18:C<.2&&S.amp>.3?22:14}}move(e,t,n){let r=e.step;this.feet(e,t,n),this.phase===`point`&&!e.step&&!r?(e.ux=e.vx,e.uz=e.vz):this.glide(e,n)}glide(e,t){let n=1-Math.exp(-(e.drv?.rate??mv)*t);e.ux+=(e.vx-e.ux)*n,e.uz+=(e.vz-e.uz)*n,e.vx=e.ux,e.vz=e.uz,e.x+=e.vx*t,e.z+=e.vz*t,e.x=g_(e.x,-3.9,3.9);let r=g_(e.z*e.side,.4,7.8);r!==e.z*e.side&&(e.vz=e.uz=0),e.z=r*e.side;let i=Math.hypot(e.vx,e.vz);e.drv&&i>.6?(e.stamina=Math.max(0,e.stamina-(i>2.2?.019:.004)*i*t*e.can.tire),e.paced+=i*t,e.paced>(i>2.2?1.15:.62)&&(e.paced=0,this.emit(`step`,{player:e.index,soft:i<2.2}))):e.step||(e.stamina=Math.min(1,e.stamina+.065*e.can.breath*t))}feet(e,t,n){let r=e.step;this.stride(e,t,n);let i=e.step;if(i&&i!==r){let t=i.len/i.T*(1+i.k/2);e.vx=i.x*t,e.vz=i.z*t}}stride(e,t,n){if(e.drv=null,e.y>0&&(e.vy-=9.81*n,e.y+=e.vy*n,e.y<=0&&(e.y=0,e.busyUntil=Math.max(e.busyUntil,this.now+(.1+av.land*e.lift)*e.can.settle),e.lift&&(e.freeAt=Math.max(e.freeAt,this.now+av.land*e.lift*e.can.settle)),this.emit(`landed`,{player:e.index,charge:e.lift}),e.lift=0)),this.phase===`serve`){e.vx=e.vz=0,e.step=null;return}if(this.phase===`point`&&!e.step){if(e.y<=0&&this.now>=e.lungeUntil&&this.now>=e.freeAt){e.stamina=Math.min(1,e.stamina+.065*e.can.breath*n);return}e.vx=e.vz=0}if(t?.drive){if(e.step?.kind===`step`&&!e.step.reflex&&!e.step.dash&&(e.step=null),!e.step&&e.y<=0){let n=this.now>=e.freeAt?t.v:0;e.vx=t.x*n,e.vz=t.z*n,e.drv={rate:t.rate,stop:t.stop,v:n,x:t.x,z:t.z};return}t=null}let r=e.step;if(r){let n=r.kind===`step`&&!r.reflex&&!r.dash&&!r.burst&&!!t?.burst,i=(this.now-r.t0)/r.T,a=n||r.kind===`step`&&!r.reflex&&(i>.45||t?.burst&&i>.2)&&t&&t.x*r.ix+t.z*r.iz<.6;if(i>=1||a){(r.kind===`lunge`||r.kind===`dive`||a&&r.len>.6)&&this.emit(r.kind===`dive`?`slide`:`plant`,{player:e.index,hard:r.kind===`lunge`}),e.step=null,e.vx=e.vz=0,e.lastStep=this.now,e.went={x:r.x,z:r.z,at:this.now};let n=r.rush&&this.grounded(e)?this.aimed(e,r.x,r.z):null;n?.i&&n.d>.4?this.stretch(e,n,w0,this.pace(e)*wv*1.1,!1,.025):r.kind===`step`?t&&e.y<=0&&this.startStep(e,t):e.freeAt=this.now+{jump:.1*e.can.settle,lunge:.13,dive:.65}[r.kind]}else{let t=r.len/r.T*(1+r.k/2-r.k*i);e.vx=r.x*t,e.vz=r.z*t}}else e.vx=e.vz=0,t&&e.y<=0&&this.now>=e.freeAt&&this.startStep(e,t)}land(){let e=this.traj.land,t=this.players[this.hitter],n=e.z*t.side<0,r=n&&Math.abs(e.x)<=p_.halfW+.02&&Math.abs(e.z)<=p_.halfL+.02,i=``;this.traj.net===`net`?(r=!1,i=`Net`):n?r||(i=`Out`):(r=!1,i=`Short`),this.serveFlight&&r&&(Math.abs(e.z)<p_.shortLine-.02||e.x*-t.side*this.box<-.02)&&(r=!1,i=`Service fault`);let a=r?this.hitter:iy(this.hitter);this.award(a,r?this.serveFlight?`Ace`:this.last.name:i,r,e)}award(e,t,n,r){this.score[e]++,this.wonBy=e,this.server=e,this.phase=`point`,this.phaseAt=this.now,c0(this,{x:r.x,y:.04,z:r.z});for(let e of this.players)e.key=null,e.pending=null,e.want=e.leap=null;this.emit(`point`,{winner:e,why:t,clean:n,spot:r,shots:this.shots});let[i,a]=this.score,o=this.target===21?30:15,s=Math.max(i,a);if(s>=this.target&&Math.abs(i-a)>=2||s>=o){this.games[e]++;let t=[...this.score];this.games[e]===this.win?(this.phase=`over`,this.emit(`match`,{winner:e,score:t})):(this.emit(`game`,{winner:e,score:t}),this.score=[0,0])}}},ly=[`Off`,`Low`,`Full`],uy=e=>({Off:0,Low:.5,Full:1})[e]??1,dy=e=>Math.max(0,Math.min(1,e)),fy=e=>dy(e/4)**2,py=(e,t)=>t?e+1:0,my=e=>{let t=Math.max(0,Math.min(10,e-1));return 880*2**((Math.floor(t/5)*12+[0,2,4,7,9][t%5])/12)},hy=e=>dy((e-200)/190)**1.6,gy=e=>/kill/i.test(e)?`kill`:/stick/i.test(e)?`stick`:/mash/.test(e)?`full`:null,_y=e=>dy((e-2)/22);function vy(e,t,n,r=2){let i=n===21?30:15;return[0,1].findIndex(a=>{let o=e[a]+1;return t[a]===r-1&&(o>=n&&o-e[1-a]>=2||o>=i)})}var yy=(e,t,n=Math.random())=>t>=0?(t+1+Math.floor(n*(e-1)))%e:Math.floor(n*e),by=.045,xy=.7,Sy=(e,t=by)=>e<0?0:e<t?e:Math.max(0,t-(e-t)*xy),Cy=e=>.02+.04*e,wy=44100,Ty=[[450,1,9],[850,1.45,8.5],[1500,1.35,8],[2700,1.15,7],[4800,1,6],[8e3,.75,5],[12500,.5,3.5]],Ey=[[520,.24,8],[1080,.24,6],[1730,.15,5]],e2={soft:{pitch:.85,crack:.8,bright:.78,long:.8,tail:.02},clean:{pitch:1,crack:1.25,bright:1,long:1,tail:.035},stick:{pitch:1.12,crack:1.45,bright:1.15,long:.72,tail:.02},smash:{pitch:.96,crack:1.5,bright:1.1,long:1.35,tail:.06}};function t2(e,t,n){let r=2*Math.PI*t/wy,i=Math.sin(r)/(2*n),a=i/(1+i),o=-2*Math.cos(r)/(1+i),s=(1-i)/(1+i),c=0,l=0,u=0,d=0,f=0;for(let t=0;t<e.length;t++){let n=a*(e[t]-l)-o*u-s*d;l=c,c=e[t],d=u,u=n,e[t]=n,f+=n*n}let p=Math.sqrt(f/e.length)||1;for(let t=0;t<e.length;t++)e[t]/=p;return e}function n2(e,t=Math.random){let n=e2[e],r=Math.ceil(wy*.12),i=new Float32Array(r),a=e=>1+(t()*2-1)*e,o=n.pitch*a(.06);for(let[e,s,c]of Ty){let l=t2(Float32Array.from({length:5492},()=>t()*2-1),Math.min(15e3,e*o),1.1),u=.17*s*a(.25)*n.bright**Math.log2(e/1500),d=c/1e3*n.long*a(.15)*wy;for(let e=0;e<r;e++)i[e]+=u*l[e+200]*(Math.exp(-e/d)+n.tail*Math.exp(-e/(wy*.03)))}for(let[e,t,s]of Ey){let c=2*Math.PI*e*o*a(.03)/wy,l=s/1e3*n.long*wy;for(let e=0;e<r;e++)i[e]+=t*a(0)*Math.exp(-e/l)*Math.sin(c*e)}let s=5+(t()*4|0),c=s+Math.round(wy*(35e-5+t()*25e-5)),l=3.2/n.bright;for(let e=0;e<90;e++){let t=(e-s)/l,r=(e-c)/(l*1.5);i[e]+=n.crack*((1-t*t)*Math.exp(-t*t/2)-.55*(1-r*r)*Math.exp(-r*r/2))}let u=1e-6;for(let e=0;e<r;e++)i[e]*=Math.min(1,(r-e)/(wy*.03)),u=Math.max(u,Math.abs(i[e]));for(let e=0;e<r;e++)i[e]/=u;return i}var r2=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function i2(e,t){let n=0,r=0;return(i,a)=>{let o=Math.tan(Math.PI*Math.min(a,e*.4)/e),s=t,c=(i-r-(o+s)*n)/(1+o*(o+s)),l=o*c+n,u=o*l+r;return n=o*c+l,r=o*l+u,s*l}}function a2(e,t,n=Math.random){let r=.94+n()*.12,i=(.075-.02*t)*r,a=.03*r,o=new Float32Array(Math.ceil((i+a)*e)),s=i2(e,1.5),c=i2(e,1.7),l=(2100+2300*t)*r,u=(650+500*t)*r,d=0,f=0,p=0;for(let r=0;r<o.length;r++){let m=r/e-i,h=m<0?(1+m/i)**1.8:r2(1-m/a),g=n()*2-1,_=s(g,260+u*h)*.9+c(g,700+l*h)*(.45+.35*t),v=1-Math.exp(-2*Math.PI*(900+(1500+1900*t)*h)/e);f+=(_-f)*v,p+=(f-p)*v,o[r]=p*h**1.6,d+=o[r]**2}let m=.16/Math.sqrt(d/o.length);for(let e=0;e<o.length;e++)o[e]=Math.tanh(o[e]*m);return{sound:o,peak:i}}var o2=Math.PI*2,s2=(e,t)=>new Float32Array(Math.ceil(e*t));function c2(e,t,n=.9,r=.02){let i=Math.min(e.length,Math.ceil(t*r)),a=1e-9;for(let t=0;t<i;t++)e[e.length-1-t]*=t/i;for(let t of e)a=Math.max(a,Math.abs(t));for(let t=0;t<e.length;t++)e[t]*=n/a;return e}function l2(e,t,n,{drop:r=0,attack:i=8e-4,rng:a=Math.random}={}){for(let[o,s,c]of n){let n=a()*.6;for(let a=0;a<e.length;a++){let l=a/t,u=Math.exp(-4.6*l/c);if(u<4e-4)break;n+=o2*o*(1+r*Math.exp(-l/.022))/t,e[a]+=Math.sin(n)*s*u*Math.min(1,l/i)}}return e}function u2(e,t,{at:n=0,secs:r,low:i=40,high:a,loud:o,attack:s=.001,rng:c=Math.random}){let l=1-Math.exp(-o2*a/t),u=1-Math.exp(-o2*i/t),d=Math.floor(n*t),f=0,p=0,m=0;for(let n=d;n<e.length;n++){let i=(n-d)/t,h=Math.min(1,i/s)*Math.exp(-4.6*i/r);if(i>s&&h<6e-4)break;f+=(c()*2-1-f)*l,p+=(f-p)*l,m+=(p-m)*u,e[n]+=(p-m)*o*h*Math.sqrt(4e3/a)}return e}function d2(e,t,{bright:n=.55,secs:r=3,damp:i=!1,rng:a=Math.random}={}){let o=s2(e,i?.35:r),s=e/t-.5,c=Math.floor(s),l=s-c,u=new Float32Array(c+1),d=.001**(1/(t*(i?.25:r*Math.min(1.3,.55+160/t)))),f=.5-.28*n,p=0;for(let e=0;e<=c;e++)u[e]=p+=(a()*2-1-p)*(.25+.7*n);let m=Math.max(1,Math.floor(c*.13)),h=u.slice();for(let e=0;e<=c;e++)u[e]=h[e]-.8*h[(e+m)%(c+1)];let g=0,_=0,v=0,y=0,b=0,x=o2*210/e;for(let e=0;e<o.length;e++){let t=(g+1)%(c+1),n=u[g]*(1-l)+u[t]*l,r=(n*(1-f)+_*f)*d;_=n,u[g]=r,g=t,v=n*.06+1.97*Math.cos(x)*y-.9702*b,b=y,y=v,o[e]=n+v*.35}return u2(o,e,{secs:.012,low:700,high:5200,loud:.25*n,rng:a}),c2(o,e,.8,.15)}function f2(e,{f:t=62,hard:n=.7,secs:r=1.3,rng:i=Math.random}={}){let a=s2(e,r);return l2(a,e,[[t,1,r*.95],[t*1.59,.55,r*.5],[t*2.14,.34,r*.34],[t*2.65,.24,r*.24],[t*3.16,.17,r*.17],[t*4.1,.12*n,r*.1]],{drop:.1+.12*n,attack:.003,rng:i}),u2(a,e,{secs:.06,low:60,high:900+1500*n,loud:.9*n,rng:i}),u2(a,e,{secs:.24,low:40,high:260,loud:.5,attack:.004,rng:i}),c2(a,e,.95,.2)}function p2(e,{f:t=1050,rng:n=Math.random}={}){let r=s2(e,.35),i=.97+n()*.06;return l2(r,e,[[t*i,1,.13],[t*1.51*i,.7,.09],[t*2.33*i,.45,.06],[t*3.4*i,.25,.035],[t*.52,.3,.08]],{rng:n}),c2(u2(r,e,{secs:.008,low:900,high:7e3,loud:.5,rng:n}),e,.8)}function m2(e,{f:t=420,rng:n=Math.random}={}){let r=s2(e,.22);return l2(r,e,[[t,1,.09],[t*1.47,.35,.06],[t*2.61,.16,.03]],{drop:.03,attack:.0015,rng:n}),c2(u2(r,e,{secs:.01,low:300,high:2400,loud:.3,rng:n}),e,.7)}function h2(e,t,{secs:n=4,rng:r=Math.random}={}){let i=s2(e,n),a=[];for(let[e,r,i]of[[1,1,1],[2.76,.42,.55],[5.4,.16,.25],[8.93,.06,.1]])a.push([t*e,r,n*i],[t*e*1.0022,r*.55,n*i]);return l2(i,e,a,{attack:.004,rng:r}),c2(i,e,.7,.3)}function g2(e,t,{secs:n=2.4,from:r=-.5,rng:i=Math.random}={}){let a=s2(e,n+.35),o=0,s=0,c=0,l=0;for(let u=0;u<a.length;u++){let d=u/e,f=d/n,p=Math.min(1,d/.16)**1.5*Math.min(1,Math.max(0,(n+.3-d)/.45))**1.4,m=.72+.28*Math.sin(Math.PI*Math.min(1,f)),h=Math.sin(o2*4.7*d)*Math.min(1,Math.max(0,(d-.55)/.9));s+=(i()-.5-s)*6e-4;let g=t*2**((r*Math.exp(-d/.075)+h*.16+s*6-Math.max(0,f-.9)*1.5)/12);o+=o2*g/e;let _=p*m*(1+h*.14),v=Math.sin(o)+.36*_*Math.sin(2*o+.4)+.2*_*Math.sin(3*o)+.05*Math.sin(4*o),y=Math.min(1.2,o2*g*1.02/e),b=i()*2-1;c+=y*(b-l-.35*c),l+=y*c,a[u]=_*v*.5+p*(c*.05+b*.006)*(1+2.2*Math.exp(-d/.09))}return c2(a,e,.7,.05)}function _2(e,t,{secs:n=6,rng:r=Math.random}={}){let i=s2(e,n),a=new Float32Array(2049);for(let e=1;e<=9&&t*e<1600;e++)for(let n=0;n<a.length;n++)a[n]+=Math.sin(o2*n*e/2048)/e*Math.exp(-(t*e)/520)*(e%2?1:.8);for(let o=0;o<4;o++){let s=2**((o-1.5)*.0045),c=3.7+r()*1.6,l=r()*o2,u=r();for(let r=0;r<i.length;r++){let d=r/e,f=Math.min(1,d/(1.1+o*.12))*Math.min(1,(n-d)/1.6);u+=t*s*(1+.0022*Math.sin(o2*c*d+l))/e,u-=u|0;let p=u*2048,m=p|0;i[r]+=(a[m]+(a[m+1]-a[m])*(p-m))*f*(.9+.1*Math.sin(o2*.23*d+l))}}return c2(i,e,.6,.1)}function v2(e,{heavy:t=0,rng:n=Math.random}={}){let r=s2(e,.2+t*.18),i=.9+n()*.2,a=(e,r,a)=>[e*i*(.96+n()*.08),r*(.7+n()*.6),a*(1+t*.8)];return l2(r,e,[a(78-t*14,.8+t*.4,.1),a(131,.62,.075),a(196,.42,.055),a(287,.26,.04),a(431,.14,.028)],{attack:.0025,rng:n}),u2(r,e,{secs:.035+t*.03,low:90,high:750+t*350,loud:1.5,attack:.002,rng:n}),u2(r,e,{at:.004+n()*.004,secs:.02,low:700,high:3e3,loud:.34+t*.2,rng:n}),t>.4&&u2(r,e,{at:.03,secs:.14,low:50,high:340,loud:.7*t,attack:.01,rng:n}),c2(r,e,.9)}function y2(e,{rng:t=Math.random}={}){let n=s2(e,.12),r=.94+t()*.12;return l2(n,e,[[395*r,1,.03],[690*r,.5,.022],[1240*r,.25,.012]],{rng:t}),u2(n,e,{secs:.012,low:500,high:3200,loud:.6,rng:t}),u2(n,e,{at:.012,secs:.05,low:1800,high:6e3,loud:.16,rng:t}),c2(n,e,.8)}var b2=e=>440*2**((e-69)/12),x2=32e3,S2={koto:e=>d2(x2,b2(e),{bright:.45,secs:3.4}),mute:e=>d2(x2,b2(e),{bright:.35,damp:!0}),flute:e=>g2(x2,b2(e),{secs:2.6}),long:e=>g2(x2,b2(e),{secs:4.6,from:-1}),bowed:e=>_2(x2,b2(e),{secs:7.5}),bowl:e=>h2(x2,b2(e),{secs:5}),taiko:e=>f2(x2,{f:b2(e),hard:.6,secs:1.6}),soft:e=>f2(x2,{f:b2(e),hard:.12,secs:1.4}),clap:()=>p2(x2),block:e=>m2(x2,{f:b2(e)})},C2=(e,t,n=.16)=>[e,`bowed`,t,n],w2={menu:{beat:.92,bars:[[C2(0,38),[0,`koto`,50,.3],[1,`koto`,57,.2],[2,`koto`,62,.24],[3.5,`koto`,63,.14]],[[0,`koto`,58,.2],[1.5,`koto`,57,.18],[3,`koto`,55,.14]],[C2(0,34,.13),[0,`koto`,46,.26],[1,`koto`,58,.18],[2.5,`koto`,62,.2]],[[0,`koto`,45,.24],[1.5,`koto`,57,.18],[3,`soft`,43,.22],[3.5,`soft`,43,.14]],[C2(0,38),[0,`soft`,41,.34],[0,`flute`,69,.12],[.5,`koto`,50,.2],[3,`flute`,70,.1]],[[1.5,`long`,69,.13],[0,`koto`,55,.16],[3,`koto`,57,.12]],[C2(0,39,.12),[0,`koto`,51,.2],[1,`flute`,67,.11],[3.5,`flute`,63,.1]],[C2(0,38),[.5,`long`,62,.13],[0,`koto`,50,.22],[2,`koto`,57,.14],[3,`bowl`,74,.05]],[[0,`soft`,41,.3],[0,`koto`,62,.24],[.5,`koto`,63,.16],[1,`koto`,67,.22],[2.5,`koto`,69,.2]],[C2(0,43,.12),[0,`koto`,67,.2],[1,`koto`,63,.16],[2,`koto`,62,.18],[3.5,`soft`,43,.16]],[[0,`soft`,41,.3],[0,`koto`,58,.22],[.5,`koto`,62,.15],[1.5,`koto`,57,.18],[3,`koto`,55,.15]],[C2(0,38),[0,`koto`,50,.26],[2,`bowl`,69,.05]]]},day:{beat:1.15,bars:[[[0,`koto`,62,.17],[2.5,`koto`,57,.12]],[C2(1,38,.07)],[[.5,`koto`,63,.14],[1,`koto`,62,.13],[3,`koto`,55,.12]],[],[[0,`koto`,58,.15],[2,`koto`,57,.12]],[C2(0,43,.06),[2.5,`koto`,67,.1]]]},night:{beat:1.3,bars:[[C2(0,38,.12),[1,`flute`,62,.08]],[[2,`koto`,57,.12]],[C2(0,34,.1),[.5,`long`,58,.08]],[[1,`koto`,51,.12],[2,`koto`,50,.13]],[C2(0,39,.09),[3,`soft`,40,.12]],[C2(0,38,.11),[1.5,`bowl`,69,.03]]]},warm:{beat:.78,bars:[[C2(0,43,.07),[0,`koto`,55,.17],[1,`koto`,62,.13],[2,`koto`,67,.15],[3,`koto`,69,.11]],[[0,`koto`,71,.15],[1.5,`koto`,69,.12],[2.5,`koto`,67,.13]],[C2(0,40,.06),[0,`koto`,52,.16],[1,`koto`,59,.12],[2,`koto`,64,.14]],[[0,`koto`,62,.14],[2,`koto`,57,.12]]]},tense:{beat:.86,bars:[[C2(0,38,.13),[0,`soft`,38,.3],[.5,`soft`,38,.18]],[[0,`soft`,38,.26],[2,`koto`,51,.11]],[C2(0,39,.12),[0,`soft`,38,.3],[.5,`soft`,38,.18],[3,`mute`,63,.12]],[[0,`soft`,38,.26],[2.5,`mute`,62,.12],[3,`mute`,63,.1]]]},grief:{beat:1.6,bars:[[C2(0,38,.12),[2,`koto`,62,.1]],[[1,`koto`,58,.09]],[C2(0,34,.11),[2,`long`,57,.07]],[],[C2(0,31,.11),[1,`koto`,55,.1],[3,`koto`,51,.09]],[C2(0,38,.1),[2.5,`bowl`,62,.03]],[]]},arena:{beat:.72,bars:[[C2(0,38,.13),[0,`soft`,36,.42],[1.5,`soft`,36,.2],[2,`soft`,41,.3]],[[0,`soft`,36,.36],[2,`mute`,62,.11],[2.5,`mute`,63,.12],[3,`mute`,62,.1]],[C2(0,39,.13),[0,`soft`,36,.42],[1.5,`soft`,36,.2],[2,`soft`,41,.3],[3,`koto`,57,.12]],[[0,`soft`,36,.36],[1,`mute`,58,.11],[1.5,`mute`,57,.1],[3.5,`block`,74,.05]]]},dawn:{beat:1.25,bars:[[C2(0,43,.08),[0,`koto`,55,.13],[2,`koto`,62,.12]],[[0,`koto`,67,.13],[2.5,`koto`,69,.1]],[C2(0,40,.08),[1,`long`,71,.07]],[[1,`koto`,64,.11],[2,`koto`,67,.12],[3,`koto`,71,.11]],[C2(0,36,.08),[0,`koto`,74,.12]],[[1.5,`koto`,71,.1],[3,`bowl`,67,.03]]]},road:{beat:1.4,bars:[[C2(0,38,.11),[2,`koto`,62,.09]],[C2(0,34,.1)],[C2(0,31,.1),[1,`koto`,58,.09],[3,`koto`,57,.08]],[C2(0,33,.09)]]}},T2={curtain:[...((e,t,n,r,i)=>{let a=[];for(let i=0,o=0;i<e;i++)a.push([o,`clap`,0,r+.16*i/e]),o+=t*(n/t)**(i/e);return a})(9,.42,.07,.1,.26),[1.95,`taiko`,43,.8],[2,`clap`,0,.3]],won:[[0,`taiko`,43,.7],[.32,`taiko`,48,.45],[.48,`taiko`,43,.75],[.5,`bowl`,74,.13],[.5,`koto`,62,.22],[.62,`koto`,67,.2],[.74,`koto`,74,.22]],lost:[[0,`soft`,41,.6],[.1,`bowed`,38,.2],[.9,`koto`,51,.17],[1.7,`koto`,50,.16]],clue:[[0,`bowl`,81,.06],[.05,`koto`,63,.17],[.4,`koto`,62,.14],[.05,`bowed`,39,.08]],day:[[0,`taiko`,41,.4],[.05,`bowl`,62,.09]],dry:[[0,`block`,66,.24],[.19,`block`,61,.2]],pick:[[0,`mute`,62,.2],[0,`block`,64,.08]]};for(let e of Object.values(T2))e.sort((e,t)=>e[0]-t[0]);var E2=null,e4=null,t4=()=>e4?.name??null;function n4(e,t){let n=Math.ceil(e.sampleRate*2.8),r=e.createBuffer(2,n,e.sampleRate);for(let t=0;t<2;t++){let i=r.getChannelData(t),a=0;for(let t=0;t<n;t++){let r=t/n;a+=(Math.random()*2-1-a)*(.5-.42*r),i[t]=a*Math.exp(-5.2*r)*Math.min(1,t/(e.sampleRate*.018))}}let i=e.createConvolver(),a=e.createGain();i.buffer=r,a.gain.value=.75,i.connect(a).connect(t),E2={ctx:e,out:t,hall:i,takes:{}},e4=null,E2.solo=a4(1)}function r4(e,t){let n=`${e}.${t}`;if(E2.takes[n])return E2.takes[n];let r=S2[e](t),i=E2.ctx.createBuffer(1,r.length,x2);return i.copyToChannel(r,0),E2.takes[n]=i}function i4(e,t,n,r,i){let{ctx:a,hall:o}=E2,s=a.createBufferSource(),c=a.createGain(),l=a.createStereoPanner(),u=a.createGain();s.buffer=r4(n,r),s.playbackRate.value=1+(Math.random()-.5)*.003,c.gain.value=i*(.9+Math.random()*.2),l.pan.value={koto:-.22,mute:-.22,flute:.28,long:.28,clap:.1,bowl:.12}[n]??0,u.gain.value={flute:.85,long:.95,bowl:.8,bowed:.4,block:.25}[n]??.55,s.connect(c).connect(l).connect(e),l.connect(u).connect(e.hall??o),s.start(Math.max(a.currentTime,t+(Math.random()-.5)*.012))}function a4(e){let{ctx:t,out:n,hall:r}=E2,i=t.createGain(),a=t.createGain();return i.gain.value=a.gain.value=e,i.connect(n),a.connect(r),i.hall=a,i.to=(e,n)=>[i,a].forEach(r=>r.gain.setTargetAtTime(e,t.currentTime,n/3)),i}function o4(e,t=1){if(E2&&(e4?.name??null)!==(e??null)){if(e4){let e=e4.gate;e.to(0,1.8),setTimeout(()=>(e.disconnect(),e.hall.disconnect()),6e3)}e4=null,w2[e]&&((e4={name:e,loud:t,gate:a4(0),bar:0,due:E2.ctx.currentTime+.25}).gate.to(t,1.5),u4())}}function s4(e,t=.12){if(!e4)return;let n=e4;n.gate.to(n.loud*t,.8),clearTimeout(s4.back),s4.back=setTimeout(()=>n===e4&&n.gate.to(n.loud,2.5),e*1e3)}function c4(e,t=1){if(!E2||E2.ctx.state===`suspended`)return;let{currentTime:n}=E2.ctx,r=a4(t);for(let[t,i,a,o]of T2[e])i4(r,n+.02+t,i,a,o)}var l4=(e,t=0,n=.2,r=`koto`)=>E2&&i4(E2.solo,E2.ctx.currentTime+.02+t,r,e,n);function u4(e=1.2){if(!e4||!E2)return;let{beat:t,bars:n}=w2[e4.name],{ctx:r}=E2;for(e4.due<r.currentTime-1&&(e4.due=r.currentTime+.1);e4.due<r.currentTime+e;){for(let[e,r,i,a]of n[e4.bar%n.length])i4(e4.gate,e4.due+e*t,r,i,a);e4.due+=4*t,e4.bar++}}function d4(e){if(!E2)return!1;for(let[,t,n]of w2[e]?.bars.flat()??T2[e]??[])if(!E2.takes[`${t}.${n}`])return r4(t,n),!0;return!1}var f4=24e3,p4=(e,t)=>e+Math.random()*(t-e),m4=e=>e[Math.random()*e.length|0],h4={oh:[[480,5,1],[860,7,.55],[2450,9,.07]],ah:[[760,5,1],[1180,7,.6],[2600,9,.12]],eh:[[560,5,1],[1750,8,.42],[2500,9,.16]],oo:[[330,5,1],[720,7,.4],[2300,9,.03]]},g4={oh:{vowel:`oh`,to:`oh`,secs:.8,late:.09,swell:.06,tune:[[0,1.1],[.12,1.25],[.7,.85]]},gasp:{vowel:`ah`,to:`ah`,secs:.5,late:.07,swell:.14,tune:[[0,1.2],[.3,1.45]]},yeah:{vowel:`eh`,to:`ah`,secs:1.4,late:.25,swell:.1,tune:[[0,1.05],[.25,1.3],[1.2,1]]},roar:{vowel:`ah`,to:`ah`,secs:2.9,late:.5,swell:.22,tune:[[0,1.05],[.5,1.3],[2.6,1]]},whoa:{vowel:`oh`,to:`ah`,secs:1.1,late:.24,swell:.16,tune:[[0,.95],[.4,1.18],[1,.9]]},ahh:{vowel:`oh`,to:`ah`,secs:2.7,late:.3,swell:.5,tune:[[0,.85],[1.2,1.1],[2.5,1.5]],hold:.9}},_4={handful:4,few:11,many:34},v4=40;function y4(e,t){let n=e.createBuffer(1,Math.ceil(e.sampleRate*t),e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}function b4(e,t,n=.16){let r=e.createGain(),i=e.createGain(),a=e.createConvolver(),o=e.createBiquadFilter(),s=e.createBiquadFilter(),c=y4(e,t),l=c.getChannelData(0);for(let e=0;e<l.length;e++)l[e]*=Math.exp(-4.5*e/l.length);return a.buffer=c,i.gain.value=n,o.type=`lowpass`,o.frequency.value=2300,o.Q.value=.4,s.type=`highpass`,s.frequency.value=260,s.Q.value=.4,r.connect(a).connect(o),r.connect(i).connect(o),o.connect(s).connect(e.destination),r}async function x4(e,t){let n=g4[e],r=n.secs+n.late+.5,i=new OfflineAudioContext(1,Math.ceil(f4*r),f4),a=b4(i,Math.min(.32,n.secs*.28)),o=y4(i,2);for(let e=0;e<t;e++){let r=(e/t)**1.5*n.late*p4(.6,1.2),s=n.secs*p4(.6,1),c=p4(.35,1),l=p4(.84,1.24),u=i.createBufferSource(),d=i.createGain();u.buffer=o,u.loop=!0,h4[n.vowel].forEach(([e,t,a],o)=>{let c=i.createBiquadFilter(),f=i.createGain(),[p]=h4[n.to][o];c.type=`bandpass`,c.Q.value=t*.5;for(let[t,i]of n.tune){let a=Math.min(1,t/(n.secs*.6)),o=(e+(p-e)*a)*l*i;t?c.frequency.linearRampToValueAtTime(o,r+t*(s/n.secs)):c.frequency.setValueAtTime(o,0)}f.gain.value=a,u.connect(c).connect(f).connect(d)}),d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(c,r+n.swell*p4(.7,1.4)),d.gain.setValueAtTime(c,r+Math.max(s*(n.hold??.45),n.swell*1.5)),d.gain.exponentialRampToValueAtTime(.001,r+s+.3),d.connect(a),u.start(r,p4(0,1.9)),u.stop(r+s+.35)}return T4(await i.startRendering(),.42)}async function S4(e,t,n){let r=new OfflineAudioContext(1,Math.ceil(f4*(t+.2)),f4),i=y4(r,1);for(let a=0;a<e;a++){let e=p4(650,1500),a=r.createBiquadFilter(),o=r.createGain(),s=p4(.17,.29),c=p4(.3,1);a.type=`bandpass`,a.frequency.value=e,a.Q.value=1.3,a.connect(o).connect(r.destination),o.gain.value=0;for(let e=p4(0,.35);e<t;e+=s*p4(.9,1.1)){let s=c*(n?Math.max(0,1-e/t)**.8:1);o.gain.setValueAtTime(s,e),o.gain.exponentialRampToValueAtTime(.001,e+.035);let l=r.createBufferSource();l.buffer=i,l.connect(a),l.start(e,p4(0,.9),.05)}}return T4(await r.startRendering(),.5)}async function C4(e,t){let n=new OfflineAudioContext(1,Math.ceil(f4*.3),f4),r=y4(n,.5);for(let i=0;i<e;i++){let e=n.createBufferSource(),i=n.createBiquadFilter(),a=n.createGain(),o=Math.abs(p4(-.03,.03)+p4(-.02,.02));i.type=`bandpass`,i.frequency.value=t?p4(420,900):p4(700,1700),i.Q.value=t?4:1.3,e.buffer=r,a.gain.setValueAtTime(p4(.3,1),o),a.gain.exponentialRampToValueAtTime(.001,o+(t?.07:.04)),e.connect(i).connect(a).connect(n.destination),e.start(o,p4(0,.3),.1)}return T4(await n.startRendering(),.5)}async function w4(e,t=8){let n=new OfflineAudioContext(1,f4*(t+.6),f4),r=b4(n,.4,.08),i=y4(n,1);for(let a=0;a<e;a++){let e=n.createBufferSource(),a=n.createGain(),o=n.createBiquadFilter(),s=n.createBiquadFilter();o.type=s.type=`bandpass`,o.Q.value=1.6,s.Q.value=2.4,a.gain.value=0,e.buffer=i,e.loop=!0,e.connect(a),a.connect(o).connect(r),a.connect(s).connect(r);for(let e=p4(0,.8);e<t-.3;){let t=p4(.12,.27),n=m4(Object.values(h4)),r=p4(.5,1),i=Math.random()<.16;o.frequency.setTargetAtTime(n[0][0],e,.035),s.frequency.setTargetAtTime(n[1][0],e,.035),a.gain.setTargetAtTime(r,e,.035),a.gain.setTargetAtTime(i?0:r*.35,e+t*.65,.045),e+=t+(i?p4(.3,1.1):0)}a.gain.setTargetAtTime(0,t-.05,.04),e.start(0,p4(0,.9))}let a=(await n.startRendering()).getChannelData(0),o=n.createBuffer(1,f4*t,f4),s=o.getChannelData(0);return a.forEach((e,t)=>s[t%s.length]+=e),T4(o,.25)}function T4(e,t){let n=e.getChannelData(0),r=1e-6;for(let e of n)r=Math.max(r,Math.abs(e));for(let e=0;e<n.length;e++)n[e]*=t/r;return e}var E4=null,e3=null;function t3(){return e3??=(async()=>{let e={calls:{},claps:{},clap:{},sticks:{},chat:null};for(let t in _4)e.claps[t]=[await S4(_4[t],1.9,!0),await S4(_4[t],1.2,!0)],e.clap[t]=[await C4(_4[t],!1)],e.sticks[t]=[await C4(_4[t],!0)];for(let t in g4)e.calls[t]={many:[await x4(t,v4)]};e.chat=await w4(36),E4=e;for(let t in _4)e.claps[t].push(await S4(_4[t],2.6,!0));for(let t in g4)e.calls[t].many.push(await x4(t,v4));return e})()}var n3=()=>E4,r3={crowd:.4,importance:0,kind:`club`},i3=()=>r3,a3=({crowd:e})=>e<=.02?`nobody`:e<.6?`local`:`big`,o3={crowd:.9,importance:1,kind:`national`},s3=[[0,.36,.72,.9,1.08],[0,.24,.48,.96,1.2,1.44],[0,.3,.6,.75,.9,1.2],[0,.42,.8,1.14,1.44,1.7,1.93,2.13]],c3={w:()=>1,go:()=>[]},l3={local:{save:{silent:c3,one:{w:()=>1,go:e=>e.hands(.35,.3)},still:c3},point:{short:{w:e=>2-e.v,go:e=>e.hands(.4+e.v*.3,.25,1.05)},ripple:{w:()=>2,go:e=>e.hands(.5+e.v*.4,.15)},slow:{w:()=>1,go:e=>e.hands(.45+e.v*.3,.45,.94)},twice:{w:e=>e.v*2,go:e=>[e.hands(.6+e.v*.3,.12),e.hands(.35,.8)]}},error:{silent:c3,polite:{w:()=>1,go:e=>e.hands(.25,.4)},still:c3}},big:{smash:{held:{w:e=>2+e.importance,go:e=>[e.hush(.9),e.v>.4&&e.call(`gasp`,.3,.1)]},oh:{w:()=>2,go:e=>e.call(`oh`,.35+e.v*.65,.05,.94+e.v*.1)},whoa:{w:e=>.4+e.v*2,go:e=>e.call(`whoa`,.3+e.v*.6,.12)},sides:{w:()=>1.5,go:e=>[e.side(`oh`,.5+e.v*.4,.06,-1),e.side(`oh`,.4+e.v*.4,.3,1)]},feet:{w:e=>e.v>.5?1.5:0,go:e=>[[`stomp`,e.v*.8,.07,1],e.call(`oh`,.35+e.v*.4,.09)]}},kept:{whoa:{w:()=>2,go:e=>e.call(`whoa`,.35+e.v*.6,.05,1.04)},gasp:{w:()=>1.4,go:e=>e.call(`gasp`,.4+e.v*.3)},hands:{w:()=>1.2,go:e=>e.hands(.35+e.v*.2,.1)},sides:{w:()=>1.6,go:e=>[e.side(`whoa`,.6,0,1),e.side(`oh`,.5,.35,-1)]}},save:{gasp:{w:()=>2,go:e=>[e.call(`gasp`,.5+e.v*.4),e.call(`oh`,.45+e.v*.4,.28,1.08)]},whoa:{w:()=>2,go:e=>[e.call(`whoa`,.5+e.v*.4,.05),e.v>.5&&e.hands(e.v*.5,.55)]},hands:{w:()=>1.4,go:e=>e.hands(.5+e.v*.3,.2)},yeah:{w:e=>e.mine?1.4:.6,go:e=>e.call(`yeah`,.3+e.v*.4,.2)}},rally:{still:{w:e=>1+e.importance*.6,go:e=>e.hush(1.6)},oh:{w:()=>1.5,go:e=>e.call(`oh`,.2+e.v*.4,0,.95)},whoa:{w:e=>.3+e.v*2,go:e=>e.call(`whoa`,.2+e.v*.5,0,.95+e.v*.15)},hands:{w:e=>.3+e.v,go:e=>e.hands(.3,.05)}},point:{ripple:{w:e=>e.v<.55?3:.3,go:e=>e.hands(.45+e.v*.5,.12)},cheer:{w:()=>2.5,go:e=>[e.call(`yeah`,(.2+e.v*.6)*(e.mine?1:.6),.06),e.hands(.4+e.v*.5,.2)]},roar:{w:e=>e.v>.6?3:0,go:e=>[e.call(`roar`,e.v*(e.mine?.9:.6),.06),e.hands(.8,.5)]},late:{w:e=>e.v>.65?2:0,go:e=>[e.call(`gasp`,.6),e.call(`roar`,e.v*(e.mine?.8:.5),.45),e.hands(.7,.7)]},along:{w:e=>e.v>.4?1.6:0,go:e=>[e.call(`yeah`,e.v*.5,.05),e.beat(`clap`,e.any(s3),.6+e.v*.3,.7)]},drums:{w:e=>e.v>.5&&e.crowd>.7?2:0,go:e=>[e.call(`yeah`,.7,.05),[`drums`,.7,.6,1],e.beat(`sticks`,e.any(s3),.7,.6)]},hands:{w:()=>1,go:e=>e.hands(.5+e.v*.3,.3,.95)}},error:{silent:c3,polite:{w:()=>2,go:e=>e.hands(.35,.35)},late:{w:()=>1,go:e=>e.hands(.3,.7,.95)}},wait:{silent:{w:()=>3,go:()=>[]},still:{w:()=>2,go:()=>[]},clapping:{w:()=>1,go:e=>e.beat(`clap`,e.any(s3),.5)},drums:{w:e=>+(e.crowd>.7),go:()=>[[`drums`,.4,0,1]]}}}};Object.fromEntries(Object.entries(l3).map(([e,t])=>[e,Object.fromEntries(Object.entries(t).map(([e,t])=>[e,Object.keys(t)]))]));var u3={};function d3(e,t,n,r=!0,i=Math.random,a=u3){let{crowd:o,importance:s}=n,c=a3(n);if(c===`nobody`)return[];let l=c===`big`,u=o**1.3*1.25,d=(e,t)=>e+i()*(t-e),f=(e,t,n=0,r=1,i)=>[[`${e}.many`,t*u,n,r*d(.94,1.06),i]],p=(e,t=0,n=1,r=`claps`)=>{let i=[`${r}.${o<.3?`handful`:`few`}`,e*(l?.5:.4+o*.6),t,n*d(.96,1.05)];return l?[i,[`${r}.many`,e*u,t,n*d(.96,1.05)]]:[i]},m={v:t,crowd:o,importance:s,mine:r,call:f,hands:p,any:e=>e[Math.min(e.length-1,i()*e.length|0)],side:(e,t,n,r)=>f(e,t*1.3,n,1,r),hush:e=>[[`hush`,e,0,1]],beat:(e,t,n,r=0)=>t.flatMap(t=>p(n,r+t,1,e))};if(e===`won`||e===`lost`){let t=e===`won`;return l?t?[...f(`roar`,1,.05),...f(`yeah`,.7,.3,1.05),...p(.9,.15),...p(.8,1.6,.96),...f(`roar`,.7,1.7,.94),...m.beat(`clap`,m.any(s3),.7,3),...o>.7?[[`drums`,.9,.9,1]]:[]]:[...p(.7,.4),...p(.6,1.6,.96)]:[...p(t?1:.8,.2),...p(t?.9:.6,1.3,.96),...t?p(.6,2.5):[]]}let h=l3[c][e];if(!h)return[];let g=a[`${c} ${e}`]??=[],_=Object.keys(h).filter(e=>!g.includes(e)&&h[e].w(m)>0);_.length||(_=Object.keys(h).filter(e=>e!==g.at(-1)&&h[e].w(m)>0)),_.length||(_=[g.at(-1)]);let v=i()*_.reduce((e,t)=>e+h[t].w(m),0),y=_.find(e=>(v-=h[e].w(m))<0)??_.at(-1);g.push(y),g.length>Math.min(3,Math.max(1,Object.keys(h).length-2))&&g.shift();let b=e=>e?typeof e[0]==`string`?[e]:e.flatMap(b):[];return b(h[y].go(m))}var J,f3,p3,m3,h3,g3,_3,v3,y3,b3,x3=[],S3=[],C3=0,w3=0,T3={hit:1.55,shuttle:.9,blast:1,move:.9,chime:.9,heart:1.6,click:.9,crowd:2.3,chat:2.3,music:1.6},E3={all:4,hit:4,blast:4,move:4,crowd:3,chat:3,chime:4,heart:4,click:4,music:2},e6={shuttle:`hit`},t6=(e,t)=>e+Math.random()*(t-e);function n6(e){J=e,w3=C3=0,h3=hb=null,f3=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let t=f3.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;let n=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=4,n.attack.value=.003,n.release.value=.12;let r=e.createGain(),i=e.createWaveShaper();r.gain.value=.5,i.curve=Float32Array.from({length:1025},(e,t)=>{let n=(t/512-1)*2;return Math.sign(n)*(Math.abs(n)<.6?Math.abs(n):.6+.38*Math.tanh((Math.abs(n)-.6)/.38))});let a=e.createGain();a.gain.value=.5,v3=e.createGain(),y3=e.createGain(),n.connect(y3).connect(r).connect(a).connect(i).connect(v3).connect(e.destination);let o=e.sampleRate*.9|0,s=e.createBuffer(2,o,e.sampleRate);for(let e=0;e<2;e++){let t=s.getChannelData(e),n=0;for(let e=0;e<o;e++)n+=(Math.random()*2-1-n)*.35,t[e]=n*(1-e/o)**3.2}let c=e.createConvolver();c.buffer=s,(g3=e.createGain()).connect(c).connect(n);let l=e.sampleRate*.7|0,u=e.createBuffer(2,l,e.sampleRate);for(let t=0;t<2;t++){let n=u.getChannelData(t),r=0;for(let t=0;t<l;t++){let i=Math.random()*2-1,a=t/e.sampleRate;n[t]=(i+r*.4)*.13*Math.exp(-a/.085)*Math.min(1,a/.012),r=i}for(let[r,i]of[[11,.9],[19,-.7],[27,.6],[38,-.5],[53,.4],[71,-.3]])n[(r+t*1.7)*e.sampleRate/1e3|0]+=i}let d=e.createConvolver(),f=e.createBiquadFilter();d.normalize=!1,d.buffer=u,f.type=`highpass`,f.frequency.value=480,b3=e.createGain();let p=e.createBiquadFilter();p.type=`lowpass`,p.frequency.value=3600,p.Q.value=.3,b3.connect(f).connect(p).connect(d).connect(a),p3={},m3={};let m=e.createBiquadFilter(),h=e.createBiquadFilter();m.type=`lowshelf`,m.frequency.value=190,m.gain.value=3,h.type=`highshelf`,h.frequency.value=3200,h.gain.value=-2.5,m.connect(h).connect(n);let g=e.createWaveShaper();g.curve=Float32Array.from({length:1025},(e,t)=>Math.tanh((t/512-1)*1.8)*.95),g.connect(a);for(let t in T3)p3[t]=e.createGain(),p3[t].connect(t===`hit`?a:t===`blast`?g:/crowd|chat|music|heart/.test(t)?n:m),m3[t]=e.createGain(),m3[t].connect(g3);_3={};for(let t in e2)_3[t]=Array.from({length:6},()=>{let n=e.createBuffer(1,wy*.12,wy);return n.copyToChannel(n2(t).subarray(0,n.length),0),n});S3=Array.from({length:5},()=>{let{sound:t,peak:n}=a2(wy,1),r=e.createBuffer(1,t.length,wy);return r.copyToChannel(t,0),{buffer:r,peak:n}}),y6={},n4(e,p3.music),x3=[],r6=a6(e),s6(E3),o6(i3())}var r6=null,i6=[new URL(new URL(`hit-1-Cuplf0YJ.wav`,import.meta.url).href,``+import.meta.url),new URL(new URL(`hit-2-CbenAvuP.wav`,import.meta.url).href,``+import.meta.url),new URL(new URL(`hit-3-CPxX9uOo.wav`,import.meta.url).href,``+import.meta.url),new URL(new URL(`hit-4-BrFp8iuC.wav`,import.meta.url).href,``+import.meta.url),new URL(new URL(`hit-5-COv3Nstb.wav`,import.meta.url).href,``+import.meta.url)],a6=e=>Promise.all(i6.map(async t=>e.decodeAudioData(await(await fetch(t)).arrayBuffer()))).then(t=>{e===J&&(x3=t)},()=>{});function o6(e){{let t=e;r3.crowd=t?.crowd??.4,r3.importance=t?.importance??0,r3.kind=t?.kind??`club`}let{crowd:t,kind:n}=i3();g3&&(g3.gain.value=.38+t*.35+(/world|national/.test(n)?.15:0))}function s6(e){for(let t in E3)E3[t]=e[t]??E3[t];if(p3){v3.gain.value=fy(E3.all);for(let e in T3){let t=fy(E3[e6[e]??e])*(e===`heart`?1:l6);p3[e].gain.value=T3[e]*t,m3[e].gain.value=(e===`crowd`?2:1)*t}}}function c6(){J||(n6(new AudioContext),t3(),S6()),J.state!==`running`&&J.resume()}var l6=1;function u6(e=1){l6=e,s6(E3)}var d6=e=>J?{ctx:J,out:p3[e],hall:m3[e],noise:f3}:null,f6=null;function p6(e){return f6&&v3.disconnect(f6),(f6=e&&J?J.createMediaStreamDestination():null)&&v3.connect(f6),f6?.stream}var m6=e=>J?.[e?`suspend`:`resume`]();function h6(e=0,t=!1,n=.2,r=sb){let i=J.createStereoPanner(),a=J.createGain(),o=J.createGain();return i.pan.value=Math.max(-.7,Math.min(.7,e/5)),a.gain.value=cb*(t?.5:1),o.gain.value=n*(t?1.6:1),i.connect(a),a.connect(p3[r]),a.connect(o),o.connect(m3[r]),i}function g6(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(n,t+r),e.gain.exponentialRampToValueAtTime(1e-4,t+r+i)}function _6(e,{dur:t,f:n,f1:r=n,q:i=1,gain:a,type:o=`bandpass`,attack:s=.001,delay:c=0}){let l=J.createBufferSource(),u=J.createBiquadFilter(),d=J.createGain(),f=J.currentTime+c;l.buffer=f3,u.type=o,u.Q.value=i,u.frequency.setValueAtTime(n,f),u.frequency.exponentialRampToValueAtTime(r,f+s+t),g6(d,f,a,s,t),l.connect(u).connect(d).connect(e),l.start(f,Math.random()*1.5,s+t+.05)}function v6(e,{f:t,f1:n=t,dur:r,gain:i,type:a=`triangle`,attack:o=.001,delay:s=0}){let c=J.createOscillator(),l=J.createGain(),u=J.currentTime+s;c.type=a,c.frequency.setValueAtTime(t,u),c.frequency.exponentialRampToValueAtTime(n,u+o+r),g6(l,u,i,o,r),c.connect(l).connect(e),c.start(u),c.stop(u+o+r+.02)}var y6={},b6={fall:[4,()=>v2(wy,{heavy:1})],drum:[2,()=>f2(wy,{f:66,hard:.75,secs:.9})],small:[2,()=>f2(wy,{f:104,hard:.6,secs:.6})],deep:[2,()=>f2(wy,{f:64,hard:.2,secs:.6})],clap:[2,()=>p2(wy)],block:[2,()=>m2(wy,{f:330})],high:[1,()=>h2(wy,587,{secs:2.2})],low:[1,()=>h2(wy,294,{secs:2.4})]};function x6(e){if(y6[e])return y6[e];let[t,n]=b6[e];return y6[e]=Array.from({length:t},()=>{let e=n(),t=J.createBuffer(1,e.length,wy);return t.copyToChannel(e,0),t})}function S6(e=Object.keys(b6)){if(!e.length)return void(d4(`menu`)&&setTimeout(S6,60,[]));x6(e[0]),setTimeout(S6,30,e.slice(1))}function C6(e,t,n,{delay:r=0,speed:i=1,vary:a=.05}={}){let o=J.createBufferSource(),s=J.createGain();o.buffer=ob(t,x6(t)),o.playbackRate.value=i*t6(1-a,1+a),s.gain.value=n,o.connect(s).connect(e),o.start(J.currentTime+r)}function w6(e,t,n,r=0){let i=J.currentTime+r,a=t6(560,860),o=J.createOscillator(),s=J.createOscillator(),c=J.createGain(),l=J.createBiquadFilter(),u=J.createGain();o.type=`sawtooth`,o.frequency.setValueAtTime(a,i),o.frequency.linearRampToValueAtTime(a*t6(1.12,1.35),i+n*.4),o.frequency.linearRampToValueAtTime(a*t6(.85,1),i+n),s.type=`square`,s.frequency.value=t6(70,120),c.gain.value=a*.07,s.connect(c).connect(o.frequency),l.type=`bandpass`,l.frequency.value=a*1.7,l.Q.value=3,g6(u,i,t*.55,n*.2,n*.8),o.connect(l).connect(u).connect(e);for(let e of[o,s])e.start(i),e.stop(i+n+.05)}function T6(e,t,n=0){eb(e,{f:t6(135,170),f1:56,dur:.085,gain:t*1.05,delay:n}),_6(e,{dur:.035,f:t6(330,520),q:.8,gain:t*.7,delay:n})}function E6(e,t,n=0){eb(e,{f:172-t*30,f1:66-t*14,dur:.1+t*.11,gain:.25+t*.5,delay:n}),_6(e,{dur:.05+t*.05,f:420,f1:190,q:.7,gain:.45+t*1.1,delay:n,attack:.003}),_6(e,{dur:.018,f:1100,q:.7,gain:.25+t*.45,delay:n})}function eb(e,{f:t,f1:n,dur:r,gain:i,delay:a=0}){v6(e,{f:t,f1:n,dur:r,gain:i,type:`sine`,delay:a,attack:.002}),v6(e,{f:t*2,f1:n*2,dur:r*.8,gain:i*.42,type:`sine`,delay:a,attack:.002}),v6(e,{f:t*3,f1:n*3,dur:r*.5,gain:i*.16,type:`sine`,delay:a,attack:.002})}function tb(e,t,n,r,i=0){v6(e,{f:t,dur:r,gain:n,type:`sine`,delay:i,attack:.004}),v6(e,{f:t*2.01,dur:r*.5,gain:n*.3,type:`sine`,delay:i}),v6(e,{f:t*3.02,dur:r*.25,gain:n*.12,type:`sine`,delay:i})}var nb=`real`,rb={soft:[.94,5200],clean:[1,2e4],stick:[1.14,2e4],smash:[.95,2e4]};function ib(e,t,n,r,i=.2,{speed:a=1,late:o=0,from:s=0,echo:c=0}={}){let l=J.createBufferSource(),u=J.createGain(),d=J.createStereoPanner(),f=J.createGain(),p=nb===`real`&&x3.length>0,[m,h]=rb[n];if(l.buffer=p?ob(`real`,x3):ob(n,_3[n]),l.playbackRate.value=(p?m:1)*a*t6(.97,1.03),u.gain.value=r*(t?.55:1),d.pan.value=Math.max(-.7,Math.min(.7,e/5)),f.gain.value=i*(t?1.6:1),p&&h<2e4){let e=J.createBiquadFilter();e.type=`lowpass`,e.frequency.value=h,l.connect(e).connect(u)}else l.connect(u);if(u.connect(d).connect(p3.hit),d.connect(f).connect(m3.hit),s){let e=J.createBiquadFilter();e.type=`highpass`,e.frequency.value=s,u.disconnect(),u.connect(e).connect(d)}if(c){let e=J.createGain();e.gain.value=c,d.connect(e).connect(b3)}l.start(J.currentTime+o)}var ab={},ob=(e,t)=>t[ab[e]=yy(t.length,ab[e])],sb=`move`,cb=1,lb=(e,t,n=`move`)=>(...r)=>{J&&(cb=e,sb=n,t(...r))};function ub(e,t,n,r,i,a){let[o,s]=t.split(`.`),c=(e[o]??e.calls[o])[s];if(!c)return;let l=ob(t,c);for(let e of a?[a*.8]:s===`many`?[-.65,.65]:[t6(-.8,.8)]){let t=J.createBufferSource(),o=J.createGain(),c=h6(e*5,!1,s===`many`?.5:.25,`crowd`);t.buffer=l,t.playbackRate.value=i*(s===`many`?t6(.96,1.04):1),o.gain.value=n*(s===`many`?a?3:2.3:1.7),t.connect(o).connect(c),t.start(J.currentTime+r+(e>0?.018:0))}}var db=[[[0],[.27],[.54],[.675,1],[.81]],[[0],[.2,1],[.4],[.6,1],[.7,1],[.8],[1.2]],[[0],[.5],[.85,1],[1],[1.35,1],[1.5]],[[0,1],[.1,1],[.2,1],[.3],[.6,1],[.7,1],[.8,1],[.9]]],fb=(e,t)=>{let n=h6(t6(-3,3),!0,.8,`crowd`);ob(`drums`,db).forEach(([r,i])=>C6(n,i?`small`:`drum`,e*1.7,{delay:t+r}))},pb=(e,t)=>{let n=h6(0,!0,.8,`crowd`);for(let r=0;r<6;r++){let r=t+t6(0,.09);C6(n,`fall`,e*.6,{delay:r,vary:.16})}};function mb(e,t,n,r){let i=[cb,sb];[cb,sb]=[1,`blast`];let a=(.08+n*.5+r*.42)*(t?.8:1),o=h6(e*.5,!1,.15+n*.2);if(_6(o,{dur:.05+n*.05,f:2600,q:.35,gain:a*1.5,delay:.0015}),_6(o,{dur:.13+n*.12+r*.1,f:4600,f1:1200,q:.5,gain:a*.6,delay:.004}),v6(o,{f:640,f1:210,dur:.06,gain:a*.5,attack:.001,delay:.001}),v6(o,{f:215,f1:66,dur:.1+r*.04,gain:a*.5,type:`sine`,attack:.002,delay:.003}),n>.4){let e=J.currentTime,t=y3.gain;t.cancelScheduledValues(e),t.setValueAtTime(1-n*.6,e),t.linearRampToValueAtTime(1-n*.6,e+.09),t.linearRampToValueAtTime(1,e+.3+r*.15)}[cb,sb]=i}var hb=null,gb={rise:lb(1,function(e){let t=n3(),n=J.currentTime;if(!t||a3(i3())!==`big`)return;if(hb){hb.gain.setTargetAtTime(e,n,.07);return}let r=i3().crowd,i=J.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.setTargetAtTime(e,n,.1),i.connect(p3.crowd),i.connect(m3.crowd),hb={gain:i.gain,on:[]};for(let a of[-.6,.6]){let o=J.createBufferSource(),s=J.createGain(),c=J.createStereoPanner();o.buffer=ob(`ahh`,t.calls.ahh.many),o.playbackRate.value=t6(.94,1.08),s.gain.value=2.2*r**1.2,c.pan.value=a,o.connect(s).connect(c).connect(i),o.start(n,e>.32?.35:0),hb.on.push(o)}},`crowd`),fall:lb(1,function(e){if(!hb)return;let t=J.currentTime;hb.gain.cancelScheduledValues(t),hb.gain.setTargetAtTime(0,t,e/3);for(let n of hb.on)n.stop(t+e*1.6);hb=null},`crowd`),hit:lb(3,(e,t,n,r,i)=>{let a=Math.min(1,e/330),o=n.toLowerCase(),s=.8+.2*Math.max(0,Math.min(1,t));if(/stick/.test(o))ib(r,i,`stick`,.85*s,.25);else if(/smash|kill/.test(o)){let t=Math.max(0,Math.min(1,(e-180)/150)),n=Math.max(0,Math.min(1,(e-300)/90));ib(r,i,`smash`,(1+t*.7)*s,.15+t*.1,{speed:1.04,echo:t*.3+n*.25}),t>.3&&ib(r,i,`smash`,t*.9,0,{speed:1.32,late:.0025,from:1500,echo:t*.3}),mb(r,i,t,n)}else e<75?ib(r,i,`soft`,.3+e/75*.18,.12):ib(r,i,`clean`,(.55+a*.35)*s,.22)}),ping:lb(2,(e,t)=>tb(h6(t,!1,.4),my(e)/2,.2,.34,.03),`chime`),whip:lb(1,function(e,t,n,r){if(e<.5)return;let i=J.createBufferSource(),a=J.createGain(),o=J.createStereoPanner(),s=J.currentTime,{buffer:c,peak:l}=ob(`whip`,S3),u=Math.max(0,l-t);i.buffer=c,o.pan.value=Math.max(-.7,Math.min(.7,n/5)),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(.48*e*e*(r?.5:1),s+.004),i.connect(a).connect(o).connect(p3.hit),i.start(s+Math.max(0,t-l),u)}),step:lb(2.1,(e,t,n)=>{let r=h6(t,n);T6(r,e),Math.random()<.12&&w6(r,e*.3,t6(.04,.07),.01)}),split:lb(2.2,(e,t)=>{let n=h6(e,t);T6(n,.2),T6(n,.16,.018)}),push:lb(2.2,(e,t,n=0)=>{let r=h6(e,t,.2+n*.3);n?E6(r,n*.45):T6(r,.42),w6(r,.1,.08),_6(r,{dur:.09,f:500,f1:1200,q:.8,gain:.08+n*.08,attack:.02})}),plant:lb(2.1,(e,t,n)=>{let r=h6(e,t,n?.4:.2);n?E6(r,.35):T6(r,.3),w6(r,n?.2:.1,n?t6(.1,.16):t6(.05,.08),.015)}),load:lb(1.6,(e,t)=>{let n=h6(e,t,.2);T6(n,.3),w6(n,.1,.12,.03)}),jarred:lb(1.6,(e,t,n)=>{eb(h6(t,n,.2),{f:170,f1:95,dur:.12,gain:.12+e*.2,delay:.004})}),jump:lb(2.2,(e,t,n=0)=>{let r=h6(e,t,.45);E6(r,.5+n*.5),_6(r,{dur:.2+n*.12,f:190,f1:620+n*250,q:.7,gain:.2+n*.18,attack:.05,delay:.02}),n>.5&&eb(r,{f:84,f1:42,dur:.22,gain:n*.22,delay:.01})}),landed:lb(1.9,(e,t,n=0)=>{let r=h6(e,t,.5);E6(r,.4+n*.2),E6(r,.7+n*.3,t6(.035,.055)),w6(r,.08,.06,.07)}),dive:lb(1.9,(e,t)=>{let n=h6(e,t,.4);E6(n,.7),w6(n,.12,.1),_6(n,{dur:.24,f:260,f1:760,q:.8,gain:.24,attack:.08})}),slide:lb(1.9,(e,t)=>{let n=h6(e,t,.6);E6(n,1),E6(n,.45,.075),_6(n,{dur:.42,f:1e3,f1:320,q:.9,gain:.4,attack:.03,delay:.03}),w6(n,.08,.2,.08)}),land:lb(8,e=>{let t=h6(e);_6(t,{dur:.03,f:900,q:1,gain:.4}),v6(t,{f:300,f1:180,dur:.04,gain:.2})},`shuttle`),net:lb(10,()=>{let e=h6(0);_6(e,{dur:.16,f:420,q:.8,gain:.45}),_6(e,{dur:.08,f:2400,q:1,gain:.08,delay:.02})},`shuttle`),crowd:lb(1,(e,t=.6,n=!0,r=i3())=>{let i=n3(),a=J.currentTime,o=/won|lost|point|error|kept/.test(e);if(!(!i||!o&&a<w3)){w3=a+(e===`rally`?1.6:.8);for(let[o,s,c,l,u]of d3(e,Math.max(0,Math.min(1,t)),r,n))o===`drums`?fb(s,c):o===`stomp`?pb(s,c):o===`hush`?C3=a+s:ub(i,o,s,c,l,u)}}),chime:lb(2.4,(e,t=.45)=>{let n=h6(0,!1,.6);if(e===`you`)C6(n,`high`,.36,{delay:t,vary:.002});else if(e===`them`)C6(n,`block`,1.2,{delay:t});else{let r=e===`match`;for(let[e,i]of r?[[0,.22],[.2,.14],[.32,.17],[.44,.32],[1.2,.36]]:[[0,.16],[.24,.24]])C6(n,`drum`,i,{delay:t+e});C6(n,`clap`,.16,{delay:t+(r?1.2:.24)}),C6(n,r?`low`:`high`,.2,{delay:t+(r?1.22:.26),vary:.002})}},`chime`),click:lb(1,()=>{C6(h6(0,!1,.12),`block`,.62,{speed:1.35})},`click`),beat:lb(1.4,()=>{let e=h6(0,!1,.1);for(let[t,n]of[[0,.9],[.22,.6]])C6(e,`deep`,n*.8,{delay:t})},`heart`)},_b=0;function vb(e,t=i3()){if(a3(t)!==`big`&&(e=0),J&&J.currentTime<C3&&(e*=.12),!J||!h3&&!e||h3&&Math.abs(e-_b)<.015&&!(e===0&&_b))return;if(!h3){if(!n3())return;let e=(e,t,n,r)=>{let i=J.createBufferSource(),a=J.createBiquadFilter(),o=J.createGain();return i.buffer=e,i.loop=!0,a.type=t,a.frequency.value=n,a.Q.value=r,o.gain.value=0,i.connect(a).connect(o).connect(p3.chat),i.start(),{g:o.gain,f:a.frequency}};h3={talk:e(n3().chat,`lowpass`,1500,.5),rumble:e(f3,`bandpass`,170,.5)}}_b=e;let{crowd:n}=t,r=J.currentTime;h3.talk.g.setTargetAtTime(e*(.3+n*.55),r,.35),h3.talk.f.setTargetAtTime(900+e*1500,r,.5),h3.rumble.g.setTargetAtTime(e*e*(.12+n*.5),r,.5),h3.rumble.f.setTargetAtTime(150+e*170,r,.5)}function yb(e){J&&J.state===`running`&&(e&&E3.music?o4(`menu`):t4()===`menu`&&o4(null),u4())}var bb=(e,t=null,n={})=>({kind:`match`,name:e,foe:t,...n}),xb=(e,t,n=null)=>({kind:`tie`,name:e,them:t,foe:n}),Sb=(e,t,n,r,i,a={})=>({kind:`cup`,name:e,size:t,seeds:n,pts:r,prize:Math.round(i*.4),...a}),Y=(e,t=null,n=null)=>({month:e,play:t,event:n}),Cb=[{n:1,year:1,age:14,place:`Riverside High`,blurb:`A new school, a borrowed racket and a team sheet with no room on it. Get from the junior varsity to varsity.`,power:[2.9,3.6],skill:[.6,.88],limit:5,budget:26,traits:0,need:{rank:7,most:2},target:7,finalTarget:11,pay:14,venue:{kind:`school`,mat:0xffd9a8,floor:0xd8b48c,crowd:.18},table:`District juniors`,school:!0,weeks:[Y(`Sep`,bb(`Tryouts`),`meet_nico`),Y(`Sep`,null,`tryouts_eve`),Y(`Oct`,xb(`JV tie`,`Hillcrest`,`priya`)),Y(`Oct`),Y(`Nov`,bb(`Friendly at Hillcrest`,`nico`)),Y(`Nov`,xb(`JV tie`,`Easton`)),Y(`Dec`,bb(`Varsity challenge`,`x2`,{flagOnWin:`varsity`}),`varsity_talk`),Y(`Jan`),Y(`Feb`,null,`district_eve`),Y(`Mar`,Sb(`District meet`,8,[`nico`,`priya`],40,90))]},{n:2,year:4,age:17,place:`Riverside High`,blurb:`Three years on. The team is yours to lead if you want it, and there are strangers with lanyards in the stand.`,power:[3.8,4.7],skill:[1.02,1.2],limit:6,budget:33,traits:1,need:{rank:5,most:1},target:11,pay:18,venue:{kind:`school`,mat:0xffd9a8,floor:0xd8b48c,crowd:.35},table:`State rankings`,school:!0,weeks:[Y(`Sep`,null,`captaincy`),Y(`Sep`,xb(`League tie`,`Hillcrest`,`priya`)),Y(`Oct`),Y(`Nov`,bb(`State camp ladder`,`tomas`)),Y(`Dec`,xb(`League tie`,`St. Ambrose`),`scouts`),Y(`Jan`,Sb(`District championships`,8,[`nico`,`priya`],40,90)),Y(`Feb`),Y(`Feb`,null,`state_eve`),Y(`Mar`,Sb(`State championships`,8,[`nico`,`tomas`],80,160,{venue:`national`,flagOnSemi:`state_run`})),Y(`May`,null,`goodbye_ruth`)]},{n:3,path:`college`,year:5,age:18,place:`Halden University`,blurb:`A scholarship, lectures and team badminton. Money is tight, the coaching is clever, and your grades still count.`,power:[4.9,5.8],skill:[1.07,1.19],wits:[.25,.45],limit:7,budget:41,traits:2,need:{rank:5,most:2},target:11,pay:20,stipend:12,venue:{kind:`college`,mat:0xb8e0c0,floor:0xd8b48c,crowd:.45},table:`National under-20`,school:!0,coach:`hartwell`,weeks:[Y(`Sep`,null,`college_intro`),Y(`Oct`,xb(`Conference tie`,`Kingsmere`,`priya`)),Y(`Nov`),Y(`Dec`,Sb(`Winter Invitational`,8,[`nico`,`tomas`],50,120)),Y(`Jan`),Y(`Feb`,xb(`Conference tie`,`Ashcombe`,`ines`)),Y(`Mar`),Y(`Apr`,bb(`Alumni challenge`,`anton`)),Y(`May`,Sb(`Collegiate Championships`,8,[`nico`,`priya`],90,200))]},{n:3,path:`academy`,year:5,age:18,place:`Northlight National Academy`,blurb:`Sixteen beds, one hall, a coach who does not believe in tired. Everything you do counts for more, and costs more.`,power:[5,5.9],skill:[1.08,1.2],wits:[.25,.45],limit:7,budget:41,traits:2,need:{rank:5,most:2},target:11,pay:20,stipend:8,drain:1.15,xp:1.15,venue:{kind:`academy`,mat:0xa8d0ff,floor:0xb4c8f0,crowd:.3},table:`National under-20`,coach:`sallai`,weeks:[Y(`Sep`,null,`academy_intro`),Y(`Oct`,bb(`Academy ladder`,`ines`)),Y(`Nov`),Y(`Dec`,Sb(`Junior Nationals`,8,[`nico`,`ines`],60,130)),Y(`Jan`),Y(`Feb`,bb(`Squad trial`,`nico`)),Y(`Mar`),Y(`Apr`,bb(`Visiting pro`,`anton`)),Y(`May`,Sb(`Selection Trophy`,8,[`nico`,`tomas`],90,200))]},{n:3,path:`pro`,year:5,age:18,place:`On your own`,blurb:`No team, no timetable, no safety net. Prize money pays the rent and every lesson comes out of your own pocket.`,power:[4.9,5.8],skill:[1.07,1.19],wits:[.25,.45],limit:7,budget:41,traits:2,need:{rank:5,most:2},target:11,pay:24,work:1.3,travel:6,venue:{kind:`club`,mat:0xffffff,floor:0xffffff,crowd:.4},table:`National under-20`,weeks:[Y(`Sep`,null,`pro_intro`),Y(`Oct`,Sb(`City Open`,8,[`tomas`,`priya`],50,130)),Y(`Nov`),Y(`Dec`,bb(`Money match`,`tomas`,{purse:35})),Y(`Jan`),Y(`Feb`,Sb(`Regional Open`,8,[`nico`,`priya`],70,160)),Y(`Mar`),Y(`Apr`,bb(`Exhibition`,`anton`,{purse:40})),Y(`May`,Sb(`Northern Masters`,8,[`nico`,`ines`],90,220))]},{n:4,year:7,age:20,place:`The national circuit`,blurb:`Grown-up draws, first flights abroad, and Nico Vale on every poster. Win the country and the world will look.`,power:[6,6.7],skill:[1.15,1.28],wits:[.5,.7],limit:9,budget:47,traits:2,need:{rank:5,most:2},target:11,travel:10,pay:28,venue:{kind:`national`,mat:0xffa9a0,floor:0xd0a8b0,crowd:.7},table:`National rankings`,weeks:[Y(`Jan`,null,`breaking_intro`),Y(`Feb`,Sb(`Harbor Open`,8,[`tomas`,`ines`],60,200,{abroad:!0})),Y(`Mar`),Y(`Apr`,bb(`Club league night`,`priya`)),Y(`May`,Sb(`Tatra Cup`,8,[`anton`,`tomas`],70,220,{abroad:!0})),Y(`Jun`),Y(`Jul`,bb(`Ranking play-off`,`ines`)),Y(`Aug`),Y(`Sep`,null,`nationals_eve`),Y(`Oct`,Sb(`National Championships`,16,[`nico`,`ines`,`priya`,`tomas`],140,320,{flagOnWin:`national_champ`}))]},{n:5,year:8,age:21,place:`The world tour`,blurb:`Bigger halls, better players, one ranking that follows you everywhere. At the end of it all: the Concord Games.`,power:[6.8,7.4],skill:[1.2,1.33],wits:[.8,1],limit:10,budget:52,traits:3,target:11,travel:16,pay:36,venue:{kind:`world`,mat:0x9a9cff,floor:7370920,crowd:.9},table:`World ranking`,weeks:[Y(`Jan`,null,`tour_intro`),Y(`Feb`,Sb(`Lantern Open`,8,[`ines`,`anton`],70,260,{tier:`Silver`})),Y(`Apr`),Y(`Jun`,Sb(`Meridian Masters`,8,[`nico`,`tomas`],100,360,{tier:`Gold`})),Y(`Aug`),Y(`Sep`,null,`worlds_eve`),Y(`Oct`,Sb(`World Championships`,16,[`nico`,`anton`,`ines`,`tomas`],180,600,{bo3:!0,tier:`Worlds`,flagOnWin:`world_champ`})),Y(`Jan`),Y(`Apr`,bb(`Tour Finals play-off`,`anton`)),Y(`Jun`,null,[`selection`,`reserve`]),Y(`Jul`,xb(`Games team tie`,`the Meridian squad`,`ines`),`games_eve`),Y(`Aug`,Sb(`Concord Games`,8,[`nico`,`anton`],200,700,{bo3:!0,tier:`Games`,flagOnWin:`gold`}))]}],wb=(e,t)=>Cb.find(n=>n.n===e&&(!n.path||n.path===t)),Tb={1:[`nico`,`priya`],2:[`nico`,`priya`,`tomas`],3:[`nico`,`priya`,`tomas`,`ines`],4:[`nico`,`priya`,`tomas`,`ines`,`anton`],5:[`nico`,`tomas`,`ines`,`anton`]},X=(e,t,n,r,i,a={})=>({id:e,ch:t,who:n,text:r,choices:i,pool:!0,...a}),Eb=e=>({...e,pool:!1}),e8=[X(`meet_nico`,[1],`nico`,`You're the new one. That's my court. Well, it's the school's, but I booked it in my head.`,[[`"Then we share it."`,`He considers this for a long time and moves his bag four inches.`,{n:8,f:3}],[`"Play me for it."`,`"Gladly." He wins nine rallies and you win the tenth, which he does not enjoy.`,{n:-6,xp:{speed:.25},e:-6}],[`Take the other court`,`The other court has a soft floorboard by the net. You learn where it is.`,{xp:{footwork:.3},n:-2}]],Eb()),X(`tryouts_eve`,[1],`mum`,`Tryouts tomorrow. I ironed your shirt, then read that you are not supposed to iron that fabric.`,[[`Sleep early`,`You sleep like a stone in a shiny shirt.`,{e:20,fam:4}],[`Practise serves in the hall`,`Forty serves. The hallway lamp takes two of them.`,{e:-10,xp:{control:.4},fam:-3}]],Eb()),X(`varsity_talk`,[1],`ruth`,`Owen has the last varsity place. You may challenge him for it. He is a nice boy. That is not my problem or yours.`,[[`Challenge him hard`,`"Good. Friday." Owen stops saying hello.`,{f:6,r:2,flag:`hungry`}],[`Tell Owen first`,`He thanks you. He also practises all week.`,{fr:5,tr:6,flag:`fairplay`}]],Eb()),X(`district_eve`,[1],`jo`,`I made you a highlight video. It is eleven seconds long. That is not an insult, it is a brief.`,[[`Watch it together`,`Ten seconds of you falling over, one of glory.`,{fr:10,f:6}],[`Watch Nico instead`,`Jo has twenty minutes of him. You do not ask why.`,{n:-4,xp:{timing:.3},fr:-3,flag:`filmed`}]],Eb()),X(`captaincy`,[2],`ruth`,`The team voted. It was close, and one vote was for a water bottle. Do you want to be captain?`,[[`Take it`,`She hands you the clipboard. It is mostly permission slips.`,{r:6,e:-8,flag:`captain`}],[`Give it to Nico`,`He looks at you as if you have handed him a live fish. Then he is very good at it.`,{n:25,e:8,flag:`nico_captain`}],[`Stay one of the team`,`"Fine. Then lead quietly, it is cheaper."`,{f:6,xp:{stamina:.4}}]],Eb()),X(`scouts`,[2],`official`,`There are people with lanyards in row three. College, academy, and one man who may only be lost.`,[[`Play your own game`,`You stop looking at row three by the second rally. Mostly.`,{f:8}],[`Put on a show`,`A leaping smash goes into the lanyard man. He writes something down.`,{r:6,k:10,f:-3,flag:`showman`}]],Eb()),X(`state_eve`,[2],`nico`,`My dad wants me to say something intimidating. ... I've got nothing. I feel sick. Do you get that?`,[[`"Every single time."`,`You sit on a bench by the vending machine and do not talk for twenty minutes. It helps you both.`,{n:18,f:6,flag:`bench`}],[`"No. Sleep it off."`,`"Right. Yeah." He puts his hood up.`,{n:-12,f:3,e:8}]],Eb()),X(`goodbye_ruth`,[2],`ruth`,`I am moving to the coast in June. My sister, and a garden. I am allowed a garden. Before I go: the gym key, or the advice?`,[[`The advice`,`"Ring your mother. And your second step is lazy."`,{xp:{footwork:.8},fam:6,flag:`ruth_note`}],[`The gym key`,`It is on a ring with a rubber frog. Extra court time, all summer.`,{xp:{stamina:.5,control:.5},flag:`frog_key`}]],Eb()),X(`college_intro`,[3],`hartwell`,`Welcome to Halden. You have lectures at nine, training at six, and a roommate who owns a trombone.`,[[`Join the study group`,`They are badly organised and extremely kind.`,{g:15,fr:8}],[`Live in the sports hall`,`The caretaker starts leaving a light on for you.`,{xp:{stamina:.5,smash:.3},g:-8}]],Eb()),X(`academy_intro`,[3],`sallai`,`Rules. Lights out at ten. No phones in the hall. No saying "I tried". You may keep one.`,[[`Keep your phone`,`"So you can ring people and tell them how hard it is."`,{fam:8,fr:8,tr:-4}],[`Keep nothing`,`He almost smiles. Staff say it is the second time this decade.`,{tr:14,xp:{speed:.5},fr:-6}]],Eb()),X(`pro_intro`,[3],`dad`,`No scholarship, no academy, your own way. I did the sums. Then I did them again hoping for different ones.`,[[`Borrow from your parents`,`He transfers it with the message "NOT a gift (it is a bit of a gift)".`,{c:220,flag:`loan`,fam:4}],[`Manage alone`,`You learn which supermarket marks down bread at seven.`,{c:40,f:5,r:4,flag:`own_way`}]],Eb()),X(`breaking_intro`,[4],`press`,`National level now. Local paper wants one sentence about your chances. It will be printed exactly.`,[[`"I am here to win it."`,`It is printed exactly, under a photo of you mid-sneeze.`,{r:8,f:3,n:-5,flag:`brash`}],[`"I want one more round than last time."`,`Nobody shares it. Your gran frames it.`,{fam:8,f:4}],[`"Ask me in a month."`,`They print "Ask me in a month". People think you are mysterious.`,{r:4}]],Eb()),X(`nationals_eve`,[4],`marco`,`I am Nico's father. He is not eating. He says it is strategy. You have known him since fourteen. Is it?`,[[`Go and see him`,`You bring soup. He complains about the soup and finishes it.`,{n:20,e:-10,flag:`soup`}],[`"That's for him to say."`,`Marco nods slowly, as if marking you.`,{f:5}]],Eb()),X(`tour_intro`,[5],`anton`,`The tour. Airports, hotel carpet, the same nine people forever. Some advice, or would you rather find out?`,[[`Take the advice`,`"Unpack. Even for two nights. Unpack." You do, and you sleep.`,{e:15,xp:{stamina:.5}}],[`Find out`,`"Excellent," he says, with real pity.`,{f:8,k:6}]],Eb()),X(`worlds_eve`,[5],`jo`,`I flew here on a ticket that goes via two other countries. I smell of all three. Do you need anything?`,[[`Talk about nothing`,`An hour on whether soup is a drink. You forget what tomorrow is.`,{f:10,fr:10}],[`Go through the draw`,`Jo has colour tabs. You did not know she had colour tabs.`,{xp:{control:.4,timing:.4},fr:4}],[`Ask to be alone`,`"Sure." She leaves a chocolate bar outside the door.`,{e:15,fr:-6}]],Eb()),X(`selection`,[5],`official`,`The Concord Games. You are in the national squad. There is also a vote for who carries the flag in, if you want your name in it.`,[[`Put your name in`,`You practise holding a broom upright in the hotel corridor.`,{r:8,e:-10,flag:`flag_bearer`}],[`Stay off your feet`,`You watch the opening on a screen with your legs up.`,{e:20,k:-15}]],Eb({need:{rank:4}})),X(`reserve`,[5],`official`,`Your ranking says reserve. Then a squad-mate turns an ankle on a hotel stair. You are in. Try to look sorry.`,[[`Visit him first`,`He gives you his lucky wristband. It is damp.`,{f:8,r:4,e:-6,flag:`wristband`}],[`Get on court`,`Three hours before anyone else is up. You will take the place properly.`,{e:-14,xp:{speed:.5,control:.5}}]],Eb()),X(`games_eve`,[5],`nico`,`Whatever happens tomorrow. ... No. I had a whole thing. It has gone. Just: it was good that it was you.`,[[`"It was good it was you."`,`He nods for too long and walks into a door.`,{n:20,f:8,flag:`peace`}],[`"Say it after I beat you."`,`He grins, properly, like at fourteen when he thought nobody was looking.`,{n:6,f:10}],[`Just shake his hand`,`Neither of you lets go first. An official coughs.`,{n:10,f:6}]],Eb()),X(`homework`,[1,2],`mum`,`Your history teacher emailed. Apparently the Romans did not have "a really good backhand".`,[[`Redo the essay`,`Two evenings gone. It is, annoyingly, quite interesting.`,{g:16,e:-8}],[`Get Jo to help`,`Jo fixes it in exchange for a month of carrying her tripod.`,{g:10,fr:-5,e:-2}],[`It can wait`,`It waits. It grows.`,{g:-10,f:4,xp:{smash:.3}}]]),X(`jo_cinema`,[1,2],`jo`,`Friday. The film with the octopus. Do not say training. I can see you about to say training.`,[[`Octopus`,`Eight arms, two hours, zero shuttles. Wonderful.`,{fr:14,f:6,e:5}],[`Training`,`"The octopus will remember this."`,{fr:-8,xp:{footwork:.4},e:-8}]]),X(`line_call`,[1,2,3],`official`,`Practice match, no line judges. Their smash on set point: you saw it clip the line. Nobody else did.`,[[`Call it in`,`You lose the point. Priya, on the next court, saw the whole thing.`,{r:6,f:-3,flag:`honest`}],[`"Out."`,`You win the game. It feels smaller than the others.`,{f:6,r:-2,flag:`cheated`}],[`Offer to replay it`,`They agree, confused. You win the replay, which is nearly the same thing.`,{r:3,f:2}]]),X(`ankle`,[1,2],`ruth`,`You landed badly. I watched you pretend you did not. Matches are close. Do I need to know something?`,[[`Tell the truth`,`Ice, rest, and a stern drawing of an ankle.`,{e:10,k:-20,tr:10,f:-5}],[`"It's fine."`,`It is mostly fine. It clicks on stairs.`,{k:30,f:4,tr:-4,flag:`hid_ankle`}]]),X(`jo_help`,[1,2],`jo`,`My film is due tomorrow and my actor has mumps. I need you. All evening. In a wig. I know you have a match.`,[[`Wear the wig`,`You play a lighthouse keeper until midnight. Jo cries, professionally.`,{fr:20,e:-18,flag:`jo_owes`}],[`One hour, no wig`,`"A lighthouse keeper with normal hair. Fine. Art is dead."`,{fr:4,e:-6}],[`Not tonight`,`"Yeah. No. Course." The typing dots appear and stop.`,{fr:-15,e:8,flag:`jo_let_down`}]]),X(`gym_dare`,[1,2],`tomas`,`Weight room. I lifted this. Your turn. Or are your arms decorative?`,[[`Lift it`,`You lift it once, make a noise like a gate, and put it down.`,{k:18,xp:{smash:.6},r:2}],[`"They're ornamental."`,`He laughs so much he has to sit. You seem to be friends now.`,{f:5,flag:`tomas_pal`}]]),X(`kid`,[1,2],`sam`,`I'm Sam, I'm nine, my racket is a tennis one. Can you show me the one where it goes really high?`,[[`Stay and show him`,`Forty minutes. He gets one over the net and runs a lap of the hall.`,{e:-10,xp:{timing:.3},r:3,flag:`helped_sam`}],[`"Another day, yeah?"`,`He says okay. He is still holding the tennis racket when you leave.`,{e:4}]]),X(`broom`,[1,2,3,4],`bao`,`Hall closes at nine. An old man is sweeping around you and has, very slowly, swept you into a corner.`,[[`Take the other broom`,`You sweep four courts. He checks the corners. He says nothing, approvingly.`,{e:-12,flag:`bao`,xp:{footwork:.3}}],[`Thank him and go`,`Behind you he flicks a dead shuttle into a bin eight metres away without looking.`,{e:3}]],{need:{not:`bao`}}),X(`new_shoes`,[1,2],`dad`,`Your shoes have a hole I can see from here. Good ones are not cheap, and the boiler has opinions this month.`,[[`Ask for good ones`,`He buys them. He eats sandwiches at his desk for a while.`,{xp:{footwork:.6},fam:-6,k:-10}],[`Pay half yourself`,`He pretends this is not a relief.`,{c:-25,xp:{footwork:.6},fam:10,k:-10}],[`Tape them up`,`Silver tape. A look.`,{k:12,c:10,fam:3}]],{need:{coins:0}}),X(`nico_train`,[1,2,3],`nico`,`My court is free Sunday. Six a.m. Not because I like you. I need someone who returns things.`,[[`Be there at six`,`He is already there, pretending he has not been waiting.`,{n:18,e:-14,xp:{control:.4,speed:.4},flag:`sundays`}],[`"Make it nine."`,`"Nine is for people who lose." He turns up at nine.`,{n:5,e:-8,xp:{control:.3}}],[`No thanks`,`"Didn't want you anyway," said far too quickly.`,{n:-15,f:3}]]),X(`school_paper`,[1,2],`press`,`School paper. Sum up your team-mates in one word each. We print everything, we have so much space.`,[[`Be generous`,`"Brave. Loud. Punctual-ish." Everyone likes it.`,{fr:6,r:2}],[`Be funny`,`"Nico: hair." It is the most read article of the year.`,{r:6,n:-12,f:4,flag:`hair`}],[`"No comment."`,`They print "Player Refuses To Comment On Friends".`,{r:-2,e:3}]]),X(`dad_stands`,[1,2],`dad`,`I have been reading about badminton. I would like to shout technical things during your matches.`,[[`Give him one phrase`,`He is allowed "Nice one". He deploys it with enormous variety.`,{fam:12,f:4}],[`Politely ban him`,`He takes it well, then mouths it.`,{fam:-6,xp:{timing:.3}}],[`Teach him to feed shuttles`,`He is terrible, delighted, and there every week.`,{fam:14,e:-8,xp:{footwork:.3},flag:`dad_feeds`}]]),X(`hair_again`,[2,3],`nico`,`Somebody has printed your "Nico: hair" quote on a banner. Somebody is my own cousin.`,[[`Apologise`,`"Accepted." He keeps the banner.`,{n:14}],[`"It is good hair."`,`A long pause. "It is, though."`,{n:8,f:5}]],{need:{flag:`hair`}}),X(`wig_returned`,[2,3,4],`jo`,`The lighthouse film got into a festival. You are on a poster. In the wig. Also: I booked you a physio as a thank-you.`,[[`Accept both`,`The physio is excellent. The poster is worse.`,{k:-35,fr:8,f:6}],[`Go to the screening too`,`Forty strangers applaud your wig. You have never felt so seen.`,{fr:18,r:3,e:-6,flag:`premiere`}]],{need:{flag:`jo_owes`}}),X(`jo_quiet`,[2,3,4],`jo`,`Coffee? I have been a bit weird since the film thing. I did not hand it in, is the thing.`,[[`Properly say sorry`,`It takes three coffees. She starts coming to matches again.`,{fr:22,e:-6,flag:`mended`}],[`"You should have asked earlier."`,`True, and the worst possible thing to say.`,{fr:-10,f:-5}]],{need:{flag:`jo_let_down`}}),X(`old_ankle`,[3,4,5],`official`,`Medical check. The scan shows an old ankle that healed on its own, slightly sideways.`,[[`Do the rehab now`,`Six dull weeks of balancing on a cushion. It works.`,{e:-15,k:-40,c:-30,flag:`rehab`}],[`Strap it and play`,`The strap is very tight and very blue.`,{k:25,f:4}]],{need:{flag:`hid_ankle`}}),X(`line_again`,[3,4,5],`press`,`A clip is going round from your junior days: the shuttle on the line, and you calling it out. Anything to say?`,[[`"I saw it in. I lied."`,`A bad day, then a surprisingly good week.`,{r:8,f:6,flag:`owned_up`}],[`"I don't remember."`,`The clip goes round again, with a circle drawn on it.`,{r:-8,f:-6}]],{need:{flag:`cheated`}}),X(`honest_back`,[3,4,5],`priya`,`Junior squad needs someone to talk about fair play. I said you. I saw you call that line when you were fourteen. Fifteen. Whatever.`,[[`Do the talk`,`A child asks if you have ever met a horse. It goes very well.`,{r:10,e:-8,c:40}],[`Send a video`,`Short, sincere, filmed in front of a fridge.`,{r:4}]],{need:{flag:`honest`}}),X(`sam_returns`,[4,5],`sam`,`It is Sam. Tennis racket Sam. I made the county under-fifteens. I wanted you to know whose fault it is.`,[[`Send him a racket`,`He sends back a photo of it on his pillow.`,{c:-30,f:12,r:4,flag:`sam_racket`}],[`Ask him to hit with you`,`He lobs you. Twice. On purpose.`,{e:-10,f:15,flag:`sam_hit`}]],{need:{flag:`helped_sam`}}),X(`sunday_call`,[3,4,5],`nico`,`My elbow. Two months, they said. I keep turning up at six with nothing to do. This is stupid. Talk to me.`,[[`Go round`,`You feed him shuttles left-handed. He is furious and happy.`,{n:25,e:-14,xp:{control:.5},flag:`stood_by`}],[`Ring him`,`An hour, mostly about elbows.`,{n:10,e:-4}],[`"Bad luck. Busy week."`,`He leaves you on read, correctly.`,{n:-25,e:8,xp:{speed:.4}}]],{need:{flag:`sundays`}}),X(`soup_back`,[5],`nico`,`You brought me soup once. This is soup. My dad made it, so lower your expectations.`,[[`Eat all of it`,`It is terrible. It is the best thing that happens all week.`,{n:10,e:14,f:6}],[`"Are you poisoning me?"`,`"Only tactically."`,{n:6,f:8}]],{need:{flag:`soup`}}),X(`bench_back`,[4,5],`nico`,`There is a vending machine by court six. I checked. Twenty minutes, no talking?`,[[`Sit with him`,`You buy the same crisps you did at seventeen.`,{n:12,f:12,e:6}],[`Not this time`,`"Fair. We are grown." He does not look grown.`,{n:-6,xp:{timing:.4}}]],{need:{flag:`bench`}}),X(`showman_bites`,[3,4],`mori`,`I have seen the video. The leaping smash into the gentleman. Do it in my hall and you sweep it for a month.`,[[`Cut the showing off`,`Your game gets quieter and much more annoying to play.`,{xp:{control:.7},tr:8}],[`"People liked it."`,`"People like fireworks. Fireworks do not retrieve."`,{r:5,tr:-8,xp:{jump:.5}}]],{need:{flag:`showman`}}),X(`brash_bites`,[4,5],`press`,`You said you were here to win it. Still true? We have your sneeze photo ready either way.`,[[`"More than ever."`,`A headline. Pressure. Oddly, you like it.`,{r:8,f:6,k:6}],[`"I was younger. By weeks."`,`They laugh, and like you more.`,{r:3,f:3}]],{need:{flag:`brash`}}),X(`captain_call`,[4,5],`priya`,`Junior from your old team is quitting. She says the last captain who talked sense was you. No pressure.`,[[`Ring her`,`She stays. You feel about forty years old.`,{e:-8,r:6,f:8,flag:`mentor`}],[`Cannot this week`,`Priya does it. She talks for three hours.`,{e:5}]],{need:{flag:`captain`}}),X(`dad_debt`,[4,5],`dad`,`About the money. No rush. I only mention it because your mother has seen a caravan.`,[[`Pay it all back`,`The caravan is named after you. It leaks.`,{c:-180,fam:25,f:8,flag:`repaid`}],[`Pay some`,`"That is a very good wheel," says Dad.`,{c:-60,fam:8}],[`"After this season."`,`"Course." He closes the caravan website.`,{fam:-10}]],{need:{flag:`loan`,coins:180}}),X(`burnout`,[2,3,4,5],`mum`,`You've answered every question this week with 'fine', including what you wanted for tea.`,[[`Take three days off`,`You sleep, walk, and remember you like this game.`,{e:30,f:12,k:-20,fam:8,tr:-3,flag:`rested`}],[`Push through`,`You push. Something in you files a complaint.`,{f:-10,k:14,xp:{stamina:.7},flag:`ground_on`}]],{need:{under:{energy:45}}}),X(`ground_bill`,[3,4,5],`mori`,`You have been tired since before I met you. I am not teaching today. We are going to look at ducks.`,[[`Look at the ducks`,`They are excellent ducks.`,{e:20,f:10,k:-20}],[`"I need to train."`,`"You need a duck." She makes you look anyway, briefly.`,{e:5,f:3,tr:-6}]],{need:{flag:`ground_on`}}),X(`rested_back`,[3,4,5],`mum`,`Remember those three days? Your gran says do it again, and she is rarely wrong about naps.`,[[`Book a weekend home`,`Roast dinner, old bed, no racket.`,{e:20,f:10,fam:12,c:-15}],[`Send love instead`,`She sends back a photo of the roast. Cruel.`,{fam:2}]],{need:{flag:`rested`,coins:15}}),X(`exam_clash`,[3],`hartwell`,`Your exam and the conference tie are the same morning. I can write a letter. I would rather not.`,[[`Sit the exam`,`You miss warm-up and arrive with ink on your hand.`,{g:18,f:-6,tr:-3}],[`Take the letter`,`Resit in summer. Summer you will be livid.`,{g:-12,f:5,tr:5,flag:`resit`}]],{need:{path:`college`}}),X(`resit`,[3,4],`mum`,`A brown envelope. Something about a resit. Shall I open it or burn it?`,[[`Cram and pass`,`Four nights, one pass, no memory of any of it.`,{e:-22,g:20,fam:8,flag:`graduate`}],[`Let the degree go`,`A quiet call home. Then more court time.`,{fam:-12,xp:{speed:.5,smash:.5}}]],{need:{flag:`resit`}}),X(`trombone`,[3],`jo`,`Your roommate posted: trombone practice, 1 a.m., "for the athletes". Want me to make a documentary?`,[[`Talk to him`,`He moves to 8 p.m. and starts coming to matches, with it.`,{e:10,fr:5,flag:`trombone`}],[`Earplugs`,`You sleep. You dream of brass.`,{e:4,f:-3}]],{need:{path:`college`}}),X(`trombone_cup`,[3,4],`press`,`There is a man with a trombone in the stand and he says he is with you.`,[[`Claim him`,`The crowd learns your name, to a tune.`,{r:8,f:8}],[`Never seen him`,`He plays something very sad.`,{f:-4,fr:-4}]],{need:{flag:`trombone`}}),X(`curfew`,[3],`ines`,`Ten past ten. I am sneaking to the hall to practise serves. You can come or you can not tell.`,[[`Go with her`,`Two hundred serves by the exit light. She shows you one trick, only one.`,{e:-14,xp:{control:.6,timing:.3},flag:`ines_pal`}],[`Sleep`,`She shrugs. "Sensible." From her it is an insult.`,{e:12,tr:4}]],{need:{path:`academy`}}),X(`ines_notes`,[4,5],`ines`,`I am changing coaches and clearing out. I have a notebook on everyone. You may have one page. Not yours.`,[[`Nico's page`,`"Drops when he is angry." Underlined twice.`,{xp:{timing:.6},n:-6,flag:`nico_page`}],[`Anton's page`,`"Left knee. Be kind, but be there."`,{xp:{control:.6},flag:`anton_page`}],[`No pages`,`She looks at you for a while and crosses something out on yours.`,{f:8,r:3}]],{need:{flag:`ines_pal`}}),X(`page_guilt`,[5],`nico`,`Ines says you have read my page. There is a page? What is on my page?`,[[`Tell him`,`"I do NOT drop when I am angry," he says, angry, and mimes a drop.`,{n:15,f:4}],[`"What page?"`,`He narrows his eyes all the way to the car.`,{n:-10,xp:{timing:.3}}]],{need:{flag:`nico_page`}}),X(`van`,[3,4],`tomas`,`My van goes to the next event. It mostly goes. Split the fuel and you get the seat with a belt.`,[[`Ride with him`,`It breaks down once. You learn his whole childhood.`,{c:-10,e:-8,fr:4,flag:`tomas_pal`,f:5}],[`Take the train`,`Quiet, punctual, dear.`,{c:-35,e:8}],[`Skip that one`,`He sends a photo of the van on a hard shoulder. Vindicated.`,{e:10,r:-2}]],{need:{coins:35}}),X(`tomas_pair`,[4,5],`tomas`,`I have done my shoulder. No smashing till spring. Who am I without smashing?`,[[`Teach him a drop`,`He is appalling at it and very happy.`,{e:-10,xp:{control:.4},f:6,flag:`tomas_drop`}],[`"Still very loud."`,`This comforts him enormously.`,{f:4}]],{need:{flag:`tomas_pal`}}),X(`rent`,[3,4],`dad`,`Is that your landlord ringing me? Why does your landlord have my number?`,[[`Coach kids on Saturdays`,`Nine children, one net, no survivors. It pays.`,{c:70,e:-20,r:2}],[`String rackets at night`,`Your fingers hurt in new places.`,{c:45,e:-12,xp:{timing:.3}}],[`Sell the spare bag`,`It was a very nice bag.`,{c:30,f:-4}]],{need:{path:`pro`}}),X(`exhibition`,[3,4,5],`official`,`A shopping centre would like you to play for two hours beside the escalators. Cash.`,[[`Do it`,`A man rallies with you in flip-flops and is surprisingly good.`,{c:60,e:-18,r:4,k:6}],[`Decline`,`You keep your legs for real courts.`,{e:6}]]),X(`sponsor`,[3,4],`official`,`Volt Fizz, a drink of startling colour, would like your face on its buses. Real money. A free cap.`,[[`Sign`,`You are on a bus. Your teeth are enormous.`,{c:90,r:5,flag:`volt`,fam:-3}],[`Hold out for better`,`Nothing comes. Then, much later, something does.`,{r:3,flag:`held_out`}]],{need:{rep:12}}),X(`volt_clash`,[4,5],`official`,`The event has its own drink sponsor. Volt says wear the cap. The event says take it off. Both have lawyers.`,[[`Wear it`,`Fined at the door, paid double by Volt.`,{c:90,r:-5,f:-4}],[`Tape over the logo`,`Volt is wounded. The officials send a biscuit.`,{r:6,c:-40,f:3}],[`End the deal`,`"We are so sad," says an email with a lightning bolt.`,{f:8,r:3,flag:`dropped_volt`}]],{need:{flag:`volt`}}),X(`racket_maker`,[4,5],`official`,`Kite & Sons make forty rackets a year, by hand. They noticed you turned the fizzy drink down. They have kept one back.`,[[`Accept it`,`It comes wrapped in newspaper. It sings.`,{r:6,f:5,flag:`kite`}],[`Say it should go to Sam`,`It does. He sends a photo of it on his pillow.`,{f:10,r:4,fr:4}]],{need:{flag:`held_out`}}),X(`coach_offer`,[4,5],`des`,`I closed the shop. I am free, full time, and I have bought a tracksuit. Drop whoever you have got.`,[[`Take Des on`,`The tracksuit is maroon. There is no going back.`,{coach:`des`,f:5,flag:`des_full`}],[`Stay loyal`,`"Respect that," he says, hurt, and sends you a smash drill at 3 a.m.`,{tr:14,xp:{smash:.4}}]]),X(`des_shop`,[5],`des`,`That racket in your bag. I strung it wrong on purpose last week to see if you would notice. Did you?`,[[`"Obviously."`,`You did not. He knows. He restrings it, beautifully.`,{xp:{smash:.5},f:4}],[`"You did WHAT?"`,`"Character building." It is, slightly.`,{f:-3,xp:{timing:.6}}]],{need:{flag:`des_full`}}),X(`frog`,[4,5],`ruth`,`Postcard from the coast. "Saw you on a screen in a chip shop. Do you still have the frog?"`,[[`Send a photo of the frog`,`She replies with a photo of a marrow.`,{f:12,flag:`kept_frog`}],[`Visit her`,`A whole day of tea, and one correction to your grip.`,{e:-6,f:15,xp:{footwork:.4},flag:`kept_frog`}]],{need:{flag:`frog_key`}}),X(`ruth_note`,[4,5],`mum`,`You asked me to remind you what your old coach said. "Ring your mother." Convenient.`,[[`Stay on for an hour`,`You hear about every neighbour. Bliss.`,{fam:18,f:8,e:5}],[`Five minutes`,`Five good ones.`,{fam:6}]],{need:{flag:`ruth_note`}}),X(`family_move`,[3,4],`mum`,`Your dad got the job. Four hours away. We have kept your posters. We have not kept the beanbag.`,[[`Help them pack`,`You find your first racket. Nobody speaks for a bit.`,{e:-15,fam:20,f:5}],[`Stay and train`,`"Of course, love." The beanbag is definitely gone.`,{fam:-15,xp:{stamina:.6}}]]),X(`open_day`,[1,2],`priya`,`Hillcrest open day. Come and play doubles with me against two parents who think they are very good.`,[[`Destroy them kindly`,`They are delighted to lose to you. Priya commentates.`,{f:8,fr:3,e:-8,flag:`priya_pal`}],[`Skip it`,`She sends you the score anyway, with diagrams.`,{e:6}]]),X(`priya_serve`,[3,4,5],`priya`,`I have a new serve. I need a victim. In return, I will run you until you see colours.`,[[`Deal`,`You see several.`,{e:-16,xp:{stamina:.7,speed:.4},fr:3}],[`Only the victim part`,`The serve is illegal in at least two ways. You tell her.`,{e:-5,xp:{timing:.4}}]],{need:{flag:`priya_pal`}}),X(`anton_tea`,[4,5],`anton`,`I retire when my knees say so, and they are clearing their throats. Tea? I will tell you the thing about finals.`,[[`Hear the thing`,`"At nine-all, do something boring." That is the thing.`,{xp:{control:.5,timing:.5},e:-4,flag:`boring`}],[`Ask him to play instead`,`Ninety minutes. He teaches without saying one word.`,{e:-16,xp:{stamina:.8}}]]),X(`press_nico`,[4,5],`press`,`Is Nico Vale all talk?`,[[`"He is the best I have played."`,`He screenshots it and tells nobody.`,{n:18,r:2}],[`"Ask him after I beat him."`,`Great television.`,{n:-14,r:7,f:5}],[`"Ask about badminton."`,`They ask about your shoes.`,{f:3,k:-3}]]),X(`jetlag`,[5],`jo`,`It is 4 a.m. where you are. Why is your light on? I can see it on my phone and yes that is a normal thing to have.`,[[`Lie in the dark`,`Eventually it works.`,{e:16,fr:3}],[`Go for a run`,`A beautiful empty city. A dreadful afternoon.`,{e:-10,xp:{stamina:.6},k:6}]]),X(`door_frame`,[1,2],`mum`,`That is the third time you have hit the kitchen lamp. Your dad wants to move the lamp. I want to move you.`,[[`Learn to duck`,`You duck all week. Your knees learn something.`,{xp:{footwork:.4},fam:3}],[`Reach over it`,`You can now change every bulb in the street, and you do.`,{xp:{smash:.3},c:8,e:-6}]],{need:{tall:1}}),X(`basketball`,[1,2,3],`jo`,`The basketball coach asked me for your number. I said you were a very tall plant. She said she could work with that.`,[[`One session with them`,`Two hours of jumping. You are useless at the rest of it.`,{e:-14,xp:{jump:.6},r:1}],[`"I have a sport."`,`Jo tells her. Jo tells everyone, in fact.`,{f:6,fr:4}]],{need:{tall:1}}),X(`plane_seat`,[4,5],`anton`,`Eleven hours, and your knees were in my back for all of them. I have a stretch for long people. It is not dignified.`,[[`Do the stretch`,`On the floor of an airport, with an audience. It works.`,{k:-8,e:8}],[`Swap seats with him`,`He sleeps. You read the safety card forty times.`,{e:-6,r:2,f:4}]],{need:{tall:1}}),X(`too_small`,[1,2,3],`jo`,`A selector left her notes on a chair. Next to your name it says "too small". I have not kept the notes. I have kept the chair.`,[[`Pin the words over your bed`,`You read them every morning, and then you run.`,{f:6,xp:{speed:.5},e:-8}],[`Laugh it off`,`Mostly. You also reach for everything a little earlier that week.`,{xp:{timing:.4},fr:4}]],{need:{tall:-1}}),X(`under_the_tape`,[2,3],`priya`,`People our size get told to jump. Nobody tells them we are already there. Want to do my footwork ladder? It is horrible.`,[[`Do the ladder`,`It is horrible. You are quicker on Thursday.`,{e:-14,xp:{footwork:.6}}],[`Teach her your jump instead`,`She lands on you once. She is thrilled.`,{e:-8,xp:{jump:.4},f:3}]],{need:{tall:-1}}),X(`pocket_rocket`,[4,5],`press`,`The commentators have called you a pocket rocket eleven times this week. How do you feel about that?`,[[`"Rockets go up."`,`It is on a T-shirt by the evening.`,{r:7,c:20}],[`"Ask the people I beat."`,`They do. The people you beat are quite polite about it.`,{f:6,r:3}]],{need:{tall:-1}}),X(`average`,[1,2,3],`jo`,`I measured everyone in the hall for a project. You are exactly the average. To the centimetre. I have never been so proud.`,[[`Ask for a certificate`,`She laminates it.`,{fr:6,f:3}],[`"Average height. Nothing else."`,`She writes that down too, and underlines it.`,{f:6,xp:{control:.25}}]],{need:{tall:0}})],t8=Object.fromEntries(e8.map(e=>[e.id,e])),n8=[0xf7d0a8,0xeab487,0xd6956a,0xb5754a,9262388,6174755,0xfddcc6,0xc68a5e],r8=[1840150,4859416,9065510,0xe0a83a,0xb5421f,0xaab0bd,0xf4f0e6,3105737,3119722,0xd8488f,8013252,0xe33b2e,0xe9dcc0,0xffa3c0,2304611,0xff8a1f,0x9fd9ec,6279086,9379642],i8=[5910296,0x9a6420,3112266,3108800,8226966,0xb8322a,0xf0a51e,9064416,0xe84c93,2078090,3518192,3352634],a8=[3105456,2597060,2787938,9420602,0xf0b429,0xe8742c,0xd23b34,0xd9548f,7358136,2106415,8226456,0xf3eee0,0xf7b9cf,0xbba8ea,0xa9dcf0,0xaee4c8,0xfbe3a0,0xf6ab8e,8265532,1911904],o8=[...a8,0x9a5a34,0xc79a63,5912102,0xc9a24a,987414],s8=e=>((e>>16)*.3+(e>>8&255)*.59+(e&255)*.11)/255,c8={height:{label:`Height`,of:Object.fromEntries(Object.entries(h1).map(([e,t])=>[e,t.name]))},hand:{label:`Plays`,of:{right:`Right-handed`,left:`Left-handed`}},build:{label:`Build`,of:{slim:`Slim`,athletic:`Athletic`,strong:`Strong`}},jaw:{label:`Face shape`,of:{oval:`Oval`,heart:`Heart`,diamond:`Diamond`,soft:`Soft`,round:`Round`,sharp:`Sharp`,square:`Square`,long:`Long`}},air:{label:`Expression`,of:{none:`Natural`,cheerful:`Cheerful`,determined:`Determined`,cool:`Cool`,shy:`Shy`,dreamy:`Dreamy`,curious:`Curious`}},gaze:{label:`Eyes`,of:{fierce:`Fierce`,narrow:`Narrow`,wide:`Wide`,calm:`Gentle`,bright:`Bright`,sly:`Sly`,sleepy:`Sleepy`,doe:`Big`,almond:`Almond`}},brows:{label:`Brows`,of:{heavy:`Heavy`,sharp:`Sharp`,flat:`Flat`,soft:`Soft`,thin:`Thin`,split:`Split`}},nose:{label:`Nose`,of:{straight:`Straight`,broad:`Broad`,hooked:`Hooked`,button:`Small`}},mouth:{label:`Mouth`,of:{firm:`Calm`,soft:`Soft smile`,smile:`Smile`,smirk:`Smirk`,grin:`Grin`,snarl:`Fang`,laugh:`Laugh`,cat:`Cat`,cheeky:`Cheeky`,pout:`Pout`,full:`Lips`,bow:`Bow`}},beard:{label:`Beard`,of:{none:`None`,stubble:`Stubble`,goatee:`Goatee`,moustache:`Moustache`,chops:`Chops`,full:`Full`}},mark:{label:`Marks`,of:{none:`None`,scar:`Scar`,plaster:`Plaster`,paint:`War paint`,freckles:`Freckles`,lines:`Age lines`,blush:`Blush`,mole:`Beauty mark`}},hairStyle:{label:`Style`,of:{short:`Short`,spiky:`Spiky`,slick:`Slick`,flattop:`Flat top`,mohawk:`Mohawk`,afro:`Afro`,braids:`Braids`,topknot:`Topknot`,ponytail:`Ponytail`,bun:`Bun`,twin:`Twin buns`,long:`Long`,buzz:`Buzz`,messy:`Messy`,wolf:`Wolf cut`,bob:`Bob`,curly:`Curly`,wavy:`Wavy`,tails:`Twin tails`,side:`Side tail`,braid:`One braid`,fade:`Curly fade`}},fringe:{label:`Fringe`,of:{swept:`Swept`,parted:`Parted`,choppy:`Choppy`,straight:`Straight`,cross:`Over the nose`,up:`Up`}},dyed:{label:`Dye`,of:{none:`None`,tips:`Tips`,streak:`Streak`,under:`Underneath`}},headwear:{label:`Head`,of:{none:`None`,band:`Headband`,tied:`Tied band`,visor:`Visor`,bow:`Bow`,flower:`Flower`,clips:`Hair clips`}},ears:{label:`Earrings`,of:{none:`None`,studs:`Studs`,hoops:`Hoops`,drops:`Drops`}},eyewear:{label:`Glasses`,of:{none:`None`,glasses:`Glasses`,shades:`Shades`}},top:{label:`Top`,of:{tee:`T-shirt`,polo:`Polo`,sleeveless:`Sleeveless`,long:`Long sleeves`,jacket:`Track jacket`,dress:`Dress`}},bottom:{label:`Bottom`,of:{shorts:`Shorts`,short:`Short shorts`,baggy:`Long shorts`,skirt:`Skirt`,mini:`Short skirt`,tiered:`Ruffle skirt`,layered:`Skirt + leggings`,leggings:`Leggings`,pants:`Track pants`}},socks:{label:`Socks`,of:{none:`Hidden`,ankle:`Ankle`,crew:`Crew`,striped:`Striped`,calf:`Calf, banded`,knee:`Knee`}},shoeCut:{label:`Cut`,of:{low:`Low`,high:`High-top`}},shoeStyle:{label:`Design`,of:{stripes:`Stripes`,single:`One stripe`,toe:`Toe cap`,heel:`Heel`,bold:`Bold`,plain:`Plain`}},racketHead:{label:`Head`,of:{oval:`Oval`,square:`Square`,drop:`Drop`}},racketStyle:{label:`Design`,of:{two:`Two-tone`,plain:`One colour`,temper:`Temper line`,fade:`Fade`,tip:`Tip`,rings:`Rings`,flecks:`Flecks`,bands:`Bands`,half:`Half and half`}},racketFinish:{label:`Finish`,of:{lacquer:`Lacquer`,matte:`Matte`,steel:`Steel`,pearl:`Pearl`,wood:`Wood`}},racketMetal:{label:`Fittings`,of:{gold:`Gold`,silver:`Silver`,copper:`Copper`,black:`Black`}},racketWrap:{label:`Handle`,of:{tape:`Tape`,leather:`Leather`,cord:`Crossed cord`}},stringMark:{label:`Mark on the strings`,of:{none:`None`,moon:`Moon`,feather:`Feather`,wave:`Wave`,blossom:`Blossom`,crane:`Wings`}},wrist:{label:`Wrists`,of:{none:`None`,one:`Wristband`,both:`Two wristbands`,bangles:`Bangles`,sleeve:`One arm sleeve`,sleeves:`Two arm sleeves`}},pattern:{label:`Pattern`,of:{plain:`Plain`,sash:`Sash`,stripes:`Stripes`,split:`Split`,bolt:`Bolt`,flame:`Flame`,panels:`Feather panels`,sides:`Side panels`,fade:`Fade`,block:`Colour block`,pins:`Pinstripe`,petals:`Petals`,hearts:`Hearts`,argyle:`Argyle`}}},l8={skin:{label:`Skin`,of:[...n8].sort((e,t)=>s8(t)-s8(e))},hair:{label:`Colour`,of:r8},dye:{label:`Dye colour`,of:r8},eyes:{label:`Colour`,of:i8},shirt:{label:`Colour`,of:a8},second:{label:`Second`,of:a8},shorts:{label:`Colour`,of:a8},sock:{label:`Colour`,of:a8},shoe:{label:`Shoes`,of:a8},flash:{label:`Shoe accent`,of:a8},tread:{label:`Sole`,of:a8},lace:{label:`Laces`,of:a8},frame:{label:`Frame`,of:o8},frame2:{label:`Second`,of:o8},grip:{label:`Grip`,of:o8},strings:{label:`Strings`,of:a8},cuff:{label:`Colour`,of:a8},band:{label:`Colour`,of:a8}},u8={flash:e=>e.shirt,tread:()=>a8[11],lace:()=>a8[11],frame:e=>e.shirt,frame2:e=>e.second,grip:()=>a8[9],strings:()=>a8[11]},d8=(e,t)=>e[t]??u8[t]?.(e),f8={height:g1,woman:!1,hand:`right`,build:`athletic`,jaw:`oval`,air:`none`,gaze:`almond`,brows:`soft`,nose:`straight`,mouth:`soft`,beard:`none`,mark:`none`,hairStyle:`messy`,fringe:`choppy`,dyed:`none`,headwear:`none`,eyewear:`none`,ears:`none`,top:`tee`,bottom:`shorts`,socks:`crew`,shoeCut:`low`,shoeStyle:`stripes`,racketHead:`square`,racketStyle:`two`,racketFinish:`lacquer`,racketMetal:`gold`,racketWrap:`tape`,stringMark:`none`,wrist:`one`,pattern:`plain`,skin:n8[2],hair:r8[1],dye:r8[9],eyes:i8[1],shirt:a8[0],second:a8[11],shorts:a8[11],sock:a8[11],shoe:a8[11],cuff:a8[11],band:a8[6],number:8},[p8,m8,h8,g8,_8,v8,y8,b8,x8,S8,C8,Z,w8,T8,E8,ex,tx,nx,rx,ix,ax,ox,sx,cx,lx]=o8,ux=(e,t,n,[r,i,a,o,s,c],l=`crew`,u=`one`)=>({top:e,bottom:t,pattern:n,shirt:r,second:i,shorts:a,sock:o,shoe:s,cuff:c,socks:l,wrist:u}),dx={classic:{label:`Classic`,wear:ux(`polo`,`shorts`,`plain`,[Z,ix,ix,Z,Z,ix])},sakura:{label:`Sakura`,wear:ux(`sleeveless`,`mini`,`petals`,[w8,Z,Z,Z,w8,Z],`ankle`)},midnight:{label:`Midnight`,wear:ux(`tee`,`layered`,`fade`,[ix,x8,ix,S8,T8,x8],`ankle`,`both`)},ribbon:{label:`Ribbon`,wear:ux(`dress`,`tiered`,`plain`,[Z,w8,w8,Z,w8,w8],`knee`,`bangles`)},breeze:{label:`Breeze`,wear:ux(`polo`,`skirt`,`block`,[E8,Z,Z,Z,Z,E8],`striped`)},sprint:{label:`Sprint`,wear:ux(`sleeveless`,`short`,`sides`,[y8,S8,S8,Z,y8,S8],`ankle`,`both`)},street:{label:`Street`,wear:ux(`jacket`,`pants`,`sides`,[S8,ex,S8,Z,ex,ex],`ankle`,`none`)},ace:{label:`Ace`,wear:ux(`dress`,`skirt`,`argyle`,[T8,Z,T8,Z,Z,T8],`ankle`)},sunset:{label:`Sunset`,wear:ux(`tee`,`shorts`,`fade`,[v8,b8,rx,Z,nx,rx],`crew`,`both`)},varsity:{label:`Varsity`,wear:ux(`jacket`,`mini`,`block`,[rx,Z,Z,Z,rx,Z],`knee`,`none`)},storm:{label:`Storm`,wear:ux(`long`,`baggy`,`bolt`,[ix,m8,S8,Z,m8,m8],`crew`,`one`)},mint:{label:`Mint`,wear:ux(`tee`,`mini`,`pins`,[ex,Z,Z,Z,ex,Z],`striped`)},sweet:{label:`Sweetheart`,wear:ux(`polo`,`short`,`hearts`,[Z,y8,y8,Z,y8,y8],`ankle`,`both`)},yoga:{label:`Flow`,wear:ux(`sleeveless`,`leggings`,`plain`,[T8,ix,ix,Z,T8,ix],`none`,`bangles`)},coach:{label:`Coach`,wear:ux(`jacket`,`pants`,`block`,[p8,Z,ix,Z,Z,Z],`crew`,`none`)},surge:{label:`Surge`,wear:ux(`tee`,`shorts`,`panels`,[h8,tx,S8,h8,tx,S8],`calf`,`sleeve`)},orchid:{label:`Orchid`,wear:ux(`sleeveless`,`mini`,`panels`,[x8,w8,Z,x8,Z,x8],`calf`,`sleeve`)},ember:{label:`Ember`,wear:ux(`polo`,`baggy`,`panels`,[y8,_8,S8,S8,_8,S8],`calf`,`sleeves`)},frost:{label:`Frost`,wear:ux(`tee`,`short`,`panels`,[Z,m8,ix,Z,m8,ix],`calf`,`sleeves`)},sunny:{label:`Sunny`,wear:ux(`tee`,`tiered`,`stripes`,[tx,Z,tx,Z,_8,_8],`ankle`,`bangles`)}},fx=(e,t,n,r,i,[a,o,s,c])=>({racketStyle:e,racketFinish:t,racketMetal:n,racketWrap:r,stringMark:i,frame:a,frame2:o,grip:s,strings:c,racketHead:t===`wood`?`oval`:`square`}),px={night:{label:`Night blade`,wear:fx(`temper`,`lacquer`,`gold`,`tape`,`none`,[lx,Z,lx,Z])},moon:{label:`Moonlight`,wear:fx(`temper`,`steel`,`silver`,`tape`,`moon`,[C8,Z,ix,E8])},crane:{label:`Crane`,wear:fx(`tip`,`lacquer`,`gold`,`tape`,`crane`,[Z,y8,rx,Z])},plum:{label:`Plum`,wear:fx(`flecks`,`lacquer`,`gold`,`tape`,`blossom`,[rx,w8,S8,Z])},sea:{label:`Deep sea`,wear:fx(`fade`,`pearl`,`silver`,`tape`,`wave`,[ix,m8,ix,E8])},jade:{label:`Jade`,wear:fx(`rings`,`lacquer`,`gold`,`tape`,`none`,[h8,tx,Z,Z])},dust:{label:`Gold dust`,wear:fx(`flecks`,`matte`,`gold`,`tape`,`none`,[lx,cx,lx,tx])},shell:{label:`Shell`,wear:fx(`fade`,`pearl`,`gold`,`tape`,`feather`,[Z,w8,Z,Z])},cedar:{label:`Cedar`,wear:fx(`rings`,`wood`,`copper`,`leather`,`none`,[ax,sx,sx,tx])},ash:{label:`Ash`,wear:fx(`plain`,`wood`,`copper`,`tape`,`none`,[ox,ox,lx,Z])},shadow:{label:`Shadow`,wear:fx(`plain`,`matte`,`black`,`leather`,`none`,[S8,S8,S8,C8])}},mx=e=>({...f8,bottom:e?.woman===!0?`skirt`:`shorts`,...e});function hx(e){let t=e&&typeof e==`object`?e:{},n=mx({woman:t.woman===!0});for(let[e,r]of Object.entries(c8))typeof t[e]==`string`&&Object.hasOwn(r.of,t[e])&&(n[e]=t[e]);for(let[e,r]of Object.entries(l8))r.of.includes(t[e])&&(n[e]=t[e]);let r=Math.round(Number(t.number));return r>=0&&r<=99&&(n.number=r),n}var gx=[`buzz`,`flattop`,`mohawk`,`slick`,`topknot`,`afro`,`braids`,`fade`];function _x(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n={woman:e()<.5,number:Math.floor(e()*99)+1};for(let[e,r]of Object.entries(c8))n[e]=t(Object.keys(r.of));for(let[e,r]of Object.entries(l8))n[e]=t(r.of);(n.woman||e()<.45)&&(n.beard=`none`);for(let t of[`mark`,`headwear`,`eyewear`,`dyed`])e()<.6&&(n[t]=`none`);e()<.75&&(n.beard=`none`),n.mark===`lines`&&(n.mark=`none`),n.height=t([`short`,`compact`,`compact`,`medium`,`medium`,`medium`,`tall`,`tall`,`towering`]),n.hand=e()<.12?`left`:`right`,Object.assign(n,t(Object.values(dx)).wear),e()<.3&&(n.pattern=t(Object.keys(c8.pattern.of)));for(let t in u8)e()<.75&&delete n[t];return n.band=t([n.second,n.shirt,n.cuff]),e()<.7&&Object.assign(n,t(Object.values(px)).wear),hx(n)}var vx=(e,t)=>[16,8,0].reduce((n,r)=>n|Math.max(0,Math.min(255,Math.round((e>>r&255)*t)))<<r,0);function yx(e,{name:t=``,play:n=`allrounder`,racket:r=null}={}){let i=mx(e);return{...i,...Object.fromEntries(Object.keys(u8).map(e=>[e,d8(i,e)])),play:n,racket:r??[d8(i,`frame`),d8(i,`frame2`)],name:t.toUpperCase().slice(0,9),number:String(i.number),dark:vx(i.shirt,.45),trim:i.second,panel:i.second,stripe:i.shirt===i.shorts?i.second:i.shirt,skirt:[`skirt`,`mini`,`tiered`,`layered`].includes(i.bottom)||i.top===`dress`?i.top===`dress`?i.shirt:i.shorts:null,sole:i.shirt,headband:[`band`,`tied`,`visor`].includes(i.headwear)?i.band:null,glasses:i.eyewear!==`none`,ink:Math.abs(s8(i.shirt)-s8(i.second))>.25?i.second:s8(i.shirt)>.5?2106415:0xf7f1e2}}var[bx,xx,Sx,Cx,wx,Tx,Ex,e5,t5,n5,r5,i5]=a8,[a5,o5,s5,c5,l5,u5,d5,f5,p5,m5,h5,g5,_5,v5,y5,b5,x5,S5,C5]=r8,[w5,T5,E5,e7,t7,n7,r7,i7,a7,o7,s7,c7]=i8,l7=(e,t,n,r,i)=>yx(hx({woman:t,skin:n8[n],hair:r,eyes:i8[0],second:i5,shorts:n5,shoe:i5,...i}),{name:e.split(` `).at(-1)}),u7={allrounder:{label:`All-rounder`,note:`No favourite, no weakness.`,stats:{},mind:{}},smasher:{label:`Smasher`,note:`Hits down at everything. Tires, and sprays.`,stats:{smash:1,jump:2,control:-2,stamina:-1,footwork:-1},mind:{attack:.25,smart:-.05}},wall:{label:`Wall`,note:`Gets everything back and waits for your mistake.`,stats:{stamina:1,footwork:1,control:1,smash:-2,jump:-2},mind:{attack:-.25,react:-.02}},trickster:{label:`Trickster`,note:`Holds the shot and sends you the wrong way.`,stats:{control:2,timing:1,speed:-1,smash:-1,stamina:-1},mind:{smart:.25,attack:-.05}},runner:{label:`Runner`,note:`Very quick to everything, light on power.`,stats:{speed:1,footwork:2,smash:-2,control:-1},mind:{speed:.1,attack:-.1}}},d7={nico:{name:`Nico Vale`,short:`Nico`,style:`allrounder`,edge:.2,blurb:`Your age. His father played for the country and mentions it.`,look:l7(`Nico Vale`,!1,6,C5,{height:`tall`,hairStyle:`spiky`,fringe:`cross`,jaw:`sharp`,gaze:`fierce`,brows:`heavy`,mouth:`smirk`,headwear:`tied`,band:i5,shirt:Ex,pattern:`sash`,number:1,eyes:r7,top:`polo`,bottom:`shorts`,socks:`crew`,wrist:`both`,cuff:Ex}),lines:{cold:[`Try to make it last. I warmed up properly.`,`You're still doing this? Good for you, I suppose.`,`My dad is watching, so this will be quick.`],wary:[`I watched your last match. Twice. Do not read anything into it.`,`No talking. I talk after.`,`You move differently now. I noticed. So what.`],warm:[`Good. It is you. I was getting bored.`,`Whoever loses buys noodles. I am not that hungry, so lose.`,`Play your best. If you hold back I will know.`],won:[`Last time was {score} to me at {where}. I liked it.`,`{score}, at {where}. Shall we do that again?`],lost:[`You beat me {score} at {where}. I have not thought about it. Much.`,`{score} at {where}. I wrote it on the fridge. It comes down today.`]}},priya:{name:`Priya Nair`,short:`Priya`,style:`runner`,edge:0,blurb:`Talks from the knock-up to the handshake. Never tired.`,look:l7(`Priya Nair`,!0,7,y5,{height:`short`,hairStyle:`ponytail`,fringe:`choppy`,dyed:`tips`,dye:b5,jaw:`sharp`,gaze:`bright`,brows:`sharp`,mouth:`grin`,headwear:`band`,band:Sx,shirt:Tx,second:Sx,pattern:`bolt`,number:7,eyes:r7,top:`sleeveless`,bottom:`layered`,socks:`ankle`,wrist:`both`,cuff:Sx,ears:`hoops`}),lines:{cold:[`I was going to be nice today and then I remembered.`,`Fine. No chat. Watch me not chat.`],wary:[`New grip? I always notice grips. Is that rude?`,`I had two breakfasts, so. Be warned.`],warm:[`You! Okay, play, then tell me everything after.`,`My nan says hello. She also says she hopes you lose.`],won:[`I got you {score} last time. I only mentioned it to nine people.`],lost:[`{score}. You got me {score} at {where} and I have had notes made.`]}},tomas:{name:`Tomas Brandt`,short:`Tomas`,style:`smasher`,edge:.1,blurb:`Hits it very hard and tells you so. Honest to a fault.`,look:l7(`Tomas Brandt`,!1,6,c5,{height:`towering`,hairStyle:`messy`,fringe:`up`,build:`strong`,jaw:`square`,gaze:`narrow`,brows:`heavy`,nose:`broad`,mouth:`snarl`,mark:`plaster`,shirt:xx,second:n5,pattern:`split`,number:99,eyes:s7,top:`tee`,bottom:`baggy`,socks:`striped`,wrist:`both`,cuff:n5}),lines:{cold:[`I am going to hit you with the shuttle. Not on purpose. Partly.`,`Stand further back. For your sake.`],wary:[`My coach says mix it up. My coach is wrong.`,`You looked at my racket. It is a very good racket.`],warm:[`Friend! Today I smash you gently.`,`After this, pancakes. During this, violence.`],won:[`{score} to Tomas at {where}. A beautiful match. For me.`],lost:[`You won {score}. I have been doing extra push-ups about it.`]}},ines:{name:`Ines Duarte`,short:`Ines`,style:`trickster`,edge:.15,blurb:`Academy prodigy. Says little, disguises everything.`,look:l7(`Ines Duarte`,!0,1,h5,{height:`compact`,hairStyle:`bob`,fringe:`swept`,dyed:`under`,dye:m5,build:`slim`,jaw:`sharp`,gaze:`sly`,brows:`thin`,mouth:`smirk`,mark:`mole`,eyewear:`glasses`,shirt:t5,second:n5,pattern:`split`,number:3,eyes:o7,top:`dress`,bottom:`skirt`,socks:`knee`,sock:n5,wrist:`bangles`,cuff:t5,ears:`drops`}),lines:{cold:[`You flinch early. I will not tell you when.`,`Hm.`],wary:[`I have a page about you. It is not full yet.`,`Your lift goes left when you are tired. Or does it?`],warm:[`Surprise me. People rarely bother.`,`I brought you a plaster. For your pride. That was a joke, I practised it.`],won:[`{score} at {where}. You looked the wrong way eleven times.`],lost:[`You beat me {score}. I watched it back until my laptop got warm.`]}},anton:{name:`Anton Reyk`,short:`Anton`,style:`wall`,edge:.2,blurb:`Fifteen years on tour. Returns everything, apologises for net cords.`,look:l7(`Anton Reyk`,!1,6,u5,{height:`tall`,hairStyle:`wolf`,fringe:`parted`,build:`strong`,jaw:`long`,gaze:`sleepy`,brows:`heavy`,nose:`hooked`,mouth:`firm`,beard:`stubble`,mark:`scar`,shirt:n5,second:wx,pattern:`stripes`,number:34,eyes:n7,top:`long`,bottom:`shorts`,socks:`knee`,sock:n5,wrist:`none`}),lines:{cold:[`Good luck. I mean that less than usual.`,`Shall we.`],wary:[`My knees are thirty-four. Please consider them.`,`I have played four hundred of you. Be the odd one.`],warm:[`Ah, good. Take your time. I certainly will.`,`If I beat you I will tell you why afterwards. Free.`],won:[`{score}, at {where}. You hurried. Do you still hurry?`],lost:[`You took me {score} at {where}. I was delighted. Briefly.`]}}},f7={jo:{name:`Jo Park`,look:l7(`Jo Park`,!0,6,v5,{height:`short`,hairStyle:`twin`,fringe:`straight`,jaw:`round`,gaze:`bright`,brows:`thin`,nose:`button`,mouth:`cat`,eyewear:`glasses`,shirt:n5,second:e5,pattern:`stripes`,number:0,eyes:a7,top:`tee`,bottom:`tiered`,shorts:e5,socks:`striped`,wrist:`bangles`,cuff:e5,ears:`studs`,headwear:`clips`,band:wx})},mum:{name:`Mum`,look:l7(`Mum`,!0,1,s5,{hairStyle:`side`,fringe:`swept`,jaw:`round`,gaze:`calm`,brows:`thin`,mouth:`smile`,shirt:Sx,number:1,eyes:T5,top:`polo`,bottom:`leggings`,socks:`ankle`,wrist:`bangles`,ears:`studs`})},dad:{name:`Dad`,look:l7(`Dad`,!1,1,o5,{hairStyle:`short`,fringe:`parted`,jaw:`round`,gaze:`calm`,brows:`flat`,mouth:`smile`,beard:`moustache`,eyewear:`glasses`,shirt:wx,number:1,eyes:w5,top:`polo`,bottom:`pants`,wrist:`none`})},marco:{name:`Marco Vale`,look:l7(`Marco Vale`,!1,6,C5,{hairStyle:`slick`,build:`strong`,jaw:`square`,gaze:`fierce`,brows:`heavy`,mouth:`firm`,beard:`goatee`,mark:`lines`,shirt:n5,second:Ex,number:1,eyes:r7,top:`jacket`,bottom:`pants`,pattern:`sides`})},sam:{name:`Sam Obi`,look:l7(`Sam Obi`,!1,4,a5,{hairStyle:`afro`,build:`slim`,jaw:`round`,gaze:`wide`,brows:`flat`,nose:`button`,mouth:`laugh`,shirt:wx,second:Sx,pattern:`stripes`,number:9,eyes:T5,top:`tee`,bottom:`baggy`,socks:`crew`,wrist:`one`,cuff:Sx})},press:{name:`Reporter`,look:l7(`Reporter`,!0,2,l5,{hairStyle:`wavy`,fringe:`swept`,jaw:`sharp`,gaze:`wide`,brows:`sharp`,mouth:`smile`,eyewear:`glasses`,shirt:r5,number:0,eyes:E5,top:`long`,bottom:`skirt`,socks:`ankle`,ears:`drops`,pattern:`pins`})},official:{name:`Official`,look:l7(`Official`,!1,5,u5,{hairStyle:`buzz`,jaw:`long`,gaze:`narrow`,brows:`flat`,mouth:`firm`,beard:`moustache`,mark:`lines`,shirt:r5,number:0,eyes:t7,top:`polo`,bottom:`pants`,wrist:`none`})}},p7={ruth:{name:`Mrs. Okafor`,title:`School coach`,spec:[`footwork`,`stamina`],price:22,creed:`Feet first. Hands will follow, they have nowhere else to go.`,need:{ch:[1,2]},perk:{label:`Fresh legs: matches cost 4 less energy`,key:`legs`},look:l7(`Ruth Okafor`,!0,4,u5,{hairStyle:`bun`,fringe:`swept`,build:`strong`,jaw:`sharp`,gaze:`narrow`,brows:`sharp`,mouth:`smirk`,mark:`lines`,eyewear:`glasses`,shirt:bx,second:wx,number:0,eyes:r7,top:`jacket`,bottom:`pants`,pattern:`block`,ears:`hoops`}),hello:`Laces. Do them again, properly, and then we can talk.`,praise:`There. You see? Nobody died.`,scold:`You stood and admired it. It is not a sunset.`,advice:{low:`Go back to the middle after every shot. Every one.`,smasher:`Lift it high and deep. Let them smash from the car park until they blow.`,wall:`Don't hurry. Take the net, then finish. In that order.`,trickster:`Wait. Split when they strike, not when you guess.`,runner:`They want a sprint. Go behind them instead.`,allrounder:`Make the backhand corner work. Then the other front one.`}},des:{name:`Des Pike`,title:`Ex-pro, sells rackets`,spec:[`smash`,`jump`],price:34,creed:`A rally is just the queue for a smash.`,need:{rep:8},perk:{label:`Heavy arm: smash counts half a point higher`,key:`smash`},look:l7(`Des Pike`,!1,0,l5,{hairStyle:`spiky`,fringe:`choppy`,build:`strong`,jaw:`square`,gaze:`fierce`,brows:`split`,mouth:`snarl`,beard:`stubble`,headwear:`tied`,band:n5,shirt:Tx,second:n5,pattern:`flame`,number:0,eyes:E5,top:`sleeveless`,bottom:`shorts`,socks:`ankle`,wrist:`both`,cuff:n5}),hello:`You hit like you're apologising. We'll fix that. Cash is fine.`,praise:`Ooh. Did you hear that? Customer in the shop heard that.`,scold:`What was that, a drop? In MY lesson?`,advice:{low:`Anything above the tape, hit it down.`,smasher:`Get there first. They can't smash what you smashed.`,wall:`Smash, smash, then drop. The drop is a smash that changed its mind.`,trickster:`Flat and early. Can't disguise what you haven't got time for.`,runner:`Aim at the hip. Nobody runs away from their own hip.`,allrounder:`Jump. Make yourself tall and rude.`}},mori:{name:`Hana Mori`,title:`Club coach`,spec:[`control`,`timing`],price:40,creed:`The shuttle tells you when. Stop talking over it.`,need:{ch:[2,3,4,5]},perk:{label:`Quiet hands: timing counts half a point higher`,key:`timing`},look:l7(`Hana Mori`,!0,6,y5,{hairStyle:`long`,fringe:`straight`,build:`slim`,jaw:`sharp`,gaze:`calm`,brows:`thin`,mouth:`firm`,headwear:`band`,band:i5,shirt:Sx,pattern:`sash`,number:0,eyes:i7,top:`polo`,bottom:`skirt`,shorts:i5,socks:`knee`,wrist:`one`,cuff:Sx,ears:`studs`}),hello:`Hit me one shuttle. Just one. ... I see. We have things to do.`,praise:`Yes. That one was not yours, it was the right one.`,scold:`Early. Early again. Where are you going?`,advice:{low:`Wait for green. A late good shot is better than an early bad one.`,smasher:`Block it soft to the net. Make them bow.`,wall:`Patience is a shot. Play it until they offer you a short one.`,trickster:`Watch the strings, not the arm.`,runner:`Hold. One breath. Then send it where they just left.`,allrounder:`Tight at the net, high at the back. Nothing in the middle.`}},sallai:{name:`Viktor Sallai`,title:`National academy head`,spec:[`stamina`,`speed`],price:52,creed:`The third game is the only game. The others are warm-up.`,need:{rep:30,path:`academy`},perk:{label:`Iron lungs: stamina and speed count a third higher`,key:`engine`},look:l7(`Viktor Sallai`,!1,0,x5,{hairStyle:`mohawk`,build:`strong`,jaw:`square`,gaze:`narrow`,brows:`heavy`,nose:`broad`,mouth:`firm`,mark:`scar`,shirt:n5,second:Ex,number:0,eyes:s7,top:`jacket`,bottom:`pants`,pattern:`sides`}),hello:`You are not fit. Nobody is. We begin with not being fit.`,praise:`Acceptable. Do not let it go to your head, there is no room.`,scold:`You are breathing like an accordion.`,advice:{low:`Make every rally one shot longer than they want.`,smasher:`Fifteen shots. After fifteen they are a tourist.`,wall:`You are fitter. If not, we will discuss it Monday.`,trickster:`Speed removes cleverness. Take it early.`,runner:`Do not race them. Push them to the back and stay.`,allrounder:`First five points at full pace. Show them the bill.`}},hartwell:{name:`Prof. Hartwell`,title:`College coach and statistician`,spec:[`control`,`stamina`],price:40,creed:`Every opponent is a habit wearing shorts.`,need:{path:`college`,grades:55},perk:{label:`Homework done: you always see their numbers`,key:`scout`},look:l7(`Lena Hartwell`,!0,7,p5,{hairStyle:`braids`,jaw:`sharp`,gaze:`sly`,brows:`sharp`,mouth:`full`,eyewear:`glasses`,shirt:t5,second:wx,number:0,eyes:r7,top:`jacket`,bottom:`leggings`,pattern:`block`,ears:`drops`}),hello:`I have a spreadsheet on you already. Row one is "lifts when nervous".`,praise:`Seventy-one percent. I am almost emotional.`,scold:`That shot wins one time in nine. I counted the other eight.`,advice:{low:`Play the percentage. Cross-court only when you have time.`,smasher:`Their accuracy falls after shot nine. Get to shot nine.`,wall:`They retreat from the net last. Make them late there.`,trickster:`Their deception is one side only. Do not go early to it.`,runner:`They recover to the middle by habit. Hit behind it.`,allrounder:`Serve short, take the net. Sixty-two percent, roughly.`}},bao:{name:`Old Bao`,title:`Sweeps the club hall`,spec:[`timing`,`control`,`footwork`],price:30,creed:`Net first. The rest of the court is for people who missed the net.`,need:{flag:`bao`},perk:{label:`Soft touch: control counts half a point higher`,key:`control`},look:l7(`Bao Lin`,!1,1,d5,{hairStyle:`topknot`,build:`slim`,jaw:`long`,gaze:`sleepy`,brows:`heavy`,mouth:`smile`,beard:`full`,mark:`lines`,shirt:r5,second:n5,number:0,eyes:t7,top:`long`,bottom:`pants`}),hello:`You swept the corners. Most people do not sweep the corners. Sit.`,praise:`Mm. My broom could not have done better. It tried.`,scold:`You hit the shuttle as if it owed you money.`,advice:{low:`Racket up. It weighs nothing. Why is it down?`,smasher:`Give them nothing above the head. Nothing.`,wall:`At the net there are no walls.`,trickster:`A cheat hopes you are clever. Be slow and simple.`,runner:`Make them stop. A runner who stops is a chair.`,allrounder:`Find which thing they enjoy. Do not give it.`}}},m7=[[`Milo Baptiste`,!1,3],[`June Okafor`,!0,4],[`Owen Price`,!1,0],[`Aoife Brennan`,!0,6],[`Sanjay Rao`,!1,3],[`Lukas Weber`,!1,6],[`Carmen Ortiz`,!0,1],[`Declan Moss`,!1,6],[`Greta Holm`,!0,6],[`Femi Adeyemi`,!1,5],[`Mei Lin Zhou`,!0,0],[`Arjun Mehta`,!1,7],[`Nils Eriksen`,!1,6],[`Zofia Kowal`,!0,0],[`Daniel Kwon`,!1,0],[`Rizal Hartono`,!1,2],[`Ingrid Dahl`,!0,6],[`Kenji Mori`,!1,0],[`Anika Berg`,!0,0],[`Lin Wei`,!1,1],[`Rosa Lind`,!0,1],[`Victor Salgado`,!1,2],[`Yara Haddad`,!0,1],[`Piet de Vries`,!1,6],[`Noor Aziz`,!0,2],[`Bruno Kaya`,!1,1]],h7={};function g7(e){let t=e%m7.length;if(h7[t])return h7[t];let[n,r,i]=m7[t],a=m7.slice(0,t).filter(e=>e[1]===r).length,o=(e,n)=>e[(t*n+(t>>2)+n)%e.length],s=(e,t)=>o(Object.keys(c8[e].of),t),c=Object.values(dx).filter(e=>r||[`shorts`,`baggy`,`pants`].includes(e.wear.bottom)),l=c[a%c.length].wear,u=[C5,y5,c5,a5,v5,s5,f5,_5,b5,o5,h5,l5,S5,g5,x5][(t*4+2)%15],d=t%3;return h7[t]=l7(n,r,i,u,{hairStyle:(r?[`bob`,`long`,`wavy`,`ponytail`,`tails`,`side`,`twin`,`messy`,`bun`,`curly`,`braids`,`short`]:[`afro`,`messy`,`short`,`wolf`,`spiky`,`braids`,`slick`,`curly`,`buzz`,`short`,`mohawk`,`messy`,`topknot`,`wolf`])[a],fringe:o([`swept`,`choppy`,`parted`,`cross`,`straight`],3),dyed:d?`none`:s(`dyed`,7),dye:o([v5,x5,g5,c5,S5,h5],5),build:s(`build`,7),height:[`medium`,`tall`,`compact`,`medium`,`towering`,`short`,`medium`,`compact`,`tall`][(t*4+1)%9],jaw:o(r?[`sharp`,`round`,`sharp`]:[`sharp`,`square`,`long`,`sharp`],3),gaze:s(`gaze`,5),brows:o(r?[`thin`,`sharp`,`flat`]:Object.keys(c8.brows.of),3),nose:o([`straight`,`button`,`straight`,`broad`,`straight`,`hooked`],7),mouth:s(`mouth`,3),beard:r||t%5?`none`:o([`stubble`,`goatee`],3),mark:t%4?`none`:o([`freckles`,`plaster`,`mole`,`scar`,`blush`],3),headwear:r?o([`none`,`bow`,`band`,`flower`,`clips`,`visor`],5):t%5==1?`band`:t%7==2?`tied`:`none`,ears:r?o([`studs`,`none`,`hoops`,`drops`],3):`none`,eyewear:t%7==3?`glasses`:t%11==5?`shades`:`none`,eyes:i8[(t*5+1)%i8.length],...l,band:l.second===i5?l.shirt:l.second,number:2+t*11%90})}Object.keys(T1);var _7=[1,2,4];Object.keys(T1);var v7=e=>({t:`trait`,few:!!e}),y7=e=>_7.filter(t=>t<e.ch||t===e.ch&&e.queue[0]?.t===`crossroads`).length,b7={corner:{name:`Corner Sports`,logo:`CORNER`,kind:`racket`,ch:[1,2],rep:4,weekly:2,bonus:35,ask:[`wins`,4],gives:{1:`trainer`,2:`trainer`},pitch:`It is a small shop. We have one poster. Win four and the poster is you.`},bakery:{name:`Halloran's Bakery`,logo:`HALLORAN`,kind:`shirt`,ch:[1,2],rep:6,weekly:4,bonus:40,ask:[`goals`,3],pitch:`Do what your coach tells you, three times. We like a listener. Also, buns.`},brask:{name:`Brask`,logo:`BRASK`,kind:`racket`,ch:[2,3,4,5],rep:14,weekly:5,bonus:90,ask:[`smashes`,12],gives:{2:`hammer`,3:`hammer`,4:`anvil`,5:`anvil`},pitch:`We make them heavy. Finish twelve points with a smash and we will keep making them.`},heron:{name:`Heron`,logo:`HERON`,kind:`racket`,ch:[2,3,4,5],rep:14,weekly:5,bonus:90,ask:[`nets`,14],gives:{2:`quill`,3:`quill`,4:`reed`,5:`reed`},pitch:`Quietly, at the net, fourteen points. That is all. That is everything.`},swiftlet:{name:`Swiftlet`,logo:`SWIFTLET`,kind:`racket`,ch:[2,3,4,5],rep:14,weekly:5,bonus:90,ask:[`wins`,5],gives:{2:`dart`,3:`dart`,4:`needle`,5:`needle`},pitch:`Fast company. Five wins this season, please, and quickly.`},northline:{name:`Northline Rail`,logo:`NORTHLINE`,kind:`shirt`,ch:[2,3],rep:16,weekly:7,bonus:80,ask:[`wins`,5],pitch:`We are on time four days in five. Win five and you beat our record.`},kettle:{name:`Kettle & Finch Tea`,logo:`KETTLE`,kind:`shirt`,ch:[3,4],rep:28,weekly:10,bonus:130,ask:[`goals`,5],pitch:`Calm is our whole brand. Follow the plan five times. Do not throw anything.`},meridian:{name:`Meridian Bank`,logo:`MERIDIAN`,kind:`shirt`,ch:[4,5],rep:42,weekly:16,bonus:240,ask:[`finals`,2],pitch:`Our clients like finals. Two would be appropriate.`},orbit:{name:`Orbit Air`,logo:`ORBIT`,kind:`shirt`,ch:[5],rep:58,weekly:20,bonus:320,ask:[`rivals`,5],pitch:`We fly you there. You beat the famous ones. Five of them.`}},x7={wins:e=>`Win ${e} matches`,goals:e=>`Meet the coach's goal ${e} times`,smashes:e=>`Finish ${e} points with a smash`,nets:e=>`Win ${e} points at the net`,finals:e=>`Reach ${e} finals`,rivals:e=>`Beat your rivals ${e} times`},S7=()=>({racket:`loaner`,shoes:`old`,own:[`loaner`,`old`]}),C7=()=>({racket:null,shirt:null,sour:{},quiet:!1}),w7=e=>[`racket`,`shirt`].map(t=>e.deals[t]).filter(Boolean).map(e=>{let t=b7[e.id];return{...t,id:e.id,done:e.done,of:t.ask[1],task:x7[t.ask[0]](t.ask[1]),met:e.done>=t.ask[1]}}),T7=e=>+!e.deals.quiet*w7(e).reduce((e,t)=>e+t.weekly,0);function E7(e){let t=w7(e).map(e=>({name:e.name,met:e.met,coins:e.met?e.bonus:0}));for(let t of w7(e))t.met&&(e.coins+=t.bonus),e.rep=Math.max(0,Math.min(100,e.rep+(t.met?4:-4))),t.kind===`racket`&&t.met&&!e.bag.own.includes(t.gives[e.ch])&&e.bag.own.push(t.gives[e.ch]),t.met||(e.deals.sour[t.id]=e.again?e.ch:Math.min(5,e.ch+1));return e.deals.racket=e.deals.shirt=null,t}var e9={night:{name:`Night Train`,note:`The last one home, with the lights on.`,price:180,ch:3,wear:{pattern:`waves`,shirt:2106415,second:2597060,shorts:2106415,shoe:2597060}},tiger:{name:`Paper Tiger`,note:`Fierce. Do not get it wet.`,price:260,ch:3,wear:{pattern:`tiger`,shirt:0xe8742c,second:2106415,shorts:2106415,shoe:0xe8742c}},checks:{name:`Checkmate`,note:`Always three moves ahead of the washing.`,price:380,ch:4,wear:{pattern:`checks`,shirt:0xf3eee0,second:2106415,shorts:2106415,shoe:0xf3eee0}},stars:{name:`Constellation`,note:`Every star is a match you nearly lost.`,price:520,ch:4,wear:{pattern:`stars`,shirt:7358136,second:0xf0b429,shorts:2106415,shoe:0xf0b429}},gold:{name:`The Golden Feather`,note:`One was made. It took a year and a very patient goose.`,price:950,ch:5,wear:{pattern:`feathers`,shirt:0xf0b429,second:0xf3eee0,shorts:0xf3eee0,shoe:0xf0b429}}},t9={candy:{name:`Candy stripe`,price:90,ch:3,paint:[0xd9548f,0xf3eee0]},honey:{name:`Tar and honey`,price:130,ch:3,paint:[2106415,0xf0b429]},arctic:{name:`Arctic`,price:170,ch:4,paint:[0xf3eee0,2597060]},acid:{name:`Acid`,price:220,ch:4,paint:[9420602,7358136]},leaf:{name:`Gold leaf`,price:600,ch:5,paint:[0xf0b429,0xf7f1e2]}},n9=[{name:`Garage corner`,note:`A mat, a wall and a very old skipping rope.`,price:220,ch:3},{name:`Proper rack`,note:`The neighbours have stopped asking.`,price:420,ch:4},{name:`Full rig`,note:`It has a mirror. You practise looking tired.`,price:700,ch:5}],r9={name:`Femi, your physio`,note:`Travels with you. Hums while working.`,wage:24,ease:8,ch:4},i9={kit:e9,paint:t9},a9=()=>({kit:null,paint:null,own:[],gym:0,physio:!1});function o9(e){return e.extras.physio?e.coins<r9.wage?(e.extras.physio=!1,`left`):(e.coins-=r9.wage,e.strain=Math.max(0,e.strain-r9.ease),`worked`):null}function s9(e){let t=e&&typeof e==`object`?e:{},n=(Array.isArray(t.own)?t.own:[]).filter(e=>Object.hasOwn(e9,e)||Object.hasOwn(t9,e)),r=(e,t)=>n.includes(t)&&Object.hasOwn(i9[e],t)?t:null;return{own:n,kit:r(`kit`,t.kit),paint:r(`paint`,t.paint),gym:Math.max(0,Math.min(n9.length,t.gym|0)),physio:!!t.physio}}var c9={easy:{label:`Easy`,note:`Opponents leave gaps and make mistakes. For learning the shots.`,power:-1.1,skill:e=>e*.3,wits:()=>0},medium:{label:`Medium`,note:`Opponents grow as you do. You win some and lose some.`,power:0,skill:e=>e,wits:e=>e},hard:{label:`Hard`,note:`County to expert level in every match, from the first one.`,power:0,skill:e=>2+Math.max(0,e-.6)*.35,wits:e=>Math.max(.4,e)}},l9=e=>Object.hasOwn(c9,e.diff)?e.diff:`medium`,u9={start:[[`mum`,`Good luck at your new school. There is a banana in your bag. There has been since Tuesday.`]],win:[[`jo`,`I filmed it. You do a little fist when you win. I have it in slow motion.`],[`mum`,`Your dad is telling the man at the petrol station. {score}, he says. He has added a backflip.`],[`dad`,`NICE ONE.`],[`coach`,`praise`],[`jo`,`{score}. I screamed. A librarian has views.`]],loss:[[`jo`,`{score}. I have deleted the footage. I have not deleted the footage. I can if you like.`],[`mum`,`There is food. There is no conversation required with the food.`],[`coach`,`scold`],[`dad`,`Nice one anyway.`],[`jo`,`Unrelated: here is a picture of a very small goat.`]],beatNico:[[`nico`,`The floor was slippery. Rematch.`],[`nico`,`{score}. Fine. That was good. I will deny sending this.`],[`jo`,`You beat Nico. His dad folded his programme into a very small square.`]],lostNico:[[`nico`,`Good game. I am required to say that.`],[`nico`,`{score}. You were close for a bit. I did not enjoy the bit.`],[`jo`,`He did a lap. Who does a lap?`]],title:[[`mum`,`You WON {cup}. I have cried in the car. Your father has cried near the car.`],[`jo`,`Champion of {cup}. I want it noted I was here before it was fashionable.`],[`coach`,`praise`],[`nico`,`Enjoy {cup}. Keep it dusted. I will want it.`]],out:[[`jo`,`Out of {cup}. Chips? Chips.`],[`mum`,`{cup} was lucky to have you, which I know is not how it works.`],[`coach`,`low`]],goal:[[`coach`,`You did what I asked. I am as surprised as you are.`]],tired:[[`mum`,`You sent me a voice note that was just breathing. Please rest.`],[`coach`,`You look like a dropped coat. Rest before you train.`]],grades:[[`mum`,`Your school sent a letter with the serious font. Study, please.`]],friendLow:[[`jo`,`Do you still have this number? It is Jo. From your life.`]],familyLow:[[`dad`,`Your mother says she is not waiting up to hear from you. She is in a chair, awake.`]],injury:[[`coach`,`Two weeks light. I mean light. I will know.`]]},d9={gold:{title:`The Gold`,text:`Concord Games champion. Years later people still ask about the final, and you still cannot remember the last point, only the noise, and Nico saying your name.`},double:{title:`Champion of the World`,text:`The Games slipped away, but nobody can take the world title. It sits on the shelf beside a very old banana your mother refuses to discuss.`},pair:{title:`The Other Half`,text:`No gold, but the rivalry became the story. You and Nico open a hall together and argue about the booking system until you are both grey.`},coach:{title:`Riverside Again`,text:`You go back to the school hall with the soft floorboard. A small child asks for the one where it goes really high. You have all afternoon.`},tour:{title:`A Life on Tour`,text:`You never quite won the big one. You won plenty of others, saw forty cities and several of their airports, and would not trade a rally of it.`},quiet:{title:`Sunday Player`,text:`The tour moved on without you. On Sunday mornings you play at the club, badly on purpose against beginners and not at all badly against anyone smug.`}};function f9(e,t,n=[]){let r=m7.map((e,t)=>`x${t}`).filter(e=>!n.includes(e)),i=[];for(;i.length<t;)i.push(r.splice(Math.floor(y9(e)*r.length),1)[0]);return i}function p9(e,t){let n=t.size,r=t.seeds.filter(e=>e!==`nico`),i=t.seeds.includes(`nico`),a=Array(n).fill(null);a[0]=`you`,i&&(a[n-1]=`nico`);let o=n===16?[8,4,3,11]:[4,2,5];r.forEach((e,t)=>a[o[t]]??=e);let s=f9(e,a.filter(e=>!e).length);for(let e=0;e<n;e++)a[e]??=s.pop();let c=[];for(let e=0;e<n;e+=2)c.push({a:a[e],b:a[e+1],winner:null,score:null});return{...t,rounds:[c],round:0,out:!1,champion:null}}function m9(e,t){let n=t.foe??f9(e,1)[0],r=f9(e,8,[n]),i=[0,1,2,3,4].map(e=>e===2?{a:`you`,b:n}:{a:r[e>2?e-1:e],b:r[4+(e>2?e-1:e)]});return{name:t.name,them:t.them,us:e.ch>=5?`National team`:S9(e).place,rubbers:i,done:!1}}function h9(e,t){return[{id:`you`,pts:0},...[...t,...f9(e,9-t.length)].map(t=>({id:t,pts:Math.round(y9(e)*25)+(d7[t]?20:0)}))]}var g9=e=>[...e.table].sort((e,t)=>t.pts-e.pts||(e.id===`you`?-1:1)),_9={speed:3,footwork:3,jump:2,smash:2,control:2,timing:3,stamina:3},v9=(e,t=0,n=100)=>Math.max(t,Math.min(n,e));function y9(e){e.seed=e.seed+0x6d2b79f5|0;let t=Math.imul(e.seed^e.seed>>>15,1|e.seed);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}var b9=(e,t)=>t[Math.floor(y9(e)*t.length)];function x9({name:e=`You`,look:t,seed:n,diff:r=`medium`}={}){let i={v:2,name:e.trim().slice(0,12)||`You`,look:hx(t),grown:!0,play:`allrounder`,traits:[],swapped:!1,seed:n??Math.random()*2**31|0,stats:{..._9},xp:Object.fromEntries(Object.keys(T1).map(e=>[e,0])),coins:25,bag:S7(),deals:C7(),extras:a9(),camps:0,again:0,seasons:0,energy:80,form:50,rep:0,grades:65,strain:5,injured:0,family:60,friend:60,nico:-10,trust:{},coach:`ruth`,path:null,ch:1,week:-1,used:0,did:[],flags:{},seen:{},feed:[],h2h:{},record:[],titles:[],played:0,won:0,queue:[],cup:null,tie:null,table:null,scouted:!1,ending:null,diff:Object.hasOwn(c9,r)?r:`medium`,bond:{},talk:null,told:[],started:null,sore:null,walks:null,best:{},streak:0};return iS(i),T9(i,`start`),i}var S9=e=>wb(e.ch,e.path),C9=e=>p7[e.coach],w9=e=>S9(e).age+e.again+e.record.filter(t=>t.next===`again`&&t.ch>1&&t.ch<e.ch).length+ +(e.ch===5&&e.week>6);function T9(e,t,n={}){let r=u9[t];if(!r)return;let i=r.filter(([,t])=>!e.feed.slice(0,10).some(e=>e.raw===t));if(!i.length)return;let[a,o]=b9(e,i),s=o;if(a===`coach`){let t=C9(e);a=e.coach,o=o===`praise`?t.praise:o===`scold`?t.scold:o===`low`?t.advice.low:o}a===`nico`&&e.nico<-40&&t!==`beatNico`||(o=o.replace(/\{(\w+)\}/g,(e,t)=>n[t]??e),e.feed.unshift({from:a,text:o,raw:s,ch:e.ch,week:e.week,new:!0}),e.feed.length=Math.min(e.feed.length,24))}function E9(e,t){let n=p7[t].need;return n.flag&&!e.flags[n.flag]?`You have not met them`:n.ch&&!n.ch.includes(e.ch)?n.ch.includes(1)?`Retired to the coast`:`Later on`:n.path&&e.path!==n.path&&!(n.rep&&e.rep>=n.rep+25)?n.path===`college`?`Only at Halden`:`Academy, or reputation ${n.rep+25}`:n.rep&&!n.path&&e.rep<n.rep?`Needs reputation ${n.rep}`:n.grades&&e.grades<n.grades&&e.coach!==t?`Needs grades ${n.grades}`:null}var eS=e=>(S9(e).stipend??0)+T7(e)-(S9(e).travel??0);function tS(e,t){if(e.seen[t.id]||!t.ch.includes(e.ch))return!1;let n=t.need??{};return!(n.flag&&!e.flags[n.flag]||n.not&&e.flags[n.not]||n.path&&e.path!==n.path||n.rep&&e.rep<n.rep||n.coins&&e.coins<n.coins||n.rank&&nS(e)>n.rank||n.tall!==void 0&&Math.sign(S1(e.look.height,`medium`))!==n.tall||n.under&&!Object.entries(n.under).every(([t,n])=>e[t]<n))}var nS=e=>g9(e).findIndex(e=>e.id===`you`)+1;function rS(e){let t=e8.filter(t=>t.pool&&tS(e,t));if(!t.length)return null;let n=t.filter(e=>e.need?.flag||e.need?.under);return b9(e,n.length&&y9(e)<.65?n:t).id}function iS(e){let t=S9(e);e.week=-1,e.cup=e.tie=null,e.points=0,e.camps=0,e.wins0={played:e.played,won:e.won,titles:e.titles.length},t.coach&&e.ch===3&&(function(e,t){return!p7[t]||E9(e,t)?!1:(e.coach=t,e.trust[t]??=10,!0)}(e,t.coach)||(e.coach=t.coach)),E9(e,e.coach)&&(e.coach=e.ch>=3?`mori`:`ruth`),e.trust[e.coach]??=10,e.table=h9(e,Tb[e.ch]),e.queue.push({t:`title`})}function aS(e){let t=S9(e),n=t.weeks[e.week];e.used=0,e.did=[],e.scouted=!1,e.cup=e.tie=null,(e.week>0||e.ch>1)&&(e.energy=v9(e.energy+24),e.form=Math.round(e.form+(50-e.form)*.15),e.family=v9(e.family-4),e.friend=v9(e.friend-4),e.strain=v9(e.strain-4),t.school&&(e.grades=v9(e.grades-5)),e.coins=Math.max(0,e.coins+eS(e)),e.deals.quiet=!1,o9(e),e.family>=70&&(e.coins+=8),e.friend<30&&(e.form=v9(e.form-4),T9(e,`friendLow`)),e.family<30&&(e.form=v9(e.form-4),T9(e,`familyLow`)),t.school&&e.grades<35&&(e.used=1,e.did=[`study`],e.grades=v9(e.grades+14),T9(e,`grades`)),e.injured?e.injured--:e.strain>35&&y9(e)<(e.strain-35)/110&&(e.injured=2,e.strain=25,T9(e,`injury`)),e.energy<30&&T9(e,`tired`),function(e){for(let t of e.table)t.id!==`you`&&(t.pts+=Math.round(y9(e)*(t.id===`nico`?12:d7[t.id]?8:5)));b9(e,e.table.slice(1)).pts+=8}(e));let r=n.play;r?.kind===`cup`&&(e.cup=p9(e,r)),r?.kind===`tie`&&(e.tie=m9(e,r));let i=[n.event??[]].flat().find(t=>tS(e,t8[t]))??rS(e);if(i&&e.queue.push({t:`event`,id:i}),!r&&!n.event&&y9(e)<.5){let t=rS(e);t&&t!==i&&e.queue.push({t:`event`,id:t})}e.queue.push({t:`plan`}),r&&e.queue.push({t:`match`})}function oS(e){let t=nS(e),n=S9(e).need,r=!n||t<=n.rank,i=!r&&e.again>=n.most;t<=3&&(e.rep=v9(e.rep+8),e.coins+=60),e.seasons++,e.record.push({ch:e.ch,played:e.played-e.wins0.played,won:e.won-e.wins0.won,titles:e.titles.slice(e.wins0.titles),rank:t,deals:E7(e),diff:l9(e),next:r?`on`:i?`wildcard`:`again`}),e.queue.push({t:`recap`})}function sS(e,t,n){e.queue=[],e.feed=[],e.rep=n,e.wins0={played:e.played,won:e.won,titles:0},t===`crossroads`?(e.ch=2,e.week=S9(e).weeks.length,e.queue.push({t:`crossroads`})):(e.ch=t,t>3&&(e.path=`academy`),iS(e))}function cS(e){return e.queue.length||(e.ending?e.queue.push({t:`ending`}):++e.week<S9(e).weeks.length?aS(e):oS(e)),e.queue[0]}var lS={attack:{label:`Go after them`,stats:{smash:.4,stamina:-.3},say:`Hit down. Make them lift.`},patient:{label:`Make it long`,stats:{stamina:.4,smash:-.3},say:`Longer rallies. They will blink first.`},net:{label:`Take the net`,stats:{control:.4,speed:-.2},say:`Tight at the tape. Let them dig it out.`},early:{label:`Take it early`,stats:{speed:.3,control:-.2},say:`Get there first. Rush them.`},calm:{label:`Slow it down`,stats:{timing:.4,jump:-.3},say:`Breathe. Wait for the clean one.`}},uS={smash:`Your fastest smash yet: # km/h.`,rally:`The longest rally you have won: # shots.`,run:`Your best run yet: # points in a row.`,streak:null};[[`School`,e=>e.n<=2],[`College`,e=>e.path===`college`],[`Academy`,e=>e.path===`academy`],[`Turned pro`,e=>e.path===`pro`],[`Breaking through`,e=>e.n===4],[`World tour`,e=>e.n===5]].map(([e,t])=>({label:e,road:Cb.find(t).path??null,cups:Cb.filter(t).flatMap(e=>e.weeks.filter(e=>e.play?.kind===`cup`).map(e=>({name:e.play.name,month:e.month})))})).reduce((e,t)=>e+t.cups.length,0);function dS(e){let t=(e,t=9999)=>Math.max(0,Math.min(t,Math.round(+e)||0)),n=(e,t=40)=>typeof e==`string`?e.slice(0,t):``,r=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};return(Array.isArray(e)?e:[]).filter(e=>e&&typeof e==`object`).slice(0,20).map(e=>{let i=t(e.played),a=r(e.h2h),o=r(e.best);return{name:n(e.name,12)||`You`,look:hx(r(e.look)),diff:Object.hasOwn(c9,e.diff)?e.diff:`medium`,ending:Object.hasOwn(d9,e.ending)?e.ending:null,ch:Math.max(1,t(e.ch,5)),age:t(e.age,99),played:i,won:t(e.won,i),goals:t(e.goals),titles:(Array.isArray(e.titles)?e.titles:[]).slice(0,60).filter(e=>e&&typeof e==`object`).map(e=>({name:n(e.name),beat:n(e.beat),score:(Array.isArray(e.score)?e.score:[]).slice(0,2).map(e=>t(e,30))})),h2h:Object.fromEntries(Object.keys(d7).filter(e=>a[e]).map(e=>[e,{w:t(a[e].w),l:t(a[e].l)}])),best:fS(o)}})}var fS=e=>Object.fromEntries(Object.keys(uS).filter(t=>Number.isFinite(e?.[t]?.v)&&e[t].v>0).map(t=>[t,{v:Math.min(999,Math.round(e[t].v)),foe:String(e[t].foe??``).slice(0,40)}]));Object.keys(u7);var pS=()=>({long:0,perfect:0,net:0,smash:0,clean:0,run:0,rally:0,top:0,streak:0,tidy:0,last:null}),mS=e=>[0,1].map(t=>e.filter(e=>e[t]>e[1-t]).length);function hS(e){if(!e||typeof e!=`object`||typeof e.key!=`string`)return null;let t=(e,t)=>Math.max(0,Math.min(t,e|0)),n=(Array.isArray(e.games)?e.games:[]).filter(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite)&&e[0]!==e[1]).map(e=>e.map(e=>t(e,30))),r=n.length<3&&Math.max(...mS(n))<2?n:[];return{key:e.key,n:t(e.n,2),games:r,tactic:Object.hasOwn(lS,e.tactic)?e.tactic:null,tally:e.tally&&typeof e.tally==`object`?Object.fromEntries(Object.keys(pS()).map(n=>[n,n===`last`?null:t(e.tally[n],999)])):null,open:!!e.open}}var gS={warm:{bond:4,form:0,trust:0},cool:{bond:0,form:0,trust:1},fire:{bond:-4,form:2,trust:0}};function _S(e){return!e||typeof e!=`object`||typeof e.key!=`string`?null:{key:e.key.slice(0,60),text:typeof e.text==`string`?e.text.slice(0,200):``,reply:Object.hasOwn(gS,e.reply)?e.reply:null}}var vS={blue:0,green:2,gold:4,violet:8,black:9,white:11},yS=[0xf2c9a0,0xe0ac7e,0xd6956a,0xb5754a,9262388,6174755],bS=[1708560,4137239,8014370,0xb9863c,9190178,0x9aa0ac],xS=e=>hx({woman:e.woman,hairStyle:e.hairStyle,skin:n8[yS.indexOf(e.skin)],hair:r8[bS.indexOf(e.hair)],shirt:a8[vS[e.kit]],second:e.kit===`white`?a8[0]:a8[11],shorts:[`gold`,`black`,`white`].includes(e.kit)?a8[9]:a8[11]});function SS(e){if(!e||typeof e!=`object`||!e.stats)return null;if(e.v===2)return e;let t=x9({name:String(e.name??`You`),look:xS(e)});for(let n of Object.keys(T1))t.stats[n]=Math.max(1,Math.min(10,Math.round(+e.stats[n]||_9[n])));t.coins=Math.max(0,e.coins|0)+30,t.played=Math.max(0,e.played|0),t.won=Math.max(0,Math.min(t.played,e.won|0));let n=e.champion?4:Math.max(0,Math.min(4,e.stage|0));return n&&sS(t,[1,2,`crossroads`,4,5][n],n*9),CS(t)}function CS(e){return e.traits=[],e.queue.unshift(...Array.from({length:y7(e)},()=>v7(!1))),e}function wS(e){if(!e||typeof e!=`object`||e.v!==2||!e.stats||!Array.isArray(e.queue))return null;let t=e;for(let e of Object.keys(T1))t.stats[e]=Math.max(1,Math.min(10,Math.round(+t.stats[e]||_9[e])));t.coins=Math.max(0,t.coins|0),t.bag??=S7(),t.deals??=C7(),t.extras=s9(t.extras),t.camps??=0,t.again??=0,t.seasons??=t.record.length;for(let e of t.record)e.next??=`on`;t.grown=t.grown===!0,t.look=t.look?hx(t.look):xS(t),t.swapped=!!t.swapped,t.diff=l9(t);for(let e of t.record)e.diff&&!Object.hasOwn(c9,e.diff)&&(e.diff=`medium`);t.started=hS(t.started),t.deals.quiet=!!t.deals.quiet;let n=t.bond&&typeof t.bond==`object`?t.bond:{};t.bond=Object.fromEntries(Object.keys(d7).filter(e=>e!==`nico`&&Number.isFinite(n[e])).map(e=>[e,Math.round(v9(n[e],-100))])),t.told=(Array.isArray(t.told)?t.told:[]).filter(e=>typeof e==`string`).slice(0,30),t.talk=_S(t.talk);let r=e=>typeof e==`string`?e.slice(0,40):null;t.sore=r(t.sore),t.best=fS(t.best),t.streak=Math.max(0,t.streak|0),t.duel!==void 0&&(t.duel=r(t.duel));let i=t.walks;return t.walks=i&&typeof i==`object`?{n:Math.max(0,i.n|0),key:r(i.key)}:null,t.traits||CS(t),t.traits=m1(t.traits),t}var TS=`feather-save`,ES=`feather-before`,eC={allVol:4,hitVol:4,blastVol:4,moveVol:4,crowdVol:3,chatVol:3,chimeVol:4,heartVol:4,clickVol:4,musicVol:2};function tC(e={}){let t={crowdVol:e.crowdVol,chatVol:e.crowdVol,musicVol:e.musicVol,allVol:void 0};return Object.fromEntries(Object.entries(eC).map(([n,r])=>{let i=[e[n],n in t?t[n]:e.effectsVol].find(e=>Number.isFinite(e));return[n,Math.min(4,Math.max(0,i??r))]}))}var nC=()=>({version:2,settings:{level:`Club`,points:`11`,assist:`0`,effects:globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?`Low`:`Full`,picture:globalThis.matchMedia?.(`(pointer: coarse)`).matches?`Balanced`:`Best`,...eC,vibrate:!0},quality:null,me:null,tutor:null,career:null,story:null,past:[],lab:null}),rC={1:e=>({...e,career:SS(e.career)})};function iC(e){let t=null,n=t=>{try{return JSON.parse(e.getItem(t))}catch{return null}};if(!(t=n(TS))?.version){let e=n(`feather`);t={...nC(),quality:n(`feather-quality`)},Object.assign(t.settings,e)}for(;rC[t.version];)t={...rC[t.version](t),version:t.version+1};let r=nC();return t.tutor===void 0&&(t.me||t.career)&&(t.tutor=`skipped`),{...r,...t,past:dS(t.past),settings:{...r.settings,...t.settings,...tC(t.settings)}}}var aC=e=>({...nC(),settings:e.settings});function oC(e,t,n){let r=JSON.stringify(t);try{return(t.me||t.career||t.story||t.past?.length)&&e.setItem(ES,r),e.setItem(TS,JSON.stringify({...n,settings:{...n.settings,picture:t.settings.picture},quality:t.quality,lab:t.lab,homeAsked:t.homeAsked})),!0}catch{return!1}}function sC(e){try{let t=JSON.parse(e.getItem(ES));return t?.version?iC({getItem:e=>e===TS?JSON.stringify(t):null}):null}catch{return null}}var cC=e=>document.getElementById(e),lC={game:null,mode:`menu`,paused:!1,hold:!1,menu:!1,replay:null,replayDue:0,callUntil:0,meterUntil:0,shake:0,quickAt:-9,scene:null,stage:null,story:!1,focus:null},uC=iC(localStorage),dC=!1,fC=()=>!dC&&function(e,t){try{return e.setItem(TS,JSON.stringify(t)),!0}catch{return!1}}(localStorage,uC),pC=e=>dC=oC(localStorage,uC,e),mC=()=>sC(localStorage),hC=matchMedia(`(pointer: coarse)`).matches;function gC(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ci;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_C(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_C(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _C(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new si(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var vC=e=>gC(e);function yC(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new G(t),a=new Float32Array(r*3);n.deleteAttribute(`uv`);for(let e=0;e<r;e++)i.toArray(a,e*3);return n.setAttribute(`color`,new si(a,3)),n}function bC(e,t=8){let n=new cc(e.map(([e,t])=>new L(Math.max(e,1e-4),t)),t).toNonIndexed(),r=n.attributes.position.count,i=new Float32Array(r*3),a=new G;n.deleteAttribute(`uv`);let o=e[0][2],s=e.map(e=>o=e[2]??o);for(let t=0;t<r;t++)a.set(s[Math.floor(t/6)%(e.length-1)]).toArray(i,t*3);return n.setAttribute(`color`,new si(i,3)),n}var xC={time:{value:0},key:{value:new R(0,1,0)}},SC=e=>new G(e),CC=e=>({value:e}),wC=new R(-.6,.86,.34).normalize(),TC={uKey:CC(SC(0xffffff)),uFar:CC(SC(0xffffff)),uPane:CC(SC(0xffffff)),uLamp:CC(SC(0xffffff)),uWild:CC(0),uSun:CC(wC),uTime:xC.time,uInk:CC(1.2),uPass:CC(0),uTall:CC(new L(.001,0)),uReach:CC(new L(2.6,5.8)),uMirror:CC(null),uSoft:CC(null),uDepth:CC(null),uAt:CC(new H),uBack:CC(new H),uPool:CC(new mt(0,0,1,0)),uDrama:CC(0),uEdge:CC(SC(0x9ecce6)),uShine:CC(new mt(0,0,0,0))};ad.tonemapping_pars_fragment=ad.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; color = color / ( 1. + max( color - .8, 0. ) * .5 );
	return clamp( mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, .97 ), 0., 1. ); }`);var EC=`float h2(vec2 p) { p = fract(p * vec2(.1031, .11369)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x * 7.); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.), f.x), f.y); }`,ew=`uniform vec4 uPool; float pool(vec2 w) { vec2 d = (w - uPool.xy) * vec2(1.3, 1.); return mix(1., smoothstep(uPool.z, uPool.z * .55, length(d)), uPool.w); } float burns(vec2 w) { return step(.5, pool(uPool.xy + (w - uPool.xy) * 1.5)); }`,tw=`${ew} vec3 lamps(vec3 w) { vec2 a = max(abs(w.xz) - uReach, 0.); return mix(uFar, uKey, smoothstep(4.6, .1, length(a * vec2(1., .8))) * smoothstep(5.8, 2., w.y)) * pool(w.xz) * mix(1., smoothstep(7., 1.5, w.y), uPool.w * .8); }`,nw=`vec3(.2, .15, .17)`,rw=`#include <tonemapping_fragment>
  #include <colorspace_fragment>`,iw={plain:0,timber:1,block:2,brick:3,panel:4,drape:5,sheet:6,pane:7,lamp:8,plank:9};function aw(){return new xc({uniforms:TC,vertexShader:`attribute vec4 tint, face; varying vec3 vW, vN; varying vec2 vP; flat varying vec2 vSize; flat varying vec3 vC; flat varying float vK;
    void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normal; vP = face.xy; vSize = face.zw; vC = pow(tint.rgb, vec3(2.2)); vK = floor(tint.a * 255. + .5); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vW, vN; varying vec2 vP; flat varying vec2 vSize; flat varying vec3 vC; flat varying float vK;
    uniform vec3 uKey, uFar, uPane, uLamp, uSun; uniform vec2 uReach; uniform float uWild, uInk, uPass;
    #include <common>
    ${EC}
    ${tw}
    float seam(float x, float every, float wide, float f) { float k = abs(fract(x / every + .5) - .5) * every; return smoothstep(wide + f, wide, k) * smoothstep(every * .5, every * .1, f); }
    void main() {
      vec3 c = vC, n = normalize(vN), eye = cameraPosition - vW; vec2 p = vP, f = max(fwidth(p), 1e-5); float ink = 0., far = length(eye);
      if (vK > 7.5 && vK < 8.5) c *= uLamp * mix(1.25, .42, uPass) * (.05 + .95 * burns(vW.xz)); // it shines by itself
      else if (vK > 6.5 && vK < 7.5) { // frosted glass in a metal frame: it lets light in and nothing can be seen through it
        vec2 g = p / vSize * vec2(4., 2.), w = fwidth(g), d = abs(fract(g) - .5); float bar = max(smoothstep(.465 - w.x, .465 + w.x * .4, d.x), smoothstep(.44 - w.y, .44 + w.y * .4, d.y));
        c = mix(uPane * (.93 + .1 * n2(p * vec2(3.3, 2.3))), vC * uFar * .5, bar); }
      else {
        if (vK > .5 && vK < 1.5) { // timber boards, where balls and shoulders hit
          float b = floor(p.x / .6); c *= (.9 + .15 * h2(vec2(b, floor(vW.y / 1.2)))) * (.95 + .09 * n2(vec2(p.x * 9. + b * 3., vW.y * 1.1))); c *= 1. - .42 * max(seam(p.x, .6, .005, f.x), seam(vW.y, 1.2, .005, f.y)); }
        else if (vK > 1.5 && vK < 2.5) { float row = floor(vW.y / .3), off = mod(row, 2.) * .3; c *= .97 + .055 * h2(vec2(floor((p.x + off) / .6), row)); c *= 1. - .14 * max(seam(p.x + off, .6, .007, f.x), seam(vW.y, .3, .007, f.y)); }
        else if (vK > 2.5 && vK < 3.5) { float row = floor(vW.y / .15), off = mod(row, 2.) * .2; c *= .9 + .17 * h2(vec2(floor((p.x + off) / .4), row)); c = mix(c, c * 1.22 + .02, .5 * max(seam(p.x + off, .4, .006, f.x), seam(vW.y, .15, .006, f.y))); }
        else if (vK > 3.5 && vK < 4.5) { c *= .98 + .04 * h2(floor(vec2(p.x, vW.y) / vec2(1.5, 1.25))); c *= 1. - .3 * max(seam(p.x, 1.5, .008, f.x), seam(vW.y, 1.25, .008, f.y)); }
        else if (vK > 4.5 && vK < 5.5) { float s = sin(p.x * 5.2 + sin(p.x * 1.7) * 1.3); c *= .82 + .3 * smoothstep(-.5, .5, s) * smoothstep(1.6, .3, f.x * 5.2); }
        else if (vK > 5.5 && vK < 6.5) c *= 1. - .16 * smoothstep(.3, .0, abs(fract(p.x / .36) - .5)) * smoothstep(.3, .08, f.x);
        else if (vK > 8.5) c *= .93 + .11 * n2(vec2(p.x * 1.4, p.y * 16.));
        c *= .8 + .28 * smoothstep(-.2, .5, dot(n, uSun)); vec3 l = lamps(vW); c *= l * mix(1.12, 1., uWild); c *= .86 + .14 * smoothstep(0., .9, vW.y);
      }
      float wide = uInk * clamp(10. / far, .5, 1.3);
      if (vSize.x > 0.) { vec2 d = min(p, vSize - p) / f; ink = smoothstep(wide + .6, wide - .4, min(d.x, d.y)) * smoothstep(1.5, 7., min(vSize.x / f.x, vSize.y / f.y)); }
      else ink = smoothstep(.36, .2, abs(dot(n, eye / far))) * smoothstep(16., 8., far);
      c = mix(c, c * ${nw}, ink * .92 * smoothstep(60., 26., far));
      if (uPass > .5) { float up = smoothstep(4.6, 7.4, vW.y) * step(1.2, abs(vK - 7.5)); c = mix(c, uFar * vec3(.2, .27, .29), .82 * up); } // the roof is only a tone in the floor, but for windows and lamps
      if (uPass > .5 && abs(vW.z) < .04 && abs(vW.x) < 3.2) c *= .2; // tape and posts: never as bright in the floor as a line
      gl_FragColor = vec4(c, 1.);
      ${rw}
    }`})}function ow(e){return new xc({uniforms:{...TC,map:CC(e)},vertexShader:`attribute float own; varying vec3 vW; varying vec2 vUv; varying float vOwn;
    void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vUv = uv; vOwn = own; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vW; varying vec2 vUv; varying float vOwn; uniform sampler2D map; uniform vec3 uKey, uFar; uniform vec2 uReach; uniform float uWild;
    ${tw}
    void main() { vec3 c = texture2D(map, vUv).rgb * max(lamps(vW) * mix(1.08, 1., uWild), vec3(vOwn));
      gl_FragColor = vec4(c, 1.);
      ${rw}
    }`})}function sw(){return new xc({uniforms:TC,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; void main() { vec2 g = vUv / .042, f = fwidth(g), d = abs(fract(g) - .5); float fine = max(f.x, f.y), m = max(smoothstep(.43 - f.x, .43 + f.x * .5, d.x), smoothstep(.43 - f.y, .43 + f.y * .5, d.y));
      gl_FragColor = vec4(vec3(.012, .03, .04), mix(m * .7, .2, smoothstep(.2, .75, fine)));
      ${rw}
    }`})}function cw(){return new xc({uniforms:{uTint:CC(SC(0xffffff)),uDry:CC(SC(0xffffff)),uAlpha:CC(1)},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute float age; varying vec2 vUv; varying float vA; void main() { vUv = uv; vA = age; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; varying float vA; uniform vec3 uTint, uDry; uniform float uAlpha;
    ${EC}
    void main() { float hair = n2(vec2(vUv.y * 7. + 3., vUv.x * .5)) * .55 + n2(vec2(vUv.y * 19. + 40., vUv.x * 1.1 + 5.)) * .45, dry = mix(-.1, 1.05, vA);
      float a = smoothstep(1., .8, abs(vUv.y) + (hair - .5) * .45) * smoothstep(dry - .12, dry + .1, hair) * (1. - vA * vA) * uAlpha;
      gl_FragColor = vec4(mix(uTint, uDry, smoothstep(.62, .8, hair)), a);
      ${rw}
    }`})}function lw(){return new xc({uniforms:{uKey:TC.uKey},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv * 2. - 1.; vec4 c = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.); c.xy += position.xy * instanceMatrix[0][0]; gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vUv; uniform vec3 uKey; void main() { float r = length(vUv), f = fwidth(r); gl_FragColor = vec4(vec3(.86, .87, .82) * uKey, .3 * smoothstep(1., 1. - f * 2., r) * (.75 + .25 * step(r, .62)));
      ${rw}
    }`})}var uw=`float ring(vec2 p, float in_) { float r = length(p), f = fwidth(r), a = atan(p.y, p.x), hair = n2(vec2(r * 26., 3.)) * .6 + n2(vec2(r * 34., a * 1.6 + 9.)) * .4, body = .5 + .5 * sin(a + 1.2), w = mix(.55, 1., body) * (1. - in_);
  return smoothstep(1. - w - f, 1. - w + f, r) * smoothstep(1. + f, 1. - f, r + .02) * smoothstep(.2, .5, hair + body * .35); }`;function dw(){return new xc({uniforms:{uKey:TC.uKey},transparent:!0,depthWrite:!1,vertexShader:`attribute vec2 info; varying vec2 vUv, vI; void main() { vUv = uv * 2. - 1.; vI = info; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv, vI; uniform vec3 uKey;
    ${EC}
    ${uw}
    void main() { vec2 p = vUv; float a;
      if (vI.y < .5) a = ring(p, .74);
      else if (vI.y > 1.5) { float r = length(p), t = atan(p.y, p.x) * 1.2732, arm = abs(fract(t) - .5) * 2., long_ = .55 + .45 * h2(vec2(floor(t), 4.)), f = fwidth(p.x) + fwidth(p.y); a = max(smoothstep(.24 + f, .24 - f, r), smoothstep(.0, .12, .55 * (1. - r / long_) - arm * .62) * smoothstep(.3, .36, r)); }
      else { float x = abs(abs(p.x) - .45), hair = n2(vec2(p.x * 34., p.y * 2.)) ; a = smoothstep(.24, .17, x + (hair - .5) * .12) * smoothstep(.25, .6, hair + .75 - abs(p.y) * .8) * smoothstep(1., .55, abs(p.y)) * 1.2; }
      gl_FragColor = vec4(vec3(.95, .93, .86) * uKey, min(1., a) * vI.x);
      ${rw}
    }`})}function fw(){return new xc({uniforms:{a:CC(1)},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; uniform float a;
    ${EC}
    void main() { float r = length(vUv), t = atan(vUv.y, vUv.x) * 1.4324 + .3, k = floor(t), long_ = .62 + .38 * h2(vec2(k, 7.)), arm = abs(fract(t) - .5) * r, f = fwidth(r);
      float s = smoothstep(f, -f, arm - .085 * smoothstep(long_, .3, r)) * smoothstep(.24, .3, r);
      gl_FragColor = vec4(1., .96, .87, s * a);
      ${rw}
    }`})}function pw(){return new xc({uniforms:{a:CC(1)},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; uniform float a;
    ${EC}
    ${uw}
    void main() { gl_FragColor = vec4(1., .93, .8, ring(vUv, .84) * a);
      ${rw}
    }`})}function mw(e){return new xc({uniforms:{c:CC(SC(e)),a:CC(0),uTall:TC.uTall},vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 c; uniform float a; uniform vec2 uTall; void main() { float k = fract((gl_FragCoord.x + gl_FragCoord.y) * uTall.x * 125.); if (abs(k - .5) > .3 * a) discard; gl_FragColor = vec4(c, 1.);
      ${rw}
    }`})}var hw={matt:{shine:[0,0,0,0]},satin:{shine:[.05,.2,0,0],size:.25,every:2},glossy:{shine:[.08,.31,.45,1],size:.5,every:1},mirror:{shine:[.1,.34,.22,0],size:.75,every:1}},gw=new ou(-1,1,1,-1,0,1),_w=new class extends Ci{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},vw=class{constructor(e){this._mesh=new Ea(_w,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},yw=new R,bw=class{constructor(e,t){this.r=e,this.scene=t,this.store=this.storage(e),this.eye=new au,this.eye.layers.set(1),this.floor=`matt`,this.room=null,this.count=0,this.ink=1.15,this.size=new L,this.stats={},this.blur=new vw(new xc({uniforms:{t:{value:null},d:{value:new L}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 d; vec3 at(vec2 p) { vec3 c = texture2D(t, p).rgb; return c.r < 30. && c.g < 30. && c.b < 30. ? c : vec3(0.); } void main() { vec3 c = at(vUv) * .227; c += (at(vUv + d * 1.385) + at(vUv - d * 1.385)) * .316; c += (at(vUv + d * 3.231) + at(vUv - d * 3.231)) * .0703; gl_FragColor = vec4(min(c, vec3(4.)), 1.); }`,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.print=new vw(new xc({uniforms:{t:{value:null},dim:{value:1}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform float dim; void main() { vec2 p = vUv * 2. - 1.; vec3 c = texture2D(t, vUv).rgb * dim * (1. - .42 * smoothstep(.35, 1.5, length(p * vec2(1., .8))));
          gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .006, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1})),this.near=null,this.surface(`satin`)}storage(e){let t={type:h,format:g},n={type:d},r=t=>{let n=new gt(4,4,{...t,samples:4}),r=e.getContext();e.setRenderTarget(n);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return e.setRenderTarget(null),n.dispose(),i};return e.extensions.has(`EXT_color_buffer_float`)&&r(t)?t:(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`))&&r(n)?n:{type:s}}surface(e){if(e===this.floor&&(this.mirror||e===`matt`))return;this.floor=e;for(let e of[this.mirror,...this.soft??[]])e?.depthTexture?.dispose(),e?.dispose();if(this.mirror=this.soft=null,e===`matt`)return;let t=e=>new gt(4,4,{...this.store,depthBuffer:!1,...e});this.mirror=t({depthBuffer:!0,samples:e===`mirror`?4:0,...e===`glossy`&&{depthTexture:new tc(4,4)}}),this.soft=[t(),t()],TC.uMirror.value=this.mirror.texture,TC.uSoft.value=this.soft[0].texture,TC.uDepth.value=this.mirror.depthTexture,this.count=0,this.resize()}resize(){let{x:e,y:t}=this.r.getDrawingBufferSize(this.size),n=(n,r)=>n.setSize(Math.max(2,Math.round(e*r)),Math.max(2,Math.round(t*r)));if(!this.mirror)return;let r=Math.min(hw[this.floor].size,1100/t);n(this.mirror,r),this.soft.forEach(n=>n.setSize(Math.round(e/t*150),150)),this.count=0}pen(e,t){TC.uInk.value=Math.max(.55,this.ink*e/820),TC.uTall.value.x=2*Math.tan(t.fov*Math.PI/360)/e}horizon(e){let t=0;for(let n of[-1,1])for(let r of[-1,1])yw.set(n*(this.room?.x??18),0,r<0?this.room?.back??-20:this.room?.front??20),yw.applyMatrix4(e.matrixWorldInverse),yw.z>-.1||(yw.applyMatrix4(e.projectionMatrix),t=Math.max(t,yw.y*.5+.5));return t<=0?1:Math.min(1,t+.02)}reflect(e){let{r:t,scene:n,eye:r,mirror:i}=this,a=e.getWorldDirection(new R).add(e.position),o=new R(0,1,0).applyQuaternion(e.quaternion);r.position.copy(e.position),r.position.y*=-1,a.y*=-1,o.y*=-1,r.up.copy(o),r.lookAt(a),r.fov=e.fov,r.projectionMatrix.copy(e.projectionMatrix),r.projectionMatrixInverse.copy(e.projectionMatrixInverse),r.updateMatrixWorld(),TC.uAt.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),TC.uBack.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse),this.pen(i.height,e),i.scissorTest=!0,i.scissor.set(0,0,i.width,Math.ceil(i.height*this.horizon(e))),t.setRenderTarget(i),t.render(n,r),this.stats.mirror=t.info.render.calls;let s=this.blur.material.uniforms,[c,l]=this.soft;for(let[e,n,r,a]of[[i,l,1.4/c.width,0],[l,c,0,1.4/c.height],...this.floor===`satin`?[[c,l,2.2/c.width,0],[l,c,0,2.2/c.height]]:[]])s.t.value=e.texture,s.d.value.set(r,a),t.setRenderTarget(n),this.blur.render(t)}warm(e){this.warmed=!0;let t=this.scene.children.filter(e=>e.isMesh).map(e=>[e,e.visible,e.count]);for(let[e,,n]of t)e.visible=!0,e.isInstancedMesh&&(e.count=Math.max(1,n));this.r.render(this.scene,e);for(let[e,n,r]of t)e.visible=n,e.isInstancedMesh&&(e.count=r)}lens(e){let{r:t,scene:n,near:r,size:i}=this,a=Math.min(i.y,Math.round(620-240*r.soft)),o=Math.round(a*i.x/i.y);this.far??=[!0,!1].map(e=>new gt(4,4,{...this.store,depthBuffer:e,samples:0})),(this.far[0].height!==a||this.far[0].width!==o)&&this.far.forEach(e=>e.setSize(o,a));let s=n.children.filter(e=>e.visible&&!e.isLight),c=e=>s.forEach(t=>t.visible=r.has(t)===e),l=this.blur.material.uniforms,[u,d]=this.far;t.shadowMap.autoUpdate=!1,c(!1),this.pen(a,e),t.setRenderTarget(u),t.render(n,e);for(let e of[1,2.1,3.4]){let n=.35+1.05*r.soft;for(let[r,i,s,c]of[[u,d,e*n/o,0],[d,u,0,e*n/a]])l.t.value=r.texture,l.d.value.set(s,c),t.setRenderTarget(i),this.blur.render(t)}t.setRenderTarget(null),this.print.material.uniforms.t.value=u.texture,this.print.material.uniforms.dim.value=r.dim??1,this.print.render(t);let{background:f}=n;c(!0),n.background=null,t.autoClear=!1,t.clearDepth(),t.shadowMap.autoUpdate=!0,this.pen(i.y||820,e),t.render(n,e),t.autoClear=!0,n.background=f,s.forEach(e=>e.visible=!0)}render(e){this.warmed||this.warm(e);let{r:t,scene:n}=this;if(e.updateMatrixWorld(),xC.from&&xC.key.value.copy(xC.from).transformDirection(e.matrixWorldInverse),t.shadowMap.autoUpdate=!0,this.mirror&&this.count++%hw[this.floor].every===0){let n=TC.uShine.value.y;TC.uShine.value.y=0,TC.uPass.value=1,this.reflect(e),TC.uShine.value.y=n,TC.uPass.value=0,t.shadowMap.autoUpdate=!1}if(this.near)return this.lens(e);this.pen(this.size.y||820,e),t.setRenderTarget(null),t.render(n,e),Object.assign(this.stats,{calls:t.info.render.calls,triangles:t.info.render.triangles}),this.stats.all=this.stats.calls+(this.mirror?this.stats.mirror:0)}},xw=2312026,Sw=5146256,Cw=0xd9c4a0,ww=0xa63d45,Tw=0xf6efdf,Ew={calm:{key:0xfffaf0,far:0xdfe8ea,pane:0xfdf6e6,lamp:0xfffdf6,lit:0xfff6e6,shade:9083316},wild:{key:0xffeed4,far:3294312,pane:4347775,lamp:0xfff2d8,lit:0xffe9cf,shade:5596559}},eT={calm:{key:0xfff6e8,far:8360106,pane:3360367,lamp:0xfffaf0,lit:0xfff4e4,shade:7504804},wild:{key:0xffeed8,far:2635610,pane:2438234,lamp:0xfff2d8,lit:0xffead2,shade:5070216}},tT={key:0xe9eefb,far:2832471,pane:4941462,lamp:0xf4f7ff,lit:0xeef0fa,shade:5662095},nT={calm:tT,wild:tT},rT={room:{x:10.4,back:-14,front:14.6,eave:12.3,ridge:14.2},wall:{kind:`block`,top:0xb9c7c6,low:8363169,rail:ww,wood:0xb99a74,base:xw},roof:0xc9cfcb,steel:7176070,pitched:!0,sun:!0,floor:0xb39670,mat:{in:3043962,out:2646635,ink:0xe6ecdf,text:`FEATHER CLUB`},next:null,gym:null,stands:[{side:`left`,at:6.75,rows:3,rise:.36,a:-7.4,b:6.4},{side:`right`,at:6.75,rows:3,rise:.36,a:-7.4,b:6.4},{side:`back`,at:10.1,rows:3,rise:.36,a:-4.6,b:4.6}],step:[8363169,0xc7aa82],lamps:{rows:[-3.9,3.9],y:9.8,n:5,gap:3.5},score:{x:-5.2,y:5.05,w:3.5,title:``},doors:[-7.4,7.4],flags:{x:[3.6,5.4,7.2],y:4.85,words:[``,``,``],paint:[xw,ww,Sw],front:[Cw,Tw,Tw]},boards:null,lit:0,judges:!1,chair:Sw,crowd:1,mood:Ew},iT={club:rT,school:{...rT,room:{x:9.6,back:-12.6,front:14,eave:12.9,ridge:12.9},wall:{kind:`brick`,top:0xd9cdb4,low:0xb8836a,rail:xw,wood:null,base:8211004},roof:0xd6cdb8,steel:0xe2d8c2,pitched:!1,floor:0xc29a68,mat:{wood:!0,in:0xad7445,out:0xc29a68,ink:0xf6efdf,text:`OTTERS`},gym:3104622,stands:[{side:`left`,at:7.2,rows:2,rise:.32,a:-6.4,b:5.2},{side:`right`,at:7.2,rows:2,rise:.32,a:-6.4,b:5.2}],step:[0xa87f58,0xd0aa78],lamps:{rows:[-3.9,3.9],y:9.4,n:4,gap:4.4},score:{x:0,y:4.75,w:2.7,title:`HOME OF THE OTTERS`},doors:[-7.2],flags:{x:[2.6,3.75,4.9],y:4.7,small:!0,words:[`TRACK`,`CHESS`,`SWIM`],paint:[xw,ww,Sw],front:[Cw,Tw,Tw]},hoops:!0,bars:!0,chair:0xc27a4a,crowd:.35,mood:{calm:{...Ew.calm,key:0xfff6e2,far:0xefe4d2,shade:0x9a9aa8},wild:{...Ew.wild,far:4934242,shade:6186118}}},college:{...rT,room:{x:18,back:-14.5,front:17,eave:12.3,ridge:14.8},wall:{kind:`block`,top:0xc3cbd0,low:7308960,rail:0xd9a24c,wood:0xb99a74,base:2373980},roof:0xcdd3d6,steel:6452362,floor:0xb99f78,mat:{in:3498639,out:2904699,ink:0xe9e2c8,text:`COUNTY HALL`},next:4156786,stands:[{side:`left`,at:15.1,rows:4,rise:.38,a:-11.4,b:6.4,seat:0xd09a48},{side:`right`,at:15.1,rows:4,rise:.38,a:-11.4,b:6.4,seat:0xd09a48},{side:`back`,at:10.6,rows:4,rise:.38,a:-5,b:5,seat:0xd09a48}],step:[8885408,0x9ba7b0],lamps:{rows:[-14.4,-5.4,5.4,14.4],y:10.4,n:6,gap:3.9},score:{x:-9.2,y:5.6,w:4,title:`COUNTY HALL`},doors:[-12.6,12.6],flags:{x:[6.8,8.5,10.2,11.9],y:5.5,words:[`1998`,`2009`,`2017`,`2022`],paint:[2373980,0xd09a48,Sw,2373980],front:[Cw,Tw,Tw,Cw]},boards:[[`#24395c`,`#f2dfae`,`COUNTY HALL`],[`#e9e4d6`,`#24395c`,`GO HERONS`],[`#d09a48`,`#1e2f4c`,`STUDENT NIGHT`],[`#3f6d72`,`#f6efdf`,`COLLEGE LEAGUE`]],judges:!0,chair:0xd09a48,crowd:.6},academy:{...rT,room:{x:18,back:-14.5,front:17,eave:13,ridge:13},wall:{kind:`panel`,top:0xe1e6e4,low:0xc3d0d0,rail:ww,wood:0xcdb692,base:4150882},roof:0xe2e6e4,steel:0xb3c0c3,pitched:!1,floor:0xcdb48c,mat:{in:4158598,out:3497840,ink:0xf2f3ea,text:`NATIONAL ACADEMY`},next:3894139,stands:[{side:`left`,at:15.4,rows:2,rise:.36,a:-9,b:5},{side:`right`,at:15.4,rows:2,rise:.36,a:-9,b:5}],step:[0xaebcbf,0xd6c19c],lamps:{rows:[-14.4,-5.4,5.4,14.4],y:10.4,n:6,gap:3.9},score:{x:-5.6,y:5.1,w:3.2,title:`ONE MORE`},doors:[-11.4,11.4],flags:{x:[3.4,4.9,6.4],y:4.9,words:[`FEET`,`TOUCH`,`NERVE`],paint:[xw,Sw,ww],front:[Tw,Tw,Tw]},chair:7311257,crowd:.12,mood:{calm:{...Ew.calm,far:0xeaf0f0,key:0xfffdf6},wild:{...Ew.wild,far:3952244}}},national:{...rT,room:{x:15.5,back:-17,front:18,eave:12.6,ridge:14.6},wall:{kind:`panel`,top:5927304,low:4019822,rail:ww,wood:null,base:1847364},roof:3820122,steel:5597306,sun:!1,floor:6057338,mat:{in:2782330,out:2118751,ink:0xe6f0ea,text:`NATIONAL CHAMPIONSHIPS`},stands:[{side:`left`,at:7.4,rows:8,rise:.46,a:-10.6,b:6.4,seat:0xb85a48},{side:`right`,at:7.4,rows:8,rise:.46,a:-10.6,b:6.4,seat:0xb85a48},{side:`back`,at:11.2,rows:5,rise:.46,a:-5.4,b:5.4,seat:0xb85a48}],step:[4479082,5268856],lamps:{rows:[-5.2,5.2],y:10.6,n:7,gap:2.6,rig:!0},score:{x:0,y:7.6,w:5,title:`NATIONAL CHAMPIONSHIPS`},doors:[-8.6,8.6],flags:{x:[-10.4,-8.4,-6.4,6.4,8.4,10.4],y:7.4,words:[`WEST`,`COAST`,`LAKES`,`SOUTH`,`HILLS`,`CITY`],paint:[xw,ww,Sw,Sw,ww,xw],front:[Cw,Tw,Tw,Tw,Tw,Cw]},boards:[[`#1c3044`,`#f6efdf`,`NATIONAL CHAMPIONSHIPS`],[`#a63d45`,`#fff6ea`,`FEATHER SHUTTLES`],[`#e9e4d6`,`#1c3044`,`LIGHT ON YOUR FEET`],[`#4e8690`,`#f6efdf`,`LIVE TONIGHT`]],lit:.55,judges:!0,chair:0xb85a48,crowd:.9,mood:eT},world:{...rT,room:{x:17.5,back:-20,front:21,eave:13,ridge:13},wall:{kind:`drape`,top:2241610,low:1780542,rail:3116952,wood:null,base:1055786},roof:1581614,steel:3425882,pitched:!1,sun:!1,floor:2898508,mat:{in:2062976,out:2573674,ink:0xdcf0ec,text:`WORLD TOUR`},stands:[{side:`left`,at:7.5,rows:10,rise:.56,a:-11.6,b:6.4,seat:4026246},{side:`right`,at:7.5,rows:10,rise:.56,a:-11.6,b:6.4,seat:4026246},{side:`back`,at:11.4,rows:8,rise:.56,a:-6,b:6,seat:4026246},{side:`front`,at:15,rows:5,rise:.56,a:-5,b:5,seat:4026246}],step:[2504778,3031638],lamps:{rows:[-5.4,5.4],y:10,n:9,gap:2.1,rig:!0},score:{x:0,y:7.75,w:7,title:`WORLD TOUR`,big:!0},doors:[-9.6,9.6],flags:null,boards:[[`#12283c`,`#8fe6dc`,`WORLD TOUR`],[`#17747a`,`#ffffff`,`FEATHER SHUTTLES`],[`#a63d45`,`#fff6ea`,`PLAY THE NEXT ONE`],[`#12283c`,`#f6efdf`,`LIVE ON EVERY SCREEN`]],lit:.95,judges:!0,chair:4030348,crowd:1,mood:{calm:{...eT.calm,far:6255252,shade:6781340},wild:{...eT.wild,far:3359852,shade:4741254}}}},aT=10.2,Q=iT.club,oT=7,sT=e=>(Q=iT[e]??iT.club,oT=7,Q),cT=()=>(oT=oT*16807%0x7fffffff)/0x7fffffff;function lT(t,n,r,{repeat:i=!0,hd:a=1}={}){let o=document.createElement(`canvas`);o.width=t*a,o.height=n*a;let s=o.getContext(`2d`);s.scale(a,a),s.wide=t,r(s,t,n);let c=new ec(o);return c.colorSpace=te,c.anisotropy=16,i&&(c.wrapS=c.wrapT=e),c}var uT=e=>typeof e==`string`?e:`#${e.toString(16).padStart(6,`0`)}`,dT=`"Avenir Next", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,fT=(e,t,n)=>new R(e,t,n),pT=fT(0,1,0),mT=class{constructor(){this.pos=[],this.nor=[],this.tint=[],this.face=[]}quad(e,t,n,r,i=iw.plain){let a=fT().crossVectors(t,n).normalize(),o=t.length(),s=n.length(),c=r>>16&255,l=r>>8&255,u=r&255;for(let[r,d]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])this.pos.push(e.x+t.x*r+n.x*d,e.y+t.y*r+n.y*d,e.z+t.z*r+n.z*d),this.nor.push(a.x*127,a.y*127,a.z*127),this.tint.push(c,l,u,i),this.face.push(o*r,s*d,o,s)}box(e,t,n,r,i,a,o,{kind:s=iw.plain,ry:c=0,floor:l=!1}={}){let u=fT(Math.cos(c),0,-Math.sin(c)),d=fT(Math.sin(c),0,Math.cos(c)),f=fT(r,i,a),p=(r,i,a)=>f.clone().addScaledVector(u,r*e/2).addScaledVector(pT,i*t/2).addScaledVector(d,a*n/2),m=u.clone().multiplyScalar(e),h=pT.clone().multiplyScalar(t),g=d.clone().multiplyScalar(n),_=e=>e.clone().negate();this.quad(p(-1,-1,1),m,h,o,s),this.quad(p(1,-1,-1),_(m),h,o,s),this.quad(p(1,-1,1),_(g),h,o,s),this.quad(p(-1,-1,-1),g,h,o,s),this.quad(p(-1,1,1),m,_(g),o,s),l||this.quad(p(-1,-1,-1),m,g,o,s)}bar(e,t,n,r){let i=t.clone().sub(e),a=fT().crossVectors(i,Math.abs(i.y)>.9*i.length()?fT(0,0,1):pT).setLength(n*2),o=fT().crossVectors(a,i).setLength(n*2),s=e.clone().addScaledVector(a,-.5).addScaledVector(o,-.5),c=a.clone().negate(),l=o.clone().negate();this.quad(s.clone().add(a),i,c,r),this.quad(s.clone().add(o),i,a,r),this.quad(s.clone(),i,o,r),this.quad(s.clone().add(a).add(o),i,l,r)}shape(e){let t=e.attributes.position,n=e.attributes.normal,r=e.attributes.color,i=new G;for(let e=0;e<t.count;e++)this.pos.push(t.getX(e),t.getY(e),t.getZ(e)),this.nor.push(n.getX(e)*127,n.getY(e)*127,n.getZ(e)*127),i.fromBufferAttribute(r,e).convertLinearToSRGB(),this.tint.push(i.r*255,i.g*255,i.b*255,iw.plain),this.face.push(0,0,0,0)}mesh(e){let t=new Ci;t.setAttribute(`position`,new K(this.pos,3)),t.setAttribute(`normal`,new si(new Int8Array(this.nor),3,!0)),t.setAttribute(`tint`,new si(new Uint8Array(this.tint.map(Math.round)),4)),t.attributes.tint.normalized=!0,t.setAttribute(`face`,new K(this.face,4));let n=new Ea(t,e);return n.matrixAutoUpdate=!1,n}},hT=2048,gT=1024,_T=class{constructor(){this.jobs=[],this.kept=new Map,this.x=this.y=this.row=0,this.pos=[],this.nor=[],this.uv=[],this.own=[]}add(e,t,n,r,i,a,o,s,c,l=100){let u=this.kept.get(e);if(!u){let r=Math.round(t*l),i=Math.round(n*l);this.x+r+4>hT&&(this.x=0,this.y+=this.row+4,this.row=0),u=[this.x+2,this.y+2,r,i],this.x+=r+4,this.row=Math.max(this.row,i),this.kept.set(e,u),this.jobs.push([u,c])}let[d,f,p,m]=u,h=Math.cos(o),g=Math.sin(o);for(let[e,o]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let c=(e-.5)*t;this.pos.push(r+c*h,i+(o-.5)*n,a-c*g),this.uv.push((d+.5+e*(p-1))/hT,1-(f+.5+(1-o)*(m-1))/gT),this.own.push(s)}}mesh(){let e=lT(hT,gT,e=>{for(let[[t,n,r,i],a]of this.jobs)e.save(),e.beginPath(),e.rect(t-1,n-1,r+2,i+2),e.clip(),e.translate(t,n),a(e,r,i),e.restore()},{repeat:!1}),t=new Ci;return e.anisotropy=8,t.setAttribute(`position`,new K(this.pos,3)),t.setAttribute(`uv`,new K(this.uv,2)),t.setAttribute(`own`,new K(this.own,1)),new Ea(t,ow(e))}},vT=(e,t,n,r,i=3)=>{e.strokeStyle=r,e.lineWidth=i,e.strokeRect(i/2,i/2,t-i,n-i)},yT=(e,t,n,r,i,a,o,s=700,c=.06)=>{e.fillStyle=o,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${s} ${i}px ${dT}`,`letterSpacing`in e&&(e.letterSpacing=`${(i*c).toFixed(1)}px`),e.fillText(t,n,r,a),`letterSpacing`in e&&(e.letterSpacing=`0px`)};function bT(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),e.lineWidth=7,e.lineJoin=`round`,e.beginPath(),e.moveTo(-14,34),e.lineTo(-44,-46),e.lineTo(44,-46),e.lineTo(14,34),e.moveTo(-5,34),e.lineTo(-15,-46),e.moveTo(5,34),e.lineTo(15,-46),e.moveTo(-29,-8),e.lineTo(29,-8),e.stroke(),e.beginPath(),e.arc(0,38,16,0,Math.PI),e.fill(),e.restore()}function xT(e,t,n,r,i,a,o){let s=t/125;e.fillStyle=uT(r),e.fillRect(0,0,t,n),e.fillStyle=`rgba(0,10,20,.1)`;for(let[r,i]of[[.1,.07],[.34,.1],[.62,.06],[.84,.1]])e.fillRect(t*r,0,t*i,n);if(e.fillStyle=e.strokeStyle=uT(i),e.fillRect(0,n-46*s,t,6*s),e.fillRect(0,n-33*s,t,17*s),a)bT(e,t/2,n*.33,.74*s),yT(e,a,t/2,n*.66,23*s,t*.82,uT(i));else if(o%3==1)for(let r=0;r<3;r++)e.fillRect(20*s,n*.2+r*44*s,t-40*s,16*s);else bT(e,t/2,n*.38,.82*s);vT(e,t,n,`rgba(10,20,28,.75)`,2.5*s)}var ST=.78,CT=(e,t,n)=>{let r=e.at+t*ST;return{left:[-r,n,Math.PI/2],right:[r,n,-Math.PI/2],back:[n,-r,0],front:[n,r,Math.PI]}[e.side]},wT=[[-5.3,-6.6,Math.PI/2],[5.3,-6.6,-Math.PI/2],[-3.05,-8.7,0],[3.05,-8.7,0],[5.3,0,-Math.PI/2]],TT={y:6.2,high:2.6};function ET(e,t){let n=new mT,r=new _T,{x:i,back:a,front:o,eave:s,ridge:c}=Q.room,l=o-a,u=(o+a)/2,d=Q.wall,f=iw[d.kind],p=4.1+(Q.lamps.rig?1.2:0),m=[[0,.14,d.base,iw.plain],...d.wood===null?[[.14,p-.045,d.low,f]]:[[.14,2.4,d.wood,iw.timber],[2.4,p-.045,d.low,f]],[p-.045,p+.045,d.rail,iw.plain]];for(let[e,t,r,u,h]of[[2*i,-i,a,1,0],[2*i,i,o,-1,0],[l,-i,o,0,-1],[l,i,a,0,1]])for(let[i,a,o,l]of[...m,[p+.045,u?c:s,d.top,f]])n.quad(fT(t,i,r),fT(u*e,0,h*e),fT(0,a-i,0),o,l);let h=c-s,g=e=>c-Math.abs(e)/i*h;for(let e of[-1,1]){let t=fT(e<0?-i:0,e<0?s:c,a),r=fT(i,e<0?h:-h,0);n.quad(t,r,fT(0,0,l),Q.roof,iw.sheet);for(let t=1;t<6;t++){let r=e*i*t/6;n.box(.09,.13,l,r,g(r)-.09,u,Q.steel)}}let _=Math.floor(l/3.5),v=Q.pitched?0:.75;for(let e=0;e<=_;e++){let t=u+(e-_/2)*(l/_)*.995,r=(e,n)=>fT(e,n?g(e)-.2:s-.05-v,t),a=Math.round(i/2.6);n.bar(r(-i),r(i),.06,Q.steel),n.bar(r(-i,1),r(0,1),.06,Q.steel),n.bar(r(0,1),r(i,1),.06,Q.steel);for(let e=-a;e<a;e++){let t=e*i/a,o=(e+1)*i/a;e>-a&&n.bar(r(t),r(t,1),.035,Q.steel),e<0?n.bar(r(t),r(o,1),.03,Q.steel):n.bar(r(t,1),r(o),.03,Q.steel)}for(let e of[1,-1])n.box(.26,s,.24,e*(i-.13),s/2,t,Q.steel,{floor:!0});if(Q.sun&&e<_)for(let e of[1,-1]){let r=l/_-.8,a=t+l/_*.4975;n.quad(fT(e*(i-.05),TT.y,a-e*r/2),fT(0,0,e*r),fT(0,TT.high,0),3495530,iw.pane),n.box(.12,.1,r+.2,e*(i-.06),TT.y-.05,a,3495530)}}let y=[],{rows:b,y:x,n:S,gap:C,rig:w}=Q.lamps;for(let e of b){if(w)for(let t of[-.5,.5])n.box(.09,.09,S*C,e+t,x+.55,0,Q.steel);for(let t=0;t<S;t++){let r=(t-(S-1)/2)*C,[i,a]=w?[.9,.5]:[.4,1.9];n.box(i+.08,.12,a+.08,e,x+.075,r,2901846),n.quad(fT(e-i/2,x,r-a/2),fT(i,0,0),fT(0,0,a),0xffffff,iw.lamp),y.push([e,x,r,w?2.2:3.2]);let o=w?x+.6:g(e)-.2-(Q.pitched?0:v);for(let t of[-.36,.36])n.bar(fT(e+(w?t:0),x+.12,r+(w?0:t*2)),fT(e+(w?t:0),o,r+(w?0:t*2)),.012,2901846)}}if(w)for(let e of[-1,1]){let t=e*S*C/2;for(let e of[-.12,.42])n.box(b[1]*2+1.1,.09,.09,0,x+.55+e,t,Q.steel);for(let e of b)n.bar(fT(e,x+.6,t),fT(e,g(e),t),.02,Q.steel)}for(let[e,t,i]of[[a,0,Q.doors],[o,Math.PI,Q.doors]])for(let a of i){let i=t?-1:1;n.box(2,2.26,.1,a,1.13,e+i*.03,3495530,{floor:!0});for(let t of[-1,1])n.box(.92,2.16,.06,a+t*.47,1.08,e+i*.08,5146256,{floor:!0}),n.box(.05,.4,.05,a+t*.14,1.08,e+i*.14,0x9fb0b4);r.add(`exit`,.62,.24,a,2.62,e+i*.09,t,.9,(e,t,n)=>{e.fillStyle=`#3f9a78`,e.fillRect(0,0,t,n),yT(e,`EXIT`,t/2,n/2+1,15,t,`#eafff4`,700,.14),vT(e,t,n,`#173a34`,1.5)})}if(Q.flags){let{x:e,y:t,words:s,paint:c,front:d,small:f}=Q.flags,[p,m]=f?[.92,1.9]:Q.lamps.rig?[1.4,3.1]:[1.25,2.9];if(e.forEach((e,i)=>{let l=(e,t,n)=>xT(e,t,n,c[i%c.length],d[i%d.length],s[i],i);r.add(`flag${i}`,p,m,e,t,a+.12,0,0,l,f?125:100),n.box(p+.14,.06,.06,e,t+m/2+.03,a+.12,Q.steel),i<3&&!f&&r.add(`flag${i}`,p,m,-e,t,o-.12,Math.PI,0,l)}),!Q.lamps.rig)for(let t of[1,-1])for(let n=2;n<_;n+=f||i>12?2:1){let a=(n+ +(t>0))%Math.min(3,e.length);r.add(`flag${a}`,.72,f?1.44:1.62,t*(i-.3),3.35,u+(n-_/2)*(l/_)*.995,-t*Math.PI/2,0,()=>{})}}let T=Q.score;n.box(T.w+.2,T.w*.42+.2,.16,T.x,T.y,a+.1,1781564);for(let e of Q.stands){let t=e.b-e.a,r=(e.a+e.b)/2,i=e.side===`left`||e.side===`right`;for(let a=0;a<e.rows;a++){let o=e.rise*(a+1),[s,c,l]=CT(e,a,r),u=(e,t,r,a,o,s,c,l)=>n.box(i?r:e,t,i?e:r,a,o,s,c,{kind:l});if(!e.seat){u(t,o-.06,ST,s,(o-.06)/2,c,Q.step[0]),u(t+.04,.06,.8,s,o-.03,c,Q.step[1],iw.plank);continue}u(t,o,ST,s,o/2,c,Q.step[a%2]);let d=[Math.sin(l),Math.cos(l)];for(let t=e.a+.4;t<e.b-.2;t+=.62){if(i&&Math.abs((t+13)%6.6-5.9)<=.42)continue;let[n,r]=CT(e,a,t);u(.5,.06,.4,n-d[0]*.05,o+.38,r-d[1]*.05,e.seat),u(.5,.42,.05,n-d[0]*.25,o+.6,r-d[1]*.25,e.seat)}}let[a,o]=CT(e,-.62,r);if(e.rows>4)for(let[e,r,s,c]of[[.9,.45,.08,Q.wall.low],[.06,1.1,.06,Q.steel]])n.box(i?s:t,e,i?t:s,a,r,o,c)}if(Q.boards){let e=(e,t,i,a,o)=>{let s=o%4;r.add(`board${s}`,e,.62,t,.34,i,a,Q.lit,(e,t,n)=>{let[r,i,a]=Q.boards[s];e.fillStyle=r,e.fillRect(0,0,t,n),yT(e,a,t/2,n/2+2,27,t-30,i,800,.05),vT(e,t,n,`rgba(10,20,28,.8)`,3)}),n.box(e,.62,.1,t-Math.sin(a)*.06,.34,i-Math.cos(a)*.06,2373183,{ry:a})};for(let t=0;t<4;t++)e(2.95,-4.5+t*3,-9.7,0,t);for(let t of[-1,1])for(let n=0;n<5;n++)e(2.95,t*6.05,-8.1+n*3+(n>2?1.2:0),-t*Math.PI/2,n*3+ +(t>0))}if(Q.hoops)for(let e of[-1,1]){let t=e*6.2,r=a+.75;n.box(1.7,1.05,.05,t,3.75,r,0xf2efe4),n.box(.56,.42,.02,t,3.6,r+.04,0xe3b59c);for(let e of[-.6,.6])n.bar(fT(t+e,3.8,r-.04),fT(t+e,3.8,a),.03,6254713);n.box(.46,.035,.035,t,3.28,r+.5,0xa63d45);for(let e of[-.22,.22])n.box(.035,.035,.46,t+e,3.28,r+.27,0xa63d45);n.box(.34,.36,.34,t,3.07,r+.27,0xe9e4d6)}if(Q.bars)for(let[e,t,r]of[[-i,-9.6,1],[-i,-11.2,1],[i,-9.6,-1],[i,-11.2,-1]]){for(let i of[-.72,0,.72])n.box(.12,2.5,.06,e+r*.1,1.25,t+i,0xc79a62);for(let i=.25;i<2.5;i+=.24)n.box(.05,.045,1.44,e+r*.14,i,t,0xd9b27c)}if(Q.bars)for(let e=0;e<3;e++)n.box(1.9,.2,1.1,4.7,.1+e*.2,a+.75,e%2?5144470:4156806);let E=Q.next?[-1,1]:[];for(let e of E){for(let t of[-1,1])n.box(.05,1.55,.05,e*aT+t*3.08,.775,0,0xf0ece0,{floor:!0});n.box(6.1,.07,.03,e*aT,1.49,0,0xffffff)}n.box(6.12,.075,.025,0,t-.035,0,0xffffff);let D=n.mesh(aw()),O=r.mesh();for(let t of[D,O])t.layers.enable(1),e.add(t);if(E.length){let t=new Ea(gC(E.map(e=>eE(6.1,.72).translate(e*aT,1.12,0))),sw());t.renderOrder=3,e.add(t)}let ee=tE(y,x,w?1.1:.4);return e.add(ee),{glow:ee}}function eE(e,t){let n=new lc(e,t),r=n.attributes.uv;for(let n=0;n<r.count;n++)r.setXY(n,r.getX(n)*e,r.getY(n)*t);return n}function tE(e,t,n){let r=[],i=(e,t)=>{e.setAttribute(`at`,new K(Array.from({length:4},()=>t).flat(),3)),e.deleteAttribute(`normal`),r.push(e)};for(let[r,a,o,s]of e){i(new lc(s,s*.7),[r,a,o]);let e=new lc(1,1),c=e.attributes.position,l=1.5;[[-n/2,t],[n/2,t],[-n/2-l,t-3.6],[n/2+l,t-3.6]].forEach(([e,t],n)=>c.setXYZ(n,r+e,t,o)),i(e,[0,-99,0])}let a=new Ea(gC(r),new xc({uniforms:TC,transparent:!0,depthWrite:!1,blending:2,vertexShader:`${ew} attribute vec3 at; varying vec2 vUv; varying float vBeam, vOn; void main() { vUv = uv; vBeam = at.y < -90. ? 1. : 0.; vOn = burns(vBeam > .5 ? position.xz : at.xz);
      vec4 c = vBeam > .5 ? modelViewMatrix * vec4(position, 1.) : modelViewMatrix * vec4(at, 1.) + vec4(position.xy, .3, 0.); gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vUv; varying float vBeam, vOn; uniform vec3 uLamp; uniform vec4 uPool; uniform float uWild; void main() { float r = length(vUv * 2. - 1.), a = pow(max(0., 1. - r), 2.4) * mix(.16, .42, uWild);
      if (vBeam > .5) { float s = smoothstep(0., .5, vUv.x) * smoothstep(1., .5, vUv.x); a = s * vUv.y * vUv.y * mix(.006, .05, uWild) * (1. + uPool.w); }
      gl_FragColor = vec4(uLamp * a * vOn, 1.);
      #include <colorspace_fragment>
    }`}));return a.renderOrder=6,a.frustumCulled=!1,a}function nE(){let e=new mT,t=0xf4f1e6,n=2312026,r=Q.chair;for(let t of[-1,1])e.shape(bC([[.032,0,0xf4f1e6],[.028,1.44],[.034,1.45,0xa63d45],[.034,1.53],[.01,1.55]],12).translate(t*3.09,0,0)),e.box(.34,.07,.5,t*3.22,.035,0,n,{floor:!0}),e.box(.26,.09,.36,t*3.24,.115,0,3495530);for(let t of[-4.95,-4.28])for(let r of[-.3,.3])e.box(.05,1.5,.05,t,.75,r,n,{floor:!0});for(let t of[.35,.72,1.1])e.box(.05,.05,.6,-4.28,t,0,n);e.box(.7,.07,.68,-4.62,1.5,0,3495530),e.box(.07,.62,.66,-4.95,1.85,0,3495530),e.box(.3,.04,.62,-4.16,1.95,0,n);for(let t of[-.32,.32])e.box(.66,.05,.05,-4.55,1.9,t,n);let i=(t,n,r,i)=>{let a=(e,i)=>[t+e*Math.cos(r)+i*Math.sin(r),n-e*Math.sin(r)+i*Math.cos(r)],o=(t,n,i,o,s,c,l)=>{let[u,d]=a(o,c);e.box(t,n,i,u,s,d,l,{ry:r})};o(.46,.05,.44,0,.45,0,i),o(.46,.42,.05,0,.72,-.21,i);for(let e of[-.2,.2])for(let t of[-.19,.19])o(.035,.44,.035,e,.22,t,9412774)};if(Q.judges)for(let[e,t,n]of wT)i(e,t,n,3495530);for(let e of[1.7,2.35,-1.7,-2.35])i(5.35,e,-Math.PI/2,r);for(let[n,r,i]of[[3.1,3104632,.1],[-3.2,0xb9583f,-.15]]){let a=bC([[.02,-.42,r],[.13,-.39],[.16,-.2],[.16,.2],[.13,.39],[.02,.42]],10);e.shape(a.rotateX(Math.PI/2).rotateY(i).translate(5.35,.17,n)),e.box(.05,.03,.34,5.35,.34,n,t,{ry:i})}e.box(.36,.05,.42,5.33,.5,2.35,t),e.box(.085,.32,.36,5.56,.79,1.7,t);for(let[t,n]of[[2.02,5939380],[2.1,0xf0f3f2],[-2.02,0xd98a5c]])e.shape(bC([[.034,0,n],[.036,.15],[.02,.18],[.018,.21,2240570],[.018,.235]],8).translate(5,0,t));for(let t of[.55,.68,.81])e.shape(bC([[.036,0,0xf2f2ea],[.036,.1,3899270],[.036,.28,0xf2f2ea],[.036,.4]],8).translate(5.1,0,t));let a=e.mesh(aw());return a.castShadow=!0,a.layers.enable(1),a}function rE(){let e=(e,t,n,r)=>{let i=fT(...n),a=fT(...r).sub(i),o=a.length();return new sc(t,e,o,5,1,!0).translate(0,o/2,0).applyQuaternion(new Te().setFromUnitVectors(pT,a.normalize())).translate(...n)},t=t=>{let n=t===`stand`?.92:.5,r=[],i=new cc([[.13,0],[.165,.12],[.185,.4],[.14,.52],[.05,.58]].map(e=>new L(...e)),8).scale(1.1,1,.75).translate(0,n,0);r.push([0,i]);for(let i of[-1,1]){let a=[i*.2,n+.47,0],o=t===`cheer`?[i*.33,n+.7,.06]:[i*.26,n+.21,.05],s=t===`cheer`?[i*.27,n+.98,.1]:t===`stand`?[i*.25,n-.02,.12]:[i*.09,n+.08,.28];r.push([0,e(.062,.05,a,o)],[2,e(.045,.036,o,s)]);let c=[i*.09,n+.05,0],l=t===`stand`?[i*.1,.48,.02]:[i*.12,n-.02,.4],u=t===`stand`?[i*.1,.03,0]:[i*.12,.03,.36];r.push([1,e(.095,.068,c,l)],[1,e(.066,.045,l,u)])}return r.push([2,e(.05,.05,[0,n+.52,0],[0,n+.64,0])]),r.push([3,new dc(.115,10,7).scale(.9,1.12,.98).translate(0,n+.75,.01)]),r},n=gC(t(`sit`).map(([e,t])=>(t.deleteAttribute(`uv`),t.setAttribute(`part`,new si(new Float32Array(t.attributes.position.count).fill(e),1)),t)));for(let[e,r]of[[`up`,`cheer`],[`stand`,`stand`]])n.setAttribute(e,new K(t(r).flatMap(([,e])=>[...e.attributes.position.array]),3));return n}var iE=null,aE=[5146256,2312026,0xb7a585,0xc06a50,7311257,2830392,0xd8d8cc,6061940,9215924,4022138,0xcdb27c,8017248];function oE(e,t,n={}){iE??=rE();let r=new lu;for(let e in iE.attributes)r.setAttribute(e,iE.attributes[e]);r.setIndex(iE.index);let i=new Float32Array(t.length*4),a=new Uint8Array(t.length*4),o=new Float32Array(t.length);t.forEach(([e,t,n,r,s,c],l)=>{i.set([e,t,n,r],l*4),a.set([c>>16&255,c>>8&255,c&255,cT()*255|0],l*4),o[l]=s}),r.setAttribute(`seat`,new vo(i,4)),r.setAttribute(`wear`,new vo(a,4,!0)),r.setAttribute(`pose`,new vo(o,1));let s={value:0},c={uJoy:s,uTall:TC.uTall,...n};return{g:r,joy:s,meshes:[!1,!0].map(t=>{let n=new Ea(r,function(e,t){return new xc({uniforms:{...TC,...t},side:+!!e,defines:e?{LINE:1}:{},vertexShader:`attribute vec3 up, stand; attribute float part; attribute vec4 seat, wear; attribute float pose; uniform float uTime, uJoy, uInk; uniform vec2 uTall; uniform vec3 uSun, uKey, uFar; uniform vec2 uReach; uniform float uWild;
    varying vec3 vC, vL, vHair; varying vec4 vHead; varying float vToon;
    ${tw}
    void main() { float k = wear.a * 255., h = fract(k * .61803), ph = k * 1.7 + seat.x * 3.7;
      float raise = smoothstep(h * .8, h * .8 + .25, uJoy) * (1. - pose) * (.8 + .2 * sin(uTime * 11. + ph));
      vec3 p = mix(mix(position, up, raise), stand, pose), n = normal; p *= .94 + .12 * h; p.xz *= .95 + .16 * fract(h * 7.3);
      p.y += max(0., sin(uTime * 9. + ph)) * .13 * uJoy; p.x += (sin(uTime * .8 + ph * 2.) * .02 + uJoy * .02 * sin(uTime * 6. + ph)) * p.y; p.z += sin(uTime * .6 + ph) * .014 * p.y;
      float s = sin(seat.w), c = cos(seat.w); mat3 turn = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 w = turn * p + seat.xyz, N = turn * n;
      float a = fract(h * 13.7), b = fract(h * 29.3); vec3 skin = mix(vec3(.17, .075, .045), vec3(.8, .5, .35), a), hair = b < .72 ? mix(vec3(.02, .017, .025), vec3(.13, .06, .03), b) : b < .9 ? vec3(.42, .22, .08) : vec3(.5, .48, .46);
      vec3 shirt = pow(wear.rgb, vec3(2.2)), legs = mix(vec3(.025, .04, .07), vec3(.12, .13, .14), fract(h * 5.1));
      vC = part < .5 ? shirt : part < 1.5 ? legs : skin; vHair = hair; vHead = vec4(normal, part > 2.5 ? 1. : 0.); vHead.w *= 1. + fract(h * 17.) ; vL = lamps(w) * mix(1., .9, uWild); vToon = dot(N, uSun);
      vec4 v = viewMatrix * vec4(w, 1.);
      #ifdef LINE
        v.xyz += normalize(mat3(viewMatrix) * N) * min(-v.z * uInk * 1.5 * uTall.x, .03);
      #endif
      gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec3 vC, vL, vHair; varying vec4 vHead; varying float vToon;
    void main() { vec3 c = vC;
      if (vHead.w > .5) { vec3 h = normalize(vHead.xyz); float line = .3 - (1. - smoothstep(-.35, .3, h.z)) * mix(.9, 1.5, step(1.5, vHead.w)); c = mix(c, vHair, step(line, h.y)); } // hair comes down at the back and sides
      c *= .74 + .3 * step(.12, vToon);
      #ifdef LINE
        c *= ${nw} * .8;
      #endif
      gl_FragColor = vec4(c * vL, 1.);
      ${rw}
    }`})}(t,c));return n.frustumCulled=!1,e.add(n),n})}}function sE(e){let t=[],n=[],r=[],i=(e,t,n,r,i,a=0,o)=>e.push([t,n,r,i+(o?0:(cT()-.5)*.5),a,o??aE[cT()*aE.length|0]]);for(let e of Q.stands)for(let t=0;t<e.rows;t++)for(let a=e.a+.4;a<e.b-.2;a+=.62){let o=e.side===`left`||e.side===`right`;if(e.seat&&o&&Math.abs((a+13)%6.6-5.9)<=.42)continue;let s=cT()<.2,[c,l,u]=CT(e,t,a+(e.seat?0:(cT()-.5)*.2));i(s?r:n,c,e.rise*(t+1)-(e.seat?.08:.46),l,u)}if(Q.judges)for(let[e,n,r]of wT)i(t,e,0,n,r,0,2639452);if(i(t,-4.66,1.07,0,Math.PI/2,0,2639452),Q.next)for(let[e,n,r]of[[-11.6,-4.2,.2],[-9,2.6,Math.PI],[11.299999999999999,-3.8,0],[8.899999999999999,3.1,Math.PI]])i(t,e,0,n,r,1);let a=n.map((e,t)=>[t*.61803%1,e]).sort((e,t)=>e[0]-t[0]),{g:o,joy:s,meshes:c}=oE(e,[...t,...a.map(e=>e[1]),...r]),l=e=>o.instanceCount=e<0?0:t.length+Math.round(n.length*Math.min(1,e))+(e>1?r.length:0);return l(1),{joy:s,fill:l,meshes:c}}var cE=e=>new G(e),lE=`"Avenir Next", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,uE={key:TC.uKey,far:TC.uFar,pane:TC.uPane,lamp:TC.uLamp};function dE(e,t=0){let n=e.shadow.camera,r=new R,i=new R(1e9,1e9,1e9),a=i.clone().negate();n.up.set(0,0,-1),n.position.copy(e.position),n.lookAt(0,0,0),n.updateMatrixWorld();let o=n.matrixWorld.clone().invert();for(let e of[-5.6,5.6])for(let n of[0,3])for(let s of[t-8,t+8.2])r.set(e,n,s).applyMatrix4(o),i.min(r),a.max(r);Object.assign(n,{left:i.x,right:a.x,bottom:i.y,top:a.y,near:-a.z-1,far:-i.z+.5}),n.updateProjectionMatrix(),e.shadow.bias=-8e-4,e.shadow.normalBias=.012}var fE=class e{static alone=!1;constructor(e){let t=lT(64,64,e=>{let t=e.createRadialGradient(32,32,4,32,32,31);t.addColorStop(0,`rgba(6,22,30,.85)`),t.addColorStop(.55,`rgba(6,22,30,.5)`),t.addColorStop(1,`rgba(6,22,30,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)},{repeat:!1});this.m=[.46,.46,1.25].map(n=>{let r=new Ea(new lc(n,n),new ca({map:t,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=3,e.add(r),r})}update(t){let n=t.size??1,r=e.alone?1.5:1;t.feet.forEach((e,i)=>{let a=this.m[i],o=Math.max(0,e.y-.07)*n;a.position.set((e.x+t.toes[i].x*.06)*n,.014,(e.z+t.toes[i].z*.06)*n),a.material.opacity=Math.min(1,.6*r)*Math.exp(-o*6)});let i=this.m[2];i.position.set(t.hip.x*n,.013,t.hip.z*n),i.material.opacity=.3*r*r*Math.min(1,.95/Math.max(.5,t.hip.y))}},pE=class{constructor(e){this.n=18,this.list=[],this.mesh=new Eo(new lc(.1,.1),lw(),this.n),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=5,e.add(this.mesh),this.m=new H}puff(e,t,n,r=0,i=0){for(let a=0;a<n;a++){let n=Math.random()*6.28,a=.4+Math.random()*.7;this.list.push({x:e+Math.cos(n)*.12,z:t+Math.sin(n)*.12,vx:Math.cos(n)*a+r,vz:Math.sin(n)*a+i,t:0,s:.7+Math.random()})}for(;this.list.length>this.n;)this.list.shift()}update(e){this.list=this.list.filter(t=>(t.t+=e)<.45),this.list.forEach((t,n)=>{t.x+=t.vx*e,t.z+=t.vz*e;let r=t.t/.45,i=t.s*(.4+r)*(1-r)*1.7;this.mesh.setMatrixAt(n,this.m.makeScale(i,i,i).setPosition(t.x,.04+r*.12,t.z))}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}},mE=44,hE=class{constructor(e){let t=[],n=[],r=[],i=[],a=(e,i,a)=>(t.push(...e),r.push(...i),n.push(...a),t.length/3-1),o=e=>.0105+.0225*(-e-.002)/.064;for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=(e,n,r)=>{let i=o(e)+r,a=t+n/i;return[Math.cos(a)*i,Math.sin(a)*i,e]},r=[Math.cos(t),Math.sin(t),.33],s=[];for(let[e,i]of[[0,.0012],[.1,.0042],[.3,.0058],[.62,.0068],[.85,.0066],[.95,.0048],[1,.0016]]){let o=-.0235-e*.0425,c=.8+.2*Math.min(1,e*1.6);s.push([-1,0,1].map(e=>a(n(o,e*i,e*.0011+(e?0:6e-4)),[r[0]-e*Math.sin(t)*.5,r[1]+e*Math.cos(t)*.5,r[2]],[c*(e<0?.86:1),c*(e<0?.88:1),c*(e<0?.92:.99)])))}for(let e=1;e<s.length;e++)for(let t of[0,1])i.push(s[e-1][t],s[e][t],s[e-1][t+1],s[e-1][t+1],s[e][t],s[e][t+1]);let c=[0,1].map(e=>[-1,1].map(t=>a(n(e?-.062:.001,t*(e?3e-4:75e-5),.0013),r,[.93,.85,.68])));i.push(c[0][0],c[1][0],c[0][1],c[0][1],c[1][0],c[1][1])}let s=new Ci;s.setAttribute(`position`,new K(t,3)),s.setAttribute(`normal`,new K(r,3)),s.setAttribute(`color`,new K(n,3)),s.setIndex(i);let c=[s.toNonIndexed()];for(let e of[-.0125,-.0205])c.push(yC(new fc(o(e)+6e-4,55e-5,5,24),0xc9b98f).translate(0,0,e));c.push(bC([[4e-4,-.0245,0xf7f1e2],[.0058,-.0236],[.0099,-.0208],[.0124,-.0162],[.0131,-.011],[.0131,-.0042,9052214],[.0133,-.0036],[.0133,-8e-4,0xd9b25c],[.0129,2e-4,0xe9dfc8],[4e-4,8e-4]],18).rotateX(-Math.PI/2));let l=e=>new ca({side:2,transparent:!0,...e}),u=l({vertexColors:!0});u.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`varying float vLight;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLight = .8 + .2 * normalize(mat3(modelMatrix) * normal).y + .06 * normalize(normalMatrix * normal).x;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vLight;
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= vLight;`)},this.g=new Ea(vC(c),u),this.g.renderOrder=10;let d=new Ea(bC([[4e-4,-.0264,1454141],[.0108,-.0224],[.0147,-.012],[.0143,.001],[.0345,.0655],[.031,.0678],[4e-4,.058]],20).rotateX(-Math.PI/2),l({color:1454141,side:1,depthWrite:!1}));d.renderOrder=9,this.g.add(d),this.turn=0,e.add(this.g),this.shadow=new Ea(new oc(.11,24),new ca({color:400422,transparent:!0,opacity:.55,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=4,e.add(this.shadow);let f=this.geo=new Ci,p=[];for(let[e,t]of[[`position`,3],[`uv`,2],[`age`,1]])f.setAttribute(e,new si(new Float32Array(88*t),t).setUsage(35048));for(let e=1;e<mE;e++)p.push(e*2-2,e*2-1,e*2,e*2-1,e*2+1,e*2);f.setIndex(p),this.trail=new Ea(f,cw()),this.trail.frustumCulled=!1,this.trail.renderOrder=7,e.add(this.trail),this.past=[],this.heat=0,this.stroke=null,this.cool=cE(0xf2f3ea),this.hot=cE(0xe8694c),this.side=new R,this.eye=new R}update(e,t,n,r=0){let i=new R(e.x,e.y,e.z),a=this.past[0];a&&a.distanceToSquared(i)>1e-5?(this.g.lookAt(i.clone().multiplyScalar(2).sub(a)),this.g.rotateZ(this.turn+=Math.min(.9,Math.sqrt(a.distanceTo(i))*.8))):a||this.g.rotation.set(Math.PI/2,0,0),this.g.position.copy(i),this.g.scale.setScalar(2.45*Math.min(1.35,Math.max(.6,n.position.distanceTo(i)/9)**.45)),i.age=0;for(let e of this.past)e.age+=t;this.past.unshift(i),this.past.length=Math.min(this.past.length,72),this.shadow.position.set(e.x,.024,e.z),this.shadow.scale.setScalar(1+e.y*.12),this.shadow.material.opacity=.62/(1+e.y*.18);let o=Math.max(0,Math.min(1,(r-200)/130));this.heat=o>this.heat?o:this.heat*Math.exp(-t*4);let s=this.stroke&&this.stroke.life>0?this.stroke:null,c=s?.3+Math.min(.2,s.wide):.27+.14*this.heat,l=this.trail.material.uniforms,u=this.geo.attributes,d=this.side;s?(l.uTint.value.copy(s.core),l.uDry.value.copy(s.tail)):(l.uTint.value.lerpColors(this.cool,this.hot,this.heat),l.uDry.value.copy(this.cool));let f=s?Math.min(1,s.life/s.max*2.5):1,p=s?s.wide:.03+this.heat*.05;l.uAlpha.value=s?s.alpha*f:.5+this.heat*.4;let m=0,h=s?Math.min(c,s.max-s.life+t):c;for(;m<this.past.length&&this.past[m].age<=h;)m++;if(this.trail.geometry.setDrawRange(0,m>2?258:0),m<3)return;let g=0;for(let e=0;e<mE;e++){let t=e/43*(m-1.001),r=Math.floor(t),i=this.past[r],a=this.past[r+1],o=t-r,s=i.x+(a.x-i.x)*o,l=i.y+(a.y-i.y)*o,f=i.z+(a.z-i.z)*o,h=e/43;d.copy(i).sub(a).cross(this.eye.set(n.position.x-s,n.position.y-l,n.position.z-f)),d.lengthSq()>1e-12?d.normalize().multiplyScalar(p*Math.min(1,.12+h*6)*Math.min(1,(1-h)*2.5+.1)):d.set(0,0,0),u.position.setXYZ(e*2,s+d.x,l+d.y,f+d.z),u.position.setXYZ(e*2+1,s-d.x,l-d.y,f-d.z);let _=(i.age+(a.age-i.age)*o)/c;e&&(g+=Math.hypot(s-this.eye.px,l-this.eye.py,f-this.eye.pz)),Object.assign(this.eye,{px:s,py:l,pz:f}),u.uv.setXY(e*2,g,-1),u.uv.setXY(e*2+1,g,1),u.age.setX(e*2,_),u.age.setX(e*2+1,_)}u.position.needsUpdate=u.uv.needsUpdate=u.age.needsUpdate=!0}},gE={Int16:Int16Array,Uint16:Uint16Array,Int8:Int8Array,Uint8:Uint8Array,Uint32:Uint32Array,Float32:Float32Array},_E=new Map;function vE(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[r,[i,a,o]]of Object.entries(n.arrays))n.arrays[r]=new gE[i](e,4+t+a,o);return n}function yE(e){if(!_E.has(e)){let t=fetch(`./people/${e}.bin`).then(async t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return vE(await t.arrayBuffer())});t.catch(()=>_E.delete(e)),_E.set(e,t)}return _E.get(e)}var bE=96,xE=56,SE=24,CE=72,wE=`"Avenir Next Condensed", "DIN Condensed", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", Impact, sans-serif`,TE=e=>[e>>16&255,e>>8&255,e&255],EE=(e,t=1)=>`rgba(${TE(e)},${t})`,eD=(e,t,n)=>TE(e).reduce((e,r,i)=>e*256+Math.round(r*(1-n)+TE(t)[i]*n),0),tD=e=>(TE(e)[0]*.3+TE(e)[1]*.59+TE(e)[2]*.11)/255,nD=(e,t)=>Math.hypot(...TE(e).map((e,n)=>(e-TE(t)[n])/255))+Math.abs(tD(e)-tD(t))*1.5,rD=1842986,iD=0xfaf6ec,$,aD=(e,t)=>{$.fillStyle=t,$.beginPath();for(let t of e)$.lineTo(...t);$.closePath(),$.fill()},oD=(e,t,n)=>{$.strokeStyle=t,$.lineWidth=n,$.lineJoin=`miter`,$.lineCap=`butt`,$.beginPath();for(let t of e)$.lineTo(...t);$.stroke()},sD=(e,t,n,r,i)=>{$.fillStyle=i,$.fillRect(e,t,n,r)},cD=(e,t,n,r,i)=>{$.save(),$.translate(e,t),$.rotate(r),$.scale(n,n),i(),$.restore()},lD=e=>{for(let t of[-96,0,bE])$.save(),$.translate(t,0),e(),$.restore()},uD=e=>[1,-1].forEach(t=>{$.save(),t<0&&($.translate(bE,0),$.scale(-1,1)),$.beginPath(),$.rect(-.02,0,48.04,xE),$.clip(),e(t),$.restore()}),dD=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e,r)),fD=(e,t)=>dD(e,e=>[e*bE,t(e*Math.PI*2)]),pD=[[6,9,2.4],[15,16,1.6],[34,11,2],[43,17,2.7],[3,24,1.8],[12,29,2.8],[24,25,1.7],[35,30,2.4],[46,33,1.6],[6,40,2.3],[18,41,1.8],[28,38,2.8],[40,43,2.1],[2,51,2.7],[12,54,1.9],[23,52,2.3],[34,55,1.8],[45,53,2.6],[53,9,1.9],[55,21,2.4],[52,43,1.8],[60,47,2.6],[70,50,1.9],[80,46,2.5],[90,10,2.2],[89,24,1.7],[91,37,2.5],[56,34,1.7],[64,56,1.8],[76,56,2.4],[87,53,1.9]],mD=e=>lD(()=>pD.forEach(([t,n,r],i)=>cD(t,n,r,(i*7%11/11-.5)*1.4,()=>e(i))));function hD(e){$.fillStyle=e,$.beginPath(),$.moveTo(0,1),$.bezierCurveTo(-1.9,-.25,-.95,-1.6,0,-.55),$.bezierCurveTo(.95,-1.6,1.9,-.25,0,1),$.fill()}function gD(e,t){$.fillStyle=e;for(let e=0;e<5;e++)$.beginPath(),$.moveTo(0,0),$.bezierCurveTo(-.75,-.45,-.6,-1.15,-.14,-1.15),$.lineTo(0,-.98),$.lineTo(.14,-1.15),$.bezierCurveTo(.6,-1.15,.75,-.45,0,0),$.fill(),$.rotate(Math.PI*2/5);$.fillStyle=t,$.beginPath(),$.arc(0,0,.22,0,7),$.fill()}function _D(e){$.fillStyle=e;for(let e of[1,-1])$.save(),$.scale(e,1),$.beginPath(),$.moveTo(.05,-1),$.bezierCurveTo(.42,-.72,.5,-.2,.36,.18),$.lineTo(.2,.12),$.lineTo(.3,.36),$.lineTo(.05,.58),$.closePath(),$.fill(),$.restore();sD(-.035,.5,.07,.5,e)}var vD={plain(){},sash:({c:e,d:t})=>uD(()=>{let n=(e,t)=>[[2+e,0],[2+t,0],[33+t,xE],[33+e,xE]];aD(n(0,12),e),aD(n(13.2,14.6),e),aD(n(-2.4,0),t)}),stripes({c:e}){for(let[t,n]of[[15.5,6.4],[24,3.6],[29.7,2],[33.8,1]])sD(0,t,bE,n,e)},split({c:e,d:t}){sD(SE,0,bE/2,xE,e);for(let e of[SE,CE])sD(e-.35,0,.7,xE,t)},bolt:({c:e,d:t})=>uD(()=>{let n=[[36,0],[17,25],[26,25],[11,xE],[39,20.5],[29.5,20.5],[47,0]];$.save(),$.translate(-2.2,1.4),aD(n,t),$.restore(),aD(n,e)}),flame({c:e,d:t,second:n,shirt:r}){let i=(e,t,n,r)=>lD(()=>{let i=bE/r;$.fillStyle=t,$.beginPath(),$.moveTo(0,57);for(let t=0;t<r;t++){let r=t*i,a=xE-e*.22,o=xE-e*(.62+.38*Math.sin(t*2.6+n));$.lineTo(r,a),$.bezierCurveTo(r+i*.02,a-(a-o)*.45,r+i*.42,a-(a-o)*.55,r+i*.36,o),$.bezierCurveTo(r+i*.85,a-(a-o)*.62,r+i*1.02,a-(a-o)*.4,r+i,a)}$.lineTo(bE,57),$.fill()});i(44,t,.9,9),i(33,e,.9,9),i(17,EE(eD(n,r,.45)),2.2,12)},panels:({c:e,d:t})=>uD(n=>{for(let r of[0,1]){$.save(),r&&($.translate(48,0),$.scale(-1,1));let i=[[17.5,0],[15.6,8],[12.6,6.6],[11,14.4],[8,12.6],[6,21.5],[3.4,19.5],[0,27]].map(([e,t])=>[n<0?e*.6:e,t]),a=dD(16,e=>[3.2+4.6*Math.abs(e-.42)**1.4*2.2,26+e*36]);aD([[-1,0],...i,[-1,27]],t),aD([[-1,31],...a,[-1,58]],t),oD(i,e,.9),oD([[-1,29.5],...a],e,.9),$.restore()}}),sides:({c:e,d:t})=>uD(()=>{for(let n of[0,1]){$.save(),n&&($.translate(48,0),$.scale(-1,1));let r=e=>dD(20,t=>[5.6+e+5.2*(t-.5)**2*3.4-(t<.12?(.12-t)*30:0),12+t*49]);aD([[-1,12],...r(0),[-1,57]],e),oD(r(1.3),e,.55),aD([[-1,12],...r(-4.6),[-1,57]],t),$.restore()}}),fade({c:e,second:t}){let n=$.createLinearGradient(0,24,0,58);n.addColorStop(0,EE(t,0)),n.addColorStop(1,e),$.fillStyle=n,$.fillRect(0,0,bE,xE),$.fillStyle=e,$.beginPath();for(let e=0;e<14;e++)for(let t=0;t<=32;t++){let n=t*3+e%2*1.5,r=27+e*2.3,i=.22+e/13*1.35;$.moveTo(n,r-i),$.lineTo(n+i,r),$.lineTo(n,r+i),$.lineTo(n-i,r),$.closePath()}$.fill()},block:({c:e,d:t})=>uD(()=>{let n=e=>[[-1,19.5+e],[24,25.5+e],[49,19.5+e]];aD([[-1,0],...n(0),[49,0]],e),oD(n(1.9),e,1),oD(n(.2),t,.5)}),pins({second:e}){for(let t=0;t<bE;t+=3)sD(t+1.25,0,.42,xE,EE(e,.9))},petals:({c:e,second:t,shirt:n})=>mD(r=>gD(r%3?e:EE(t,.6),EE(nD(t,0xf0b429)>.5?0xf0b429:n))),hearts:({c:e,second:t})=>mD(n=>hD(n%3?e:EE(t,.6))),argyle({c:e,second:t,dark:n}){for(let n=-1;n<4;n++)for(let r=0;r<=8;r++){let i=r*12,a=9+n*18;aD([[i,a-9],[i+6,a],[i,a+9],[i-6,a]],(r+n)%2?e:EE(t,.45))}$.setLineDash([1.5,.9]);for(let e=-9;e<=17;e++)for(let t of[1,-1])oD(dD(1,n=>[e*12+6+t*(n-.5)*48,-9+n*72]),EE(n,.5),.34);$.setLineDash([])},waves({c:e,second:t}){for(let n=0;n<6;n++)oD(fD(120,e=>17+n*7.6+Math.sin(e*4+n*.7)*2.3),n%2?e:EE(t,.55),1+n*.42)},tiger:({c:e})=>uD(()=>{for(let t=0;t<7;t++)for(let n of[0,1]){let r=5+t*8+n*4,i=13+(t*5+n*3)%4*2.2;$.save(),n&&($.translate(48,0),$.scale(-1,1)),$.fillStyle=e,$.beginPath(),$.moveTo(-1,r-2.4),$.bezierCurveTo(i*.4,r-2.6,i*.7,r+.6,i,r+5),$.bezierCurveTo(i*.6,r+2.6,i*.35,r+1.8,-1,r+1.7),$.fill(),$.restore()}}),checks({c:e}){for(let t=0;t<10;t++)for(let n=t%2;n<16;n+=2)sD(n*6,t*6,6,6,e)},stars({c:e,second:t}){lD(()=>{for(let e of[[0,4,5,9,13],[1,2,3],[7,6,11,12],[18,19,27,20]])oD(e.map(e=>pD[e].slice(0,2)),EE(t,.4),.35)}),mD(()=>function(e){aD(dD(9,(e,t)=>{let n=t*Math.PI/5-Math.PI/2,r=t%2?.45:1.05;return[Math.cos(n)*r,Math.sin(n)*r]}),e)}(e))},feathers({c:e,d:t,shirt:n}){for(let r=9;r>=-1;r--)for(let i=-1;i<=12;i++){let a=i*8+Math.abs(r)%2*4,o=r*6.6;$.fillStyle=r%2?EE(n):t,$.beginPath(),$.moveTo(a-4,o),$.bezierCurveTo(a-4,o+5,a-1.6,o+8.4,a,o+9.4),$.bezierCurveTo(a+1.6,o+8.4,a+4,o+5,a+4,o),$.fill(),$.strokeStyle=e,$.lineWidth=.6,$.stroke(),sD(a-.2,o+1,.4,7.4,e)}}},yD=[`sash`,`split`,`bolt`,`argyle`,`checks`,`fade`,`stripes`,`tiger`,`waves`,`block`,`flame`,`feathers`],bD=[[[[.2,0],[.8,0],[1,.13],[1,.87],[.8,1],[.2,1],[0,.87],[0,.13],0]],[[[.12,.2],[.56,.02],[.56,1.1]]],[[[0,.28],[0,.13],[.2,0],[.8,0],[1,.13],[1,.36],[0,.8],[0,1],[1.1,1]]],[[[0,.26],[0,.13],[.2,0],[.8,0],[1,.13],[1,.37],[.82,.48],[1,.6],[1,.87],[.8,1],[.2,1],[0,.87],[0,.74]],[[.3,.48],[.86,.48]]],[[[.74,1.1],[.74,.02],[0,.7],[1.14,.7]]],[[[1.05,0],[.04,0],[.04,.42],[.8,.42],[1,.55],[1,.87],[.8,1],[.2,1],[0,.87],[0,.76]]],[[[1,.24],[1,.13],[.8,0],[.2,0],[0,.13],[0,.87],[.2,1],[.8,1],[1,.87],[1,.57],[.8,.44],[.02,.44]]],[[[-.1,0],[1,0],[1,.12],[.4,1.1]]],[[[.2,0],[.8,0],[1,.12],[1,.36],[.82,.48],[.18,.48],[0,.36],[0,.12],0],[[.18,.48],[.82,.48],[1,.6],[1,.87],[.8,1],[.2,1],[0,.87],[0,.6],0]],[[[0,.76],[0,.87],[.2,1],[.8,1],[1,.87],[1,.13],[.8,0],[.2,0],[0,.13],[0,.43],[.2,.56],[.98,.56]]]];function xD(e,t,n,r,i,a){let o=[...String(e)].filter(e=>e>=`0`&&e<=`9`).map(Number),s=r*.2,c=r-s,l=r*.4,u=l+s*1.55,d=o.length*u-s*.55;for(let[e,f]of[[a,r*.09],[i,0]])o.forEach((r,i)=>{$.save(),$.translate(t-d/2+s/2+i*u,n-c/2),$.strokeStyle=e,$.lineWidth=s+f,$.lineJoin=`miter`,$.miterLimit=2.2,$.lineCap=`butt`;for(let e of bD[r]){$.beginPath();for(let t of e)t?$.lineTo(t[0]*l,t[1]*c):$.closePath();$.stroke()}$.restore()})}function SD(e,t,n,r,i,a,o,s=.06){let c=r/.71;$.save(),$.font=`900 ${c}px ${wE}`,$.textBaseline=`alphabetic`;let l=[...e],u=l.map(e=>$.measureText(e).width+c*s),d=u.reduce((e,t)=>e+t,0)-c*s,f=Math.min(1,i/d);$.translate(t,n+r/2),$.scale(f,1);for(let e of[0,1]){let t=-d/2;l.forEach((n,i)=>{e?($.fillStyle=a,$.fillText(n,t,0)):o&&($.strokeStyle=o,$.lineJoin=`round`,$.lineWidth=r*.17,$.strokeText(n,t,0)),t+=u[i]})}$.restore()}var CD=new Map;function wD(e,t=1024){let n=String(e.name??``).toUpperCase(),r=String(e.number??``),i=e.panel??e.second??iD,a=e.dark??eD(e.shirt,1315110,.55),o=[e.shirt,i,a,e.ink,e.pattern,e.top,e.woman,n,r,e.logo,e.bare,t].join();if(CD.has(o))return CD.get(o);if(typeof document>`u`)return null;let s=document.createElement(`canvas`);s.width=t*2,s.height=t,($=s.getContext(`2d`)).scale(s.width/bE,t/xE);let c={shirt:e.shirt,second:i,dark:a,c:EE(i),d:EE(eD(e.shirt,tD(e.shirt)>.12?1315110:9081e3,.3))};vD[e.pattern]?.(c);let l=yD.includes(e.pattern)?[e.shirt,i]:[e.shirt],u=e=>Math.min(...l.map(t=>nD(e,t))),d=e.ink??i,f=u(d)>.75?d:u(iD)>=u(rD)?iD:rD,p=EE(tD(f)>.45?eD(a,1053212,.35):iD);n&&SD(n,CE,12.4,5.2,24.5,EE(f),p),r&&xD(r,CE,27.6,18,EE(f),p);let m=(e.top===`sleeveless`||e.top===`dress`?7:8.6)+(e.woman?.6:0),h=e.woman?13.6:17.5;return e.logo&&e.top!==`jacket`?SD(e.logo,SE,21,4.6,23,EE(f),p):(r&&xD(r,SE-m,h,e.woman?4.6:5.2,EE(f),p),e.logo?SD(e.logo,33.5,h,2.7,12.5,EE(f),p):e.bare||cD(SE+m,h,3.6,.42,()=>_D(EE(f)))),$.clearRect(0,0,bE,xE*.012),CD.set(o,s),CD.size>6&&CD.delete(CD.keys().next().value),s}var TD=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0),ED=(e,t=.25)=>TD(e,1315110,t),eO=(e,t)=>Math.hypot((e>>16)-(t>>16),(e>>8&255)-(t>>8&255),(e&255)-(t&255))>45,tO=0xf6f2e8,nO=2500660,rO=[`afro`,`curly`],iO=[`buzz`,`mohawk`,`fade`,`flattop`,`topknot`];function aO(e){let t=e.woman?`f`:`m`,n=[],r=(e,t,r,i)=>n.push({name:e,kind:t,colours:r,print:null,add:[],...i}),i=e.panel??e.second??tO,a=eO(i,e.shirt)?i:ED(e.shirt,s8(e.shirt)>.3?.35:-.25),o=e.top===`dress`;r(`top-${e.top}-${t}`,`cloth`,{shirt:e.shirt,sleeve:[`block`,`split`].includes(e.pattern)?i:e.pattern===`panels`?ED(e.shirt,.3):e.shirt,trim:a,placket:ED(e.shirt,.28),seam:ED(e.shirt,.3),button:a,zip:s8(e.shirt)>.55?nO:tO},{print:wD(e)});let s=!o||[`skirt`,`mini`,`tiered`,`layered`].includes(e.bottom)?e.bottom:[`leggings`,`pants`].includes(e.bottom)?`layered`:`skirt`,c=o?e.shirt:e.shorts,l=[e.stripe,i,e.shirt,tO,nO].find(e=>e!==void 0&&eO(e,c)),u=o?e.shorts:nO;r(`bottom-${s}-${t}`,`cloth`,{shorts:c,stripe:l,waist:o?a:ED(c,.14),"cuff-leg":ED(c,.14),skirt:c,hemline:l,under:eO(c,tO)?ED(c,.35):0xd9d6d0,leggings:u});let d=[e.flash,e.shirt,i,e.shorts,nO].find(t=>t!==void 0&&eO(t,e.shoe)),f=(...t)=>t.includes(e.shoeStyle??`stripes`),p=e.tread??tO;r(`worn-shoes${e.shoeCut===`high`?`-high`:``}-${t}`,`cloth`,{shoe:e.shoe,accent:f(`stripes`,`single`,`bold`)?d:e.shoe,accent2:f(`stripes`,`bold`)?d:e.shoe,heel:f(`stripes`,`heel`,`bold`)?d:ED(e.shoe,.12),"heel-sole":f(`plain`,`toe`,`single`)?p:d,guard:f(`toe`,`bold`)?d:ED(e.shoe,.2),tongue:f(`heel`,`bold`)?ED(d,.15):ED(e.shoe,.3),collar:f(`heel`)?d:ED(e.shoe,.12),lining:nO,lace:e.lace??0xfffdf6,sole:p,gum:TD(0xc99a62,d,.25)});let m=[`band`,`tied`,`visor`].includes(e.headwear),h=[...e.woman?[]:[`m`],...m?[`band`]:[]],g=e.dyed&&e.dyed!==`none`?e.dye:e.hair,_={hair:e.hair,"hair-dark":TD(e.hair,788500,.22),"hair-light":TD(e.hair,0xfff2e0,.07),tips:e.dyed===`tips`?g:e.hair,streak:e.dyed===`streak`?g:e.hair,under:e.dyed===`under`?g:iO.includes(e.hairStyle)?TD(e.hair,e.skin,.28):TD(e.hair,788500,.22),band:e.band??i};r(`hair-${e.hairStyle}`,`hair`,_,{add:h}),gx.includes(e.hairStyle)||r(`hair-fringe-${e.hairStyle===`curly`&&e.fringe!==`up`?`curls`:e.fringe}`,`hair`,_,{add:h});let v={band:e.band,peak:ED(e.band,.12),gold:0xe9b949,white:tO},y=rO.includes(e.hairStyle)?`-high`:``;return e.headwear&&e.headwear!==`none`&&r(`worn-${e.headwear}${e.headwear===`bow`?[`ponytail`,`bun`,`braid`].includes(e.hairStyle)?`-back`:``:m?``:y}`,`cloth`,v,{add:e.woman?[]:[`m`]}),{files:n,hides:[]}}var oO=(e=0,t=0,n=0)=>new R(e,t,n),sO=[`Hips`,`Spine`,`Neck`,`Head`,`Ponytail`,`LeftArm`,`LeftForeArm`,`LeftHand`,`RightArm`,`RightForeArm`,`RightHand`,`LeftUpLeg`,`LeftLeg`,`LeftFoot`,`RightUpLeg`,`RightLeg`,`RightFoot`,`LeftElbow`,`RightElbow`,`LeftKnee`,`RightKnee`],cO=4,lO=[`Left`,`Right`].flatMap(e=>[`${e}Shoulder`,`${e}Groin`,...Array.from({length:cO},(t,n)=>`${e}Fore${n}`)]),uO=[...sO,...lO],dO=Object.fromEntries(uO.map((e,t)=>[e,t]));function fO(e,t){if(e.hung)return e.hung;let{p:n,si:r,sw:i}=e.arrays,a=n.length/3,o={si:new Uint8Array(a*4),sw:new Uint8Array(a*4)},s=new Float32Array(uO.length),c=[`Left`,`Right`].map(e=>{let n=oO(...t[`${e}ForeArm`]),r=oO(...t[`${e}Hand`]).sub(n);return{a:n,d:r.divideScalar(r.lengthSq()),i:dO[`${e}ForeArm`],to:dO[`${e}Fore0`]}}),l=[`Left`,`Right`].map(e=>{let n=oO(...t[`${e}Arm`]),r=oO(...t[`${e}ForeArm`]).sub(n);return{a:n,d:r.divideScalar(r.lengthSq()),i:dO[`${e}Arm`],to:dO[`${e}Shoulder`]}}),u=[`Left`,`Right`].flatMap(e=>[[dO.Spine,dO[`${e}Arm`],dO[`${e}Shoulder`]],[dO.Hips,dO[`${e}UpLeg`],dO[`${e}Groin`]]]);for(let e=0;e<a;e++){s.fill(0);for(let t=e*4;t<e*4+4;t++)s[r[t]]+=i[t]/255;for(let[e,t,n]of u){let r=Math.min(s[e],s[t]);r<.004||(s[e]-=r,s[t]-=r,s[n]+=2*r)}for(let{a:t,d:r,i,to:a}of l)if(s[i]){let o=(n[e*3]*1e-4-t.x)*r.x+(n[e*3+1]*1e-4-t.y)*r.y+(n[e*3+2]*1e-4-t.z)*r.z,c=Math.max(0,Math.min(1,(.42-o)/.5)),l=s[i]*.75*c*c*(3-2*c);s[i]-=l,s[a]+=l}for(let{a:t,d:r,i,to:a}of c)if(s[i]){let o=((n[e*3]*1e-4-t.x)*r.x+(n[e*3+1]*1e-4-t.y)*r.y+(n[e*3+2]*1e-4-t.z)*r.z)*3,c=Math.max(0,Math.min(3,o)),l=Math.min(2,Math.floor(c));s[a+l]+=s[i]*(l+1-c),s[a+l+1]+=s[i]*(c-l),s[i]=0}let t=255,a=0,d=[0,1,2,3].map(()=>{let e=0;for(let t=1;t<s.length;t++)s[t]>s[e]&&(e=t);let t=s[e];return s[e]=0,a+=t,[e,t]});for(let n=3;n>=0;n--){let r=n?Math.round(d[n][1]/a*255):t;o.si[e*4+n]=d[n][0],o.sw[e*4+n]=r,t-=r}}return e.hung=o}function pO(e){let t=t=>oO(...e[t]),n=e=>[t(`Left${e}`),t(`Right${e}`)],r=([e,t])=>e.clone().lerp(t,.5),i=oO(0,0,1),a=n(`UpLeg`),o=n(`Arm`),s=n(`ForeArm`),c=r(o),l=c.clone().add(oO(0,.3,.05));return{hip:r(a),chest:c,head:l,hips:a,shoulders:o,knees:n(`Leg`),feet:n(`Foot`).map(e=>e.add(oO(0,-.019,-.012))),elbows:s,hands:n(`Hand`).map((e,t)=>e.addScaledVector(e.clone().sub(s[t]).normalize(),.055)),racket:oO(0,1,0),fwd:i,hipFwd:i,toes:[i,i],look:l.clone().add(oO(0,0,3))}}var mO=.72;function hO(e,t){let n=oO(...e.along).multiplyScalar(Math.cos(mO)).addScaledVector(oO(...e.tips),Math.sin(mO)).normalize(),r=oO(...e.tips).multiplyScalar(t);return r.addScaledVector(n,-r.dot(n)).normalize(),new H().makeBasis(r,n,oO().crossVectors(r,n)).setPosition(oO(...e.at).addScaledVector(r,-.055*t))}var gO=(e,t)=>{let n=e.elements,r=[0,4,8].map(e=>oO(n[e],n[e+1],n[e+2]).normalize());return t.setFromRotationMatrix(_O.makeBasis(...r))},_O=new H,vO=new H,yO=()=>new Te,bO=oO(1,1,1),xO=class{constructor(e,t,n){this.J=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,oO(...t)])),this.back=uO.map((e,n)=>t[n]?t[n].clone().invert():new H),this.turned=sO.map((e,n)=>gO(t[n],yO()).invert()),this.back[dO.Ponytail].identity(),this.knot=oO(...n??[0,1.7,-.1])}turn=(e,t)=>gO(e[dO[t]].matrixWorld,yO()).multiply(this.turned[dO[t]]);move=(e,t,n)=>n.clone().applyMatrix4(_O.multiplyMatrices(e[dO[t]].matrixWorld,this.back[dO[t]]));settle(e,t,n=CO){let{J:r}=this,i=(n,r,i,a,o=bO)=>e[dO[n]].matrixWorld.compose(r,i,oO().copy(o).multiplyScalar(t)).multiply(vO.makeTranslation(-a.x,-a.y,-a.z)),a=this.turn(e,`Spine`),o=this.turn(e,`Hips`);for(let s of[`Left`,`Right`]){let c=n[s===`Left`?0:1],l=this.turn(e,`${s}Arm`),u=this.turn(e,`${s}UpLeg`),d=r[`${s}Arm`],f=r[`${s}UpLeg`],p=r[`${s}ForeArm`],m=r[`${s}Hand`],h=p.clone().sub(d).normalize(),g=h.clone().applyQuaternion(a.clone().invert().multiply(l)).y-h.y,_=oO(d.x<0?-1:1,0,0).multiplyScalar(g<0?.05*g:-.006*g).add(oO(0,g<0?.04*g:.026*g,0)).multiplyScalar(t).applyQuaternion(a);i(`${s}Shoulder`,this.move(e,`${s}Arm`,d).add(_),a.clone().slerp(l,.5),d,oO(1-.1*c,1-.2*c,1-.14*c)),i(`${s}Groin`,this.move(e,`${s}UpLeg`,f),o.clone().slerp(u,.5),f);let v=this.move(e,`${s}ForeArm`,p),y=this.move(e,`${s}Hand`,m),b=m.clone().sub(p),x=b.length(),S=y.clone().sub(v),C=S.length();b.divideScalar(x);let w=this.turn(e,`${s}ForeArm`),T=yO().setFromUnitVectors(b.clone().applyQuaternion(w),S.divideScalar(C||1)).multiply(w),E=T.clone().invert().multiply(this.turn(e,`${s}Hand`)),D=E.x*b.x+E.y*b.y+E.z*b.z,O=2*Math.atan2(D,E.w);O>Math.PI&&(O-=2*Math.PI),O<-Math.PI&&(O+=2*Math.PI);let ee=(this.twist??={})[s]??O;for(;O-ee>Math.PI;)O-=2*Math.PI;for(;O-ee<-Math.PI;)O+=2*Math.PI;Math.abs(O)>1.35*Math.PI&&(O-=Math.sign(O)*2*Math.PI),this.twist[s]=O;let k=C/t/x;for(let n=0;n<cO;n++){let r=T.clone().multiply(yO().setFromAxisAngle(b,O*n/3)),i=e[dO[`${s}Fore${n}`]].matrixWorld,a=yO().setFromUnitVectors(b,SO);i.compose(v,r.clone().multiply(a.clone().invert()),oO(k,1,1).multiplyScalar(t)).multiply(vO.makeRotationFromQuaternion(a)).multiply(vO.makeTranslation(-p.x,-p.y,-p.z))}}let s=this.turn(e,`Ponytail`),c=e[dO.Head].matrixWorld.getMaxScaleOnAxis()/t;i(`Ponytail`,this.move(e,`Head`,this.knot),s,this.knot,oO(c,c,c))}},SO=oO(1,0,0),CO=[0,0],wO={skin:0,eye:1,ink:2,cloth:3,hair:4,hard:5,print:6,matte:7,lacquer:8,steel:9,pearl:10,wood:11,cord:12,tape:13},TO=`attribute vec4 tone; varying vec3 vViewPosition, vC, vP; varying vec2 vU, vAt; varying float vK;
#include <common>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
  vC = tone.rgb; vK = tone.a * 255.; vU = uv; vP = position;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vAt = (modelMatrix * vec4(transformed, 1.)).xz;
  #include <project_vertex>
  vViewPosition = -mvPosition.xyz;
  if (vK < 2.5) { vec4 deep = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - (vK > 1.5 ? .003 : .0045), 1.); gl_Position.z = deep.z / deep.w * gl_Position.w; } // cloth lies on skin, never in it
  #include <worldpos_vertex>
  #ifdef USE_SHADOWMAP
  worldPosition.xyz += inverseTransformDirection(transformedNormal, viewMatrix) * (vK > 2.5 ? .014 : .007); // cloth lies in thin layers that must not darken each other
  #endif
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`,EO=`${ew} varying vec3 vC, vP; varying vec2 vU, vAt; varying float vK; uniform sampler2D uPaint, uPrint; uniform float uSide, uChin, uLid, uGaze; uniform vec3 uSkin, uEdge; uniform float uDrama;
#include <common>
#include <bsdfs>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
varying vec3 vViewPosition;
#include <shadowmap_pars_fragment>
float hash(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1)), f.x), f.y), f.z); }
vec3 linear_(vec3 c) { return pow(c, vec3(2.2)); }
float open_ = 1., mask_ = 0.; vec3 key = vec3(0.), full = vec3(0.), way = vec3(0.), half_ = vec3(0.); float soft = .03, rim_ = .08;
struct Drawn { float none; };
void drawn(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 eye, const in vec3 c, const in Drawn m, inout ReflectedLight r) {
  float nl = dot(n, l.direction), on = smoothstep(-soft, soft, nl - rim_) * mix(smoothstep(.3, .7, open_), 1., mask_), much = dot(l.color, vec3(.33));
  key += l.color * on; full += l.color; way += l.direction * much; open_ = 1.;
}
#define RE_Direct drawn
void main() {
  int kind = int(vK + .5);
  vec3 normal = normalize(vNormal), eye = normalize(vViewPosition), c = linear_(vC), flat_ = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  if (dot(flat_, eye) * -1. > 0.) flat_ = -flat_;
  if (dot(normal, eye) < -.25 && kind != 0) normal = -normal;
  if (kind == 3 || kind == 6) rim_ = .13; // cloth nearly along the light is in shade, as its shadow would only flicker there
  if (kind < 3) mask_ = smoothstep(.03, .065, vP.z) * smoothstep(uChin - .004, uChin + .012, vP.y); // nothing throws a shadow on a drawn face
  if (kind == 0) { vec4 q = texture2D(uPaint, vU); if (q.a > .003) c = mix(c, linear_(q.rgb / q.a), q.a); soft = .035; }
  else if (kind == 6) { vec4 q = texture2D(uPrint, vU); if (q.a > .003) c = mix(c, linear_(q.rgb / q.a), q.a); }
  else if (kind == 4) soft = .05;
  if (kind == 3 || kind == 6) { c = mix(vec3(dot(c, vec3(.25, .65, .1))), c, .76) * vec3(.9, .9, .93); c *= .9 + .2 * noise(vP * vec3(26., 9., 26.)); } // painted cloth, not plastic
  if (kind == 0) c *= .965 + .07 * noise(vP * vec3(60., 45., 60.));
  if (kind == 4) { // big shapes, with a few thin lines that follow each lock
    c = mix(vec3(dot(c, vec3(.3, .6, .1))), c, .8);
    if (vU.y > 0.) { float x = vU.x + .035 * sin(vU.y * 7. + vP.y * 22.), w = max(fwidth(vU.x) * .75, .012), l = 0.;
      for (int i = 0; i < 2; i++) l = max(l, smoothstep(w * 1.6, w * .5, abs(x - .33 - .34 * float(i))) * smoothstep(.04, .2, vU.y) * smoothstep(.96 - .16 * float(i), .7 - .16 * float(i), vU.y));
      c = mix(c, c * 1.9 + .035, l * .55); c *= mix(.45, 1., smoothstep(0., .07, min(vU.x, 1. - vU.x))); } }
  bool flesh = kind == 0;
  if (kind == 1) { // an eye: the iris drawn round the middle, darker under the lid, two sparks
    vec2 p = vU * 2. - 1.; float shut = mix(.62, -.5, uLid), lid = p.y; p.x -= uGaze; float r = length(p), w = fwidth(r) + .012; vec3 white = vec3(.9, .9, .9), i = mix(c * 1.35 + .05, c * .75, smoothstep(-.3, .3, p.y));
    i = mix(i, c * .12, smoothstep(.47 - w, .5, r)); i = mix(i, vec3(.012), smoothstep(.17 + w, .17 - w, r));
    c = mix(white, i, smoothstep(.55 + w, .55 - w, r)); c *= mix(1., .72, smoothstep(.16, .3, p.y));
    c = mix(c, vec3(1.), smoothstep(.095 + w, .095 - w, length(p - vec2(-.18 * uSide, .1))));
    if (uLid > .01) { c = mix(c, vec3(.03, .015, .02), smoothstep(shut - .16, shut - .12, lid)); float over = smoothstep(shut - .01, shut + .03, lid); c = mix(c, linear_(uSkin) * .9, over); if (over > .5) { flesh = true; mask_ = 1.; } } // a lid is skin, also in the shade
  }
  if (kind == 11) c *= .8 + .4 * noise(vP * vec3(420., 26., 420.)); // the grain runs along it
  if (kind == 12) { // flat cord crossed over the handle, as on a sword: what lies under it shows in small diamonds
    float turn = atan(vP.x, vP.z) * .6366, up = vP.y * 46., w = fwidth(vP.y) * 46. + .03; vec2 d = abs(fract(vec2(up + turn, up - turn)) - .5);
    float gap = smoothstep(.27 + w, .27 - w, max(d.x, d.y)), edge = smoothstep(.36 + w, .3, max(d.x, d.y));
    vec3 under = dot(c, vec3(.3, .6, .1)) > .3 ? c * .16 : vec3(.62, .56, .45); under *= .84 + .32 * noise(vP * 900.);
    c = mix(c * (1. - .4 * edge), under, gap); }
  if (kind == 13) { float a = fract(vP.y * 45. + atan(vP.x, vP.z) * .15915); c *= mix(.55, 1., smoothstep(0., .1 + fwidth(vP.y) * 45., min(a, 1. - a) * 2.)); } // tape, wound upwards
  Drawn material; ReflectedLight reflectedLight;
  ${ad.lights_fragment_begin.replaceAll(`directLight.color *= (`,`open_ *= (`)}
  vec3 sky = getAmbientLightIrradiance(ambientLightColor);
  #if NUM_HEMI_LIGHTS > 0
    for (int i = 0; i < NUM_HEMI_LIGHTS; i++) sky += getHemisphereLightIrradiance(hemisphereLights[i], normal);
  #endif
  float there = pool(vAt); key *= there; full *= max(there, .02); sky *= mix(.12, 1., there); // away from the lamp only an edge is left of them
  vec3 lit = (full * .92 + sky) * RECIPROCAL_PI, cool = flesh ? vec3(.66, .55, .62) : vec3(.4, .44, .58);
  if (flesh) cool = mix(cool, vec3(.8, .7, .74), mask_); if (kind == 0) cool *= mix(1., .7, smoothstep(.12, .5, -inverseTransformDirection(normal, viewMatrix).y)); // deeper under the chin, which is what draws the jaw
  cool *= mix(1., flesh ? .68 : .6, uDrama);
  float on = dot(key, vec3(1.)) / max(dot(full, vec3(1.)), 1e-4); if (kind == 1 && !flesh) on = 1.; if (kind == 2) on = mix(on, 1., .4);
  vec3 shade = mix(lit * cool, sky * RECIPROCAL_PI, .35 - .1 * uDrama), o = c * mix(shade, lit, on), sun = normalize(way + vec3(0., .001, 0.));
  if (kind == 0) o += c * lit * vec3(.2, .02, 0.) * smoothstep(0., .5, on) * smoothstep(1., .5, on); // blood shows where light turns to shade
  if (kind == 4) { // one soft line of shine across the hair
    vec3 up = normalize(sun + eye * 1.2); float s = dot(normal, up) + .035 * sin(vP.x * 260. + vP.z * 190.) + .05 * noise(vP * vec3(120., 14., 120.)); o += (c * .7 + .01) * lit * smoothstep(.93, .955, s) * smoothstep(1.03, .985, s) * mix(.1, .6, on);
    o *= .92 + .16 * noise(vP * vec3(150., 18., 150.)); }
  if (kind == 5) o += (c + .06) * lit * .5 * smoothstep(.93, .95, dot(normal, normalize(sun + eye))) * on;
  if (kind > 6 && kind < 12) { // how the racket shines
    vec3 back = inverseTransformDirection(reflect(-eye, normal), viewMatrix); float ndh = dot(normal, normalize(sun + eye)), turned = 1. - max(dot(normal, eye), 0.);
    if (kind == 7 || kind == 11) o += (c * .5 + .02) * lit * smoothstep(.78, .98, ndh) * mix(.2, .5, on);
    else if (kind == 8) o += lit * ((c * .3 + .85) * smoothstep(.945, .965, ndh) * mix(.35, 1., on) + (c * .7 + .16) * smoothstep(.22, .34, back.y) * smoothstep(.78, .64, back.y) + (c * .4 + .16) * turned * turned);
    else if (kind == 9) { float sky_ = smoothstep(-.12, .1, back.y) * mix(1., .62, smoothstep(.45, .6, back.y)) + smoothstep(.82, .9, back.y) * .5; o = c * lit * mix(.22, 1.3, sky_) * mix(.7, 1., on) + lit * smoothstep(.95, .97, ndh) * .7 * on; }
    else { vec3 hue = .5 + .5 * cos(6.2832 * (turned * .9 + back.y * .3 + vec3(0., .33, .67))); o = mix(o, o * (.55 + hue), .6) + lit * (hue * .1 + .3 * smoothstep(.94, .97, ndh)); }
  }
  if (kind != 1 && kind != 2) { // light from behind: a thin line along the edges that face it
    float edge = 1. - max(dot(normal, eye), 0.); vec3 behind = normalize(vec3(-sign(sun.x + .001) * .8, .45, -.4));
    o += (c * 1.2 + .03) * lit * mix(vec3(.62, .8, .9) * .55, uEdge * 1.5, uDrama) * smoothstep(.74 - .1 * uDrama, .79 - .09 * uDrama, edge) * smoothstep(.25, .45, dot(normal, behind)); }
  gl_FragColor = vec4(o, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,ek,tk=()=>ek??=Object.assign(new mo(new Uint8Array(4),1,1),{needsUpdate:!0,userData:{shared:!0}});function nk({paint:e=null,print:t=null,side:n=1,chin:r=1.5,skin:i=0xe8c0a0}={}){let a=new xc({name:`person`,lights:!0,fog:!0,side:2,shadowSide:1,uniforms:vc.merge([q.lights,q.fog]),vertexShader:TO,fragmentShader:EO});return Object.assign(a.uniforms,{uPaint:{value:e??tk()},uPrint:{value:t??tk()},uSide:{value:n},uChin:{value:r},uPool:TC.uPool,uDrama:TC.uDrama,uEdge:TC.uEdge,uLid:{value:0},uGaze:{value:0},uSkin:{value:new G().setHex(i,j)}}),a}function rk(e){let t=new ec(e);return Object.assign(t,{colorSpace:``,premultiplyAlpha:!0,flipY:!1,anisotropy:4}),t}var ik=new xc({name:`ink`,side:1,fog:!0,uniforms:vc.merge([q.fog,{uWide:{value:.004}}]),vertexShader:`attribute vec4 tone; uniform float uWide; varying vec3 vC;
#include <common>
#include <fog_pars_vertex>
#include <skinning_pars_vertex>
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  float kind = tone.a * 255.; vC = pow(tone.rgb, vec3(2.2)) * vec3(.16, .11, .13) + vec3(.004, .003, .006);
  vec4 at = modelViewMatrix * vec4(transformed, 1.);
  transformed += normalize(objectNormal) * clamp(-at.z * uWide / projectionMatrix[1][1], .0004, .0105);
  #include <project_vertex>
  vec4 deep = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - (kind < .5 ? .032 : .004), 1.); gl_Position.z = deep.z / deep.w * gl_Position.w; // only round things, never through them
  if (kind > .5 && kind < 2.5) gl_Position = vec4(2., 2., 2., 1.); // eyes and lashes are ink already
  #include <fog_vertex>
}`,fragmentShader:`varying vec3 vC;
#include <common>
#include <fog_pars_fragment>
void main() { gl_FragColor = vec4(vC, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`});ik.userData.shared=!0;var ak=e=>[e>>16&255,e>>8&255,e&255],ok=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],sk=(e,t)=>e.map((e,n)=>e-t[n]),ck=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},lk=class{p=[];n=[];tone=[];f=[];point(e,t,n,r=wO.hard){return this.p.push(...e),this.n.push(...t),this.tone.push(...ak(n),r),this.p.length/3-1}tube(e,t,n,{sides:r=8,close:i=!1,flat:a=1,up:o=[0,0,1],kind:s}={}){let c=e.length,l=e.map((l,u)=>{let d=e[i?(u+c-1)%c:Math.max(0,u-1)],f=ck(sk(e[i?(u+1)%c:Math.min(c-1,u+1)],d)),p=ck(ok(f,o)),m=ok(p,f),h=typeof t==`function`?t(u/(c-1)):t;return Array.from({length:r},(e,t)=>{let i=t/r*Math.PI*2,o=[0,1,2].map(e=>p[e]*Math.cos(i)+m[e]*Math.sin(i)*a);return this.point(l.map((e,t)=>e+o[t]*h),ck([0,1,2].map(e=>p[e]*Math.cos(i)*a+m[e]*Math.sin(i))),typeof n==`function`?n(u/(c-1),u,i):n,s)})});for(let e=0;e<(i?c:c-1);e++)for(let t=0;t<r;t++){let n=l[e],i=l[(e+1)%c],a=(t+1)%r;this.f.push(n[t],i[t],n[a],n[a],i[t],i[a])}return this}turned(e,t=10){let n,r,i=[];for(let a=0;a<e.length-1;a++){let[o,s,c,l]=e[a],[u,d]=e[a+1],f=ck([d-s,o-u,0]);n=c??n,c!==void 0&&(r=l);for(let[e,i]of[[o,s],[u,d]])for(let a=0;a<t;a++){let o=a/t*Math.PI*2;this.point([Math.sin(o)*e,i,Math.cos(o)*e],[Math.sin(o)*f[0],f[1],Math.cos(o)*f[0]],n,r)}i.push(this.p.length/3-t*2)}for(let e of i)for(let n=0;n<t;n++){let r=(n+1)%t;this.f.push(e+n,e+r,e+t+n,e+r,e+t+r,e+t+n)}let a=this.point([0,e[0][1],0],[0,-1,0],e[0][2],e[0][3]);for(let e=0;e<t;e++)this.f.push(a,i[0]+(e+1)%t,i[0]+e);return this}disc(e,t,n,r){let i=this.point(t,n,r),a=e.map(e=>this.point(e,ck([0,1,2].map(r=>n[r]*2+(e[r]-t[r])*18)),r));return a.forEach((e,t)=>this.f.push(i,e,a[(t+1)%a.length])),this}move(e){for(let t=0;t<this.p.length;t+=3){let n=e(this.p.slice(t,t+3));for(let e=0;e<3;e++)this.p[t+e]=n[e]}return this}},uk=.55,dk=.09996,fk=.12733;function pk(e,t){let n=e.racketHead===`square`?.76:1,r=Math.sin(t),i=Math.cos(t),a=e.racketHead===`drop`?(1-.17*i)/1.0143:1;return[Math.sign(r)*Math.abs(r)**n*dk*a,-Math.sign(i)*Math.abs(i)**(i>0?1:n)*fk]}var mk=(e,t)=>[16,8,0].reduce((n,r)=>n|Math.round((e>>r&255)*t)<<r,0),hk=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0),gk=(e,t,n)=>Math.max(0,Math.min(1,(n-e)/(t-e))),_k={two:e=>Math.cos(e)<.45?0:1,plain:()=>0,bands:e=>Math.abs(Math.cos(e*3))>.35?0:1,half:e=>Math.sin(e)>0?0:1,temper:(e,t)=>gk(-.3,.3,Math.cos(t)-.72-.3*Math.sin(e*11)*Math.cos(e*5)),fade:e=>gk(.75,-.85,Math.cos(e)),tip:e=>+(Math.cos(e)<-.82),rings:e=>+(Math.abs(Math.sin(e*2))<.09),flecks:(e,t,n)=>+(Math.sin(n*12.9898+Math.round(t)*78.233)*43758.5453%1>.62)},vk={gold:0xd9b25c,silver:0xd5dbe2,copper:0xc07a52,black:2830136};function yk(e){let[t,n]=e.racket??[e.shirt,e.trim??0xf4f1ea],r=e.grip??3422534,i=vk[e.racketMetal]??vk.gold,a=wO.steel,o=wO[e.racketFinish]??wO.lacquer,s=hk(mk(t,.3),1316381,.45),c=e.racketWrap===`cord`?wO.cord:e.racketWrap===`leather`?wO.matte:wO.tape,l=new lk().turned([[.0125,-.088,i,a],[.0188,-.0855],[.0198,-.081],[.0188,-.0765,s,o],[.0182,-.0725,r,c],[.0166,-.058],[.0164,.03],[.0174,.116,i,a],[.0178,.1185],[.0174,.1235,s,o],[.0128,.14],[.0084,.159,i,a],[.0078,.1665,s,o],[.0041,.178],[.0037,.3,e.racketStyle===`plain`?s:n,o],[.0037,.306,s,o],[.0037,.396,i,a],[.0056,.4],[.006,.4075,t,o],[.0084,.429],[.0074,.433]],10),u=_k[e.racketStyle]??_k.two;return l.tube(Array.from({length:48},(t,n)=>{let[r,i]=pk(e,n/48*Math.PI*2);return[r,uk+i,0]}),.0059,(e,r,i)=>hk(t,n,u(r/48*Math.PI*2,i,r)),{close:!0,sides:7,flat:.95,kind:o}),l}function bk(e,t=32){let n=[0,uk,0],r=[.5,.5],i=[];for(let a=0;a<t;a++){let[o,s]=pk(e,a/t*Math.PI*2);n.push(o,uk+s,0),r.push(.5+o/dk/2,.5+s/fk/2),i.push(0,a+1,(a+1)%t+1)}return{p:n,u:r,f:i}}function xk(e,t){let n=new lk,[r,i,a]=t.eye;if(e.eyewear&&e.eyewear!==`none`){let o=e.eyewear===`shades`,s=o?1514017:2303535,c=o?.0265:.0243,l=o?.0192:.0212,u=r*1.08,d=i-(o?.0015:.003),f=a+.0265,p=e=>Array.from({length:26},(t,n)=>{let r=n/26*Math.PI*2,i=o?.72:.94,a=Math.sign(Math.cos(r))*Math.abs(Math.cos(r))**i*c,s=Math.sign(Math.sin(r))*Math.abs(Math.sin(r))**i*l*(o&&Math.sin(r)<0?1.12:1);return[e*(u+a),d+s,f-.012*((a+c)/(2*c))**1.6]});for(let e of[1,-1]){let r=p(e);n.tube(r,o?.0016:.00145,s,{close:!0,sides:5}),o&&n.disc(e>0?r:[...r].reverse(),[e*u,d,f-5e-4],[e*.16,.05,.98],1778736);let a=t.ear[0]-.013;n.tube([[e*(u+c),d+.006,f-.012],[e*(u+c+.002),d+.0065,f-.02],[e*(a-.002),d+.0065,f-.05],[e*a,i+.004,t.ear[2]+.004],[e*(a-.001),i-.01,t.ear[2]-.012]],.0015,s,{sides:5})}n.tube([[-u+c-8e-4,d+.003,f],[0,d+.0062,f+.004],[u-c+8e-4,d+.003,f]],.0015,s,{sides:5})}if(e.ears&&e.ears!==`none`){let r=0xe2b04a,[i,a,o]=t.lobe;for(let t of[1,-1]){let s=(e,a)=>n.tube(Array.from({length:6},(n,r)=>[t*(i+.0012),e+Math.cos(r/5*Math.PI)*a,o]),e=>Math.sin(e*Math.PI)*a+1e-5,r,{sides:8});e.ears===`studs`?s(a+.002,.0034):e.ears===`hoops`?n.tube(Array.from({length:18},(e,n)=>{let r=n/18*Math.PI*2;return[t*(i+.0015),a-.0085+Math.cos(r)*.0115,o+Math.sin(r)*.0115]}),.0013,r,{close:!0,sides:6,up:[1,0,0]}):(s(a+.002,.0024),n.tube([[t*(i+.0012),a,o],[t*(i+.0012),a-.011,o]],7e-4,r,{sides:5}),s(a-.0155,.0042))}}return n}var Sk=.34,Ck=.085,wk=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0),Tk=e=>((e>>16)*.3+(e>>8&255)*.59+(e&255)*.11)/255,Ek=(e,t,n,r)=>Math.round((e>>16)*t)<<16|Math.round((e>>8&255)*n)<<8|Math.round((e&255)*r),eA=(e,t=1)=>`rgba(${e>>16},${e>>8&255},${e&255},${t})`;function tA(e){let t=Tk(e),n=1-Math.min(1,Math.max(0,(t-.25)/.5));return{line:Ek(e,.24,.13,.12),fold:Ek(e,.5,.36,.33),lip:wk(Ek(e,.86,.6,.6),n>.5?0x9a4e4a:0xc4645a,.45),warm:wk(e,n>.5?0xa0402a:0xdc6450,.5),pale:wk(e,0xfff3e4,.5)}}function nA(e){let t=wk(e.hair,1707020,Tk(e.hair)>.55?.55:.62);return Tk(t)>Tk(e.skin)-.12?wk(t,2364175,.62):t}var rA=(e,t,n)=>e+(t-e)*n,iA=(e,t)=>{let n=Math.max(0,Math.min(1,t))*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return[rA(e[r][0],e[r+1][0],n-r),rA(e[r][1],e[r+1][1],n-r)]};function aA(e,t,n=!0){n?e.moveTo(...t[0]):e.lineTo(...t[0]);for(let n=1;n<t.length-1;n++)e.quadraticCurveTo(...t[n],(t[n][0]+t[n+1][0])/2,(t[n][1]+t[n+1][1])/2);e.lineTo(...t.at(-1))}function oA(e,t,n,r,i=1,a=28){let o=[],s=[];for(let e=0;e<=a;e++){let r=e/a,i=sA(t,r),c=sA(t,Math.min(1,r+.02)),l=sA(t,Math.max(0,r-.02)),u=Math.hypot(c[0]-l[0],c[1]-l[1])||1,d=n(r)/2,f=-(c[1]-l[1])/u*d,p=(c[0]-l[0])/u*d;o.push([i[0]+f,i[1]+p]),s.unshift([i[0]-f,i[1]-p])}e.beginPath();for(let[t,n]of[...o,...s].entries())t?e.lineTo(...n):e.moveTo(...n);e.closePath(),e.fillStyle=eA(r,i),e.fill()}function sA(e,t){let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=e[r-1]??[2*e[0][0]-e[1][0],2*e[0][1]-e[1][1]],o=e[r],s=e[r+1],c=e[r+2]??[2*s[0]-o[0],2*s[1]-o[1]];return[0,1].map(e=>.5*(2*o[e]+(s[e]-a[e])*i+(2*a[e]-5*o[e]+4*s[e]-c[e])*i*i+(3*o[e]-a[e]-3*s[e]+c[e])*i**3))}var cA=(e,t)=>{for(let n of[1,-1])e.save(),e.scale(n,1),t(n),e.restore()},lA=e=>Math.sin(Math.PI*Math.min(1,Math.max(0,e)))**.7;function uA(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.scale(r,i);let s=e.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,eA(a,o)),s.addColorStop(.45,eA(a,o*.62)),s.addColorStop(1,eA(a,0)),e.fillStyle=s,e.fillRect(-1,-1,2,2),e.restore()}var dA={heavy:[.0148,.0168,.0192,.0156,.0052],sharp:[.0144,.0172,.0212,.0164,.0038],flat:[.0156,.0166,.0174,.0152,.0042],soft:[.0164,.0184,.0198,.0156,.0036],thin:[.0152,.0182,.0208,.0152,.0026],split:[.0144,.0172,.0212,.0164,.0041]};function fA(e,t,n,r){let[i,a,o,s,c]=dA[t.brows]??dA.sharp,l=(n.hi[0][0]+n.hi.at(-1)[0])/2,u=c*(t.woman?1:1.25),d=t.woman?.0014:2e-4,[f,p]={angry:[-.0045,.0012],sad:[.004,-.002],surprised:[.008,.0055],happy:[.0015,.001]}[r]??{cheerful:[.002,.0018],determined:[-.0024,6e-4],cool:[-.0014,-.0012],shy:[.0034,-.0014],dreamy:[.0026,.0012],curious:[.0046,.0036]}[t.air]??[0,0],m=[[l-.0172+(t.woman?.0012:0),i+f],[l-.0055,a+f*.5],[l+.0085,o+p],[l+.0205,s+p]].map(([e,t])=>[e,t+d]),h=nA(t),g=e=>u*(e<.03?.82+e*6:e<.45?rA(1,1.08,e/.45):rA(1.08,.05,((e-.45)/.55)**1.3));cA(e,n=>{t.brows===`split`&&n>0?(e.beginPath(),e.rect(-.1,-.1,l+.0068+.1,.2),e.save(),e.clip(),oA(e,m,g,h),e.restore(),e.save(),e.beginPath(),e.moveTo(l+.0096,-.1),e.lineTo(l+.0112,.1),e.lineTo(l+.1,.1),e.lineTo(l+.1,-.1),e.clip(),oA(e,m,g,h),e.restore()):oA(e,m,g,h)})}function pA(e,t,n,r){let i=t.beard??`none`;if(i===`none`)return;let a=wk(nA(t),t.hair,.35),o=n.seam[10][1],s=n.lipTop[10][1],c=n.lipLow[10][1],l=n.seam.at(-1)[0],u=r-.009,d=n.tip[1]-.0115,f=(t,n=1,r=a)=>{e.beginPath(),t(),e.closePath(),e.fillStyle=eA(r,n),e.fill()},p=(t,n)=>{e.moveTo(.12,.012),e.lineTo(.109,-.008),e.quadraticCurveTo(.104,t+.012,.084,t+.001),e.quadraticCurveTo(.055,t-.004,n,o+.004)},m=(t=1,n=.004,r=a)=>cA(e,()=>f(()=>{e.moveTo(0,d+5e-4),e.bezierCurveTo(.007,d+.002,.014,d-.004,l+.0035,o-n),e.quadraticCurveTo(l-.003,o+.0025,.009,s+.0015),e.quadraticCurveTo(.003,s+.002,0,s+.001)},t,r)),h=(t=1,n=a,i=.0165)=>cA(e,()=>f(()=>{e.moveTo(0,c-.0045),e.lineTo(.0045,c-.0045),e.quadraticCurveTo(.0075,c-.009,i-.003,c-.0085),e.quadraticCurveTo(i+.0035,c-.02,i-.002,r+.002),e.quadraticCurveTo(.009,u+.008,0,u+.008)},t,n));if(i===`stubble`){let n=e,r=document.createElement(`canvas`);r.width=r.height=56,(e=r.getContext(`2d`)).setTransform(56/Sk,0,0,-56/Sk,28,Ck/Sk*56),cA(e,()=>f(()=>{p(-.05,l+.014),e.quadraticCurveTo(l+.004,d,0,d-.003),e.lineTo(0,u),e.lineTo(.075,u+.014),e.lineTo(.12,-.058)},1,wk(t.skin,Ek(t.hair,.4,.42,.5),.8))),n.save(),n.globalAlpha=.3,n.imageSmoothingQuality=`high`,n.transform(1,0,0,-1,0,0),n.drawImage(r,-.17,-.085,Sk,Sk),n.restore()}else{if(i===`moustache`)return m(1,.0055);i===`goatee`?(m(1,.007),h(),cA(e,()=>oA(e,[[l+.0015,o-.002],[l+.0035,o-.016],[.0135,c-.012]],()=>.0055,a))):i===`chops`?cA(e,()=>f(()=>{e.moveTo(.12,.014),e.lineTo(.107,.01),e.quadraticCurveTo(.103,-.028,.072,o+.012),e.quadraticCurveTo(.05,o+.002,.052,o-.02),e.quadraticCurveTo(.09,r+.012,.118,-.056)})):(cA(e,()=>f(()=>{p(-.046,l+.0145),e.quadraticCurveTo(l+.006,d+.001,0,d+5e-4),e.lineTo(0,s+.0012),e.quadraticCurveTo(.01,s+.002,l-5e-4,o+.0015),e.quadraticCurveTo(l+.002,o-.008,.008,c-.0032),e.lineTo(0,c-.0036),e.lineTo(0,u),e.quadraticCurveTo(.045,u+.003,.082,u+.014),e.quadraticCurveTo(.112,-.07,.12,-.05)})),cA(e,()=>{for(let t=0;t<9;t++){let n=.012+t*.0105;oA(e,[[n,rA(c-.013,-.052,(t/9)**.8)],[n+.001,rA(r+.004,-.068,t/9)]],e=>.0011*lA(e),Ek(a,.6,.6,.62),.8,6)}}))}}function mA(e,t,n,r,i){let a={happy:[`laugh`,`grin`,`cheeky`,`snarl`].includes(t.mouth)?t.mouth:`grin`,surprised:`oh`,angry:t.mouth===`snarl`?`snarl`:`firm`,sad:`firm`}[r]??t.mouth??`firm`,{seam:o}=n,s=o.at(-1)[0],c=o[10][1],l=[`full`,`bow`].includes(t.mouth)?1:.85,u=e=>o.map((t,n)=>1-Math.abs(n/10-1)**e),d=u(1.5).map((e,t)=>[o[t][0]*.97,o[t][1]+(n.lipTop[10][1]-c)*l*(e+(Math.abs(t-10)===3?.12:0))]),f=u(2.4).map((e,t)=>[o[t][0]*.97,o[t][1]-(c-n.lipLow[10][1])*l*.88*e]),p=Ek(i.lip,.26,.16,.18),m=wk(t.skin,i.lip,[`full`,`bow`].includes(t.mouth)?.8:t.woman?.55:.3),h=(t=0,n=0)=>{e.beginPath(),aA(e,d.map(([e,n],r)=>[e,n+t*lA(r/20)*.6])),aA(e,[...f].reverse().map(([e,t],r)=>[e,t-n*lA(r/20)]),!1),e.closePath(),e.fillStyle=eA(m),e.fill();let r=f[10][1]-n-.0034;oA(e,[[-.0058,r+4e-4],[0,r-4e-4],[.0058,r+4e-4]],e=>95e-5*lA(e),p,.75,8)},g=(t=0,n=1,r=.0017,i=e=>e)=>oA(e,Array.from({length:15},(e,r)=>i(iA(o,rA(t,n,r/14)),rA(t,n,r/14))),e=>r*(.45+.75*Math.abs(Math.cos(e*Math.PI*1.5-Math.PI*.75))**.7)*Math.min(1,Math.min(e,1-e)*9+.2),p),_=(t=.8)=>cA(e,()=>oA(e,[[s-.0034,c+6e-4],[s-.0012,c+2e-4],[s-2e-4,c-.0016]],e=>.0011*lA(e),p,t*.7,8)),v=(t,n,r,i)=>{let a=e=>iA(o,.5+(e-.5)*n),l=()=>{e.beginPath();let n=Array.from({length:15},(e,t)=>a(t/14)),r=n.map(([e,n],r)=>[e,n-t*lA(r/14)**.85]).reverse();aA(e,n.map(([e,n],r)=>[e,n+t*.12*lA(r/14)])),aA(e,r,!1),e.closePath()};if(l(),e.fillStyle=eA(r>=1?0xf4efe9:4986400),e.fill(),e.save(),e.clip(),r<1){i&&uA(e,0,c-t*1.05,s*.7,t*.62,0xd4666a,1),e.fillStyle=eA(0xf6f1ec),e.beginPath();let n=Array.from({length:11},(e,t)=>a(t/10));aA(e,n.map(([e,t])=>[e,t+.004])),aA(e,n.map(([e,n],i)=>[e*.94,n-t*r*lA(i/10)]).reverse(),!1),e.fill()}else oA(e,Array.from({length:9},(e,n)=>{let r=a(n/8);return[r[0],r[1]-t*.56*lA(n/8)]}),()=>55e-5,0xa58f8c,.9);e.restore(),l(),e.lineWidth=.0011,e.strokeStyle=eA(p),e.stroke()};a===`grin`?(h(.0016,.0022),v(.0052,.86,1),_()):a===`laugh`?(h(.0022,.0062),v(.0112,.84,.36,!0),_()):a===`snarl`?(h(.0016,.002),v(.0046,.84,.4),e.beginPath(),e.moveTo(s*.4,c+2e-4),e.lineTo(s*.66,c+2e-4),e.lineTo(s*.53,c-.0052),e.closePath(),e.fillStyle=eA(0xfaf6f1),e.fill(),e.lineWidth=4e-4,e.strokeStyle=eA(p,.7),e.stroke(),_()):a===`oh`?(h(.0018,.004),v(.0092,.56,.16)):a===`cat`?(h(),g(.02,.98,.0015,([e,t])=>{let n=Math.abs(e/s);return[e,t+.0014-.0034*Math.sin(Math.PI*Math.min(1,n*1.15))+.0028*Math.max(0,n-.8)*5]}),_(1)):a===`cheeky`?(h(),g(),e.beginPath(),e.moveTo(s*.18,c),e.bezierCurveTo(s*.18,c-.0088,s*.72,c-.0088,s*.72,c+4e-4),e.closePath(),e.fillStyle=eA(0xd9696c),e.fill(),e.lineWidth=9e-4,e.strokeStyle=eA(p),e.stroke(),_()):(h(),g(),a===`smile`&&_(.9),a===`smirk`&&(e.save(),oA(e,[[s-.0026,c+.0022],[s-2e-4,c+.001],[s-4e-4,c-.0018]],e=>.0013*lA(e),p,.8,8),e.restore())),r===`angry`&&a===`firm`&&_(.5)}function hA(e,t,n,r){let i=(n.hi[0][0]+n.hi.at(-1)[0])/2,a=n.tip[1];if(t.mark===`freckles`){let t=5,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<46;t++){let t=n()*2-1,i=t*.042,o=a+.012+(n()-.5)*.024-Math.abs(t)*.004;e.beginPath(),e.ellipse(i,o,6e-4+n()*6e-4,6e-4+n()*4e-4,0,0,7),e.fillStyle=eA(r.fold,.5+n()*.25),e.fill()}}if(t.mark===`mole`&&(e.beginPath(),e.ellipse(i+.001,n.seam[10][1]+.0165,.00125,.0012,0,0,7),e.fillStyle=eA(r.line),e.fill()),t.mark===`paint`&&cA(e,()=>{for(let[n,r,i]of[[-.0225,.022,.058],[-.0325,.026,.054]])oA(e,[[r,n],[(r+i)/2,n+.0012],[i,n+.005]],e=>.0052*(.6+.4*lA(e)),t.band??0xd23b34)}),t.mark===`scar`){let t=[[i+.0075,.034],[i+.0125,.012],[i+.012,-.012],[i+.0075,-.036]];e.save(),e.beginPath(),e.rect(0,.0095,.1,.1),e.rect(0,-.1,.1,.0925),e.clip(),oA(e,t,e=>.0044*lA(e),wk(r.pale,r.warm,.35)),oA(e,t.map(([e,t])=>[e+.0013,t]),e=>8e-4*lA(e),r.fold,.85),e.restore()}t.mark===`plaster`&&(e.save(),e.translate(.001,a+.0135),e.rotate(.1),e.beginPath(),e.roundRect(-.0195,-.0052,.039,.0104,.0046),e.fillStyle=eA(0xecca9c),e.fill(),e.fillStyle=eA(0xd9ae7a),e.fillRect(-.0062,-.0046,.0124,.0092),e.beginPath(),e.roundRect(-.0195,-.0052,.039,.0104,.0046),e.lineWidth=8e-4,e.strokeStyle=eA(5913128,.9),e.stroke(),e.restore()),t.mark===`lines`&&cA(e,()=>{let t=n.seam.at(-1)[0],a=n.seam[10][1],o=n.wing,s=(t,n,i)=>oA(e,t,e=>n*lA(e),r.fold,i);s([[o[0]+.003,o[1]-.001],[o[0]+.0095,o[1]-.012],[t+.0085,a-.002]],.0014,.85),s([[i-.011,-.0105],[i,-.0145],[i+.013,-.012]],.0012,.8);let c=n.hi.at(-1);for(let e of[-1,0,1])s([[c[0]+.005,c[1]+e*.002],[c[0]+.014,c[1]+e*.0058-.001]],9e-4,.7);for(let e of[.038,.047])s([[-.001,e],[.018,e+.0012],[.034,e-.002]],.001,.55)})}function gA(e,t){let n=[`mohawk`,`fade`,`buzz`].includes(t.hairStyle),r=t.woman?-.004:n?-.01:-.02,i=Math.round(Tk(t.hair)*255)*65793,a=wk(wk(t.hair,i,.24),788496,.14);e.save(),e.globalAlpha=n?.6:1,e.beginPath(),aA(e,[[.096,.09],[.102,.05],[.106,.024],[.111,r+.012],[.1165,r],[.122,r+.01],[.125,.012],[.133,.024],[.148,.026],[.162,.012],[.175,0]]),e.lineTo(.175,.09),e.closePath(),e.fillStyle=eA(a),e.fill();for(let[t,n,i]of[[.104,.03,.016],[.1085,.016,.018],[.113,.004,.018],[.118,0,.014]])oA(e,[[t-.001,n+.02],[t,n],[t+.0022,Math.max(r-.004,n-i)]],e=>.0042*(1-e)+2e-4,a,1,10);e.restore()}function _A(e,t,n,r){let i=t.mark===`lines`?1:{square:.7,sharp:.7,long:.6}[t.jaw]??0;if(!i)return;let a=wk(r.line,1182220,.35),o=(n.hi[0][0]+n.hi.at(-1)[0])/2;oA(e,[[o+.047,-.027],[o+.038,-.037],[o+.0315,-.049]],e=>.001*i*(1-e)**.6,a,t.woman?.35:.6,14)}function vA(e,t,n,r){let[,i]=n.tip,a=n.wing[0]*(t.nose===`broad`?.74:t.woman?.54:.6),o=n.nostril[0][1]-8e-4,s=wk(r.line,r.warm,.2);uA(e,0,i+.002,.0115,.01,r.warm,.3),oA(e,[[-a*.5,o-2e-4],[-a*.2,o-.0016],[0,o-.0022],[a*.2,o-.0016],[a*.5,o-2e-4]],e=>.00105*lA(e),s,.85,20),cA(e,()=>oA(e,[[a*.38,o+8e-4],[a*.62,o+.0014],[a*.8,o+8e-4]],e=>.0013*lA(e),s,.8,10)),(t.nose===`broad`||t.nose===`hooked`||t.mark===`lines`)&&cA(e,()=>oA(e,[[a*.86,o+.001],[a*1.03,i],[a*.92,i+.0055]],e=>.001*lA(e),s,.7,12)),uA(e,.0012,i+.0055,.0028,.0034,r.pale,.55)}function yA(e,t){uA(e,.1405,-.011,.0085,.015,t.line,.55),oA(e,[[.1315,-.002],[.136,.0105],[.146,.0135],[.1535,.004],[.1535,-.013],[.147,-.027]],e=>.0013*lA(.08+e*.9),t.line,.8),oA(e,[[.143,.003],[.1475,-.004],[.1455,-.017]],e=>.001*lA(e),t.line,.6,12),oA(e,[[.1285,.004],[.13,-.012],[.1285,-.034]],e=>.0011*lA(e),t.line,.7,12)}function bA(e,t,n,r,i=`neutral`){let a=tA(t.skin),o=(n.hi[0][0]+n.hi.at(-1)[0])/2,s=n.tip[1],c=t.mark===`blush`?.75:{happy:.42,sad:.3}[i]??{shy:.6,cheerful:.42}[t.air]??(t.woman?.34:.24);e.lineCap=e.lineJoin=`round`,cA(e,()=>{if(uA(e,o+.012,s+.003,.028,.017,a.warm,c),uA(e,.122,-.012,.02,.03,a.warm,.3),uA(e,o,-.001,.02,.0135,Ek(t.skin,.62,.46,.46),(t.mark===`lines`?.3:.12)+(t.gaze===`sleepy`?.08:0)),t.mark===`blush`)for(let t of[-.006,0,.006])oA(e,[[o+.0125+t,s+.0075],[o+.0105+t,s+5e-4]],e=>.0011*lA(e),wk(a.warm,0xb83048,.4),.8,8)}),uA(e,0,s,.012,.01,a.warm,c*.75),pA(e,t,n,r),cA(e,()=>{oA(e,n.fold.slice(2,-1),e=>9e-4*lA(e),a.line,t.gaze===`sleepy`?1:.7),(i===`angry`||t.mark===`lines`)&&oA(e,[[n.lo[0][0]+5e-4,n.lo[0][1]-.003],[n.lo[0][0]+.0055,n.lo[0][1]-.0085]],e=>8e-4*lA(e),a.line,.6,8),t.gaze===`sleepy`&&t.mark===`lines`&&oA(e,n.lo.slice(2,10).map(([e,t])=>[e,t-.0042]),e=>9e-4*lA(e),a.fold,.8),oA(e,n.lo.slice(3).map(([e,t])=>[e,t-3e-4]),e=>.0011*lA(.05+e*.85),a.line,.8),uA(e,n.hi[0][0]-.0012,-.0024,.0014,.0014,0xd98a80,.3)}),cA(e,()=>{yA(e,a),gA(e,t)}),cA(e,()=>_A(e,t,n,a)),vA(e,t,n,a),mA(e,t,n,i,a),hA(e,t,n,a),fA(e,t,n,i)}var xA={none:2,ankle:.892,crew:.74,striped:.71,calf:.6,knee:.52},SA=(e,t)=>![`long`,`jacket`].includes(e.top)&&(e.wrist===`sleeves`||e.wrist===`sleeve`&&t===(e.hand===`left`?`Left`:`Right`)),CA=e=>Tk(e)<.2?wk(e,0xffffff,.2):wk(e,1317434,Tk(e)>.75?.22:.36);function wA(e,t,n){let r=(t,r,i,a)=>{e.fillStyle=eA(a),e.fillRect(r*n,(t-.027)*n,(i-r)*n,.054*n)},i=xA[t.socks]??xA.crew,a=Math.abs(Tk(t.sock)-Tk(t.stripe))>.12?t.stripe:CA(t.sock);if(i<1){if(r(.79,i,1,t.sock),r(.79,i,i+.0035,Ek(t.sock,.45,.45,.5)),(t.socks===`crew`||t.socks===`striped`||t.socks===`knee`)&&r(.79,i+.034,i+.0365,CA(t.sock)),t.socks===`striped`)for(let e of[.052,.086])r(.79,i+e,i+e+.019,a);if(t.socks===`knee`)for(let e of[.05,.074])r(.79,i+e,i+e+.012,a);t.socks===`calf`&&(r(.79,i+.05,i+.1,a),r(.79,i+.108,i+.116,a))}for(let[e,n]of[[`Left`,.87],[`Right`,.95]])SA(t,e)&&(r(n,.29,.965,t.cuff),r(n,.29,.2935,Ek(t.cuff,.4,.4,.46)),r(n,.318,.321,CA(t.cuff)),r(n,.955,.965,CA(t.cuff)))}function TA(e,t,n,{mood:r=`neutral`,size:i=1024}={}){let a=document.createElement(`canvas`);a.width=a.height=i;let o=a.getContext(`2d`),s=i/Sk;return wA(o,e,i),o.save(),o.beginPath(),o.rect(4,4,i-8,i*.69),o.clip(),o.setTransform(s,0,0,-s,i/2,Ck*s),bA(o,e,t,n,r),o.restore(),a}var EA=new Map;async function ej(e){return EA.has(e)||EA.set(e,await yE(e)),EA.get(e)}var tj=e=>e.woman?`f`:`m`;function nj(e){let{files:t,hides:n}=aO(e);return{files:t,hides:n,body:`body-${tj(e)}`}}var rj=e=>e.kind===`hair`?`hair`:/^top/.test(e.name)?`top`:/^bottom/.test(e.name)?`bottom`:/shoes/.test(e.name)?`shoes`:null,ij=e=>[`top`,`bottom`,`shoes`,`hair`].filter(t=>!e.some(e=>e.file&&rj(e)===t));async function aj(e,t){let n=await ej(t.body),r=await Promise.all(t.files.map(async e=>({...e,file:await ej(e.name).catch(()=>null)})));return{body:n,got:r,plain:ij(r).length?await ej(`body-wear-${tj(e)}`):null}}function oj(e,t={}){let n=nj(e),r=n.files.map(e=>({...e,file:EA.get(e.name)}));return EA.has(n.body)&&r.every(e=>e.file)&&!ij(r).length?bj(e,n,{body:EA.get(n.body),got:r},t):aj(e,n).then(r=>bj(e,n,r,t))}var sj=e=>aj(e,nj(e)).then(()=>{}),cj=e=>[e>>16&255,e>>8&255,e&255],lj={x:0,y:0,z:0};function uj(e,t){let n=new Float32Array(e.length);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2];lj.x=c*f-l*d,lj.y=l*u-s*f,lj.z=s*d-c*u;for(let e of[i,a,o])n[e]+=lj.x,n[e+1]+=lj.y,n[e+2]+=lj.z}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}return n}function dj(e,t){let{p:n,n:r,f:i}=e.arrays,a=Float32Array.from(n,e=>e*1e-4),o=a.slice(),s=Float32Array.from(r,e=>e/127),c=!1;for(let[n,r=1]of t){let t=e.arrays[`d.${n}`],i=e.arrays[`s.${n}`],a=e.arrays[`i.${n}`];if(t)for(let e=0;e<t.length;e++)o[e]+=t[e]*1e-4*r;if(i)for(let e=0;e<a.length;e++)for(let t=0;t<3;t++)o[a[e]*3+t]+=i[e*3+t]*1e-4*r;c||=!!(t||i)}if(c){let t=e.light??=uj(a,i),n=uj(o,i);for(let e=0;e<s.length;e++)s[e]+=n[e]-t[e]}return{p:o,n:s}}var fj=.045;function pj(e,t){if(t.over)return t.over;let{p:n,n:r}=e.arrays,i=t.arrays.p,a=new Map,o=(e,t,n)=>Math.floor(e/fj+64)+128*(Math.floor(t/fj+64)+128*Math.floor(n/fj+64)),s=t.over=new Uint8Array(n.length/3);for(let e=0;e<i.length;e+=3){let t=o(i[e]*1e-4,i[e+1]*1e-4,i[e+2]*1e-4);a.has(t)||a.set(t,[]),a.get(t).push(i[e]*1e-4,i[e+1]*1e-4,i[e+2]*1e-4)}for(let e=0;e<s.length;e++){let[t,i,c]=[n[e*3]*1e-4,n[e*3+1]*1e-4,n[e*3+2]*1e-4],[l,u,d]=[r[e*3]/127,r[e*3+1]/127,r[e*3+2]/127],f=Math.hypot(u,l)||1,[p,m]=[-u/f,l/f],[h,g,_]=[-d*m,d*p,l*m-u*p],v=[];for(let e=-1;e<2;e++)for(let n=-1;n<2;n++)for(let r=-1;r<2;r++){let s=a.get(o(t+e*fj,i+n*fj,c+r*fj))??[];for(let e=0;e<s.length;e+=3){let[n,r,a]=[s[e]-t,s[e+1]-i,s[e+2]-c],o=n*l+r*u+a*d,f=n*p+r*m,y=n*h+r*g+a*_;o>-.015&&o<.035&&f*f+y*y<fj*fj&&v.push(Math.atan2(y,f))}}if(v.length<4)continue;v.sort((e,t)=>e-t);let y=v[0]+2*Math.PI-v.at(-1);for(let e=1;e<v.length;e++)y=Math.max(y,v[e]-v[e-1]);s[e]=+(y<2.2)}let c=e.arrays.f;for(let t=0;t<2;t++){let t=s.slice();for(let n of[`upperarms`,`elbows`,`forearms`,`thighs`,`knees`,`shins`]){let[r,i]=e.groups[n];for(let e=r;e<r+i;e+=3)t[c[e]]&&t[c[e+1]]&&t[c[e+2]]||(s[c[e]]=s[c[e+1]]=s[c[e+2]]=0)}}return s}function mj(e,t,n,r=8){let i=e.length/3,a=Uint8Array.from({length:i},(e,t)=>+n(t)),o=new Float32Array(e.length);for(let n=0;n<r;n++){o.fill(0);for(let n=0;n<t.length;n+=3)for(let r=0;r<3;r++){let i=t[n+r]*3,a=t[n+(r+1)%3]*3;for(let t=0;t<3;t++)o[i+t]+=e[a+t],o[a+t]+=e[i+t]}for(let t=0;t<i;t++){if(!a[t])continue;let n=t*3,r=Math.hypot(o[n],o[n+1],o[n+2])||1;for(let t=0;t<3;t++)e[n+t]=e[n+t]*.4+o[n+t]/r*.6}}}function hj(e,t,n,r,i,a,o,s){let c=uj(e,o),l=new Map,u=[...e],d=[...t],f=[...n],p=[...r],m=[...i],h=[...a],g=new Map,_=(e,t)=>e<t?e*65536+t:t*65536+e;for(let e=0;e<o.length;e++){let t=_(o[e],o[e%3==2?e-2:e+1]);g.set(t,(g.get(t)??0)+1)}let v=(o,s)=>{let v=_(o,s);if(l.has(v))return l.get(v);if(g.get(v)<2)return-1;let y=[0,1,2].map(t=>e[s*3+t]-e[o*3+t]),b=e=>y[0]*c[e*3]+y[1]*c[e*3+1]+y[2]*c[e*3+2],x=b(o)/8,S=-b(s)/8,C=u.length/3;for(let n=0;n<3;n++)u.push((e[o*3+n]+e[s*3+n])/2-x*c[o*3+n]-S*c[s*3+n]),d.push((t[o*3+n]+t[s*3+n])/2);for(let e=0;e<2;e++)f.push((n[o*2+e]+n[s*2+e])/2);for(let e=0;e<4;e++)p.push(r[o*4+e]);let w=new Map;for(let e of[o,s])for(let t=0;t<4;t++)w.set(i[e*4+t],(w.get(i[e*4+t])??0)+a[e*4+t]/2);let T=[...w].sort((e,t)=>t[1]-e[1]).slice(0,4),E=T.reduce((e,t)=>e+t[1],0)||1;for(let e=0;e<4;e++)m.push(T[e]?.[0]??0),h.push(Math.round((T[e]?.[1]??0)/E*255));return l.set(v,C),C},y=[];for(let t=0;t<o.length;t+=3){let[n,r,i]=[o[t],o[t+1],o[t+2]],[a,s,c]=[v(n,r),v(r,i),v(i,n)];if(a>=0&&s>=0&&c>=0)y.push(n,a,c,a,r,s,c,s,i,a,s,c);else{let t=[n,a,r,s,i,c].filter(e=>e>=0),o=Math.max(0,t.findIndex(t=>t*3>=e.length));for(let e=1;e<t.length-1;e++)y.push(t[o],t[(o+e)%t.length],t[(o+e+1)%t.length])}}for(let e=0;e<3;e++){let e=new Float32Array(d.length),t=new Uint16Array(d.length/3);for(let n=0;n<y.length;n++){let r=y[n],i=y[n%3==2?n-2:n+1];for(let t=0;t<3;t++)e[r*3+t]+=d[i*3+t];t[r]++}for(let n=0;n<t.length;n++)if(t[n]&&!s.has(n))for(let r=0;r<3;r++)d[n*3+r]=d[n*3+r]*.4+e[n*3+r]/t[n]*.6}return[Float32Array.from(u),Float32Array.from(d),Float32Array.from(f),Uint8Array.from(p),Uint8Array.from(m),Uint8Array.from(h),Uint32Array.from(y)]}function gj(e){let[t,n]=e.hand===`left`?[`L`,`R`]:[`R`,`L`];return{one:[`cuff${t}`],both:[`cuffL`,`cuffR`],bangles:[`bangle${n}`]}[e.wrist]??[]}var _j={soft:`soft`,bow:`bow`,smile:`smile`,smirk:`half`,cheeky:`half`,grin:`grin`,snarl:`smile`,laugh:`grin`,cat:`smile`,pout:`pout`,full:`full`};function vj(e,t){let n=[];return e.jaw&&n.push([`jaw.${e.jaw}`]),e.nose&&e.nose!==`straight`&&n.push([`nose.${e.nose}`]),e.gaze&&n.push([`gaze.${e.gaze}`,t===`surprised`?.4:1]),e.mark===`lines`&&n.push([`mark.lines`]),e.air&&e.air!==`none`&&t===`neutral`&&n.push([`air.${e.air}`]),_j[e.mouth]&&n.push([`mouth.${_j[e.mouth]}`,t===`sad`||t===`angry`?.3:1]),t!==`neutral`&&n.push([`mood.${t}`]),n}function yj(e,t,{body:n,got:r,plain:i},{mood:a=`neutral`,fine:o=!1,empty:s=!1}={}){let c=n.joints,l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=0,_=(e,t,n,r,i,a,o)=>{l.push(e),u.push(t),d.push(n),f.push(r),p.push(i),m.push(a),h.push(g?o.map(e=>e+g):o),g+=e.length/3};{let i=n.arrays,l=e.hand===`left`?`L`:`R`,{p:u,n:d}=dj(n,[[e.build],...vj(e,a),...s?[]:[[`fist.${l}`]]]),f=u.length/3,p=new Float32Array(f*2),m=new Uint8Array(f*4),h=[...cj(e.skin),wO.skin],g=fO(n,c),v=new Uint8Array(f),y=n.groups,b=[...cj(e.skin).map((e,t)=>e*[.42,.33,.33][t]),wO.ink];for(let[e,t]of[[`lash`,wO.ink],[`eyes`,wO.eye],[`lines`,9]])for(let n=0;n<y[e][1];n++)v[i.f[y[e][0]+n]]=t;let x={};for(let t of gj(e))for(let n=0;n<y[t][1];n++)x[i.f[y[t][0]+n]]=t[0]===`c`?[...cj(e.cuff),wO.cloth]:[226,176,74,wO.hard];let S=e.gaze===`sly`?.075:0;for(let t=0;t<f;t++)p[t*2]=i.u[t*2]/8191-(v[t]===wO.eye?S:0),p[t*2+1]=i.u[t*2+1]/8191,m.set(v[t]===wO.eye?[...cj(e.eyes),wO.eye]:v[t]===wO.ink?[24,15,14,wO.ink]:v[t]===9?b:x[t]??h,t*4);let C=xA[e.socks]??xA.crew,w=[`Left`,`Right`].map(t=>SA(e,t));for(let e=0;e<f;e++){if(v[e]||x[e])continue;let t=p[e*2],n=p[e*2+1],r=n>.76&&n<.83?Math.min(1,Math.max(0,(t-C)/.012))*.0022:n>.83&&w[+(n>.91)]?Math.min(1,Math.max(0,(t-.29)/.02))*.0014:0;if(r)for(let t=0;t<3;t++)u[e*3+t]+=d[e*3+t]*r}let T=new Set([...t.hides,...r.flatMap(e=>e.file?.hides??[])]);for(let{file:e}of r){let{sleeve:t,leg:n}=e?.covers??{};t&&T.add(`shoulders`),t>1.4&&T.add(`elbows`),n<.36&&T.add(`knees`)}for(let t of[`cuffL`,`cuffR`,`bangleL`,`bangleR`])gj(e).includes(t)||T.add(t);let E=r.filter(e=>e.file&&e.kind===`cloth`).map(e=>pj(n,e.file)),D=e=>E.some(t=>t[e]),O=e=>{let t=[];for(let[n,[r,a]]of Object.entries(y)){if(T.has(n)||!e(n))continue;let o=/^(face|hands|eyes|lash|cuff|bangle)/.test(n);for(let e=r;e<r+a;e+=3)(o||!(D(i.f[e])&&D(i.f[e+1])&&D(i.f[e+2])))&&t.push(i.f[e],i.f[e+1],i.f[e+2])}return Uint32Array.from(t)};if(o){let e=e=>[`face`,`scalp`].includes(e),t=O(t=>!e(t));_(...hj(u,d,p,m,g.si,g.sw,O(e),new Set(t))),_(u,d,p,m,g.si,g.sw,t)}else _(u,d,p,m,g.si,g.sw,O(()=>!0))}let v=null;i&&(r=[...r,{name:`plain`,file:i,kind:`cloth`,only:ij(r),colours:{top:e.shirt,bottom:e.shorts,shoes:e.shoe,hair:e.hair}}]);for(let{name:t,file:n,kind:i,colours:a,print:o,add:s=[],only:l}of r){if(!n)continue;let r=n.arrays,{p:u,n:d}=dj(n,[[e.build],...s.map(e=>[e]),...vj(e,`neutral`).map(([e,t])=>[e.replace(`.`,`-`),t])]),f=u.length/3,p=new Float32Array(f*2),m=new Uint8Array(f*4),h=o&&r.u&&(!v||v===o),g=fO(n,c),y=n.colours??Object.keys(a),b=y.map(e=>[...cj(a[e]??Object.values(a)[0]??0xffffff),i===`cloth`&&h?wO.print:wO[/^(sole|gum|button|zip|gold|buckle|glass)/.test(e)?`hard`:e===`hair`?`hair`:i]??wO.cloth]);h&&(v=o),/^top/.test(t)&&mj(d,r.f,e=>y[r.k?.[e]??0]===`shirt`||y[r.k?.[e]??0]===`sleeve`);for(let e=0;e<f;e++)r.u&&(p[e*2]=r.u[e*2]/8191,p[e*2+1]=i===`hair`?r.u[e*2+1]/8191:1-r.u[e*2+1]/8191),m.set(b[r.k?r.k[e]:0],e*4);let x=l?Uint32Array.from(l.flatMap(e=>Array.from(r.f.subarray(n.groups[e][0],n.groups[e][0]+n.groups[e][1])))):r.f;_(u,d,p,m,g.si,g.sw,x)}let y=xk(e,n.at),b=y.p.length/3;if(b){let e=new Uint8Array(b*4),t=new Uint8Array(b*4);for(let n=0;n<b;n++)e[n*4]=dO.Head,t[n*4]=255;_(Float32Array.from(y.p),Float32Array.from(y.n),new Float32Array(b*2),Uint8Array.from(y.tone),e,t,Uint32Array.from(y.f))}return{geometry:xj(g,l,u,d,f,p,m,h),print:v}}function bj(e,t,n,r){let{geometry:i,print:a}=yj(e,t,n,r),{draw:o,at:s}=n.body;return{geometry:i,paint:rk(TA(e,o,s.chin-s.eye[1],{mood:r.mood})),print:a&&rk(a),body:n.body}}function xj(e,t,n,r,i,a,o,s){let c=new Ci,l=(t,n,r,i)=>{let a=new n(e*r),o=0;for(let e of t){if(i)for(let t=0;t<e.length;t++)a[o+t]=i(e[t]);else a.set(e,o);o+=e.length}return a},u=(e,t,n,r=!1)=>c.setAttribute(e,new si(t,n,r));u(`position`,l(t,Float32Array,3),3),u(`normal`,l(n,Int16Array,3,e=>Math.max(-1,Math.min(1,e))*32767),3,!0),u(`uv`,l(r,Float32Array,2),2),u(`tone`,l(i,Uint8Array,4),4,!0),u(`skinIndex`,l(a,Uint8Array,4),4),u(`skinWeight`,l(o,Uint8Array,4),4,!0);let d=s.reduce((e,t)=>e+t.length,0),f=e>65535?new Uint32Array(d):new Uint16Array(d),p=0;for(let e of s)f.set(e,p),p+=e.length;return c.setIndex(new si(f,1)),c}function Sj(e){let t=new Ci,n=e.p.length/3;return t.setAttribute(`position`,new si(Float32Array.from(e.p),3)),t.setAttribute(`normal`,new si(Float32Array.from(e.n),3)),t.setAttribute(`uv`,new si(new Float32Array(n*2),2)),t.setAttribute(`tone`,new si(Uint8Array.from(e.tone),4,!0)),t.setIndex(e.f),t}var Cj=(e=0,t=0,n=0)=>new R(e,t,n),wj=Cj(0,1,0),Tj={slim:.93,athletic:.98,strong:1.05},Ej=e=>({shoulder:(Tj[e.build]??Tj.athletic)*(e.woman?.88:1),hand:1,low:e.woman?.07:.065,high:.015,tuck:.16}),eM={moon:e=>(e.arc(50,50,22,.35,5.35),e.arc(57.5,44.5,16.5,5.05,.67,!0)),feather:e=>{e.moveTo(35,76),e.quadraticCurveTo(30,40,66,22),e.quadraticCurveTo(70,55,41,66),e.lineTo(36,78)},wave:e=>{for(let t of[36,50,64])e.moveTo(26,t),e.bezierCurveTo(36,t-13,42,t+11,52,t),e.bezierCurveTo(60,t-10,66,t+9,75,t-2),e.lineTo(75,t+3),e.bezierCurveTo(66,t+15,60,t-4,52,t+6),e.bezierCurveTo(42,t+17,36,t-7,26,t+5)},blossom:e=>{for(let t=0;t<5;t++){let n=t/5*Math.PI*2-Math.PI/2,r=(e,t)=>[50+Math.cos(n+t)*e,50+Math.sin(n+t)*e];e.moveTo(...r(5,0)),e.quadraticCurveTo(...r(22,-.75),...r(25,-.14)),e.lineTo(...r(21,0)),e.lineTo(...r(25,.14)),e.quadraticCurveTo(...r(22,.75),...r(5,0))}},crane:e=>{e.moveTo(50,72),e.quadraticCurveTo(45,50,22,32),e.quadraticCurveTo(44,34,50,50),e.quadraticCurveTo(56,34,78,32),e.quadraticCurveTo(55,50,50,72)}},tM=new Map;function nM(e,t){let n=new Ea(Sj(yk(e)),t);n.castShadow=!0;let r=e.strings??0xf3eee0,i=eM[e.stringMark],a=`${r} ${i?`${e.stringMark} ${e.racket?.[1]}`:``}`;if(!tM.has(a)){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),[o,s,c]=[r>>16,r>>8&255,r&255];n.fillStyle=`rgb(${o} ${s} ${c} / 0.07)`,n.fillRect(0,0,512,512),n.fillStyle=`rgb(${o} ${s} ${c} / 0.8)`;for(let e=11;e<512;e+=23.3)n.fillRect(e,0,3.4,512),n.fillRect(0,e,512,3.4);if(i){let t=`#${(e.racket?.[1]??r).toString(16).padStart(6,`0`)}`;n.scale(5.12,5.12),n.beginPath(),i(n),n.fillStyle=`${t}66`,n.fill(),n.globalCompositeOperation=`source-atop`,n.fillStyle=t,n.fill()}let l=new ec(t);l.anisotropy=4,l.colorSpace=te;let u=new ca({map:l,transparent:!0,side:2,depthWrite:!1});u.userData.shared=!0,tM.set(a,u)}let{p:o,u:s,f:c}=bk(e),l=new Ci;l.setAttribute(`position`,new K(o,3)),l.setAttribute(`uv`,new K(s,2)),l.setIndex(c),n.add(new Ea(l,tM.get(a)));let u=new Ea(n.geometry,ik);return u.userData.ink=!0,n.add(u),n}var rM=Cj(),iM=Cj(),aM=Cj(),oM=new H,sM=new H,cM=Cj(),lM=Cj(),uM=new Te,dM=new Te,fM=1.09;function pM(e,t,n){if(e.rests?.[t.hand+n])return e.rests[t.hand+n];let r=pO(e.joints),i=e=>{let t=Object.create(hM.prototype);return Object.assign(t,{bones:uO.map(()=>new po),group:new yn,racket:new yn,refs:[Cj(0,0,1),Cj(0,0,1)],grip:Cj(),swing:Cj(0,-.952,-.305),face:new vn,size:{shoulder:1,hand:1,low:0,high:0,tuck:0}}),t.update({...r,lefty:e}),t.bones.map(e=>e.matrixWorld)},a=t.hand===`left`,o=i(!a).slice(0,sO.length);return o[dO.LeftHand]=i(!1)[dO.LeftHand],o[dO.RightHand]=i(!0)[dO.RightHand],o[dO.Head]=o[dO.Head].clone().scale(Cj(1,1,1).divideScalar(1.12)),n||(o[a?dO.LeftHand:dO.RightHand]=hO(e.grip[a?`L`:`R`],a?1:-1)),(e.rests??={})[t.hand+n]=o}var mM=null,hM=class{constructor(e,t,n={}){this.k=t,this.size=Ej(t),this.tall=1,this.empty=!!n.empty,this.group=new yn,e.add(this.group),this.bones=uO.map(e=>Object.assign(new po,{name:e,matrixAutoUpdate:!1,matrixWorldAutoUpdate:!1}));let r=this.body=new fo(new Ci,nk({skin:t.skin}));r.bind(new _o(this.bones,uO.map(()=>new H)),new H),r.castShadow=!0,r.frustumCulled=!1;let i=this.ink=new fo(r.geometry,ik);i.bind(r.skeleton,r.bindMatrix),i.frustumCulled=!1,this.racket=nM(t,r.material),this.whole=new yn,this.whole.visible=!1,this.whole.add(r,i,this.racket),this.group.add(this.whole),this.group.traverse(e=>{e.material!==ik&&(e.layers.enable(1),e.isMesh&&e.material.lights&&(e.receiveShadow=!0))}),this.refs=[Cj(0,0,1),Cj(0,0,1)],this.grip=Cj(),this.swing=Cj(0,-1,0),this.face=new vn;let a=oj(t,n);a instanceof Promise&&mM?.scene===e&&mM.k.name===t.name&&mM.whole.visible&&(this.before=mM,e.add(mM.group)),mM=null,this.scene=e,a instanceof Promise?this.loaded=a.then(e=>this.show(e)).catch(e=>console.warn(`a player could not be shown:`,e)):this.show(a),this.loaded??=Promise.resolve()}show({geometry:e,paint:t,print:n,body:r}){if(this.gone)return[e,t,n].forEach(e=>e?.dispose());this.body.geometry.dispose(),this.body.geometry=this.ink.geometry=e,this.sheets=[t,n].filter(Boolean);let i=this.body.material.uniforms;i.uPaint.value=t,i.uChin.value=r.at.chin,n&&(i.uPrint.value=n),this.rest=new xO(r.joints,pM(r,this.k,this.empty),r.knot),this.body.skeleton.boneInverses=this.rest.back,this.posed&&this.update(this.posed),this.whole.visible=!0,this.before?.free(),this.before=null}dispose(){this.gone=!0;let e=[this,this.before].filter(Boolean);for(let t of e)t.group.removeFromParent();this.before=null,mM=e.find(e=>e.whole.visible)??null,queueMicrotask(()=>{mM=null;for(let t of e)t.group.parent||t.free()})}free(){this.group.removeFromParent(),this.group.traverse(e=>{e.geometry?.dispose(),e.material&&!e.material.userData.shared&&e.material.dispose()});for(let e of this.sheets??[])e.dispose();this.body.skeleton.dispose()}put(e,t,n,r,i,a=1,o=1,s=1){let c=this.bones[dO[e]],l=this.tall;oM.makeBasis(n,r,i).scale(lM.set(a*l,o*l,s*l)).setPosition(t.x*l,t.y*l,t.z*l),c.matrixWorld.copy(oM)}update(e){this.whole&&!this.rest&&(this.posed=e,this.before?.update(e)),this.tall=e.size??1,this.group.scale.setScalar(this.tall);let t=fM/this.tall**.6,n=this.size,r=wj.clone().cross(e.fwd).negate().normalize(),i=wj.clone().cross(e.hipFwd).negate().normalize(),a=e.chest.clone().sub(e.hip),o=a.length()||1,s=o+n.low+n.high;a.divideScalar(o);let c=e.hip.clone().addScaledVector(a,-n.low),l=e.chest.clone().addScaledVector(a,n.high),u=(e,t)=>{iM.copy(e),rM.copy(t).negate().addScaledVector(iM,t.dot(iM)).normalize(),aM.crossVectors(rM,iM)};u(wj.clone().lerp(a,.35).addScaledVector(e.hipFwd,-n.tuck).normalize(),i),this.put(`Hips`,c.clone().addScaledVector(wj,.03),rM,iM,aM),u(a,r),this.put(`Spine`,c.clone().addScaledVector(a,.05),rM,iM,aM,1,(s-.05)/.45,1);let d=this.face,f=e.head.clone().sub(e.chest),p=f.angleTo(a),m=e.head.clone();p>.01&&(uM.setFromAxisAngle(cM.crossVectors(f,a).normalize(),p-.42*Math.tanh(p*.45/.42)),m.copy(e.chest).add(f.applyQuaternion(uM)));let h=e.look.clone().sub(m),g=Math.hypot(h.x,h.z);{let t=Math.atan2(e.fwd.x,e.fwd.z),n=Math.atan2(h.x,h.z)-t,r=t+1.1*Math.tanh(Math.atan2(Math.sin(n),Math.cos(n))*.85/1.1),i=Math.atan2(h.y,g||.01),a=i>0?.7*Math.tanh(i*.75/.7):.4*Math.tanh(i*.6/.4);h.set(Math.sin(r)*Math.cos(a),Math.sin(a),Math.cos(r)*Math.cos(a))}d.position.copy(m),d.lookAt(m.clone().add(h));let _=Cj(1,0,0).applyQuaternion(d.quaternion),v=Cj(0,1,0).applyQuaternion(d.quaternion),y=Cj(0,0,1).applyQuaternion(d.quaternion),b=m.clone().addScaledVector(v,-.1).addScaledVector(wj,-.1),x=l.clone().addScaledVector(a,.06),S=m.clone().addScaledVector(v,-.075).addScaledVector(y,-.03).sub(x),C=S.length()||.07;u(S.divideScalar(C),r),this.put(`Neck`,x,rM,iM,aM,1,C/.1,1),this.put(`Head`,b,_,v,y,t,t,t);{let e=b.clone().addScaledVector(v,.25*t).addScaledVector(y,-.145*t),n=e.clone().sub(this.knot??e);n.length()>.4&&n.set(0,0,0),this.knot=e.clone(),(this.sway??=Cj()).lerp(n,.16),this.swing.lerp(Cj(0,-1,0).addScaledVector(y,-.32).addScaledVector(this.sway,-14),.17),this.swing.lengthSq()<.01&&this.swing.set(0,-1,0);let r=Cj(0,-.952,-.305).applyQuaternion(d.quaternion);uM.setFromUnitVectors(r,cM.copy(this.swing).normalize()).multiply(d.quaternion),this.put(`Ponytail`,e,rM.set(1,0,0).applyQuaternion(uM),iM.set(0,1,0).applyQuaternion(uM),aM.set(0,0,1).applyQuaternion(uM),t,t,t)}for(let t of[0,1]){let o=t?`Right`:`Left`,s=t?-1:1,c=e.toes[t],l=e.pitch?.[t]??0,d=Math.cos(l),f=Math.sin(l),p=Cj(c.x*f,d,c.z*f),m=Cj(c.x*d,-f,c.z*d),h=Cj().crossVectors(p,m),g=e.feet[t].clone().addScaledVector(p,.019).addScaledVector(m,.012),_=e.hips[t].clone().addScaledVector(a,-n.low),v=e.knees[t].clone().sub(_),y=v.length()||1,b=g.clone().sub(e.knees[t]),x=b.length()||1;v.divideScalar(y),b.divideScalar(x),u(v.clone().negate(),i);let S=rM.clone(),C=aM.clone();this.put(o+`UpLeg`,_,rM,iM,aM,1,y/.42,1),uM.setFromUnitVectors(v,b);{dM.identity().slerp(uM,.5);let n=Math.min(1.22,1/Math.max(.5,dM.w*dM.w*2-1));this.put(o+`Knee`,e.knees[t],rM.applyQuaternion(dM),iM.applyQuaternion(dM),aM.applyQuaternion(dM),1,1.1,n)}S.applyQuaternion(uM),C.applyQuaternion(uM),this.put(o+`Leg`,e.knees[t],S,b.clone().negate(),C,1,x/.42,1),this.put(o+`Foot`,g,h,p,m,.86,.9,.92);let w=e.elbows[t],T=e.hands[t],E=this.refs[t],D=e.shoulders[t].clone().lerp(e.chest,1-n.shoulder).addScaledVector(a,n.high),O=w.clone().sub(D),ee=O.length()||1,k=T.clone().sub(w),A=k.length()||1;O.divideScalar(ee),k.divideScalar(A),E.lerp(e.fwd,.04).addScaledVector(O,-E.dot(O)),E.lengthSq()<.02&&E.copy(e.fwd).addScaledVector(r,.3).addScaledVector(O,-E.dot(O)),E.normalize();let te=O.clone().multiplyScalar(s),j=1-.13*(e.calm?.[t]??0);this.put(o+`Arm`,D,te,Cj().crossVectors(E,te),E,ee/.28,j,j),dM.setFromUnitVectors(O,k);let M=E.clone().applyQuaternion(dM),ne=k.clone().multiplyScalar(s),re=T.clone().addScaledVector(k,-.055);this.put(o+`ForeArm`,w,ne,Cj().crossVectors(M,ne),M,Math.max(.1,A-.055)/.28);{let e=uM.identity().slerp(dM,.5),t=Math.min(1.15,1/Math.max(.5,e.w*e.w*2-1)),n=Cj().crossVectors(E,te).applyQuaternion(e);this.put(o+`Elbow`,w,te.applyQuaternion(e),n,cM.copy(E).applyQuaternion(e),1,t,t)}if(!this.empty&&t===+!e.lefty){let t=e.racket.clone().normalize(),i=ne.clone().addScaledVector(t,-ne.dot(t)),a=i.length();this.grip.lengthSq()<.1&&this.grip.copy(a>.1?i:r).normalize(),this.grip.lerp(i,a>.15?.5:0).addScaledVector(t,-this.grip.dot(t)),this.grip.lengthSq()<.01&&this.grip.copy(r).negate().addScaledVector(t,r.dot(t)),this.grip.normalize();let c=Cj().crossVectors(this.grip,t);this.put(o+`Hand`,T.clone().addScaledVector(this.grip,-.055*s),this.grip,t,c,n.hand,n.hand,n.hand),this.racket.position.copy(T);let l=Cj().crossVectors(e.strings??e.fwd,t).negate();l.lengthSq()<.02&&l.copy(this.across??r),(this.across??=Cj()).copy(l),u(t,l),this.racket.quaternion.setFromRotationMatrix(sM.makeBasis(rM,iM,aM))}else e.fingers&&(ne.copy(e.fingers[t]).multiplyScalar(s),M.copy(e.thumbs[t]).addScaledVector(ne,-e.thumbs[t].dot(ne)).normalize()),this.put(o+`Hand`,re,ne,Cj().crossVectors(M,ne),M,n.hand,n.hand,n.hand)}this.rest?.settle(this.bones,this.tall,e.calm)}},gM=cC(`load`),_M=(e,t=``)=>cC(e).textContent=t,vM=e=>new Promise(t=>setTimeout(t,e)),yM=async e=>{for(;e--;)await new Promise(e=>requestAnimationFrame(e))},bM=[`After every shot, back to the middle.`,`Hit early and it goes high. Hit late and it goes flat.`,`Tired legs are slow legs. Stand still to recover.`,`Hold a shot past green, and they have to guess.`,`Make them run, then smash.`,`Shots at full stretch go astray more.`,`A quick smash is steeper. A long one is harder.`,`A clear buys you time. Use it to breathe.`,hC?`Drag right out as they hit for a fast start.`:`Double-tap a direction to lunge, jump out or dive.`,hC?`Lean the drag left or right to aim.`:`Hold a shot and lean left or right to aim.`],xM=[],SM=()=>Promise.race([Promise.allSettled(xM.map(e=>e())),vM(5e3)]),CM=!0,wM=Math.floor(Math.random()*bM.length);function TM(e){return cC(`loadBar`).style.transform=`scaleX(${e})`,yM(2)}function EM(){gM.classList.add(`gone`),setTimeout(()=>gM.classList.contains(`gone`)&&(gM.hidden=!0),260)}async function eN(){await SM(),await TM(1),await yM(3),await vM(700-performance.now()),window.feathered=!0,CM=!1,EM()}async function tN({names:e,title:t,line:n,least:r=e?1300:t?800:0},i){if(CM)return void await i();CM=lC.hold=!0,document.activeElement?.blur(),_M(`loadYou`,e?.[0]),_M(`loadThem`,e?.[1]),_M(`loadTitle`,t),_M(`loadLine`,n),_M(`loadTip`,e||t?bM[wM=(wM+1)%bM.length]:``),gM.className=e?`match`:t?`page`:`quick`,gM.hidden=!1;let a=performance.now();try{await yM(2),await i(),await SM(),await yM(4),await vM(r-(performance.now()-a))}finally{CM=lC.hold=!1,EM()}}var nN={low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`},rN={floor:{label:`Floor`,of:{matt:`Matt`,satin:`Satin`,glossy:`Glossy`,mirror:`Polished`}},shadows:{label:`Shadows`,of:{simple:`Simple`,soft:`Soft`,sharp:`Sharp`}},sharpness:{label:`Sharpness`,of:{low:`Low`,medium:`Medium`,high:`High`}},crowd:{label:`Crowd`,of:{few:`Few`,full:`Full`}},glow:{label:`Glow`,of:{off:`Off`,on:`On`}},fps:{label:`Smoothness`,of:{60:`60`,max:`As fast as the screen`}}},iN={low:{floor:`matt`,shadows:`simple`,sharpness:`low`,crowd:`few`,glow:`off`,fps:`60`},medium:{floor:`satin`,shadows:`soft`,sharpness:`medium`,crowd:`full`,glow:`off`,fps:`60`},high:{floor:`glossy`,shadows:`soft`,sharpness:`high`,crowd:`full`,glow:`on`,fps:`60`},ultra:{floor:`mirror`,shadows:`sharp`,sharpness:`high`,crowd:`full`,glow:`on`,fps:`max`}},aN={Best:`high`,Balanced:`medium`,Saver:`low`},oN=new Set,sN=e=>(oN.add(e),()=>oN.delete(e));function cN(){let e=uC.settings.picture,t=e&&typeof e==`object`?e:{preset:aN[e]??`medium`},n={preset:t.preset,...iN[t.preset]??{...iN.medium,...t}};for(let e in rN)n[e]in rN[e].of||(n[e]=iN.medium[e]);return n}function lN(e){let{preset:t,...n}={...cN(),...iN[e.preset]??{},...e};for(let e in n)n[e]=String(n[e]);let r=Object.keys(iN).find(e=>Object.keys(rN).every(t=>iN[e][t]===n[t]));uC.settings.picture=r?{preset:r}:{preset:`own`,...n},fC();for(let e of oN)e(cN())}var uN=new f_({canvas:cC(`view`),antialias:!0,powerPreference:`high-performance`});uN.shadowMap.enabled=!0,uN.shadowMap.type=1,uN.toneMapping=5,uN.info.autoReset=!0;var dN=new er,fN=new au(40,1,.1,80);{let e=new er,t=(t,n,r,i,a,o,s,c=1)=>{let l=new Ea(new ic(t,n,r),new ca({color:new G(s).multiplyScalar(c),side:2}));l.position.set(i,a,o),e.add(l)};t(30,12,30,0,5,0,6124662,.6),t(30,.1,30,0,-.9,0,7309954,.6);for(let e of[-5,5])t(.7,.1,24,e,9,0,0xffffff,14);let n=new cf(uN);dN.environment=n.fromScene(e,.02).texture,dN.environmentIntensity=.55,n.dispose()}var pN=new bw(uN,dN);await TM(.65);var mN=function(e){e.background=cE(1780278);let t=new bl(0xffffff,8947848,1);t.layers.enable(1),e.add(t);let n=new cu(0xffffff,2);n.layers.enable(1),n.position.copy(wC).multiplyScalar(14),n.castShadow=!0,dE(n),e.add(n),xC.from=wC;let r=lT(1024,128,()=>{},{repeat:!1}),i={uShade:{value:cE(0xffffff)},uBoards:{value:cE(0)},uIn:{value:cE(0)},uOut:{value:cE(0)},uNext:{value:cE(0)},uGym:{value:cE(0)},uInkOn:{value:cE(0)},uRoom:{value:new L},uWindow:{value:new mt},uWood:{value:0},uHasNext:{value:0},uHasGym:{value:0},uWords:{value:r}},a=new Ea(new lc(1,1).rotateX(-Math.PI/2),function(e){return new xc({lights:!0,uniforms:{...vc.clone(q.lights),...TC,...e},vertexShader:`#include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 vW; void main() { vec4 worldPosition = modelMatrix * vec4(position, 1.); vec3 transformedNormal = normalize(normalMatrix * normal); vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition;
      #include <shadowmap_vertex>
    }`,fragmentShader:`#include <common>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vW; uniform vec3 uKey, uFar, uShade, uBoards, uIn, uOut, uNext, uGym, uInkOn; uniform vec2 uReach, uRoom; uniform vec4 uShine, uWindow; uniform float uWild, uInk, uWood, uHasNext, uHasGym; uniform sampler2D uMirror, uSoft, uDepth, uWords; uniform mat4 uAt, uBack;
    ${EC}
    ${tw}
    float seam(float x, float every, float wide, float f) { float k = abs(fract(x / every + .5) - .5) * every; return smoothstep(wide + f, wide, k) * smoothstep(every * .5, every * .1, f); }
    vec3 boards(vec3 c, vec2 q, vec2 e, float wide) { float s = floor(q.x / wide), t = q.y / 1.9 + h2(vec2(s, 2.)) * 3.; c *= (.9 + .16 * h2(vec2(s, floor(t)))) * (.96 + .07 * n2(vec2(q.x * 22., q.y * 1.1))); return c * (1. - .24 * max(seam(q.x, wide, .002, e.x), .7 * seam(t, 1., .002, e.y / 1.9))); }
    // Sun through the high windows on the left, lying where it really would: the pane it came through is looked up for every point.
    float sunny(vec2 w) { float k = (uWindow.x + w.x) / .62, y = k * uWindow.w, z = (w.y + k * .16) / 3.5 + .5, soft = .05 + .006 * k; return smoothstep(uWindow.y - soft, uWindow.y + soft, y) * smoothstep(uWindow.z + soft, uWindow.z - soft, y) * smoothstep(1.32 + soft, 1.32 - soft, abs(fract(z) - .5) * 3.5); }
    void main() {
      vec2 q = vW.xz, dx = dFdx(q), dy = dFdy(q), e = max(abs(dx) + abs(dy), 1e-4); float far = max(e.x, e.y), aside = step(6.1, abs(q.x)) * uHasNext, l = 0., mat = 0.; vec3 L = lamps(vW), c;
      vec2 at = vec2(mix(q.x, abs(q.x) - 10.2, aside), q.y), p = abs(at), half_ = mix(vec2(4., 8.), vec2(3.9, 7.7), aside);
      if (p.x < half_.x && p.y < half_.y) {
        mat = 1.; bool in_ = p.x < 3.05 && p.y < 6.7; c = mix(in_ ? uIn : uOut, uNext, aside);
        if (uWood > .5) c = in_ ? boards(c, q, e, .09) : boards(uBoards, q, e, .09); else c *= .95 + .09 * n2(q * 2.3);
        #define LINE(d) smoothstep(.0225 + far * .6, .0225 - far * .25, abs(d))
        float inX = step(p.x, 3.05), inZ = step(p.y, 6.7);
        l = max(max(LINE(p.x - 3.03), LINE(p.x - 2.57)) * inZ, max(max(LINE(p.y - 6.68), LINE(p.y - 5.92)), LINE(p.y - 2.)) * inX); l = max(l, LINE(at.x) * step(1.98, p.y) * inZ);
        if (p.y > 6.95 && p.y < 7.75 && aside < .5) { float t = q.y > 0. ? q.y - 6.95 : q.y + 7.75, w = textureGrad(uWords, vec2(q.x / 7. + .5, 1. - t / .8), vec2(dx.x / 7., dx.y / .8), vec2(dy.x / 7., dy.y / .8)).r; c = mix(c, uInkOn, w * .62); }
      } else {
        c = boards(uBoards, q, e, .12);
        if (uHasGym > .5) { vec2 g = abs(q - vec2(0., .4)); float d = min(abs(max(g.x - 7.4, g.y - 12.2)), abs(length(vec2(q.x, g.y - 10.6)) - 6.75)); d = min(d, min(abs(length(q - vec2(0., .4)) - 1.8), max(abs(max(g.x - 2.45, 6.4 - g.y)), g.y - 12.2))); c = mix(c, uGym, .8 * smoothstep(.028 + far * .6, .028 - far * .2, d)); }
      }
      if (uWood < .5) { vec2 d = p - half_; float edge = max(d.x, d.y); if (aside > .5 || abs(q.x) < 6.1 || uHasNext < .5) c = mix(c, c * ${nw}, .85 * smoothstep(far * uInk * 1.3, 0., abs(edge)) * smoothstep(.12, .02, far)); }
      c *= mix(1.06 - .08 * smoothstep(2., 9., length(q)), 1., uWild);
      vec2 wall = uRoom - abs(q); c *= 1. - .3 * exp(-min(wall.x, wall.y) * 2.2);
      c = mix(c, vec3(.95, .93, .86), l * mix(.94, .5, aside));
      float open = 1.; if (abs(q.x) < 8.5 && abs(q.y) < 11.) open = getShadowMask();
      c *= mix(uShade * mix(.95, .8, uWild), vec3(1.), open);
      if (uWindow.x > 0.) L *= 1. + vec3(.95, .68, .36) * sunny(q) * open * (1. - uPool.w) * (1. - .5 * l) * (1. - uWild) * (1. - uWild);
      c *= L;
      if (uShine.y > 0.) {
        vec3 ray = normalize(cameraPosition - vW); float low = pow(1. - ray.y, 3.), k = mix(uShine.x, uShine.y, low); vec4 m = uAt * vec4(vW, 1.); vec2 uv = m.xy / m.w; vec3 s = texture2D(uSoft, uv).rgb;
        if (uShine.z > 0.) { // near the floor the image is clear; what is high up in it melts away
          float h = 0.;
          if (uShine.w > 0.) { float z = texture2D(uDepth, uv).r; vec4 b = uBack * vec4(vec3(uv, z) * 2. - 1., 1.); h = max(b.y / b.w, 0.); }
          vec3 near = texture2D(uMirror, uv).rgb; if (near.r < 30. && near.g < 30. && near.b < 30.) s = mix(s, near, uShine.z * exp(-h * uShine.w)); k *= mix(1., .62 + .38 * exp(-h * .45), step(.01, uShine.w)); }
        k *= 1. - .45 * l; k *= mix(.86, 1., mat); c = mix(c, s, k);
      }
      gl_FragColor = vec4(c, 1.);
      ${rw}
    }`})}(i));a.receiveShadow=!0,e.add(a);function o(){let{x:e,back:t,front:n}=p.room;a.scale.set(2*e,1,n-t),a.position.z=(n+t)/2,i.uRoom.value.set(e,Math.min(n,-t)),i.uBoards.value.set(p.floor),i.uIn.value.set(p.mat.in),i.uOut.value.set(p.mat.out),i.uInkOn.value.set(p.mat.ink),i.uNext.value.set(p.next??0),i.uGym.value.set(p.gym??0),i.uWood.value=+!!p.mat.wood,i.uHasNext.value=+!!p.next,i.uHasGym.value=+!!p.gym;let{y:o,high:s}=TT;i.uWindow.value.set(p.sun?e:0,o,o+s,(o+s/2)*.62/(e-2.9));let c=r.image.getContext(`2d`);c.fillStyle=`#000`,c.fillRect(0,0,1024,128),c.fillStyle=`#fff`,c.textAlign=`center`,c.textBaseline=`middle`,c.font=`700 74px ${lE}`,`letterSpacing`in c&&(c.letterSpacing=`9px`),c.fillText(p.mat.text,512,68,900),r.needsUpdate=!0}let s=lT(1024,430,()=>{},{repeat:!1});s.anisotropy=8;let c=new Ea(new lc(1,.42),new ca({map:s,toneMapped:!0}));c.layers.enable(1),e.add(c);let l=``,u=[];function d(e=null,t=null,n=``,r=``){u=[e,t,n,r];let i=[m,e,t,n,r].join();if(i===l)return;l=i;let a=s.image.getContext(`2d`),o=(e,t,n,r,i,o,s=lE)=>{a.font=`700 ${r}px ${s}`,a.fillStyle=i,a.fillText(e,t,n,o)};a.fillStyle=`#10222c`,a.fillRect(0,0,1024,430),a.textAlign=`center`,a.textBaseline=`middle`;let c=p.score.title?74:20;if(p.score.title&&(`letterSpacing`in a&&(a.letterSpacing=`6px`),o(p.score.title,512,46,e===null?60:42,`#8fd0cf`,960),`letterSpacing`in a&&(a.letterSpacing=`0px`)),e===null){a.strokeStyle=a.fillStyle=`#f6efdf`,a.lineWidth=13,a.lineJoin=`round`;let e=(430+c)/2;a.beginPath(),a.moveTo(484,e+62),a.lineTo(424,e-98),a.lineTo(600,e-98),a.lineTo(540,e+62),a.moveTo(502,e+62),a.lineTo(482,e-98),a.moveTo(522,e+62),a.lineTo(542,e-98),a.moveTo(454,e-20),a.lineTo(570,e-20),a.stroke(),a.beginPath(),a.arc(512,e+72,32,0,Math.PI),a.fill()}else{let i=430-c;o(n.toUpperCase(),270,c+i*.15,58,`#f6efdf`,440),o(r.toUpperCase(),754,c+i*.15,58,`#f6efdf`,440),o(e,270,c+i*.61,i*.68,`#ff9a72`,440,`ui-monospace, Menlo, Consolas, monospace`),o(t,754,c+i*.61,i*.68,`#ff9a72`,440,`ui-monospace, Menlo, Consolas, monospace`);for(let e of[.47,.72])a.fillRect(499,c+i*e,26,26)}s.needsUpdate=!0}let f=new Ea(eE(6.1,.74),sw());f.position.y=p_.netH-.39,f.renderOrder=4,f.layers.enable(1),e.add(f);let p=iT.club,m=``,h=null,g,_,v=1,y=0,b=0,x=null,S={shadows:`soft`,crowd:`full`,glow:`on`,floor:`satin`},C={},w={};function T(){for(let e in uE)uE[e].value.lerpColors(C[e],w[e],y);TC.uWild.value=y,i.uShade.value.lerpColors(C.shade,w.shade,y),t.color.copy(i.uShade.value),t.groundColor.copy(t.color).multiplyScalar(.86),t.intensity=Math.PI,n.color.lerpColors(C.lit,w.lit,y).sub(t.color),n.intensity=Math.PI,e.environmentIntensity=.5-.25*y}function E(){let e=x??(_?.night?nT:p.mood);for(let t in e.calm)C[t]=cE(e.calm[t]),w[t]=cE(e.wild[t])}function D(t){p=sT(t),m=t,h=new yn,e.add(h);let{glow:n}=ET(h,p_.netH);h.add(nE()),g=sE(h),h.glow=n,E(),TC.uReach.value.set(p.next?3.4:2.6,5.8);let{x:r,y:i,w:a}=p.score;c.scale.set(a,a,1),c.position.set(r,i,p.room.back+.19),o(),d(...u),T(),O()}function O(){g.fill(v>1?v:v*(S.crowd===`few`?.45:1)),h.glow.visible=S.glow!==`off`,TC.uShine.value.set(...hw[S.floor].shine);let[e,t,r]={simple:[512,768,1],soft:[1152,1664,1.5],sharp:[2048,3072,1.2]}[S.shadows];n.castShadow=S.shadows!==`simple`,fE.alone=!n.castShadow,n.shadow.radius=r,n.shadow.mapSize.x!==e&&(n.shadow.mapSize.set(e,t),n.shadow.map?.dispose(),n.shadow.map=null)}D(`club`);let ee=0;return{now:()=>_,venue(e){let t=iT[e?.kind]?e.kind:`club`,n=!_?.night!=!e?.night;_=e,t!==m&&(h.removeFromParent(),h.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.uniforms?.map?.value.dispose(),e.material.dispose())}),D(t)),n&&(E(),T()),v=e?.crowd??iT[t].crowd,O()},tone(e=null){x=e&&{calm:e,wild:e},E(),T()},from(e,t=0){xC.from=e,n.position.copy(e).multiplyScalar(14),dE(n,t)},lamp({x:e=0,z:t=0,r=30,dark:i=0,from:a=null,at:o=0}={}){TC.uPool.value.set(e,t,r,i),xC.from=a?new R(...a).normalize():wC,n.position.copy(xC.from).multiplyScalar(14),dE(n,o)},lights:{sky:t,key:n},relight:T,choose(e){Object.assign(S,e),O()},mood:e=>b=Math.max(0,Math.min(1,e)),light(e){y=b=e,T()},score:d,cheer(e){ee=Math.max(ee,e)},update(e,t){if(ee=Math.max(0,ee-t*.5),g.joy.value=Math.min(1,ee),Math.abs(b-y)>.002){let e=(b-y)*(1-Math.exp(-t*(b>y?.9:.6)));y+=Math.max(-.3*t,Math.min(.3*t,e)),T()}}}}(dN),hN=new hE(dN),gN=new pE(dN),_N=[new fE(dN),new fE(dN)];await TM(.8);var vN=[yx({...f8,pattern:`sash`},{name:`Feather`}),yx({...f8,woman:!0,hairStyle:`ponytail`,jaw:`sharp`,brows:`sharp`,headwear:`band`,shirt:a8[6],shorts:a8[9],number:21},{name:`Rival`,play:`runner`})],yN=vN.map(e=>new hM(dN,e)),bN=[``,``],xN=()=>uC.me&&yx(uC.me.look,{name:uC.me.name||`You`,play:uC.me.play});function SN(e,t=e?null:xN()){let n=t?JSON.stringify(t):``;if(bN[e]===n)return;bN[e]=n;let r=t??vN[e];yN[e].dispose(),yN[e]=new hM(dN,r)}xM.push(()=>Promise.all(yN.map(e=>sj(e.k))));var CN=()=>bN.map(e=>e?JSON.parse(e):void 0);uC.me&&SN(0),await TM(.92);var wN=new Ea(new uc(.26,.33,48),new ca({color:0xcdf5ff,transparent:!0,opacity:.85}));wN.rotation.x=-Math.PI/2,wN.position.y=.025,dN.add(wN);var TN=new Ea(wN.geometry,new ca({color:7336125,transparent:!0}));TN.rotation.x=-Math.PI/2,dN.add(TN);var EN=new Ea(new lc(.075,1.5),new ca({color:7336125,transparent:!0,opacity:0}));EN.rotation.order=`YXZ`,EN.rotation.x=-Math.PI/2,dN.add(EN);var eP={low:{px:95e4,least:1},medium:{px:17e5,least:1.25},high:{px:32e5,least:1.5}},tP={low:20,medium:30,high:60},nP=[{floor:0,crisp:.7,glow:`off`,shadows:`simple`,crowd:`few`},{floor:0,crisp:.85,glow:`off`},{floor:1,crisp:1,glow:`off`},{floor:3,crisp:1}],rP=[`matt`,`satin`,`glossy`,`mirror`],iP=3,aP=cN(),oP=0;function sP(e){let t=lC.scene?lC.scene.calm:lC.mode!==`play`,n=lC.scene?.fps?lC.scene.fps:t?tP[aP.sharpness]:lC.paused&&!lC.scene?5:aP.fps===`max`?0:60;return n&&e-oP<1e3/n-6&&e>=oP?!1:(oP=e,!0)}var cP={W:1,H:1,fov:46},lP=null;function uP(e){lP=e,dP()}function dP(){let e=cC(`view`),t=cP.W=lP?.[0]??(e.clientWidth||innerWidth),n=cP.H=lP?.[1]??(e.clientHeight||innerHeight);oP=0;let{px:r,least:i}=eP[aP.sharpness];uN.setPixelRatio(lP?1:Math.min(devicePixelRatio,Math.max(i,1080/n),Math.sqrt(r/(t*n)))*nP[iP].crisp),uN.setSize(t,n,!1),pN.resize(),fN.aspect=t/n,fN.fov=cP.fov=t/n<1.3?58:46,fN.updateProjectionMatrix()}new ResizeObserver(dP).observe(cC(`view`)),addEventListener(`orientationchange`,()=>setTimeout(dP,350)),dP();var fP={n:0,sum:0,start:0,tries:0,next:null,done:!1};function pP(e){iP=e,aP=cN();let{crisp:t,floor:n,...r}=nP[e],i={...aP,...r,floor:rP[Math.min(n,rP.indexOf(aP.floor))]};pN.surface(i.floor),mN.choose(i),ik&&(ik.visible=e>0),dP()}sN(function(){Object.assign(fP,{n:0,sum:0,tries:0,next:null,done:!1}),uC.quality=null,pP(3)}),pP(3);var mP=()=>{uC.quality=[iP,Date.now()],fC()};uC.quality&&nP[uC.quality[0]]&&Date.now()-uC.quality[1]<864e5&&pP(uC.quality[0]);function hP(e){if(fP.next!==null){if(lC.game.phase===`rally`)return;pP(fP.next),fP.next=null,fP.n=fP.sum=0;return}if(fP.done||e>.06||++fP.n<=20||(fP.sum+=e,fP.n<110))return;let t=fP.sum/(fP.n-20);fP.n=fP.sum=0,t<.0192?fP.tries&&=(mP(),0):(fP.tries||(fP.start=t),iP>0?(fP.tries++,fP.next=iP-1):(fP.done=!0,t>fP.start*.88?fP.next=Math.min(3,iP+fP.tries):mP()))}export{p7 as $,h1 as $t,nk as A,vs as An,o4 as At,cC as B,uc as Bn,Cy as Bt,sN as C,cu as Cn,m6 as Ct,hM as D,vo as Dn,u4 as Dt,eN as E,bl as En,o3 as Et,TC as F,au as Fn,f2 as Ft,uC as G,fc as Gn,hy as Gt,fC as H,er as Hn,vy as Ht,fw as I,lc as In,xy as It,aC as J,x0 as Jt,hC as K,L as Kn,b0 as Kt,mw as L,ws as Ln,ly as Lt,aE as M,Ea as Mn,m2 as Mt,oE as N,ca as Nn,y2 as Nt,nM as O,Eo as On,s4 as Ot,xC as P,Cc as Pn,v2 as Pt,cS as Q,T1 as Qt,dw as R,Te as Rn,uy as Rt,cN as S,sc as Sn,gb as St,yM as T,yn as Tn,c6 as Tt,mC as U,xc as Un,py as Ut,lC as V,te as Vn,Sy as Vt,pC as W,dc as Wn,gy as Wt,wS as X,f0 as Xt,iC as Y,ay as Yt,w9 as Z,d0 as Zt,hP as _,Ci as _n,u6 as _t,gN as a,w1 as an,a8 as at,nN as b,oc as bn,o6 as bt,mN as c,p_ as cn,c8 as ct,uN as d,t1 as dn,d8 as dt,g1 as en,m7 as et,dN as f,e1 as fn,yx as ft,cP as g,si as gn,vb as gt,_N as h,ic as hn,Cb as ht,sP as i,b1 as in,gx as it,fE as j,H as jn,c4 as jt,vk as k,cc as kn,l4 as kt,pN as l,g_ as ln,f8 as lt,wN as m,hr as mn,hx as mt,yN as n,x1 as nn,d7 as nt,EN as o,y1 as on,dx as ot,hN as p,f_ as pn,_x as pt,eC as q,R as qn,cy as qt,SN as r,v1 as rn,g7 as rt,uP as s,n1 as sn,l8 as st,fN as t,_1 as tn,f7 as tt,TN as u,__ as un,px as ut,CN as v,ec as vn,yb as vt,tN as w,Tt as wn,p6 as wt,lN as x,G as xn,s6 as xt,rN as y,ac as yn,d6 as yt,pw as z,Tu as zn,_y as zt};