(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const eu="modulepreload",nu=function(s,t){return new URL(s,t).href},yl={},iu=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(e.map(u=>{if(u=nu(u,n),u in yl)return;yl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let v=o.length-1;v>=0;v--){const g=o[v];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":eu,h||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),h)return new Promise((v,g)=>{m.addEventListener("load",v),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="170",su=0,Sl=1,ru=2,Qc=1,ou=2,Gn=3,hi=0,rn=1,sn=2,li=0,ts=1,bl=2,wl=3,ko=4,au=5,yi=100,lu=101,cu=102,hu=103,uu=104,fu=200,du=201,pu=202,mu=203,Bo=204,Ho=205,gu=206,vu=207,_u=208,xu=209,Mu=210,yu=211,Su=212,bu=213,wu=214,Vo=0,Go=1,Wo=2,is=3,Xo=4,qo=5,$o=6,Yo=7,ka=0,Eu=1,Tu=2,ci=0,Au=1,Cu=2,Ru=3,Pu=4,Lu=5,Iu=6,Du=7,th=300,ss=301,rs=302,jo=303,Zo=304,Wr=306,Os=1e3,bi=1001,Jo=1002,fn=1003,Uu=1004,Ks=1005,Dn=1006,Qr=1007,wi=1008,Zn=1009,eh=1010,nh=1011,zs=1012,Ba=1013,Ti=1014,Un=1015,$s=1016,Ha=1017,Va=1018,os=1020,ih=35902,sh=1021,rh=1022,Tn=1023,oh=1024,ah=1025,es=1026,as=1027,Ga=1028,Wa=1029,lh=1030,Xa=1031,qa=1033,Cr=33776,Rr=33777,Pr=33778,Lr=33779,Ko=35840,Qo=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,fa=37815,da=37816,pa=37817,ma=37818,ga=37819,va=37820,_a=37821,Ir=36492,xa=36494,Ma=36495,ch=36283,ya=36284,Sa=36285,ba=36286,Nu=3200,Fu=3201,$a=0,Ou=1,ai="",Ke="srgb",us="srgb-linear",Xr="linear",ge="srgb",Ui=7680,El=519,zu=512,ku=513,Bu=514,hh=515,Hu=516,Vu=517,Gu=518,Wu=519,Tl=35044,Al="300 es",$n=2e3,Nr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],to=Math.PI/180,wa=180/Math.PI;function ds(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Ye(s,t,e){return Math.max(t,Math.min(e,s))}function Xu(s,t){return(s%t+t)%t}function eo(s,t,e){return(1-e)*s+e*t}function xs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,i,r,a,o,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],x=i[4],y=i[7],N=i[2],R=i[5],I=i[8];return r[0]=a*v+o*_+l*N,r[3]=a*g+o*x+l*R,r[6]=a*p+o*y+l*I,r[1]=c*v+u*_+h*N,r[4]=c*g+u*x+h*R,r[7]=c*p+u*y+h*I,r[2]=f*v+d*_+m*N,r[5]=f*g+d*x+m*R,r[8]=f*p+d*y+m*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=e*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(i*c-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const no=new se;function uh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qu(){const s=ks("canvas");return s.style.display="block",s}const Cl={};function Ps(s){s in Cl||(Cl[s]=!0,console.warn(s))}function $u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ju(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ue={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rl=[.64,.33,.3,.6,.15,.06],Pl=[.2126,.7152,.0722],Ll=[.3127,.329],Il=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[us]:{primaries:Rl,whitePoint:Ll,transfer:Xr,toXYZ:Il,fromXYZ:Dl,luminanceCoefficients:Pl,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Rl,whitePoint:Ll,transfer:ge,toXYZ:Il,fromXYZ:Dl,luminanceCoefficients:Pl,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});let Ni;class Zu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=ks("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ju=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(io(i[a].image)):r.push(io(i[a]))}else r=io(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ku=0;class Ve extends fs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=bi,i=bi,r=Dn,a=wi,o=Tn,l=Zn,c=Ve.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ds(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=th;Ve.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,i=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,N=(p+1)/2,R=(u+f)/4,I=(h+v)/4,U=(m+g)/4;return x>y&&x>N?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=R/n,r=I/n):y>N?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=R/i,r=U/i):N<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(N),n=I/r,i=U/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Qu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dh extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t0 extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let g=1-o;const p=l*f+c*d+u*m+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const N=Math.sqrt(x),R=Math.atan2(N,p*_);g=Math.sin(g*R)/N,o=Math.sin(o*R)/N}const y=o*_;if(l=l*g+f*y,c=c*g+d*y,u=u*g+m*y,h=h*g+v*y,g===1-o){const N=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=N,c*=N,u*=N,h*=N}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ul.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ul.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const so=new z,Ul=new ps;class Pi{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),tr.subVectors(this.max,Ms),Fi.subVectors(t.a,Ms),Oi.subVectors(t.b,Ms),zi.subVectors(t.c,Ms),ti.subVectors(Oi,Fi),ei.subVectors(zi,Oi),pi.subVectors(Fi,zi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-pi.z,pi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!ro(e,Fi,Oi,zi,tr)||(e=[1,0,0,0,1,0,0,0,1],!ro(e,Fi,Oi,zi,tr))?!1:(er.crossVectors(ti,ei),e=[er.x,er.y,er.z],ro(e,Fi,Oi,zi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new z,new z,new z,new z,new z,new z,new z,new z],Mn=new z,Qs=new Pi,Fi=new z,Oi=new z,zi=new z,ti=new z,ei=new z,pi=new z,Ms=new z,tr=new z,er=new z,mi=new z;function ro(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),u=n.dot(mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const e0=new Pi,ys=new z,oo=new z;class ms{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(oo)),this.expandByPoint(ys.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new z,ao=new z,nr=new z,ni=new z,lo=new z,ir=new z,co=new z;class Ya{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=ni.dot(this.direction),l=-ni.dot(nr),c=ni.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ao).addScaledVector(nr,f),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,r){lo.subVectors(e,t),ir.subVectors(n,t),co.crossVectors(lo,ir);let a=this.direction.dot(co),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(ir.crossVectors(ni,ir));if(l<0)return null;const c=o*this.direction.dot(lo.cross(ni));if(c<0||l+c>a)return null;const u=-o*ni.dot(co);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,r,a,o,l,c,u,h,f,d,m,v,g){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,h,f,d,m,v,g)}set(t,e,n,i,r,a,o,l,c,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,m=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,m=o*u,v=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(n,an),ii.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(n,an)),ii.normalize(),sr.crossVectors(an,ii),i[0]=ii.x,i[4]=sr.x,i[8]=an.x,i[1]=ii.y,i[5]=sr.y,i[9]=an.y,i[2]=ii.z,i[6]=sr.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],y=n[11],N=n[15],R=i[0],I=i[4],U=i[8],b=i[12],M=i[1],w=i[5],D=i[9],P=i[13],X=i[2],J=i[6],V=i[10],W=i[14],G=i[3],Q=i[7],ot=i[11],ht=i[15];return r[0]=a*R+o*M+l*X+c*G,r[4]=a*I+o*w+l*J+c*Q,r[8]=a*U+o*D+l*V+c*ot,r[12]=a*b+o*P+l*W+c*ht,r[1]=u*R+h*M+f*X+d*G,r[5]=u*I+h*w+f*J+d*Q,r[9]=u*U+h*D+f*V+d*ot,r[13]=u*b+h*P+f*W+d*ht,r[2]=m*R+v*M+g*X+p*G,r[6]=m*I+v*w+g*J+p*Q,r[10]=m*U+v*D+g*V+p*ot,r[14]=m*b+v*P+g*W+p*ht,r[3]=_*R+x*M+y*X+N*G,r[7]=_*I+x*w+y*J+N*Q,r[11]=_*U+x*D+y*V+N*ot,r[15]=_*b+x*P+y*W+N*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*h-i*c*h-r*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*u-r*l*u)+g*(+e*c*h-e*o*d-r*a*h+n*a*d+r*o*u-n*c*u)+p*(-i*o*u-e*l*h+e*o*f+i*a*h-n*a*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=h*g*c-v*f*c+v*l*d-o*g*d-h*l*p+o*f*p,x=m*f*c-u*g*c-m*l*d+a*g*d+u*l*p-a*f*p,y=u*v*c-m*h*c+m*o*d-a*v*d-u*o*p+a*h*p,N=m*h*l-u*v*l-m*o*f+a*v*f+u*o*g-a*h*g,R=e*_+n*x+i*y+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=_*I,t[1]=(v*f*r-h*g*r-v*i*d+n*g*d+h*i*p-n*f*p)*I,t[2]=(o*g*r-v*l*r+v*i*c-n*g*c-o*i*p+n*l*p)*I,t[3]=(h*l*r-o*f*r-h*i*c+n*f*c+o*i*d-n*l*d)*I,t[4]=x*I,t[5]=(u*g*r-m*f*r+m*i*d-e*g*d-u*i*p+e*f*p)*I,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*I,t[7]=(a*f*r-u*l*r+u*i*c-e*f*c-a*i*d+e*l*d)*I,t[8]=y*I,t[9]=(m*h*r-u*v*r-m*n*d+e*v*d+u*n*p-e*h*p)*I,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*d-e*o*d)*I,t[12]=N*I,t[13]=(u*v*i-m*h*i+m*n*f-e*v*f-u*n*g+e*h*g)*I,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*g-e*o*g)*I,t[15]=(a*h*i-u*o*i+u*n*l-e*h*l-a*n*f+e*o*f)*I,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,v=a*u,g=a*h,p=o*h,_=l*c,x=l*u,y=l*h,N=n.x,R=n.y,I=n.z;return i[0]=(1-(v+p))*N,i[1]=(d+y)*N,i[2]=(m-x)*N,i[3]=0,i[4]=(d-y)*R,i[5]=(1-(f+p))*R,i[6]=(g+_)*R,i[7]=0,i[8]=(m+x)*I,i[9]=(g-_)*I,i[10]=(1-(f+v))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ki.set(i[0],i[1],i[2]).length();const a=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);const c=1/r,u=1/a,h=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=$n){const l=this.elements,c=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===$n)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Nr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=$n){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(a-r),f=(e+t)*c,d=(n+i)*u;let m,v;if(o===$n)m=(a+r)*h,v=-2*h;else if(o===Nr)m=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new z,yn=new le,n0=new z(0,0,0),i0=new z(1,1,1),ii=new z,sr=new z,an=new z,Nl=new le,Fl=new ps;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class ja{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let s0=0;const Ol=new z,Bi=new ps,Bn=new le,rr=new z,Ss=new z,r0=new z,o0=new ps,zl=new z(1,0,0),kl=new z(0,1,0),Bl=new z(0,0,1),Hl={type:"added"},a0={type:"removed"},Hi={type:"childadded",child:null},ho={type:"childremoved",child:null};class De extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new z,e=new vn,n=new ps,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ss,rr,this.up):Bn.lookAt(rr,Ss,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a0),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}De.DEFAULT_UP=new z(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new z,Hn=new z,uo=new z,Vn=new z,Vi=new z,Gi=new z,Vl=new z,fo=new z,po=new z,mo=new z,go=new Ce,vo=new Ce,_o=new Ce;class En{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Hn.subVectors(n,e),uo.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Hn),l=Sn.dot(uo),c=Hn.dot(Hn),u=Hn.dot(uo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return go.setScalar(0),vo.setScalar(0),_o.setScalar(0),go.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(go,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return En.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Vi.subVectors(i,n),Gi.subVectors(r,n),fo.subVectors(t,n);const l=Vi.dot(fo),c=Gi.dot(fo);if(l<=0&&c<=0)return e.copy(n);po.subVectors(t,i);const u=Vi.dot(po),h=Gi.dot(po);if(u>=0&&h<=u)return e.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Vi,a);mo.subVectors(t,r);const d=Vi.dot(mo),m=Gi.dot(mo);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Gi,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Vl.subVectors(r,i),o=(h-u)/(h-u+(d-m)),e.copy(i).addScaledVector(Vl,o);const p=1/(g+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},or={h:0,s:0,l:0};function xo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Xu(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ue.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ye(qe.r*255,0,255))*65536+Math.round(Ye(qe.g*255,0,255))*256+Math.round(Ye(qe.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,r=qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ke){ue.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(or);const n=eo(si.h,or.h,e),i=eo(si.s,or.s,e),r=eo(si.l,or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Xt;Xt.NAMES=ph;let l0=0;class Li extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ds(),this.name="",this.blending=ts,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=Ho,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class be extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new z,ar=new vt;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class mh extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gh extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let c0=0;const pn=new le,Mo=new De,Wi=new z,ln=new Pi,bs=new Pi,ke=new z;class Ge extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(ln.min,bs.min),ln.expandByPoint(ke),ke.addVectors(ln.max,bs.max),ln.expandByPoint(ke)):(ln.expandByPoint(bs.min),ln.expandByPoint(bs.max))}ln.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ke.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),ke.add(Wi)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new z,l[U]=new z;const c=new z,u=new z,h=new z,f=new vt,d=new vt,m=new vt,v=new z,g=new z;function p(U,b,M){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(w),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(w),o[U].add(v),o[b].add(v),o[M].add(v),l[U].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,b=_.length;U<b;++U){const M=_[U],w=M.start,D=M.count;for(let P=w,X=w+D;P<X;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const x=new z,y=new z,N=new z,R=new z;function I(U){N.fromBufferAttribute(i,U),R.copy(N);const b=o[U];x.copy(b),x.sub(N.multiplyScalar(N.dot(b))).normalize(),y.crossVectors(R,b);const w=y.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,w)}for(let U=0,b=_.length;U<b;++U){const M=_[U],w=M.start,D=M.count;for(let P=w,X=w+D;P<X;P+=3)I(t.getX(P+0)),I(t.getX(P+1)),I(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new je(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new le,gi=new Ya,lr=new ms,Wl=new z,cr=new z,hr=new z,ur=new z,yo=new z,fr=new z,Xl=new z,dr=new z;class zt extends De{constructor(t=new Ge,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(yo.fromBufferAttribute(h,t),a?fr.addScaledVector(yo,u):fr.addScaledVector(yo.sub(e),u))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(lr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(lr,Wl)===null||gi.origin.distanceToSquared(Wl)>(t.far-t.near)**2))&&(Gl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,N=x;y<N;y+=3){const R=o.getX(y),I=o.getX(y+1),U=o.getX(y+2);i=pr(this,p,t,n,c,u,h,R,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);i=pr(this,a,t,n,c,u,h,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,N=x;y<N;y+=3){const R=y,I=y+1,U=y+2;i=pr(this,p,t,n,c,u,h,R,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,y=g+2;i=pr(this,a,t,n,c,u,h,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function h0(s,t,e,n,i,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===hi,o),l===null)return null;dr.copy(o),dr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:s}}function pr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,cr),s.getVertexPosition(l,hr),s.getVertexPosition(c,ur);const u=h0(s,t,e,n,cr,hr,ur,Xl);if(u){const h=new z;En.getBarycoord(Xl,cr,hr,ur,h),i&&(u.uv=En.getInterpolatedAttribute(i,o,l,c,h,new vt)),r&&(u.uv1=En.getInterpolatedAttribute(r,o,l,c,h,new vt)),a&&(u.normal=En.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};En.getNormal(cr,hr,ur,f.normal),u.face=f,u.barycoord=h}return u}class fi extends Ge{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(h,2));function m(v,g,p,_,x,y,N,R,I,U,b){const M=y/I,w=N/U,D=y/2,P=N/2,X=R/2,J=I+1,V=U+1;let W=0,G=0;const Q=new z;for(let ot=0;ot<V;ot++){const ht=ot*w-P;for(let gt=0;gt<J;gt++){const te=gt*M-D;Q[v]=te*_,Q[g]=ht*x,Q[p]=X,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=R>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(gt/I),h.push(1-ot/U),W+=1}}for(let ot=0;ot<U;ot++)for(let ht=0;ht<I;ht++){const gt=f+ht+J*ot,te=f+ht+J*(ot+1),$=f+(ht+1)+J*(ot+1),at=f+(ht+1)+J*ot;l.push(gt,te,at),l.push(te,$,at),G+=6}o.addGroup(d,G,b),d+=G,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=ls(s[e]);for(const i in n)t[i]=n[i]}return t}function u0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const f0={clone:ls,merge:Ze};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class _h extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new z,ql=new vt,$l=new vt;class Qe extends _h{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,ql,$l),e.subVectors($l,ql)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class m0 extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qe(Xi,qi,t,e);i.layers=this.layers,this.add(i);const r=new Qe(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Xi,qi,t,e);a.layers=this.layers,this.add(a);const o=new Qe(Xi,qi,t,e);o.layers=this.layers,this.add(o);const l=new Qe(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xh extends Ve{constructor(t,e,n,i,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class g0 extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fi(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:li});r.uniforms.tEquirect.value=e;const a=new zt(i,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=Dn),new m0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const So=new z,v0=new z,_0=new se;class oi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=So.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(So),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_0.getNormalMatrix(t),i=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new ms,mr=new z;class Za{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,g-d,y-p).normalize(),n[1].setComponents(l+r,f+c,g+d,y+p).normalize(),n[2].setComponents(l+a,f+u,g+m,y+_).normalize(),n[3].setComponents(l-a,f-u,g-m,y-_).normalize(),n[4].setComponents(l-o,f-h,g-v,y-x).normalize(),e===$n)n[5].setComponents(l+o,f+h,g+v,y+x).normalize();else if(e===Nr)n[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(mr.x=i.normal.x>0?t.max.x:t.min.x,mr.y=i.normal.y>0?t.max.y:t.min.y,mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function x0(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class un extends Ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*f-a;for(let x=0;x<c;x++){const y=x*h-r;m.push(y,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const x=_+c*p,y=_+c*(p+1),N=_+1+c*(p+1),R=_+1+c*p;d.push(x,y,R),d.push(y,N,R)}this.setIndex(d),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,xf=`struct PhysicalMaterial {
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
}`,Mf=`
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,td=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rd=`float getShadowMask() {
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
}`,od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ad=`#ifdef USE_SKINNING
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
#endif`,ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cd=`#ifdef USE_SKINNING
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
#endif`,hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pd=`#ifdef USE_TRANSMISSION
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
#endif`,md=`#ifdef USE_TRANSMISSION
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Md=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yd=`uniform sampler2D t2D;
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
}`,Sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`#include <common>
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
}`,Ad=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cd=`#define DISTANCE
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
}`,Rd=`#define DISTANCE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`uniform float scale;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Ud=`#include <common>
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Fd=`#define LAMBERT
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
}`,Od=`#define LAMBERT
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
}`,zd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,Bd=`#define NORMAL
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
}`,Hd=`#define NORMAL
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
}`,Vd=`#define PHONG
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
}`,Gd=`#define PHONG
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
}`,Wd=`#define STANDARD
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
}`,Xd=`#define STANDARD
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
}`,qd=`#define TOON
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
}`,$d=`#define TOON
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
}`,Yd=`uniform float size;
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
}`,jd=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,Jd=`uniform vec3 color;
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
}`,Kd=`uniform float rotation;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:M0,alphahash_pars_fragment:y0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:w0,alphatest_pars_fragment:E0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:I0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:B0,color_pars_vertex:H0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:$0,emissivemap_fragment:Y0,emissivemap_pars_fragment:j0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tf,envmap_pars_vertex:ef,envmap_physical_pars_fragment:df,envmap_vertex:nf,fog_vertex:sf,fog_pars_vertex:rf,fog_fragment:of,fog_pars_fragment:af,gradientmap_pars_fragment:lf,lightmap_pars_fragment:cf,lights_lambert_fragment:hf,lights_lambert_pars_fragment:uf,lights_pars_begin:ff,lights_toon_fragment:pf,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:vf,lights_physical_fragment:_f,lights_physical_pars_fragment:xf,lights_fragment_begin:Mf,lights_fragment_maps:yf,lights_fragment_end:Sf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:Cf,map_particle_fragment:Rf,map_particle_pars_fragment:Pf,metalnessmap_fragment:Lf,metalnessmap_pars_fragment:If,morphinstance_vertex:Df,morphcolor_vertex:Uf,morphnormal_vertex:Nf,morphtarget_pars_vertex:Ff,morphtarget_vertex:Of,normal_fragment_begin:zf,normal_fragment_maps:kf,normal_pars_fragment:Bf,normal_pars_vertex:Hf,normal_vertex:Vf,normalmap_pars_fragment:Gf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:$f,opaque_fragment:Yf,packing:jf,premultiplied_alpha_fragment:Zf,project_vertex:Jf,dithering_fragment:Kf,dithering_pars_fragment:Qf,roughnessmap_fragment:td,roughnessmap_pars_fragment:ed,shadowmap_pars_fragment:nd,shadowmap_pars_vertex:id,shadowmap_vertex:sd,shadowmask_pars_fragment:rd,skinbase_vertex:od,skinning_pars_vertex:ad,skinning_vertex:ld,skinnormal_vertex:cd,specularmap_fragment:hd,specularmap_pars_fragment:ud,tonemapping_fragment:fd,tonemapping_pars_fragment:dd,transmission_fragment:pd,transmission_pars_fragment:md,uv_pars_fragment:gd,uv_pars_vertex:vd,uv_vertex:_d,worldpos_vertex:xd,background_vert:Md,background_frag:yd,backgroundCube_vert:Sd,backgroundCube_frag:bd,cube_vert:wd,cube_frag:Ed,depth_vert:Td,depth_frag:Ad,distanceRGBA_vert:Cd,distanceRGBA_frag:Rd,equirect_vert:Pd,equirect_frag:Ld,linedashed_vert:Id,linedashed_frag:Dd,meshbasic_vert:Ud,meshbasic_frag:Nd,meshlambert_vert:Fd,meshlambert_frag:Od,meshmatcap_vert:zd,meshmatcap_frag:kd,meshnormal_vert:Bd,meshnormal_frag:Hd,meshphong_vert:Vd,meshphong_frag:Gd,meshphysical_vert:Wd,meshphysical_frag:Xd,meshtoon_vert:qd,meshtoon_frag:$d,points_vert:Yd,points_frag:jd,shadow_vert:Zd,shadow_frag:Jd,sprite_vert:Kd,sprite_frag:Qd},Mt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ln={basic:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ze([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ze([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ze([Mt.points,Mt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ze([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ze([Mt.common,Mt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ze([Mt.sprite,Mt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Ze([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Ze([Mt.lights,Mt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ln.physical={uniforms:Ze([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const gr={r:0,b:0,g:0},_i=new vn,tp=new le;function ep(s,t,e,n,i,r,a){const o=new Xt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const y=m(_);y===null?p(o,l):y&&y.isColor&&(p(y,1),x=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,x){const y=m(x);y&&(y.isCubeTexture||y.mapping===Wr)?(u===void 0&&(u=new zt(new fi(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ls(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(_i)),u.material.toneMapped=ue.getTransfer(y.colorSpace)!==ge,(h!==y||f!==y.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new zt(new un(2,2),new ui({name:"BackgroundMaterial",uniforms:ls(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ue.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(gr,vh(s)),n.buffers.color.setClear(gr.r,gr.g,gr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:g}}function np(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(M,w,D,P,X){let J=!1;const V=h(P,D,w);r!==V&&(r=V,c(r.object)),J=d(M,P,D,X),J&&m(M,P,D,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(M,w,D,P),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,w,D){const P=D.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let J=X[w.id];J===void 0&&(J={},X[w.id]=J);let V=J[P];return V===void 0&&(V=f(l()),J[P]=V),V}function f(M){const w=[],D=[],P=[];for(let X=0;X<e;X++)w[X]=0,D[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,w,D,P){const X=r.attributes,J=w.attributes;let V=0;const W=D.getAttributes();for(const G in W)if(W[G].location>=0){const ot=X[G];let ht=J[G];if(ht===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ot===void 0||ot.attribute!==ht||ht&&ot.data!==ht.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function m(M,w,D,P){const X={},J=w.attributes;let V=0;const W=D.getAttributes();for(const G in W)if(W[G].location>=0){let ot=J[G];ot===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const ht={};ht.attribute=ot,ot&&ot.data&&(ht.data=ot.data),X[G]=ht,V++}r.attributes=X,r.attributesNum=V,r.index=P}function v(){const M=r.newAttributes;for(let w=0,D=M.length;w<D;w++)M[w]=0}function g(M){p(M,0)}function p(M,w){const D=r.newAttributes,P=r.enabledAttributes,X=r.attributeDivisors;D[M]=1,P[M]===0&&(s.enableVertexAttribArray(M),P[M]=1),X[M]!==w&&(s.vertexAttribDivisor(M,w),X[M]=w)}function _(){const M=r.newAttributes,w=r.enabledAttributes;for(let D=0,P=w.length;D<P;D++)w[D]!==M[D]&&(s.disableVertexAttribArray(D),w[D]=0)}function x(M,w,D,P,X,J,V){V===!0?s.vertexAttribIPointer(M,w,D,X,J):s.vertexAttribPointer(M,w,D,P,X,J)}function y(M,w,D,P){v();const X=P.attributes,J=D.getAttributes(),V=w.defaultAttributeValues;for(const W in J){const G=J[W];if(G.location>=0){let Q=X[W];if(Q===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const ot=Q.normalized,ht=Q.itemSize,gt=t.get(Q);if(gt===void 0)continue;const te=gt.buffer,$=gt.type,at=gt.bytesPerElement,yt=$===s.INT||$===s.UNSIGNED_INT||Q.gpuType===Ba;if(Q.isInterleavedBufferAttribute){const lt=Q.data,Ct=lt.stride,xt=Q.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<G.locationSize;Ut++)p(G.location+Ut,lt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)g(G.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ut=0;Ut<G.locationSize;Ut++)x(G.location+Ut,ht/G.locationSize,$,ot,Ct*at,(xt+ht/G.locationSize*Ut)*at,yt)}else{if(Q.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let lt=0;lt<G.locationSize;lt++)x(G.location+lt,ht/G.locationSize,$,ot,ht*at,ht/G.locationSize*lt*at,yt)}}else if(V!==void 0){const ot=V[W];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(G.location,ot);break;case 3:s.vertexAttrib3fv(G.location,ot);break;case 4:s.vertexAttrib4fv(G.location,ot);break;default:s.vertexAttrib1fv(G.location,ot)}}}}_()}function N(){U();for(const M in n){const w=n[M];for(const D in w){const P=w[D];for(const X in P)u(P[X].object),delete P[X];delete w[D]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const w=n[M.id];for(const D in w){const P=w[D];for(const X in P)u(P[X].object),delete P[X];delete w[D]}delete n[M.id]}function I(M){for(const w in n){const D=n[w];if(D[M.id]===void 0)continue;const P=D[M.id];for(const X in P)u(P[X].object),delete P[X];delete D[M.id]}}function U(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ip(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==Tn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const U=I===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Zn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Un&&!U)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:N,maxSamples:R}}function rp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new oi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{const _=r?0:n,x=_*4;let y=p.clippingState||null;l.value=y,y=u(m,f,x,d);for(let N=0;N!==x;++N)y[N]=e[N];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function op(s){let t=new WeakMap;function e(a,o){return o===jo?a.mapping=ss:o===Zo&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===jo||o===Zo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new g0(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class yh extends _h{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,Yl=[.125,.215,.35,.446,.526,.582],Si=20,bo=new yh,jl=new Xt;let wo=null,Eo=0,To=0,Ao=!1;const Mi=(1+Math.sqrt(5))/2,$i=1/Mi,Zl=[new z(-Mi,$i,0),new z(Mi,$i,0),new z(-$i,0,Mi),new z($i,0,Mi),new z(0,Mi,-$i),new z(0,Mi,$i),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wo,Eo,To),this._renderer.xr.enabled=Ao,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:$s,format:Tn,colorSpace:us,depthBuffer:!1},i=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ap(r)),this._blurMaterial=lp(r,t,e)}return i}_compileMaterial(t){const e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,bo)}_sceneToCubeUV(t,e,n,i){const o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(jl),u.toneMapping=ci,u.autoClear=!1;const d=new be({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new zt(new fi,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(jl),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;vr(i,_*x,p>2?x:0,x,x),u.setRenderTarget(i),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ss||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zl[(i-r-1)%Zl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new zt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let _=0;for(let I=0;I<Si;++I){const U=I/v,b=Math.exp(-U*U/2);p.push(b),I===0?_+=b:I<g&&(_+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const y=this._sizeLods[i],N=3*y*(i>x-Ki?i-x+Ki:0),R=4*(this._cubeSize-y);vr(e,N,R,3*y,2*y),l.setRenderTarget(e),l.render(h,bo)}}function ap(s){const t=[],e=[],n=[];let i=s;const r=s-Ki+1+Yl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ki?l=Yl[a-s+Ki-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let R=0;R<d;R++){const I=R%3*2/3-1,U=R>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];_.set(b,v*m*R),x.set(f,g*m*R);const M=[R,R,R,R,R,R];y.set(M,p*m*R)}const N=new Ge;N.setAttribute("position",new je(_,v)),N.setAttribute("uv",new je(x,g)),N.setAttribute("faceIndex",new je(y,p)),t.push(N),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(s,t,e){const n=new Ai(s,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function lp(s,t,e){const n=new Float32Array(Si),i=new z(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ql(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function tc(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function cp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===jo||l===Zo,u=l===ss||l===rs;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Jl(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new Jl(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function up(s,t,e,n){const i={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=h.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const N=_[x+0],R=_[x+1],I=_[x+2];f.push(N,R,R,I,I,N)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const N=x+0,R=x+1,I=x+2;f.push(N,R,R,I,I,N)}}else return;const g=new(uh(f)?gh:mh)(f,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function fp(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pp(s,t,e){const n=new WeakMap,i=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,N=1;y>t.maxTextureSize&&(N=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*N*4*h),I=new dh(R,y,N,h);I.type=Un,I.needsUpdate=!0;const U=x*4;for(let M=0;M<h;M++){const w=g[M],D=p[M],P=_[M],X=y*N*4*M;for(let J=0;J<w.count;J++){const V=J*U;d===!0&&(i.fromBufferAttribute(w,J),R[X+V+0]=i.x,R[X+V+1]=i.y,R[X+V+2]=i.z,R[X+V+3]=0),m===!0&&(i.fromBufferAttribute(D,J),R[X+V+4]=i.x,R[X+V+5]=i.y,R[X+V+6]=i.z,R[X+V+7]=0),v===!0&&(i.fromBufferAttribute(P,J),R[X+V+8]=i.x,R[X+V+9]=i.y,R[X+V+10]=i.z,R[X+V+11]=P.itemSize===4?i.w:1)}}f={count:h,texture:I,size:new vt(y,N)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function mp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Sh extends Ve{constructor(t,e,n,i,r,a,o,l,c,u=es){if(u!==es&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===es&&(n=Ti),n===void 0&&u===as&&(n=os),super(null,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new Ve,ec=new Sh(1,1),wh=new dh,Eh=new t0,Th=new xh,nc=[],ic=[],sc=new Float32Array(16),rc=new Float32Array(9),oc=new Float32Array(4);function gs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=nc[i];if(r===void 0&&(r=new Float32Array(i),nc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qr(s,t){let e=ic[t];e===void 0&&(e=new Int32Array(t),ic[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Mp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;oc.set(n),s.uniformMatrix2fv(this.addr,!1,oc),ze(e,n)}}function yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;rc.set(n),s.uniformMatrix3fv(this.addr,!1,rc),ze(e,n)}}function Sp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;sc.set(n),s.uniformMatrix4fv(this.addr,!1,sc),ze(e,n)}}function bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function Ap(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ec.compareFunction=hh,r=ec):r=bh,e.setTexture2D(t||r,i)}function Ip(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Eh,i)}function Dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Th,i)}function Up(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wh,i)}function Np(s){switch(s){case 5126:return gp;case 35664:return vp;case 35665:return _p;case 35666:return xp;case 35674:return Mp;case 35675:return yp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return wp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return Ap;case 36294:return Cp;case 36295:return Rp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Up}}function Fp(s,t){s.uniform1fv(this.addr,t)}function Op(s,t){const e=gs(t,this.size,2);s.uniform2fv(this.addr,e)}function zp(s,t){const e=gs(t,this.size,3);s.uniform3fv(this.addr,e)}function kp(s,t){const e=gs(t,this.size,4);s.uniform4fv(this.addr,e)}function Bp(s,t){const e=gs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hp(s,t){const e=gs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vp(s,t){const e=gs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Gp(s,t){s.uniform1iv(this.addr,t)}function Wp(s,t){s.uniform2iv(this.addr,t)}function Xp(s,t){s.uniform3iv(this.addr,t)}function qp(s,t){s.uniform4iv(this.addr,t)}function $p(s,t){s.uniform1uiv(this.addr,t)}function Yp(s,t){s.uniform2uiv(this.addr,t)}function jp(s,t){s.uniform3uiv(this.addr,t)}function Zp(s,t){s.uniform4uiv(this.addr,t)}function Jp(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||bh,r[a])}function Kp(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Eh,r[a])}function Qp(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Th,r[a])}function tm(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||wh,r[a])}function em(s){switch(s){case 5126:return Fp;case 35664:return Op;case 35665:return zp;case 35666:return kp;case 35674:return Bp;case 35675:return Hp;case 35676:return Vp;case 5124:case 35670:return Gp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return $p;case 36294:return Yp;case 36295:return jp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}class nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Np(e.type)}}class im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=em(e.type)}}class sm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function ac(s,t){s.seq.push(t),s.map[t.id]=t}function rm(s,t,e){const n=s.name,i=n.length;for(Co.lastIndex=0;;){const r=Co.exec(n),a=Co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ac(e,c===void 0?new nm(o,s,t):new im(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new sm(o),ac(e,h)),e=h}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);rm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function lc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const om=37297;let am=0;function lm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cc=new se;function cm(s){ue._getMatrix(cc,ue.workingColorSpace,s);const t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+lm(s.getShaderSource(t),a)}else return i}function hm(s,t){const e=cm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function um(s,t){let e;switch(t){case Au:e="Linear";break;case Cu:e="Reinhard";break;case Ru:e="Cineon";break;case Pu:e="ACESFilmic";break;case Iu:e="AgX";break;case Du:e="Neutral";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new z;function fm(){ue.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function pm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ls(s){return s!==""}function uc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(s){return s.replace(gm,_m)}const vm=new Map;function _m(s,t){let e=oe[t];if(e===void 0){const n=vm.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(s){return s.replace(xm,Mm)}function Mm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ym(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ou?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function wm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ka:t="ENVMAP_BLENDING_MULTIPLY";break;case Eu:t="ENVMAP_BLENDING_MIX";break;case Tu:t="ENVMAP_BLENDING_ADD";break}return t}function Em(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ym(e),c=Sm(e),u=bm(e),h=wm(e),f=Em(e),d=dm(e),m=pm(r),v=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ls).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(g=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?oe.tonemapping_pars_fragment:"",e.toneMapping!==ci?um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Ea(a),a=uc(a,e),a=fc(a,e),o=Ea(o),o=uc(o,e),o=fc(o,e),a=dc(a),o=dc(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+a,y=_+p+o,N=lc(i,i.VERTEX_SHADER,x),R=lc(i,i.FRAGMENT_SHADER,y);i.attachShader(v,N),i.attachShader(v,R),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function I(w){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),P=i.getShaderInfoLog(N).trim(),X=i.getShaderInfoLog(R).trim();let J=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,N,R);else{const W=hc(i,N,"vertex"),G=hc(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+W+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||X==="")&&(V=!1);V&&(w.diagnostics={runnable:J,programLog:D,vertexShader:{log:P,prefix:g},fragmentShader:{log:X,prefix:p}})}i.deleteShader(N),i.deleteShader(R),U=new Dr(i,v),b=mm(i,v)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,om)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=am++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=R,this}let Am=0;class Cm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rm(t),e.set(t,n)),n}}class Rm{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}}function Pm(s,t,e,n,i,r,a){const o=new ja,l=new Cm,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,w,D,P){const X=D.fog,J=P.geometry,V=b.isMeshStandardMaterial?D.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),G=W&&W.mapping===Wr?W.image.height:null,Q=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ot=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ht=ot!==void 0?ot.length:0;let gt=0;J.morphAttributes.position!==void 0&&(gt=1),J.morphAttributes.normal!==void 0&&(gt=2),J.morphAttributes.color!==void 0&&(gt=3);let te,$,at,yt;if(Q){const me=Ln[Q];te=me.vertexShader,$=me.fragmentShader}else te=b.vertexShader,$=b.fragmentShader,l.update(b),at=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const lt=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),xt=P.isInstancedMesh===!0,Ut=P.isBatchedMesh===!0,Qt=!!b.map,st=!!b.matcap,ft=!!W,L=!!b.aoMap,Ot=!!b.lightMap,ut=!!b.bumpMap,Tt=!!b.normalMap,_t=!!b.displacementMap,$t=!!b.emissiveMap,Pt=!!b.metalnessMap,T=!!b.roughnessMap,S=b.anisotropy>0,q=b.clearcoat>0,nt=b.dispersion>0,ct=b.iridescence>0,it=b.sheen>0,kt=b.transmission>0,St=S&&!!b.anisotropyMap,Lt=q&&!!b.clearcoatMap,ce=q&&!!b.clearcoatNormalMap,dt=q&&!!b.clearcoatRoughnessMap,Nt=ct&&!!b.iridescenceMap,Yt=ct&&!!b.iridescenceThicknessMap,jt=it&&!!b.sheenColorMap,Ft=it&&!!b.sheenRoughnessMap,he=!!b.specularMap,re=!!b.specularColorMap,_e=!!b.specularIntensityMap,k=kt&&!!b.transmissionMap,bt=kt&&!!b.thicknessMap,tt=!!b.gradientMap,rt=!!b.alphaMap,At=b.alphaTest>0,wt=!!b.alphaHash,ee=!!b.extensions;let Ae=ci;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ae=s.toneMapping);const We={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:$,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&P._colorsTexture!==null,instancing:xt,instancingColor:xt&&P.instanceColor!==null,instancingMorph:xt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:us,alphaToCoverage:!!b.alphaToCoverage,map:Qt,matcap:st,envMap:ft,envMapMode:ft&&W.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Ot,bumpMap:ut,normalMap:Tt,displacementMap:f&&_t,emissiveMap:$t,normalMapObjectSpace:Tt&&b.normalMapType===Ou,normalMapTangentSpace:Tt&&b.normalMapType===$a,metalnessMap:Pt,roughnessMap:T,anisotropy:S,anisotropyMap:St,clearcoat:q,clearcoatMap:Lt,clearcoatNormalMap:ce,clearcoatRoughnessMap:dt,dispersion:nt,iridescence:ct,iridescenceMap:Nt,iridescenceThicknessMap:Yt,sheen:it,sheenColorMap:jt,sheenRoughnessMap:Ft,specularMap:he,specularColorMap:re,specularIntensityMap:_e,transmission:kt,transmissionMap:k,thicknessMap:bt,gradientMap:tt,opaque:b.transparent===!1&&b.blending===ts&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:At,alphaHash:wt,combine:b.combine,mapUv:Qt&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:Ot&&v(b.lightMap.channel),bumpMapUv:ut&&v(b.bumpMap.channel),normalMapUv:Tt&&v(b.normalMap.channel),displacementMapUv:_t&&v(b.displacementMap.channel),emissiveMapUv:$t&&v(b.emissiveMap.channel),metalnessMapUv:Pt&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:St&&v(b.anisotropyMap.channel),clearcoatMapUv:Lt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(b.sheenRoughnessMap.channel),specularMapUv:he&&v(b.specularMap.channel),specularColorMapUv:re&&v(b.specularColorMap.channel),specularIntensityMapUv:_e&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:bt&&v(b.thicknessMap.channel),alphaMapUv:rt&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Tt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!J.attributes.uv&&(Qt||rt),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ct,skinning:P.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Qt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:$t&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===sn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&b.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const w in b.defines)M.push(w),M.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=m[b.type];let w;if(M){const D=Ln[M];w=f0.clone(D.uniforms)}else w=b.uniforms;return w}function N(b,M){let w;for(let D=0,P=u.length;D<P;D++){const X=u[D];if(X.cacheKey===M){w=X,++w.usedTimes;break}}return w===void 0&&(w=new Tm(s,M,b,r),u.push(w)),w}function R(b){if(--b.usedTimes===0){const M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function I(b){l.remove(b)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:N,releaseProgram:R,releaseShaderCache:I,programs:u,dispose:U}}function Lm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Im(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,f,d,m,v,g){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},s[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function o(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Im),n.length>1&&n.sort(f||mc),i.length>1&&i.sort(f||mc)}function u(){for(let h=t,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function Dm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new gc,s.set(n,[a])):i>=r.length?(a=new gc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Um(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Xt};break;case"SpotLight":e={position:new z,direction:new z,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function Nm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Fm=0;function Om(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zm(s){const t=new Um,e=Nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const i=new z,r=new le,a=new le;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,y=0,N=0,R=0,I=0;c.sort(Om);for(let b=0,M=c.length;b<M;b++){const w=c[b],D=w.color,P=w.intensity,X=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=D.r*P,h+=D.g*P,f+=D.b*P;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],P);I++}else if(w.isDirectionalLight){const V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,G=e.get(w);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=w.shadow.matrix,_++}n.directional[d]=V,d++}else if(w.isSpotLight){const V=t.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(D).multiplyScalar(P),V.distance=X,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[v]=V;const W=w.shadow;if(w.map&&(n.spotLightMap[N]=w.map,N++,W.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[v]=W.matrix,w.castShadow){const G=e.get(w);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=J,y++}v++}else if(w.isRectAreaLight){const V=t.get(w);V.color.copy(D).multiplyScalar(P),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=V,g++}else if(w.isPointLight){const V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){const W=w.shadow,G=e.get(w);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=w.shadow.matrix,x++}n.point[m]=V,m++}else if(w.isHemisphereLight){const V=t.get(w);V.skyColor.copy(w.color).multiplyScalar(P),V.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==_||U.numPointShadows!==x||U.numSpotShadows!==y||U.numSpotMaps!==N||U.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+N-R,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,U.directionalLength=d,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=_,U.numPointShadows=x,U.numSpotShadows=y,U.numSpotMaps=N,U.numLightProbes=I,n.version=Fm++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function vc(s){const t=new zm(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function km(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new vc(s),t.set(i,[o])):r>=a.length?(o=new vc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Bm extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hm extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`;function Wm(s,t,e){let n=new Za;const i=new vt,r=new vt,a=new Ce,o=new Bm({depthPacking:Fu}),l=new Hm,c={},u=e.maxTextureSize,h={[hi]:rn,[rn]:hi,[sn]:sn},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Vm,fragmentShader:Gm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ge;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new zt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let p=this.type;this.render=function(R,I,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),D=s.state;D.setBlending(li),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const P=p!==Gn&&this.type===Gn,X=p===Gn&&this.type!==Gn;for(let J=0,V=R.length;J<V;J++){const W=R[J],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||P===!0||X===!0){const ht=this.type!==Gn?{minFilter:fn,magFilter:fn}:{};G.map!==null&&G.map.dispose(),G.map=new Ai(i.x,i.y,ht),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ot=G.getViewportCount();for(let ht=0;ht<ot;ht++){const gt=G.getViewport(ht);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),D.viewport(a),G.updateMatrices(W,ht),n=G.getFrustum(),y(I,U,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&_(G,U),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,w)};function _(R,I){const U=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ai(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(I,null,U,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(I,null,U,d,v,null)}function x(R,I,U,b){let M=null;const w=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)M=w;else if(M=U.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const D=M.uuid,P=I.uuid;let X=c[D];X===void 0&&(X={},c[D]=X);let J=X[P];J===void 0&&(J=M.clone(),X[P]=J,I.addEventListener("dispose",N)),M=J}if(M.visible=I.visible,M.wireframe=I.wireframe,b===Gn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=s.properties.get(M);D.light=U}return M}function y(R,I,U,b,M){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Gn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const P=t.update(R),X=R.material;if(Array.isArray(X)){const J=P.groups;for(let V=0,W=J.length;V<W;V++){const G=J[V],Q=X[G.materialIndex];if(Q&&Q.visible){const ot=x(R,Q,b,M);R.onBeforeShadow(s,R,I,U,P,ot,G),s.renderBufferDirect(U,null,P,ot,R,G),R.onAfterShadow(s,R,I,U,P,ot,G)}}}else if(X.visible){const J=x(R,X,b,M);R.onBeforeShadow(s,R,I,U,P,J,null),s.renderBufferDirect(U,null,P,J,R,null),R.onAfterShadow(s,R,I,U,P,J,null)}}const D=R.children;for(let P=0,X=D.length;P<X;P++)y(D[P],I,U,b,M)}function N(R){R.target.removeEventListener("dispose",N);for(const U in c){const b=c[U],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Xm={[Vo]:Go,[Wo]:$o,[Xo]:Yo,[is]:qo,[Go]:Vo,[$o]:Wo,[Yo]:Xo,[qo]:is};function qm(s,t){function e(){let k=!1;const bt=new Ce;let tt=null;const rt=new Ce(0,0,0,0);return{setMask:function(At){tt!==At&&!k&&(s.colorMask(At,At,At,At),tt=At)},setLocked:function(At){k=At},setClear:function(At,wt,ee,Ae,We){We===!0&&(At*=Ae,wt*=Ae,ee*=Ae),bt.set(At,wt,ee,Ae),rt.equals(bt)===!1&&(s.clearColor(At,wt,ee,Ae),rt.copy(bt))},reset:function(){k=!1,tt=null,rt.set(-1,0,0,0)}}}function n(){let k=!1,bt=!1,tt=null,rt=null,At=null;return{setReversed:function(wt){if(bt!==wt){const ee=t.get("EXT_clip_control");bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ae=At;At=null,this.setClear(Ae)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?lt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(wt){tt!==wt&&!k&&(s.depthMask(wt),tt=wt)},setFunc:function(wt){if(bt&&(wt=Xm[wt]),rt!==wt){switch(wt){case Vo:s.depthFunc(s.NEVER);break;case Go:s.depthFunc(s.ALWAYS);break;case Wo:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Xo:s.depthFunc(s.EQUAL);break;case qo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=wt}},setLocked:function(wt){k=wt},setClear:function(wt){At!==wt&&(bt&&(wt=1-wt),s.clearDepth(wt),At=wt)},reset:function(){k=!1,tt=null,rt=null,At=null,bt=!1}}}function i(){let k=!1,bt=null,tt=null,rt=null,At=null,wt=null,ee=null,Ae=null,We=null;return{setTest:function(me){k||(me?lt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(me){bt!==me&&!k&&(s.stencilMask(me),bt=me)},setFunc:function(me,_n,Fn){(tt!==me||rt!==_n||At!==Fn)&&(s.stencilFunc(me,_n,Fn),tt=me,rt=_n,At=Fn)},setOp:function(me,_n,Fn){(wt!==me||ee!==_n||Ae!==Fn)&&(s.stencilOp(me,_n,Fn),wt=me,ee=_n,Ae=Fn)},setLocked:function(me){k=me},setClear:function(me){We!==me&&(s.clearStencil(me),We=me)},reset:function(){k=!1,bt=null,tt=null,rt=null,At=null,wt=null,ee=null,Ae=null,We=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,y=null,N=null,R=null,I=new Xt(0,0,0),U=0,b=!1,M=null,w=null,D=null,P=null,X=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=W>=2);let Q=null,ot={};const ht=s.getParameter(s.SCISSOR_BOX),gt=s.getParameter(s.VIEWPORT),te=new Ce().fromArray(ht),$=new Ce().fromArray(gt);function at(k,bt,tt,rt){const At=new Uint8Array(4),wt=s.createTexture();s.bindTexture(k,wt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ee=0;ee<tt;ee++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(bt+ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return wt}const yt={};yt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(is),ut(!1),Tt(Sl),lt(s.CULL_FACE),L(li);function lt(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function Ct(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function xt(k,bt){return h[k]!==bt?(s.bindFramebuffer(k,bt),h[k]=bt,k===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=bt),k===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function Ut(k,bt){let tt=d,rt=!1;if(k){tt=f.get(bt),tt===void 0&&(tt=[],f.set(bt,tt));const At=k.textures;if(tt.length!==At.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,ee=At.length;wt<ee;wt++)tt[wt]=s.COLOR_ATTACHMENT0+wt;tt.length=At.length,rt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(tt)}function Qt(k){return m!==k?(s.useProgram(k),m=k,!0):!1}const st={[yi]:s.FUNC_ADD,[lu]:s.FUNC_SUBTRACT,[cu]:s.FUNC_REVERSE_SUBTRACT};st[hu]=s.MIN,st[uu]=s.MAX;const ft={[fu]:s.ZERO,[du]:s.ONE,[pu]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[Mu]:s.SRC_ALPHA_SATURATE,[_u]:s.DST_COLOR,[gu]:s.DST_ALPHA,[mu]:s.ONE_MINUS_SRC_COLOR,[Ho]:s.ONE_MINUS_SRC_ALPHA,[xu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[yu]:s.CONSTANT_COLOR,[Su]:s.ONE_MINUS_CONSTANT_COLOR,[bu]:s.CONSTANT_ALPHA,[wu]:s.ONE_MINUS_CONSTANT_ALPHA};function L(k,bt,tt,rt,At,wt,ee,Ae,We,me){if(k===li){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),k!==au){if(k!==g||me!==b){if((p!==yi||y!==yi)&&(s.blendEquation(s.FUNC_ADD),p=yi,y=yi),me)switch(k){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bl:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,x=null,N=null,R=null,I.set(0,0,0),U=0,g=k,b=me}return}At=At||bt,wt=wt||tt,ee=ee||rt,(bt!==p||At!==y)&&(s.blendEquationSeparate(st[bt],st[At]),p=bt,y=At),(tt!==_||rt!==x||wt!==N||ee!==R)&&(s.blendFuncSeparate(ft[tt],ft[rt],ft[wt],ft[ee]),_=tt,x=rt,N=wt,R=ee),(Ae.equals(I)===!1||We!==U)&&(s.blendColor(Ae.r,Ae.g,Ae.b,We),I.copy(Ae),U=We),g=k,b=!1}function Ot(k,bt){k.side===sn?Ct(s.CULL_FACE):lt(s.CULL_FACE);let tt=k.side===rn;bt&&(tt=!tt),ut(tt),k.blending===ts&&k.transparent===!1?L(li):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const rt=k.stencilWrite;o.setTest(rt),rt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function Tt(k){k!==su?(lt(s.CULL_FACE),k!==w&&(k===Sl?s.cullFace(s.BACK):k===ru?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),w=k}function _t(k){k!==D&&(V&&s.lineWidth(k),D=k)}function $t(k,bt,tt){k?(lt(s.POLYGON_OFFSET_FILL),(P!==bt||X!==tt)&&(s.polygonOffset(bt,tt),P=bt,X=tt)):Ct(s.POLYGON_OFFSET_FILL)}function Pt(k){k?lt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function T(k){k===void 0&&(k=s.TEXTURE0+J-1),Q!==k&&(s.activeTexture(k),Q=k)}function S(k,bt,tt){tt===void 0&&(Q===null?tt=s.TEXTURE0+J-1:tt=Q);let rt=ot[tt];rt===void 0&&(rt={type:void 0,texture:void 0},ot[tt]=rt),(rt.type!==k||rt.texture!==bt)&&(Q!==tt&&(s.activeTexture(tt),Q=tt),s.bindTexture(k,bt||yt[k]),rt.type=k,rt.texture=bt)}function q(){const k=ot[Q];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(k){te.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function Ft(k){$.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function he(k,bt){let tt=c.get(bt);tt===void 0&&(tt=new WeakMap,c.set(bt,tt));let rt=tt.get(k);rt===void 0&&(rt=s.getUniformBlockIndex(bt,k.name),tt.set(k,rt))}function re(k,bt){const rt=c.get(bt).get(k);l.get(bt)!==rt&&(s.uniformBlockBinding(bt,rt,k.__bindingPointIndex),l.set(bt,rt))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Q=null,ot={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,y=null,N=null,R=null,I=new Xt(0,0,0),U=0,b=!1,M=null,w=null,D=null,P=null,X=null,te.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ct,bindFramebuffer:xt,drawBuffers:Ut,useProgram:Qt,setBlending:L,setMaterial:Ot,setFlipSided:ut,setCullFace:Tt,setLineWidth:_t,setPolygonOffset:$t,setScissorTest:Pt,activeTexture:T,bindTexture:S,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ct,texImage2D:Nt,texImage3D:Yt,updateUBOMapping:he,uniformBlockBinding:re,texStorage2D:ce,texStorage3D:dt,texSubImage2D:it,texSubImage3D:kt,compressedTexSubImage2D:St,compressedTexSubImage3D:Lt,scissor:jt,viewport:Ft,reset:_e}}function _c(s,t,e,n){const i=$m(n);switch(e){case sh:return s*t;case oh:return s*t;case ah:return s*t*2;case Ga:return s*t/i.components*i.byteLength;case Wa:return s*t/i.components*i.byteLength;case lh:return s*t*2/i.components*i.byteLength;case Xa:return s*t*2/i.components*i.byteLength;case rh:return s*t*3/i.components*i.byteLength;case Tn:return s*t*4/i.components*i.byteLength;case qa:return s*t*4/i.components*i.byteLength;case Cr:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(s,16)*Math.max(t,8)/4;case Ko:case ta:return Math.max(s,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ir:case xa:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ch:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(s){switch(s){case Zn:case eh:return{byteLength:1,components:1};case zs:case nh:case $s:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Ti:case Ba:case Un:return{byteLength:4,components:1};case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ym(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return d?new OffscreenCanvas(T,S):ks("canvas")}function v(T,S,q){let nt=1;const ct=Pt(T);if((ct.width>q||ct.height>q)&&(nt=q/Math.max(ct.width,ct.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const it=Math.floor(nt*ct.width),kt=Math.floor(nt*ct.height);h===void 0&&(h=m(it,kt));const St=S?m(it,kt):h;return St.width=it,St.height=kt,St.getContext("2d").drawImage(T,0,0,it,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+kt+")."),St}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(T,S,q,nt,ct=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let it=S;if(S===s.RED&&(q===s.FLOAT&&(it=s.R32F),q===s.HALF_FLOAT&&(it=s.R16F),q===s.UNSIGNED_BYTE&&(it=s.R8)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.R8UI),q===s.UNSIGNED_SHORT&&(it=s.R16UI),q===s.UNSIGNED_INT&&(it=s.R32UI),q===s.BYTE&&(it=s.R8I),q===s.SHORT&&(it=s.R16I),q===s.INT&&(it=s.R32I)),S===s.RG&&(q===s.FLOAT&&(it=s.RG32F),q===s.HALF_FLOAT&&(it=s.RG16F),q===s.UNSIGNED_BYTE&&(it=s.RG8)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RG8UI),q===s.UNSIGNED_SHORT&&(it=s.RG16UI),q===s.UNSIGNED_INT&&(it=s.RG32UI),q===s.BYTE&&(it=s.RG8I),q===s.SHORT&&(it=s.RG16I),q===s.INT&&(it=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGB8UI),q===s.UNSIGNED_SHORT&&(it=s.RGB16UI),q===s.UNSIGNED_INT&&(it=s.RGB32UI),q===s.BYTE&&(it=s.RGB8I),q===s.SHORT&&(it=s.RGB16I),q===s.INT&&(it=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),q===s.UNSIGNED_INT&&(it=s.RGBA32UI),q===s.BYTE&&(it=s.RGBA8I),q===s.SHORT&&(it=s.RGBA16I),q===s.INT&&(it=s.RGBA32I)),S===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),S===s.RGBA){const kt=ct?Xr:ue.getTransfer(nt);q===s.FLOAT&&(it=s.RGBA32F),q===s.HALF_FLOAT&&(it=s.RGBA16F),q===s.UNSIGNED_BYTE&&(it=kt===ge?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(T,S){let q;return T?S===null||S===Ti||S===os?q=s.DEPTH24_STENCIL8:S===Un?q=s.DEPTH32F_STENCIL8:S===zs&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===os?q=s.DEPTH_COMPONENT24:S===Un?q=s.DEPTH_COMPONENT32F:S===zs&&(q=s.DEPTH_COMPONENT16),q}function N(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==fn&&T.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function R(T){const S=T.target;S.removeEventListener("dispose",R),U(S),S.isVideoTexture&&u.delete(S)}function I(T){const S=T.target;S.removeEventListener("dispose",I),M(S)}function U(T){const S=n.get(T);if(S.__webglInit===void 0)return;const q=T.source,nt=f.get(q);if(nt){const ct=nt[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(T),Object.keys(nt).length===0&&f.delete(q)}n.remove(T)}function b(T){const S=n.get(T);s.deleteTexture(S.__webglTexture);const q=T.source,nt=f.get(q);delete nt[S.__cacheKey],a.memory.textures--}function M(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ct=0;ct<S.__webglFramebuffer[nt].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[nt][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)s.deleteFramebuffer(S.__webglFramebuffer[nt]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=T.textures;for(let nt=0,ct=q.length;nt<ct;nt++){const it=n.get(q[nt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(q[nt])}n.remove(T)}let w=0;function D(){w=0}function P(){const T=w;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),w+=1,T}function X(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function J(T,S){const q=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){const nt=T.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,T,S);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function V(T,S){const q=n.get(T);if(T.version>0&&q.__version!==T.version){$(q,T,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function W(T,S){const q=n.get(T);if(T.version>0&&q.__version!==T.version){$(q,T,S);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function G(T,S){const q=n.get(T);if(T.version>0&&q.__version!==T.version){at(q,T,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}const Q={[Os]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[Jo]:s.MIRRORED_REPEAT},ot={[fn]:s.NEAREST,[Uu]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[Dn]:s.LINEAR,[Qr]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},ht={[zu]:s.NEVER,[Wu]:s.ALWAYS,[ku]:s.LESS,[hh]:s.LEQUAL,[Bu]:s.EQUAL,[Gu]:s.GEQUAL,[Hu]:s.GREATER,[Vu]:s.NOTEQUAL};function gt(T,S){if(S.type===Un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===Qr||S.magFilter===Ks||S.magFilter===wi||S.minFilter===Dn||S.minFilter===Qr||S.minFilter===Ks||S.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Q[S.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Q[S.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Q[S.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ot[S.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Ks&&S.minFilter!==wi||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(T,S){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",R));const nt=S.source;let ct=f.get(nt);ct===void 0&&(ct={},f.set(nt,ct));const it=X(S);if(it!==T.__cacheKey){ct[it]===void 0&&(ct[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ct[it].usedTimes++;const kt=ct[T.__cacheKey];kt!==void 0&&(ct[T.__cacheKey].usedTimes--,kt.usedTimes===0&&b(S)),T.__cacheKey=it,T.__webglTexture=ct[it].texture}return q}function $(T,S,q){let nt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=s.TEXTURE_3D);const ct=te(T,S),it=S.source;e.bindTexture(nt,T.__webglTexture,s.TEXTURE0+q);const kt=n.get(it);if(it.version!==kt.__version||ct===!0){e.activeTexture(s.TEXTURE0+q);const St=ue.getPrimaries(ue.workingColorSpace),Lt=S.colorSpace===ai?null:ue.getPrimaries(S.colorSpace),ce=S.colorSpace===ai||St===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let dt=v(S.image,!1,i.maxTextureSize);dt=$t(S,dt);const Nt=r.convert(S.format,S.colorSpace),Yt=r.convert(S.type);let jt=x(S.internalFormat,Nt,Yt,S.colorSpace,S.isVideoTexture);gt(nt,S);let Ft;const he=S.mipmaps,re=S.isVideoTexture!==!0,_e=kt.__version===void 0||ct===!0,k=it.dataReady,bt=N(S,dt);if(S.isDepthTexture)jt=y(S.format===as,S.type),_e&&(re?e.texStorage2D(s.TEXTURE_2D,1,jt,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,jt,dt.width,dt.height,0,Nt,Yt,null));else if(S.isDataTexture)if(he.length>0){re&&_e&&e.texStorage2D(s.TEXTURE_2D,bt,jt,he[0].width,he[0].height);for(let tt=0,rt=he.length;tt<rt;tt++)Ft=he[tt],re?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(s.TEXTURE_2D,tt,jt,Ft.width,Ft.height,0,Nt,Yt,Ft.data);S.generateMipmaps=!1}else re?(_e&&e.texStorage2D(s.TEXTURE_2D,bt,jt,dt.width,dt.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,Nt,Yt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,jt,dt.width,dt.height,0,Nt,Yt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){re&&_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,jt,he[0].width,he[0].height,dt.depth);for(let tt=0,rt=he.length;tt<rt;tt++)if(Ft=he[tt],S.format!==Tn)if(Nt!==null)if(re){if(k)if(S.layerUpdates.size>0){const At=_c(Ft.width,Ft.height,S.format,S.type);for(const wt of S.layerUpdates){const ee=Ft.data.subarray(wt*At/Ft.data.BYTES_PER_ELEMENT,(wt+1)*At/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,wt,Ft.width,Ft.height,1,Nt,ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Ft.width,Ft.height,dt.depth,Nt,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,jt,Ft.width,Ft.height,dt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Ft.width,Ft.height,dt.depth,Nt,Yt,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,jt,Ft.width,Ft.height,dt.depth,0,Nt,Yt,Ft.data)}else{re&&_e&&e.texStorage2D(s.TEXTURE_2D,bt,jt,he[0].width,he[0].height);for(let tt=0,rt=he.length;tt<rt;tt++)Ft=he[tt],S.format!==Tn?Nt!==null?re?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(s.TEXTURE_2D,tt,jt,Ft.width,Ft.height,0,Nt,Yt,Ft.data)}else if(S.isDataArrayTexture)if(re){if(_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,jt,dt.width,dt.height,dt.depth),k)if(S.layerUpdates.size>0){const tt=_c(dt.width,dt.height,S.format,S.type);for(const rt of S.layerUpdates){const At=dt.data.subarray(rt*tt/dt.data.BYTES_PER_ELEMENT,(rt+1)*tt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,Nt,Yt,At)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Nt,Yt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,jt,dt.width,dt.height,dt.depth,0,Nt,Yt,dt.data);else if(S.isData3DTexture)re?(_e&&e.texStorage3D(s.TEXTURE_3D,bt,jt,dt.width,dt.height,dt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Nt,Yt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,jt,dt.width,dt.height,dt.depth,0,Nt,Yt,dt.data);else if(S.isFramebufferTexture){if(_e)if(re)e.texStorage2D(s.TEXTURE_2D,bt,jt,dt.width,dt.height);else{let tt=dt.width,rt=dt.height;for(let At=0;At<bt;At++)e.texImage2D(s.TEXTURE_2D,At,jt,tt,rt,0,Nt,Yt,null),tt>>=1,rt>>=1}}else if(he.length>0){if(re&&_e){const tt=Pt(he[0]);e.texStorage2D(s.TEXTURE_2D,bt,jt,tt.width,tt.height)}for(let tt=0,rt=he.length;tt<rt;tt++)Ft=he[tt],re?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Nt,Yt,Ft):e.texImage2D(s.TEXTURE_2D,tt,jt,Nt,Yt,Ft);S.generateMipmaps=!1}else if(re){if(_e){const tt=Pt(dt);e.texStorage2D(s.TEXTURE_2D,bt,jt,tt.width,tt.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,Yt,dt)}else e.texImage2D(s.TEXTURE_2D,0,jt,Nt,Yt,dt);g(S)&&p(nt),kt.__version=it.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function at(T,S,q){if(S.image.length!==6)return;const nt=te(T,S),ct=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+q);const it=n.get(ct);if(ct.version!==it.__version||nt===!0){e.activeTexture(s.TEXTURE0+q);const kt=ue.getPrimaries(ue.workingColorSpace),St=S.colorSpace===ai?null:ue.getPrimaries(S.colorSpace),Lt=S.colorSpace===ai||kt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const ce=S.isCompressedTexture||S.image[0].isCompressedTexture,dt=S.image[0]&&S.image[0].isDataTexture,Nt=[];for(let rt=0;rt<6;rt++)!ce&&!dt?Nt[rt]=v(S.image[rt],!0,i.maxCubemapSize):Nt[rt]=dt?S.image[rt].image:S.image[rt],Nt[rt]=$t(S,Nt[rt]);const Yt=Nt[0],jt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),he=x(S.internalFormat,jt,Ft,S.colorSpace),re=S.isVideoTexture!==!0,_e=it.__version===void 0||nt===!0,k=ct.dataReady;let bt=N(S,Yt);gt(s.TEXTURE_CUBE_MAP,S);let tt;if(ce){re&&_e&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,he,Yt.width,Yt.height);for(let rt=0;rt<6;rt++){tt=Nt[rt].mipmaps;for(let At=0;At<tt.length;At++){const wt=tt[At];S.format!==Tn?jt!==null?re?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,wt.width,wt.height,jt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,he,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,wt.width,wt.height,jt,Ft,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,he,wt.width,wt.height,0,jt,Ft,wt.data)}}}else{if(tt=S.mipmaps,re&&_e){tt.length>0&&bt++;const rt=Pt(Nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,he,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){re?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt[rt].width,Nt[rt].height,jt,Ft,Nt[rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,he,Nt[rt].width,Nt[rt].height,0,jt,Ft,Nt[rt].data);for(let At=0;At<tt.length;At++){const ee=tt[At].image[rt].image;re?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,ee.width,ee.height,jt,Ft,ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,he,ee.width,ee.height,0,jt,Ft,ee.data)}}else{re?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,jt,Ft,Nt[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,he,jt,Ft,Nt[rt]);for(let At=0;At<tt.length;At++){const wt=tt[At];re?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,jt,Ft,wt.image[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,he,jt,Ft,wt.image[rt])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),it.__version=ct.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function yt(T,S,q,nt,ct,it){const kt=r.convert(q.format,q.colorSpace),St=r.convert(q.type),Lt=x(q.internalFormat,kt,St,q.colorSpace),ce=n.get(S),dt=n.get(q);if(dt.__renderTarget=S,!ce.__hasExternalTextures){const Nt=Math.max(1,S.width>>it),Yt=Math.max(1,S.height>>it);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,Lt,Nt,Yt,S.depth,0,kt,St,null):e.texImage2D(ct,it,Lt,Nt,Yt,0,kt,St,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,ct,dt.__webglTexture,0,ut(S)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,ct,dt.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(T,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,T),S.depthBuffer){const nt=S.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,it=y(S.stencilBuffer,ct),kt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=ut(S);Tt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,it,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,T)}else{const nt=S.textures;for(let ct=0;ct<nt.length;ct++){const it=nt[ct],kt=r.convert(it.format,it.colorSpace),St=r.convert(it.type),Lt=x(it.internalFormat,kt,St,it.colorSpace),ce=ut(S);q&&Tt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,Lt,S.width,S.height):Tt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,Lt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);const ct=nt.__webglTexture,it=ut(S);if(S.depthTexture.format===es)Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(S.depthTexture.format===as)Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function xt(T){const S=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const nt=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){const ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=nt}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,T)}else if(q){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=s.createRenderbuffer(),lt(S.__webglDepthbuffer[nt],T,!1);else{const ct=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),lt(S.__webglDepthbuffer,T,!1);else{const nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(T,S,q){const nt=n.get(T);S!==void 0&&yt(nt.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&xt(T)}function Qt(T){const S=T.texture,q=n.get(T),nt=n.get(S);T.addEventListener("dispose",I);const ct=T.textures,it=T.isWebGLCubeRenderTarget===!0,kt=ct.length>1;if(kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=S.version,a.memory.textures++),it){q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[St]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)q.__webglFramebuffer[St][Lt]=s.createFramebuffer()}else q.__webglFramebuffer[St]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)q.__webglFramebuffer[St]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(kt)for(let St=0,Lt=ct.length;St<Lt;St++){const ce=n.get(ct[St]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Tt(T)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let St=0;St<ct.length;St++){const Lt=ct[St];q.__webglColorRenderbuffer[St]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[St]);const ce=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),Nt=x(Lt.internalFormat,ce,dt,Lt.colorSpace,T.isXRRenderTarget===!0),Yt=ut(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,Nt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,q.__webglColorRenderbuffer[St])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(q.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),gt(s.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)yt(q.__webglFramebuffer[St][Lt],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt);else yt(q.__webglFramebuffer[St],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let St=0,Lt=ct.length;St<Lt;St++){const ce=ct[St],dt=n.get(ce);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),gt(s.TEXTURE_2D,ce),yt(q.__webglFramebuffer,T,ce,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,0),g(ce)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let St=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(St=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(St,nt.__webglTexture),gt(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)yt(q.__webglFramebuffer[Lt],T,S,s.COLOR_ATTACHMENT0,St,Lt);else yt(q.__webglFramebuffer,T,S,s.COLOR_ATTACHMENT0,St,0);g(S)&&p(St),e.unbindTexture()}T.depthBuffer&&xt(T)}function st(T){const S=T.textures;for(let q=0,nt=S.length;q<nt;q++){const ct=S[q];if(g(ct)){const it=_(T),kt=n.get(ct).__webglTexture;e.bindTexture(it,kt),p(it),e.unbindTexture()}}}const ft=[],L=[];function Ot(T){if(T.samples>0){if(Tt(T)===!1){const S=T.textures,q=T.width,nt=T.height;let ct=s.COLOR_BUFFER_BIT;const it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=n.get(T),St=S.length>1;if(St)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),St){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);const ce=n.get(S[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ce,0)}s.blitFramebuffer(0,0,q,nt,0,0,q,nt,ct,s.NEAREST),l===!0&&(ft.length=0,L.length=0,ft.push(s.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ft.push(it),L.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),St)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);const ce=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ce,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ut(T){return Math.min(i.maxSamples,T.samples)}function Tt(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(T){const S=a.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function $t(T,S){const q=T.colorSpace,nt=T.format,ct=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==us&&q!==ai&&(ue.getTransfer(q)===ge?(nt!==Tn||ct!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Ut,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Tt}function jm(s,t){function e(n,i=ai){let r;const a=ue.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return s.BYTE;if(n===nh)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===Ba)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===$s)return s.HALF_FLOAT;if(n===sh)return s.ALPHA;if(n===rh)return s.RGB;if(n===Tn)return s.RGBA;if(n===oh)return s.LUMINANCE;if(n===ah)return s.LUMINANCE_ALPHA;if(n===es)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Ga)return s.RED;if(n===Wa)return s.RED_INTEGER;if(n===lh)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===Cr||n===Rr||n===Pr||n===Lr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===va||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===xa||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===ya||n===Sa||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Zm extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kt extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jm={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`;class t1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:Km,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e1 extends fs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const v=new t1,g=e.getContextAttributes();let p=null,_=null;const x=[],y=[],N=new vt;let R=null;const I=new Qe;I.viewport=new Ce;const U=new Qe;U.viewport=new Ce;const b=[I,U],M=new Zm;let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=x[$];return at===void 0&&(at=new Ro,x[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=x[$];return at===void 0&&(at=new Ro,x[$]=at),at.getGripSpace()},this.getHand=function($){let at=x[$];return at===void 0&&(at=new Ro,x[$]=at),at.getHandSpace()};function P($){const at=y.indexOf($.inputSource);if(at===-1)return;const yt=x[at];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",J);for(let $=0;$<x.length;$++){const at=y[$];at!==null&&(y[$]=null,x[$].disconnect(at))}w=null,D=null,v.reset(),t.setRenderTarget(p),d=null,f=null,h=null,i=null,_=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",X),i.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(N),i.renderState.layers===void 0){const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ai(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,yt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?as:es,yt=g.stencil?os:Ti);const Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(Ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ai(f.textureWidth,f.textureHeight,{format:Tn,type:Zn,depthTexture:new Sh(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J($){for(let at=0;at<$.removed.length;at++){const yt=$.removed[at],lt=y.indexOf(yt);lt>=0&&(y[lt]=null,x[lt].disconnect(yt))}for(let at=0;at<$.added.length;at++){const yt=$.added[at];let lt=y.indexOf(yt);if(lt===-1){for(let xt=0;xt<x.length;xt++)if(xt>=y.length){y.push(yt),lt=xt;break}else if(y[xt]===null){y[xt]=yt,lt=xt;break}if(lt===-1)break}const Ct=x[lt];Ct&&Ct.connect(yt)}}const V=new z,W=new z;function G($,at,yt){V.setFromMatrixPosition(at.matrixWorld),W.setFromMatrixPosition(yt.matrixWorld);const lt=V.distanceTo(W),Ct=at.projectionMatrix.elements,xt=yt.projectionMatrix.elements,Ut=Ct[14]/(Ct[10]-1),Qt=Ct[14]/(Ct[10]+1),st=(Ct[9]+1)/Ct[5],ft=(Ct[9]-1)/Ct[5],L=(Ct[8]-1)/Ct[0],Ot=(xt[8]+1)/xt[0],ut=Ut*L,Tt=Ut*Ot,_t=lt/(-L+Ot),$t=_t*-L;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($t),$.translateZ(_t),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Pt=Ut+_t,T=Qt+_t,S=ut-$t,q=Tt+(lt-$t),nt=st*Qt/T*Pt,ct=ft*Qt/T*Pt;$.projectionMatrix.makePerspective(S,q,nt,ct,Pt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let at=$.near,yt=$.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),M.near=U.near=I.near=at,M.far=U.far=I.far=yt,(w!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,D=M.far),I.layers.mask=$.layers.mask|2,U.layers.mask=$.layers.mask|4,M.layers.mask=I.layers.mask|U.layers.mask;const lt=$.parent,Ct=M.cameras;Q(M,lt);for(let xt=0;xt<Ct.length;xt++)Q(Ct[xt],lt);Ct.length===2?G(M,I,U):M.projectionMatrix.copy(I.projectionMatrix),ot($,M,lt)};function ot($,at,yt){yt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ht=null;function gt($,at){if(u=at.getViewerPose(c||a),m=at,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let lt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let xt=0;xt<yt.length;xt++){const Ut=yt[xt];let Qt=null;if(d!==null)Qt=d.getViewport(Ut);else{const ft=h.getViewSubImage(f,Ut);Qt=ft.viewport,xt===0&&(t.setRenderTargetTextures(_,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(_))}let st=b[xt];st===void 0&&(st=new Qe,st.layers.enable(xt),st.viewport=new Ce,b[xt]=st),st.matrix.fromArray(Ut.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ut.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),xt===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(st)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const xt=h.getDepthInformation(yt[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let yt=0;yt<x.length;yt++){const lt=y[yt],Ct=x[yt];lt!==null&&Ct!==void 0&&Ct.update(lt,at,c||a)}ht&&ht($,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}const te=new Mh;te.setAnimationLoop(gt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}}const xi=new vn,n1=new le;function i1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,xi.copy(y),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),g.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(xi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s1(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(m(_),y=u(_),i[_.id]=y,_.addEventListener("dispose",g));const N=x.program;n.updateUBOMapping(_,N);const R=t.render.frame;r[_.id]!==R&&(f(_),r[_.id]=R)}function u(_){const x=h();_.__bindingPointIndex=x;const y=s.createBuffer(),N=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,N,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=i[_.id],y=_.uniforms,N=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let R=0,I=y.length;R<I;R++){const U=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,M=U.length;b<M;b++){const w=U[b];if(d(w,R,b,N)===!0){const D=w.__offset,P=Array.isArray(w.value)?w.value:[w.value];let X=0;for(let J=0;J<P.length;J++){const V=P[J],W=v(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,D+X,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,X),X+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,x,y,N){const R=_.value,I=x+"_"+y;if(N[I]===void 0)return typeof R=="number"||typeof R=="boolean"?N[I]=R:N[I]=R.clone(),!0;{const U=N[I];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return N[I]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function m(_){const x=_.uniforms;let y=0;const N=16;for(let I=0,U=x.length;I<U;I++){const b=Array.isArray(x[I])?x[I]:[x[I]];for(let M=0,w=b.length;M<w;M++){const D=b[M],P=Array.isArray(D.value)?D.value:[D.value];for(let X=0,J=P.length;X<J;X++){const V=P[X],W=v(V),G=y%N,Q=G%W.boundary,ot=G+Q;y+=Q,ot!==0&&N-ot<W.storage&&(y+=N-ot),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=W.storage}}}const R=y%N;return R>0&&(y+=N-R),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class r1{constructor(t={}){const{canvas:e=qu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=ci,this.toneMappingExposure=1;const y=this;let N=!1,R=0,I=0,U=null,b=-1,M=null;const w=new Ce,D=new Ce;let P=null;const X=new Xt(0);let J=0,V=e.width,W=e.height,G=1,Q=null,ot=null;const ht=new Ce(0,0,V,W),gt=new Ce(0,0,V,W);let te=!1;const $=new Za;let at=!1,yt=!1;const lt=new le,Ct=new le,xt=new z,Ut=new Ce,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function ft(){return U===null?G:1}let L=n;function Ot(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",wt,!1),L===null){const B="webgl2";if(L=Ot(B,E),L===null)throw Ot(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ut,Tt,_t,$t,Pt,T,S,q,nt,ct,it,kt,St,Lt,ce,dt,Nt,Yt,jt,Ft,he,re,_e,k;function bt(){ut=new hp(L),ut.init(),re=new jm(L,ut),Tt=new sp(L,ut,t,re),_t=new qm(L,ut),Tt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),$t=new dp(L),Pt=new Lm,T=new Ym(L,ut,_t,Pt,Tt,re,$t),S=new op(y),q=new cp(y),nt=new x0(L),_e=new np(L,nt),ct=new up(L,nt,$t,_e),it=new mp(L,ct,nt,$t),jt=new pp(L,Tt,T),dt=new rp(Pt),kt=new Pm(y,S,q,ut,Tt,_e,dt),St=new i1(y,Pt),Lt=new Dm,ce=new km(ut),Yt=new ep(y,S,q,_t,it,d,l),Nt=new Wm(y,it,Tt),k=new s1(L,$t,Tt,_t),Ft=new ip(L,ut,$t),he=new fp(L,ut,$t),$t.programs=kt.programs,y.capabilities=Tt,y.extensions=ut,y.properties=Pt,y.renderLists=Lt,y.shadowMap=Nt,y.state=_t,y.info=$t}bt();const tt=new e1(y,L);this.xr=tt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,W,!1))},this.getSize=function(E){return E.set(V,W)},this.setSize=function(E,B,Y=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,W=B,e.width=Math.floor(E*G),e.height=Math.floor(B*G),Y===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(V*G,W*G).floor()},this.setDrawingBufferSize=function(E,B,Y){V=E,W=B,G=Y,e.width=Math.floor(E*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ht)},this.setViewport=function(E,B,Y,Z){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,B,Y,Z),_t.viewport(w.copy(ht).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,B,Y,Z){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,B,Y,Z),_t.scissor(D.copy(gt).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){_t.setScissorTest(te=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(E=!0,B=!0,Y=!0){let Z=0;if(E){let H=!1;if(U!==null){const mt=U.texture.format;H=mt===qa||mt===Xa||mt===Wa}if(H){const mt=U.texture.type,Et=mt===Zn||mt===Ti||mt===zs||mt===os||mt===Ha||mt===Va,Bt=Yt.getClearColor(),Ht=Yt.getClearAlpha(),Zt=Bt.r,ne=Bt.g,Vt=Bt.b;Et?(m[0]=Zt,m[1]=ne,m[2]=Vt,m[3]=Ht,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=Zt,v[1]=ne,v[2]=Vt,v[3]=Ht,L.clearBufferiv(L.COLOR,0,v))}else Z|=L.COLOR_BUFFER_BIT}B&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Lt.dispose(),ce.dispose(),Pt.dispose(),S.dispose(),q.dispose(),it.dispose(),_e.dispose(),k.dispose(),kt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",dl),tt.removeEventListener("sessionend",pl),di.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const E=$t.autoReset,B=Nt.enabled,Y=Nt.autoUpdate,Z=Nt.needsUpdate,H=Nt.type;bt(),$t.autoReset=E,Nt.enabled=B,Nt.autoUpdate=Y,Nt.needsUpdate=Z,Nt.type=H}function wt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){const B=E.target;B.removeEventListener("dispose",ee),Ae(B)}function Ae(E){We(E),Pt.remove(E)}function We(E){const B=Pt.get(E).programs;B!==void 0&&(B.forEach(function(Y){kt.releaseProgram(Y)}),E.isShaderMaterial&&kt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,Z,H,mt){B===null&&(B=Qt);const Et=H.isMesh&&H.matrixWorld.determinant()<0,Bt=Kh(E,B,Y,Z,H);_t.setMaterial(Z,Et);let Ht=Y.index,Zt=1;if(Z.wireframe===!0){if(Ht=ct.getWireframeAttribute(Y),Ht===void 0)return;Zt=2}const ne=Y.drawRange,Vt=Y.attributes.position;let fe=ne.start*Zt,xe=(ne.start+ne.count)*Zt;mt!==null&&(fe=Math.max(fe,mt.start*Zt),xe=Math.min(xe,(mt.start+mt.count)*Zt)),Ht!==null?(fe=Math.max(fe,0),xe=Math.min(xe,Ht.count)):Vt!=null&&(fe=Math.max(fe,0),xe=Math.min(xe,Vt.count));const Me=xe-fe;if(Me<0||Me===1/0)return;_e.setup(H,Z,Bt,Y,Ht);let tn,de=Ft;if(Ht!==null&&(tn=nt.get(Ht),de=he,de.setIndex(tn)),H.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*ft()),de.setMode(L.LINES)):de.setMode(L.TRIANGLES);else if(H.isLine){let Wt=Z.linewidth;Wt===void 0&&(Wt=1),_t.setLineWidth(Wt*ft()),H.isLineSegments?de.setMode(L.LINES):H.isLineLoop?de.setMode(L.LINE_LOOP):de.setMode(L.LINE_STRIP)}else H.isPoints?de.setMode(L.POINTS):H.isSprite&&de.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)de.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Wt=H._multiDrawStarts,On=H._multiDrawCounts,pe=H._multiDrawCount,xn=Ht?nt.get(Ht).bytesPerElement:1,Di=Pt.get(Z).currentProgram.getUniforms();for(let on=0;on<pe;on++)Di.setValue(L,"_gl_DrawID",on),de.render(Wt[on]/xn,On[on])}else if(H.isInstancedMesh)de.renderInstances(fe,Me,H.count);else if(Y.isInstancedBufferGeometry){const Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,On=Math.min(Y.instanceCount,Wt);de.renderInstances(fe,Me,On)}else de.render(fe,Me)};function me(E,B,Y){E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Js(E,B,Y),E.side=hi,E.needsUpdate=!0,Js(E,B,Y),E.side=sn):Js(E,B,Y)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),p=ce.get(Y),p.init(B),x.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const Bt=mt[Et];me(Bt,Y,H),Z.add(Bt)}else me(mt,Y,H),Z.add(mt)}),x.pop(),p=null,Z},this.compileAsync=function(E,B,Y=null){const Z=this.compile(E,B,Y);return new Promise(H=>{function mt(){if(Z.forEach(function(Et){Pt.get(Et).currentProgram.isReady()&&Z.delete(Et)}),Z.size===0){H(E);return}setTimeout(mt,10)}ut.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let _n=null;function Fn(E){_n&&_n(E)}function dl(){di.stop()}function pl(){di.start()}const di=new Mh;di.setAnimationLoop(Fn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(E){_n=E,tt.setAnimationLoop(E),E===null?di.stop():di.start()},tt.addEventListener("sessionstart",dl),tt.addEventListener("sessionend",pl),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(B),B=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,U),p=ce.get(E,x.length),p.init(B),x.push(p),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,at=dt.init(this.clippingPlanes,yt),g=Lt.get(E,_.length),g.init(),_.push(g),tt.enabled===!0&&tt.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Kr(mt,B,-1/0,y.sortObjects)}Kr(E,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,ot),st=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,st&&Yt.addToRenderList(g,E),this.info.render.frame++,at===!0&&dt.beginShadows();const Y=p.state.shadowsArray;Nt.render(Y,E,B),at===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,H=g.transmissive;if(p.setupLights(),B.isArrayCamera){const mt=B.cameras;if(H.length>0)for(let Et=0,Bt=mt.length;Et<Bt;Et++){const Ht=mt[Et];gl(Z,H,E,Ht)}st&&Yt.render(E);for(let Et=0,Bt=mt.length;Et<Bt;Et++){const Ht=mt[Et];ml(g,E,Ht,Ht.viewport)}}else H.length>0&&gl(Z,H,E,B),st&&Yt.render(E),ml(g,E,B);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(y,E,B),_e.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],at===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Kr(E,B,Y,Z){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){Z&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);const Et=it.update(E),Bt=E.material;Bt.visible&&g.push(E,Et,Bt,Y,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const Et=it.update(E),Bt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ut.copy(Et.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Bt)){const Ht=Et.groups;for(let Zt=0,ne=Ht.length;Zt<ne;Zt++){const Vt=Ht[Zt],fe=Bt[Vt.materialIndex];fe&&fe.visible&&g.push(E,Et,fe,Y,Ut.z,Vt)}}else Bt.visible&&g.push(E,Et,Bt,Y,Ut.z,null)}}const mt=E.children;for(let Et=0,Bt=mt.length;Et<Bt;Et++)Kr(mt[Et],B,Y,Z)}function ml(E,B,Y,Z){const H=E.opaque,mt=E.transmissive,Et=E.transparent;p.setupLightsView(Y),at===!0&&dt.setGlobalState(y.clippingPlanes,Y),Z&&_t.viewport(w.copy(Z)),H.length>0&&Zs(H,B,Y),mt.length>0&&Zs(mt,B,Y),Et.length>0&&Zs(Et,B,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function gl(E,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Ai(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?$s:Zn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const mt=p.state.transmissionRenderTarget[Z.id],Et=Z.viewport||w;mt.setSize(Et.z,Et.w);const Bt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(X),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),st&&Yt.render(Y);const Ht=y.toneMapping;y.toneMapping=ci;const Zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),at===!0&&dt.setGlobalState(y.clippingPlanes,Z),Zs(E,Y,Z),T.updateMultisampleRenderTarget(mt),T.updateRenderTargetMipmap(mt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Vt=0,fe=B.length;Vt<fe;Vt++){const xe=B[Vt],Me=xe.object,tn=xe.geometry,de=xe.material,Wt=xe.group;if(de.side===sn&&Me.layers.test(Z.layers)){const On=de.side;de.side=rn,de.needsUpdate=!0,vl(Me,Y,Z,tn,de,Wt),de.side=On,de.needsUpdate=!0,ne=!0}}ne===!0&&(T.updateMultisampleRenderTarget(mt),T.updateRenderTargetMipmap(mt))}y.setRenderTarget(Bt),y.setClearColor(X,J),Zt!==void 0&&(Z.viewport=Zt),y.toneMapping=Ht}function Zs(E,B,Y){const Z=B.isScene===!0?B.overrideMaterial:null;for(let H=0,mt=E.length;H<mt;H++){const Et=E[H],Bt=Et.object,Ht=Et.geometry,Zt=Z===null?Et.material:Z,ne=Et.group;Bt.layers.test(Y.layers)&&vl(Bt,B,Y,Ht,Zt,ne)}}function vl(E,B,Y,Z,H,mt){E.onBeforeRender(y,B,Y,Z,H,mt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(y,B,Y,Z,E,mt),H.transparent===!0&&H.side===sn&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,H,E,mt),H.side=hi,H.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,H,E,mt),H.side=sn):y.renderBufferDirect(Y,B,Z,H,E,mt),E.onAfterRender(y,B,Y,Z,H,mt)}function Js(E,B,Y){B.isScene!==!0&&(B=Qt);const Z=Pt.get(E),H=p.state.lights,mt=p.state.shadowsArray,Et=H.state.version,Bt=kt.getParameters(E,H.state,mt,B,Y),Ht=kt.getProgramCacheKey(Bt);let Zt=Z.programs;Z.environment=E.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(E.isMeshStandardMaterial?q:S).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",ee),Zt=new Map,Z.programs=Zt);let ne=Zt.get(Ht);if(ne!==void 0){if(Z.currentProgram===ne&&Z.lightsStateVersion===Et)return xl(E,Bt),ne}else Bt.uniforms=kt.getUniforms(E),E.onBeforeCompile(Bt,y),ne=kt.acquireProgram(Bt,Ht),Zt.set(Ht,ne),Z.uniforms=Bt.uniforms;const Vt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),xl(E,Bt),Z.needsLights=tu(E),Z.lightsStateVersion=Et,Z.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMap.value=H.state.directionalShadowMap,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotShadowMap.value=H.state.spotShadowMap,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMap.value=H.state.pointShadowMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=ne,Z.uniformsList=null,ne}function _l(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function xl(E,B){const Y=Pt.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Kh(E,B,Y,Z,H){B.isScene!==!0&&(B=Qt),T.resetTextureUnits();const mt=B.fog,Et=Z.isMeshStandardMaterial?B.environment:null,Bt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:us,Ht=(Z.isMeshStandardMaterial?q:S).get(Z.envMap||Et),Zt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color;let Me=ci;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Me=y.toneMapping);const tn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=tn!==void 0?tn.length:0,Wt=Pt.get(Z),On=p.state.lights;if(at===!0&&(yt===!0||E!==M)){const dn=E===M&&Z.id===b;dt.setState(Z,E,dn)}let pe=!1;Z.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==On.state.version||Wt.outputColorSpace!==Bt||H.isBatchedMesh&&Wt.batching===!1||!H.isBatchedMesh&&Wt.batching===!0||H.isBatchedMesh&&Wt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Wt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Wt.instancing===!1||!H.isInstancedMesh&&Wt.instancing===!0||H.isSkinnedMesh&&Wt.skinning===!1||!H.isSkinnedMesh&&Wt.skinning===!0||H.isInstancedMesh&&Wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Wt.instancingMorph===!1&&H.morphTexture!==null||Wt.envMap!==Ht||Z.fog===!0&&Wt.fog!==mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==dt.numPlanes||Wt.numIntersection!==dt.numIntersection)||Wt.vertexAlphas!==Zt||Wt.vertexTangents!==ne||Wt.morphTargets!==Vt||Wt.morphNormals!==fe||Wt.morphColors!==xe||Wt.toneMapping!==Me||Wt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Wt.__version=Z.version);let xn=Wt.currentProgram;pe===!0&&(xn=Js(Z,B,H));let Di=!1,on=!1,vs=!1;const ye=xn.getUniforms(),Pn=Wt.uniforms;if(_t.useProgram(xn.program)&&(Di=!0,on=!0,vs=!0),Z.id!==b&&(b=Z.id,on=!0),Di||M!==E){_t.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),Yu(lt),ju(lt),ye.setValue(L,"projectionMatrix",lt)):ye.setValue(L,"projectionMatrix",E.projectionMatrix),ye.setValue(L,"viewMatrix",E.matrixWorldInverse);const Kn=ye.map.cameraPosition;Kn!==void 0&&Kn.setValue(L,xt.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,on=!0,vs=!0)}if(H.isSkinnedMesh){ye.setOptional(L,H,"bindMatrix"),ye.setOptional(L,H,"bindMatrixInverse");const dn=H.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ye.setValue(L,"boneTexture",dn.boneTexture,T))}H.isBatchedMesh&&(ye.setOptional(L,H,"batchingTexture"),ye.setValue(L,"batchingTexture",H._matricesTexture,T),ye.setOptional(L,H,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",H._indirectTexture,T),ye.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",H._colorsTexture,T));const _s=Y.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&jt.update(H,Y,xn),(on||Wt.receiveShadow!==H.receiveShadow)&&(Wt.receiveShadow=H.receiveShadow,ye.setValue(L,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Pn.envMap.value=Ht,Pn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),on&&(ye.setValue(L,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&Qh(Pn,vs),mt&&Z.fog===!0&&St.refreshFogUniforms(Pn,mt),St.refreshMaterialUniforms(Pn,Z,G,W,p.state.transmissionRenderTarget[E.id]),Dr.upload(L,_l(Wt),Pn,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Dr.upload(L,_l(Wt),Pn,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(L,"center",H.center),ye.setValue(L,"modelViewMatrix",H.modelViewMatrix),ye.setValue(L,"normalMatrix",H.normalMatrix),ye.setValue(L,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const dn=Z.uniformsGroups;for(let Kn=0,Qn=dn.length;Kn<Qn;Kn++){const Ml=dn[Kn];k.update(Ml,xn),k.bind(Ml,xn)}}return xn}function Qh(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function tu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,B,Y){Pt.get(E.texture).__webglTexture=B,Pt.get(E.depthTexture).__webglTexture=Y;const Z=Pt.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const Y=Pt.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){U=E,R=B,I=Y;let Z=!0,H=null,mt=!1,Et=!1;if(E){const Ht=Pt.get(E);if(Ht.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Ht.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Ht.__hasExternalTextures)T.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Vt=E.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&Pt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Zt=E.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Et=!0);const ne=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?H=ne[B][Y]:H=ne[B],mt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?H=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(ne)?H=ne[Y]:H=ne,w.copy(E.viewport),D.copy(E.scissor),P=E.scissorTest}else w.copy(ht).multiplyScalar(G).floor(),D.copy(gt).multiplyScalar(G).floor(),P=te;if(_t.bindFramebuffer(L.FRAMEBUFFER,H)&&Z&&_t.drawBuffers(E,H),_t.viewport(w),_t.scissor(D),_t.setScissorTest(P),mt){const Ht=Pt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ht.__webglTexture,Y)}else if(Et){const Ht=Pt.get(E.texture),Zt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,Y||0,Zt)}b=-1},this.readRenderTargetPixels=function(E,B,Y,Z,H,mt,Et){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt){_t.bindFramebuffer(L.FRAMEBUFFER,Bt);try{const Ht=E.texture,Zt=Ht.format,ne=Ht.type;if(!Tt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Z&&Y>=0&&Y<=E.height-H&&L.readPixels(B,Y,Z,H,re.convert(Zt),re.convert(ne),mt)}finally{const Ht=U!==null?Pt.get(U).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,Z,H,mt,Et){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt){const Ht=E.texture,Zt=Ht.format,ne=Ht.type;if(!Tt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Z&&Y>=0&&Y<=E.height-H){_t.bindFramebuffer(L.FRAMEBUFFER,Bt);const Vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),L.readPixels(B,Y,Z,H,re.convert(Zt),re.convert(ne),0);const fe=U!==null?Pt.get(U).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,fe);const xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $u(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.deleteBuffer(Vt),L.deleteSync(xe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,Y=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const Z=Math.pow(2,-Y),H=Math.floor(E.image.width*Z),mt=Math.floor(E.image.height*Z),Et=B!==null?B.x:0,Bt=B!==null?B.y:0;T.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Et,Bt,H,mt),_t.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,Z=null,H=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],B=arguments[2],H=arguments[3]||0,Y=null);let mt,Et,Bt,Ht,Zt,ne,Vt,fe,xe;const Me=E.isCompressedTexture?E.mipmaps[H]:E.image;Y!==null?(mt=Y.max.x-Y.min.x,Et=Y.max.y-Y.min.y,Bt=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,Zt=Y.min.y,ne=Y.isBox3?Y.min.z:0):(mt=Me.width,Et=Me.height,Bt=Me.depth||1,Ht=0,Zt=0,ne=0),Z!==null?(Vt=Z.x,fe=Z.y,xe=Z.z):(Vt=0,fe=0,xe=0);const tn=re.convert(B.format),de=re.convert(B.type);let Wt;B.isData3DTexture?(T.setTexture3D(B,0),Wt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),Wt=L.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),Wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const On=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),xn=L.getParameter(L.UNPACK_SKIP_PIXELS),Di=L.getParameter(L.UNPACK_SKIP_ROWS),on=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ne);const vs=E.isDataArrayTexture||E.isData3DTexture,ye=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Pn=Pt.get(E),_s=Pt.get(B),dn=Pt.get(Pn.__renderTarget),Kn=Pt.get(_s.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Qn=0;Qn<Bt;Qn++)vs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,H,ne+Qn),E.isDepthTexture?(ye&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,H,xe+Qn),L.blitFramebuffer(Ht,Zt,mt,Et,Vt,fe,mt,Et,L.DEPTH_BUFFER_BIT,L.NEAREST)):ye?L.copyTexSubImage3D(Wt,H,Vt,fe,xe+Qn,Ht,Zt,mt,Et):L.copyTexSubImage2D(Wt,H,Vt,fe,xe+Qn,Ht,Zt,mt,Et);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ye?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Wt,H,Vt,fe,xe,mt,Et,Bt,tn,de,Me.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,H,Vt,fe,xe,mt,Et,Bt,tn,Me.data):L.texSubImage3D(Wt,H,Vt,fe,xe,mt,Et,Bt,tn,de,Me):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Vt,fe,mt,Et,tn,de,Me.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Vt,fe,Me.width,Me.height,tn,Me.data):L.texSubImage2D(L.TEXTURE_2D,H,Vt,fe,mt,Et,tn,de,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,On),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,xn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,on),H===0&&B.generateMipmaps&&L.generateMipmap(Wt),_t.unbindTexture()},this.copyTextureToTexture3D=function(E,B,Y=null,Z=null,H=0){return E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],B=arguments[3],H=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,Y,Z,H)},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,_t.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class Ka{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $r extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class o1 extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,l,c=fn,u=fn,h,f){super(null,a,o,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xc extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new le,Mc=new le,xr=[],yc=new Pi,a1=new le,ws=new zt,Es=new ms;class l1 extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,a1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),yc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Es.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),Mc.multiplyMatrices(n,Yi),ws.matrixWorld=Mc,ws.raycast(t,xr);for(let a=0,o=xr.length;a<o;a++){const l=xr[a];l.instanceId=r,l.object=this,e.push(l)}xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new o1(new Float32Array(i*this.count),i,this.count,Ga,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ah extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new z,Or=new z,Sc=new le,Ts=new Ya,Mr=new ms,Po=new z,bc=new z;class c1 extends De{constructor(t=new Ge,e=new Ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fr.fromBufferAttribute(e,i-1),Or.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fr.distanceTo(Or);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;Sc.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=u.getX(v),_=u.getX(v+1),x=yr(this,t,Ts,l,p,_);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=yr(this,t,Ts,l,v,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=yr(this,t,Ts,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=yr(this,t,Ts,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Fr.fromBufferAttribute(a,i),Or.fromBufferAttribute(a,r),e.distanceSqToSegment(Fr,Or,Po,bc)>n)return;Po.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Po);if(!(l<t.near||l>t.far))return{distance:l,point:bc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class Qa extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new vt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,i=[],r=[],a=[],o=new z,l=new le;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tl extends Nn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class h1 extends tl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Sr=new z,Lo=new el,Io=new el,Do=new el;class u1 extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Sr.subVectors(i[0],i[1]).add(i[0]),c=Sr);const h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Sr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Lo.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,g),Io.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,g),Do.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Io.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Do.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Lo.calc(l),Io.calc(l),Do.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function f1(s,t){const e=1-s;return e*e*t}function d1(s,t){return 2*(1-s)*s*t}function p1(s,t){return s*s*t}function Ds(s,t,e,n){return f1(s,t)+d1(s,e)+p1(s,n)}function m1(s,t){const e=1-s;return e*e*e*t}function g1(s,t){const e=1-s;return 3*e*e*s*t}function v1(s,t){return 3*(1-s)*s*s*t}function _1(s,t){return s*s*s*t}function Us(s,t,e,n,i){return m1(s,t)+g1(s,e)+v1(s,n)+_1(s,i)}class Ch extends Nn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,i.x,r.x,a.x,o.x),Us(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class x1 extends Nn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,i.x,r.x,a.x,o.x),Us(t,i.y,r.y,a.y,o.y),Us(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rh extends Nn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class M1 extends Nn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends Nn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,i.x,r.x,a.x),Ds(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y1 extends Nn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,i.x,r.x,a.x),Ds(t,i.y,r.y,a.y),Ds(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lh extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(wc(o,l.x,c.x,u.x,h.x),wc(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new vt().fromArray(i))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:h1,CatmullRomCurve3:u1,CubicBezierCurve:Ch,CubicBezierCurve3:x1,EllipseCurve:tl,LineCurve:Rh,LineCurve3:M1,QuadraticBezierCurve:Ph,QuadraticBezierCurve3:y1,SplineCurve:Lh});class S1 extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ta[i.type]().fromJSON(i))}return this}}class Ec extends S1{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rh(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ph(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Ch(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new tl(t,e,n,i,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zr extends Ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new z,u=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rn extends Ge{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function _(){const y=new z,N=new z;let R=0;const I=(e-t)/n;for(let U=0;U<=r;U++){const b=[],M=U/r,w=M*(e-t)+t;for(let D=0;D<=i;D++){const P=D/i,X=P*l+o,J=Math.sin(X),V=Math.cos(X);N.x=w*J,N.y=-M*n+g,N.z=w*V,h.push(N.x,N.y,N.z),y.set(J,I,V).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-M),b.push(m++)}v.push(b)}for(let U=0;U<i;U++)for(let b=0;b<r;b++){const M=v[b][U],w=v[b+1][U],D=v[b+1][U+1],P=v[b][U+1];(t>0||b!==0)&&(u.push(M,w,P),R+=3),(e>0||b!==r-1)&&(u.push(w,D,P),R+=3)}c.addGroup(p,R,0),p+=R}function x(y){const N=m,R=new vt,I=new z;let U=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;const w=m;for(let D=0;D<=i;D++){const X=D/i*l+o,J=Math.cos(X),V=Math.sin(X);I.x=b*V,I.y=g*M,I.z=b*J,h.push(I.x,I.y,I.z),f.push(0,M,0),R.x=J*.5+.5,R.y=V*.5*M+.5,d.push(R.x,R.y),m++}for(let D=0;D<i;D++){const P=N+D,X=w+D;y===!0?u.push(X,X+1,P):u.push(X+1,X,P),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qt extends Rn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qt(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ys extends Ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new z,y=new z,N=new z;for(let R=0;R<e.length;R+=3)d(e[R+0],x),d(e[R+1],y),d(e[R+2],N),l(x,y,N,_)}function l(_,x,y,N){const R=N+1,I=[];for(let U=0;U<=R;U++){I[U]=[];const b=_.clone().lerp(y,U/R),M=x.clone().lerp(y,U/R),w=R-U;for(let D=0;D<=w;D++)D===0&&U===R?I[U][D]=b:I[U][D]=b.clone().lerp(M,D/w)}for(let U=0;U<R;U++)for(let b=0;b<2*(R-U)-1;b++){const M=Math.floor(b/2);b%2===0?(f(I[U][M+1]),f(I[U+1][M]),f(I[U][M])):(f(I[U][M+1]),f(I[U+1][M+1]),f(I[U+1][M]))}}function c(_){const x=new z;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function u(){const _=new z;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const y=g(_)/2/Math.PI+.5,N=p(_)/Math.PI+.5;a.push(y,1-N)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){const x=a[_+0],y=a[_+2],N=a[_+4],R=Math.max(x,y,N),I=Math.min(x,y,N);R>.9&&I<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),N<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function m(){const _=new z,x=new z,y=new z,N=new z,R=new vt,I=new vt,U=new vt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),R.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),N.copy(_).add(x).add(y).divideScalar(3);const w=g(N);v(R,M+0,_,w),v(I,M+2,x,w),v(U,M+4,y,w)}}function v(_,x,y,N){N<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=N/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.vertices,t.indices,t.radius,t.details)}}class Yr extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yr(t.radius,t.detail)}}class Ih extends Ec{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ec().fromJSON(i))}return this}}const b1={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Dh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,d;if(n&&(r=C1(s,t,r,e)),s.length>80*e){o=c=s[0],l=u=s[1];for(let m=e;m<i;m+=e)h=s[m],f=s[m+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return Bs(r,a,e,o,l,d,0),a}};function Dh(s,t,e,n,i){let r,a;if(i===k1(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Tc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Tc(r,s[r],s[r+1],a);return a&&jr(a,a.next)&&(Vs(a),a=a.next),a}function Ci(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Te(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&D1(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?E1(s,n,i,r):w1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Vs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=T1(Ci(s),t,e),Bs(s,t,e,n,i,r,2)):a===2&&A1(s,t,e,n,i,r):Bs(Ci(s),t,e,n,i,r,1);break}}}function w1(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=i<r?i<a?i:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Qi(i,o,r,l,a,c,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function E1(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Te(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=u<h?u<f?u:f:h<f?h:f,v=o>l?o>c?o:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,p=Aa(d,m,t,e,n),_=Aa(v,g,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Qi(o,u,l,h,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Qi(o,u,l,h,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Qi(o,u,l,h,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Qi(o,u,l,h,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function T1(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!jr(i,r)&&Uh(i,n,n.next,r)&&Hs(i,r)&&Hs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=s=r),n=n.next}while(n!==s);return Ci(n)}function A1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&F1(a,o)){let l=Nh(a,o);a=Ci(a,a.next),l=Ci(l,l.next),Bs(a,t,e,n,i,r,0),Bs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function C1(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Dh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(N1(c));for(i.sort(R1),r=0;r<i.length;r++)e=P1(i[r],e);return e}function R1(s,t){return s.x-t.x}function P1(s,t){const e=L1(s,t);if(!e)return t;const n=Nh(e,s);return Ci(n,n.next),Ci(e,e.next)}function L1(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let u=1/0,h;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Qi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),Hs(e,s)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&I1(i,e)))&&(i=e,u=h)),e=e.next;while(e!==o);return i}function I1(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function D1(s,t,e,n){let i=s;do i.z===0&&(i.z=Aa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,U1(i)}function U1(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Aa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function N1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function F1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!O1(s,t)&&(Hs(s,t)&&Hs(t,s)&&z1(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||jr(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function jr(s,t){return s.x===t.x&&s.y===t.y}function Uh(s,t,e,n){const i=wr(Te(s,t,e)),r=wr(Te(s,t,n)),a=wr(Te(e,n,s)),o=wr(Te(e,n,t));return!!(i!==r&&a!==o||i===0&&br(s,e,t)||r===0&&br(s,n,t)||a===0&&br(e,s,n)||o===0&&br(e,t,n))}function br(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wr(s){return s>0?1:s<0?-1:0}function O1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Uh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hs(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function z1(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Nh(s,t){const e=new Ca(s.i,s.x,s.y),n=new Ca(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tc(s,t,e,n){const i=new Ca(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ca(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ac(t),Cc(n,t);let a=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Cc(n,e[l]);const o=b1.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ac(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Cc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class kr extends Ge{constructor(t=new Ih([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:B1;let x,y=!1,N,R,I,U;p&&(x=p.getSpacedPoints(u),y=!0,f=!1,N=p.computeFrenetFrames(u,!1),R=new z,I=new z,U=new z),f||(g=0,d=0,m=0,v=0);const b=o.extractPoints(c);let M=b.shape;const w=b.holes;if(!Ns.isClockWise(M)){M=M.reverse();for(let st=0,ft=w.length;st<ft;st++){const L=w[st];Ns.isClockWise(L)&&(w[st]=L.reverse())}}const P=Ns.triangulateShape(M,w),X=M;for(let st=0,ft=w.length;st<ft;st++){const L=w[st];M=M.concat(L)}function J(st,ft,L){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ft,L)}const V=M.length,W=P.length;function G(st,ft,L){let Ot,ut,Tt;const _t=st.x-ft.x,$t=st.y-ft.y,Pt=L.x-st.x,T=L.y-st.y,S=_t*_t+$t*$t,q=_t*T-$t*Pt;if(Math.abs(q)>Number.EPSILON){const nt=Math.sqrt(S),ct=Math.sqrt(Pt*Pt+T*T),it=ft.x-$t/nt,kt=ft.y+_t/nt,St=L.x-T/ct,Lt=L.y+Pt/ct,ce=((St-it)*T-(Lt-kt)*Pt)/(_t*T-$t*Pt);Ot=it+_t*ce-st.x,ut=kt+$t*ce-st.y;const dt=Ot*Ot+ut*ut;if(dt<=2)return new vt(Ot,ut);Tt=Math.sqrt(dt/2)}else{let nt=!1;_t>Number.EPSILON?Pt>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?Pt<-Number.EPSILON&&(nt=!0):Math.sign($t)===Math.sign(T)&&(nt=!0),nt?(Ot=-$t,ut=_t,Tt=Math.sqrt(S)):(Ot=_t,ut=$t,Tt=Math.sqrt(S/2))}return new vt(Ot/Tt,ut/Tt)}const Q=[];for(let st=0,ft=X.length,L=ft-1,Ot=st+1;st<ft;st++,L++,Ot++)L===ft&&(L=0),Ot===ft&&(Ot=0),Q[st]=G(X[st],X[L],X[Ot]);const ot=[];let ht,gt=Q.concat();for(let st=0,ft=w.length;st<ft;st++){const L=w[st];ht=[];for(let Ot=0,ut=L.length,Tt=ut-1,_t=Ot+1;Ot<ut;Ot++,Tt++,_t++)Tt===ut&&(Tt=0),_t===ut&&(_t=0),ht[Ot]=G(L[Ot],L[Tt],L[_t]);ot.push(ht),gt=gt.concat(ht)}for(let st=0;st<g;st++){const ft=st/g,L=d*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+v;for(let ut=0,Tt=X.length;ut<Tt;ut++){const _t=J(X[ut],Q[ut],Ot);lt(_t.x,_t.y,-L)}for(let ut=0,Tt=w.length;ut<Tt;ut++){const _t=w[ut];ht=ot[ut];for(let $t=0,Pt=_t.length;$t<Pt;$t++){const T=J(_t[$t],ht[$t],Ot);lt(T.x,T.y,-L)}}}const te=m+v;for(let st=0;st<V;st++){const ft=f?J(M[st],gt[st],te):M[st];y?(I.copy(N.normals[0]).multiplyScalar(ft.x),R.copy(N.binormals[0]).multiplyScalar(ft.y),U.copy(x[0]).add(I).add(R),lt(U.x,U.y,U.z)):lt(ft.x,ft.y,0)}for(let st=1;st<=u;st++)for(let ft=0;ft<V;ft++){const L=f?J(M[ft],gt[ft],te):M[ft];y?(I.copy(N.normals[st]).multiplyScalar(L.x),R.copy(N.binormals[st]).multiplyScalar(L.y),U.copy(x[st]).add(I).add(R),lt(U.x,U.y,U.z)):lt(L.x,L.y,h/u*st)}for(let st=g-1;st>=0;st--){const ft=st/g,L=d*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+v;for(let ut=0,Tt=X.length;ut<Tt;ut++){const _t=J(X[ut],Q[ut],Ot);lt(_t.x,_t.y,h+L)}for(let ut=0,Tt=w.length;ut<Tt;ut++){const _t=w[ut];ht=ot[ut];for(let $t=0,Pt=_t.length;$t<Pt;$t++){const T=J(_t[$t],ht[$t],Ot);y?lt(T.x,T.y+x[u-1].y,x[u-1].x+L):lt(T.x,T.y,h+L)}}}$(),at();function $(){const st=i.length/3;if(f){let ft=0,L=V*ft;for(let Ot=0;Ot<W;Ot++){const ut=P[Ot];Ct(ut[2]+L,ut[1]+L,ut[0]+L)}ft=u+g*2,L=V*ft;for(let Ot=0;Ot<W;Ot++){const ut=P[Ot];Ct(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let ft=0;ft<W;ft++){const L=P[ft];Ct(L[2],L[1],L[0])}for(let ft=0;ft<W;ft++){const L=P[ft];Ct(L[0]+V*u,L[1]+V*u,L[2]+V*u)}}n.addGroup(st,i.length/3-st,0)}function at(){const st=i.length/3;let ft=0;yt(X,ft),ft+=X.length;for(let L=0,Ot=w.length;L<Ot;L++){const ut=w[L];yt(ut,ft),ft+=ut.length}n.addGroup(st,i.length/3-st,1)}function yt(st,ft){let L=st.length;for(;--L>=0;){const Ot=L;let ut=L-1;ut<0&&(ut=st.length-1);for(let Tt=0,_t=u+g*2;Tt<_t;Tt++){const $t=V*Tt,Pt=V*(Tt+1),T=ft+Ot+$t,S=ft+ut+$t,q=ft+ut+Pt,nt=ft+Ot+Pt;xt(T,S,q,nt)}}}function lt(st,ft,L){l.push(st),l.push(ft),l.push(L)}function Ct(st,ft,L){Ut(st),Ut(ft),Ut(L);const Ot=i.length/3,ut=_.generateTopUV(n,i,Ot-3,Ot-2,Ot-1);Qt(ut[0]),Qt(ut[1]),Qt(ut[2])}function xt(st,ft,L,Ot){Ut(st),Ut(ft),Ut(Ot),Ut(ft),Ut(L),Ut(Ot);const ut=i.length/3,Tt=_.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);Qt(Tt[0]),Qt(Tt[1]),Qt(Tt[3]),Qt(Tt[1]),Qt(Tt[2]),Qt(Tt[3])}function Ut(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function Qt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return H1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new kr(n,t.options)}}const B1={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new vt(r,a),new vt(o,l),new vt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-h),new vt(f,1-m),new vt(v,1-p)]:[new vt(o,1-l),new vt(u,1-h),new vt(d,1-m),new vt(g,1-p)]}};function H1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class nl extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nl(t.radius,t.detail)}}class ae extends Ys{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ae(t.radius,t.detail)}}class Ei extends Ge{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/i,d=new z,m=new vt;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,x=_,y=_+n+1,N=_+n+2,R=_+1;o.push(x,y,R),o.push(y,N,R)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Pe extends Ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new z,f=new z,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let N=0;N<=e;N++){const R=N/e;h.x=-t*Math.cos(i+R*r)*Math.sin(a+x*o),h.y=t*Math.cos(a+x*o),h.z=t*Math.sin(i+R*r)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(R+y,1-x),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const x=u[p][_+1],y=u[p][_],N=u[p+1][_],R=u[p+1][_+1];(p!==0||a>0)&&d.push(x,y,R),(p!==n-1||l<Math.PI)&&d.push(y,N,R)}this.setIndex(d),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dt extends Ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class He extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fe extends Li{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Rc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class V1{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}}const G1=new V1;class il{constructor(t){this.manager=t!==void 0?t:G1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}il.DEFAULT_MATERIAL_NAME="__DEFAULT";class W1 extends il{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Rc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ks("img");function l(){u(),Rc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class X1 extends il{constructor(t){super(t)}load(t,e,n,i){const r=new Ve,a=new W1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Fh extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class q1 extends Fh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new le,Pc=new z,Lc=new z;class $1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Y1 extends $1{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class j1 extends Fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Y1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ic=new le;class Z1{constructor(t,e,n=0,i=1/0){this.ray=new Ya(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(t,e=!0,n=[]){return Ra(t,this,n,e),n.sort(Dc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ra(t[i],this,n,e);return n.sort(Dc),n}}function Dc(s,t){return s.distance-t.distance}function Ra(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ra(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const Uc=600,J1=300,K1=2,Q1=.6,Nc=150,$e=58,Cn={blue:{id:"blue",name:"藍色近戰型",role:"高速 · 旋轉機砲",img:"assets/tank-blue-close-combat.jpg",hp:300,def:3,speed:7.5,radius:.9,scale:1.15,feel:{turn:11,k:150,c:10,gP:.2,gR:.34,kick:1.6},dmg:6,interval:.1,range:9,weaponName:"旋轉機砲",weaponIcon:"🌀",skillName:"高速發射模組",skillIcon:"💨",skillCd:20,skillDesc:"6 秒內機砲切換成超高速連射：射速 ×2.5、移速 +20%，迴旋鏢轉速 ×2.5",desc:"移動最快、射速最快，單發傷害低。沿怪群邊緣近距離掃射。",unlockText:"初始解鎖",price:0},red:{id:"red",name:"紅色平衡型",role:"中速 · 雙模式砲",img:"assets/tank-red-balanced.jpg",hp:380,def:6,speed:6,radius:1,scale:1.25,feel:{turn:8,k:120,c:16,gP:.24,gR:.24,kick:1.3},near:{dmg:12,interval:.25,range:10},far:{dmg:80,interval:2,range:20,aoe:2.4},weaponName:"雙模式砲",weaponIcon:"🎯",skillName:"緊急護盾",skillIcon:"🛡️",skillCd:22,skillDesc:"獲得 150 點護盾，持續 6 秒",desc:"按 E 切換近程扇形散彈砲與遠程爆炸主砲（2 秒一發，可消耗能量發射火焰、雷電、冰凍彈），應對不同距離。",unlockText:"初始解鎖",price:0},yellow:{id:"yellow",name:"黃色迷彩遠程型",role:"超厚裝甲 · 超長導彈重砲",img:"assets/tank-yellow-long-range.jpg",hp:620,def:15,speed:4.5,radius:1.15,scale:1.4,feel:{turn:5.5,k:55,c:7.5,gP:.2,gR:.5,kick:1.5},dmg:100,interval:2,range:28,aoe:4.5,weaponName:"超長重砲",weaponIcon:"💥",skillName:"強化裝填",skillIcon:"☄️",skillCd:18,skillDesc:"下一發重砲爆炸範圍 +80%、傷害 +50%",desc:"裝甲最厚、移動最慢。超長砲管射程最遠、爆炸範圍最大，一般彈 2 秒一發；可消耗能量發射火焰、雷電、冰凍彈與專屬的核爆彈。",unlockText:"首次通關「城市空地」或花費 600 金幣",price:600,needClear:"city"},orange:{id:"orange",name:"橘色工程車",role:"高速 · 自動砲塔",img:"assets/tank-orange-engineer.jpg",hp:300,def:3,speed:7,radius:.9,scale:1.15,feel:{turn:9.5,k:130,c:11,gP:.2,gR:.3,kick:1.2},dmg:8,interval:.4,range:11,turret:{dmg:12,interval:.35,range:12,deployCd:4,max:3},weaponName:"自動砲塔",weaponIcon:"🏗️",skillName:"砲塔超頻",skillIcon:"⚙️",skillCd:20,skillDesc:"5 秒內所有砲塔射速加倍",desc:"車體脆弱、自身火力弱，但會沿路部署自動砲塔。先佈好陣地，再把怪群引進火網。",unlockText:"首次通關「草原空地」或花費 400 金幣",price:400,needClear:"meadow"}},An={water:{name:"水幽靈",sname:"水史萊姆",ghostColor:8376575,color:6273264,hp:25,def:0,spd:2.6,dmg:10,xp:1},fire:{name:"火幽靈",sname:"火史萊姆",ghostColor:16747100,color:16738874,hp:35,def:0,spd:2.3,dmg:12,xp:2},elec:{name:"電幽靈",sname:"雷電史萊姆",ghostColor:16769126,color:16765498,hp:25,def:0,spd:2.5,dmg:14,xp:2},wind:{name:"風幽靈",sname:"草葉史萊姆",ghostColor:10217640,color:8378698,hp:20,def:0,spd:3.8,dmg:8,xp:1},metal:{name:"金屬幽靈",sname:"鐵甲史萊姆",ghostColor:12963030,color:12174544,hp:80,def:8,spd:1.5,dmg:18,xp:4},jelly:{name:"分裂水母幽靈",sname:"分裂史萊姆",ghostColor:10134783,color:10908400,hp:32,def:0,spd:2.2,dmg:9,xp:3},bomb:{name:"自爆火球幽靈",color:15222062,hp:26,def:0,spd:2.9,dmg:7,xp:2}},Pa={water:{id:"water",name:"水之幽靈王",type:"water",hp:15e3,def:10,spd:2.2,color:7325951,slow:!0,moves:["fan","ring","strikes"],minion:"water"},elec:{id:"elec",name:"雷電幽靈王",type:"elec",hp:19e3,def:12,spd:2.5,color:16769354,slow:!1,moves:["dash","strikes","fan"],minion:"elec"},fire:{id:"fire",name:"火之幽靈王",type:"fire",hp:17e3,def:10,spd:2.2,color:16742972,slow:!1,moves:["strikes","meteor","spiral"],minion:"fire"},wind:{id:"wind",name:"風之幽靈王",type:"wind",hp:16e3,def:8,spd:3.1,color:8380556,slow:!1,moves:["dash","gust","vortex"],minion:"wind"},metal:{id:"metal",name:"金屬幽靈王",type:"metal",hp:24e3,def:25,spd:1.9,color:12174548,slow:!1,moves:["dash","shock","ring"],minion:"metal"},rainbow:{id:"rainbow",name:"彩虹史萊姆王",model:"rainbow",type:"water",hp:15e3,def:10,spd:2.2,color:16751328,slow:!0,moves:["shock","ring","strikes"],minion:"water"},primal:{id:"primal",name:"原始史萊姆王",model:"primal",type:"metal",hp:17e3,def:16,spd:2,color:16755498,slow:!1,moves:["shock","strikes","meteor"],minion:"wind"},mecha:{id:"mecha",name:"機械史萊姆王",model:"mecha",type:"elec",hp:18e3,def:20,spd:2.1,color:3862783,slow:!1,moves:["fan","dash","spiral"],minion:"elec"},crystal:{id:"crystal",name:"冥晶帝王",model:"crystal",final:!0,type:"metal",hp:26e3,def:20,spd:2.1,color:11553535,slow:!0,moves:["strikes","ring","vortex"],minion:"metal"},sun:{id:"sun",name:"烈日魔導王",model:"sun",final:!0,type:"fire",hp:25e3,def:15,spd:2.3,color:16751130,slow:!1,moves:["spiral","meteor","ring"],minion:"fire"},sky:{id:"sky",name:"機械天穹王",model:"sky",final:!0,type:"elec",hp:27e3,def:24,spd:2.2,color:3862783,slow:!1,moves:["fan","dash","shock"],minion:"elec"}},cs={meadow:{id:"meadow",name:"草原空地",img:"assets/clean-arena-meadow.jpg",boss:"water",bossAlt:"wind",hpMul:1,family:"slime",bossPool:["rainbow","primal","mecha"],desc:"史萊姆關卡 · 幾乎沒有障礙的草地，適合熟悉走位。頭目：彩虹、原始或機械史萊姆王",unlock:{water:0,wind:60,fire:100,jelly:140,elec:180,bomb:240,metal:300},unlockText:"初始開放"},candy:{id:"candy",name:"糖果樂園",img:"assets/arena-candy.jpg",boss:"rainbow",hpMul:1.15,family:"slime",bossPool:["rainbow","primal"],desc:"史萊姆關卡 · 蜂蜜蛋糕地面，12 個巧克力磚、薄荷糖、餅乾擋路。頭目：彩虹或原始史萊姆王",unlock:{water:0,fire:40,wind:80,jelly:120,elec:170,bomb:220,metal:290},unlockText:"初始開放"},city:{id:"city",name:"城市空地",img:"assets/clean-arena-city.jpg",boss:"elec",bossAlt:"fire",hpMul:1.25,family:"ghost",desc:"幽靈關卡 · 柏油廣場，少量木箱與路錐。頭目：雷電或火之幽靈王",unlock:{elec:0,water:30,wind:70,bomb:110,fire:150,jelly:200,metal:280},unlockText:"初始開放"},moon:{id:"moon",name:"月面基地",img:"assets/arena-moon.jpg",boss:"elec",bossAlt:"metal",hpMul:1.35,family:"ghost",desc:"幽靈關卡 · 淡紫色月面，12 個科技貨櫃、月岩、能量平台擋路。頭目：雷電或金屬幽靈王",unlock:{elec:0,metal:20,water:50,bomb:100,wind:140,fire:180,jelly:230},unlockText:"初始開放"},quarry:{id:"quarry",name:"寶石礦區",img:"assets/clean-arena-quarry.jpg",boss:"metal",hpMul:1.5,family:"mix",finalPool:["crystal","sun","sky"],desc:"幽靈＋史萊姆混合關卡 · 淺沙色礦場，重裝怪物較多。頭目：關卡模式為最終王（冥晶帝王／烈日魔導王／機械天穹王），一般模式為金屬幽靈王",unlock:{metal:0,water:0,fire:60,jelly:90,wind:120,bomb:160,elec:200},unlockText:"初始開放"}},Fc=[90,180,270,360,450,540];function tg(s){return s<1?1.3:s<3?2.4:s<5?3.6:s<7?4.8:6+(s-7)*.6}function eg(s){return 1+.28*s+.02*s*s}function ng(s){return Math.floor(4+3*s+.3*s*s)}const ig=4,sg=4,bn=5,mn={missile:{name:"追蹤飛彈",icon:"🚀",pair:"firepower",tanks:["yellow"],evoName:"分裂追蹤飛彈",evoDesc:"爆炸後分裂出 2 枚小型追蹤飛彈",lv:["每 2.4 秒發射 1 枚追蹤飛彈，小範圍爆炸","傷害 30 → 40","飛彈數 1 → 2","傷害 40 → 52","飛彈數 2 → 3，傷害 60"],count:[1,1,2,2,3],dmg:[30,40,40,52,60]},tesla:{tanks:[],name:"雷電線圈",icon:"⚡",pair:"cooling",evoName:"風暴線圈",evoDesc:"連鎖 7 → 12 次，範圍與頻率提升",lv:["每 1.5 秒電擊附近敵人並連鎖 3 次","連鎖 4 次，傷害 18 → 22","連鎖 5 次，傷害 27","連鎖 6 次，傷害 32","連鎖 7 次，傷害 38"],chains:[3,4,5,6,7],dmg:[18,22,27,32,38]},flame:{tanks:[],name:"火焰噴射器",icon:"🔥",pair:"feeder",evoName:"烈焰風暴",evoDesc:"火焰扇形角度加倍，射程 9",lv:["朝最近敵人噴出短距火焰，持續灼燒","每跳傷害 5 → 6.5，射程 6","每跳傷害 8，射程 6.5","每跳傷害 10，射程 7","每跳傷害 12，射程 7.5"],dmg:[5,6.5,8,10,12],range:[5.5,6,6.5,7,7.5]},orbit:{tanks:["blue"],name:"迴旋鏢",icon:"🪃",pair:"turbo",evoName:"黃金迴旋風暴",evoDesc:"5 個迴旋鏢變成金色，環繞半徑擴大、傷害 34",lv:["1 個迴旋鏢環繞車身切割近敵","迴旋鏢 1 → 2，傷害 16","迴旋鏢 2 → 3，傷害 20","迴旋鏢 3 → 4，傷害 24","迴旋鏢 4 → 5，傷害 28"],count:[1,2,3,4,5],dmg:[14,16,20,24,28],boostSpin:2.5},mine:{tanks:[],name:"地雷",icon:"💣",pair:"magnet",evoName:"連鎖爆炸地雷",evoDesc:"爆炸後在周圍追加 3 次連鎖爆破",lv:["沿移動路徑部署地雷，敵人靠近時爆炸","傷害 45 → 60，部署加快","傷害 75，範圍加大","傷害 95，部署加快","傷害 115，範圍加大"],interval:[2.2,2,1.8,1.6,1.4],dmg:[45,60,75,95,115],r:[2.6,2.8,3,3.2,3.4]}},La=100,rg=2.5,og=.4,ag={red:1,yellow:2},Je={fire:{name:"火焰彈",icon:"🧨",key:"1",color:16742954,cost:25,cd:8,aoe:1.4,tanks:["red","yellow"],mul:[1.5,1.7,1.9,2.2,2.5],pct:[.2,.26,.32,.4,.5],desc:s=>`瞄準後點擊地面發射（能量 25、冷卻 8 秒）：${[150,170,190,220,250][s-1]}% 傷害的大範圍火焰爆炸，範圍內敵人燃燒 3 秒，每秒 ${[20,26,32,40,50][s-1]}%`},elec:{name:"雷暴彈",icon:"🔋",key:"2",color:8382719,cost:30,cd:10,aoe:1.4,tanks:["red","yellow"],mul:[1.3,1.5,1.7,1.9,2.2],slow:[.3,.35,.4,.45,.5],n:[3,3,4,4,6],pct:[.4,.45,.5,.55,.65],desc:s=>`瞄準後點擊地面發射（能量 30、冷卻 10 秒）：${[130,150,170,190,220][s-1]}% 傷害的雷電爆炸，範圍內敵人麻痺 3 秒、移速 -${[30,35,40,45,50][s-1]}%，並放出電弧跳到 ${[3,3,4,4,6][s-1]} 隻敵人`},ice:{name:"冰凍彈",icon:"🧊",key:"3",color:12577535,cost:30,cd:12,aoe:1.5,tanks:["red","yellow"],mul:[1,1.1,1.2,1.35,1.5],dur:[3,3.5,4,4.5,5],desc:s=>`瞄準後點擊地面發射（能量 30、冷卻 12 秒）：${[100,110,120,135,150][s-1]}% 傷害的冰凍爆炸，範圍內敵人凍住 ${[3,3.5,4,4.5,5][s-1]} 秒無法移動（精英減半，幽靈王免疫）`},wind:{name:"風暴彈",icon:"🌪️",key:"4",color:10354632,cost:30,cd:10,aoe:2,tanks:["red","yellow"],mul:[1.2,1.35,1.5,1.7,1.9],push:[5,6,7,8,10],desc:s=>`瞄準後點擊地面發射（能量 30、冷卻 10 秒）：${[120,135,150,170,190][s-1]}% 傷害的超大範圍風暴爆炸，把範圍內敵人往外彈開 ${[5,6,7,8,10][s-1]} 格（精英減半，幽靈王免疫）`},nuke:{name:"核爆彈",icon:"☢️",key:"4",color:11992922,cost:80,cd:45,aoe:2.4,tanks:["yellow"],evoOnly:!0,mul:[6,7,8,9.5,11],desc:s=>`瞄準後點擊地面發射（能量 80、冷卻 45 秒）：${[600,700,800,950,1100][s-1]}% 傷害的超大範圍核爆。黃色戰車專用，消耗最多、冷卻最長`}},lg=3,nn={},Ee={boost:{name:"集氣加速器",icon:"⏩",key:"Shift",auto:!0,turbo:[2,4],lv:["按 Shift 高速衝刺 3 秒，期間無敵並撞傷沿途敵人。冷卻 12 秒","衝刺 3 → 6 秒，撞擊傷害 40 → 60，冷卻 16 秒"],cd:[12,16],charges:[1,1],dmg:[40,60],dur:[3,6],speed:2.2},ult:{off:!0,name:"殲滅砲",icon:"🌟",key:"Q",lv:["按 Q 朝砲口方向發射貫穿的巨砲，沿線造成 220 傷害並清除敵彈。冷卻 40 秒","傷害 220 → 320","冷卻 40 → 32 秒，砲擊變寬","傷害 320 → 460","可儲存 2 次，冷卻 32 → 28 秒"],dmg:[220,320,320,460,460],cd:[40,40,32,32,28],w:[2.8,2.8,3.8,3.8,3.8],charges:[1,1,1,1,2],len:34}},Oh={blue:{pair:"feeder",pairs:["firepower","feeder","mag"],pairLv:3,evoName:"三管高速雷射砲",evoDesc:"三個砲管同時高速連射一條條的雷射光：射速 ×1.5、每發傷害 ×1.5、穿透 3 隻",lv:["","2 級強化子彈：傷害 +25%","3 級穿甲子彈：傷害 +50%，貫穿 1 隻","4 級雷射光束：一條條的藍色雷射，傷害 +85%、穿透 2 隻、彈速更快（供彈・射速、供彈・彈量都 2 級時也會直接變成雷射光束）","追加第二組砲管（雙彈道）"]},red:{pair:"cooling",evoName:"彈射彈",evoDesc:"子彈打到敵人後會彈射成更多子彈朝四面八方飛散：近程每發彈出 5 發、遠程砲彈爆炸時彈出 10 發",lv:["","近程 2 級強化散彈；兩種模式傷害 +20%","近程 3 級穿甲散彈（貫穿 1 隻）、5 → 6 發；遠程升級為導彈（追蹤血量最高的敵人）、爆炸範圍 +30%","近程 4 級雷射散彈（貫穿 2 隻、彈速更快、傷害 +15%）；兩種模式傷害再 +20%","近程散彈 7 發；遠程射速 +25%"]},yellow:{pair:"firepower",evoName:"核爆彈發射器",evoDesc:"解鎖核爆彈（能量 80、冷卻 45 秒）：超大範圍、600% 傷害的核爆，之後可在升級時繼續強化",lv:["","2 級砲彈：傷害 +25%","3 級導彈：砲彈會自動追蹤血量最高的敵人，爆炸半徑 +20%","裝填時間 -15%","傷害再 +25%"]},orange:{pair:"armor",evoName:"雙管守衛砲塔",evoDesc:"砲塔改為雙管齊射，且每座砲塔每秒為車體修復 1 點生命",lv:["","車砲與砲塔傷害 +25%","砲塔上限 3 → 4 座","部署速度 +40%","傷害再 +25%，砲塔射速 +20%，上限 5 座"]}},Wn={firepower:{name:"火力模組",icon:"🔺",desc:s=>`傷害 +${(s-1)*10}% → +${s*10}%`},feeder:{name:"供彈裝置・射速",icon:"⛓️",desc:s=>`主砲射速 +${(s-1)*8}% → +${s*8}%`},mag:{name:"供彈裝置・彈量",icon:"📦",desc:s=>`主砲彈量 +${(s-1)*15}% → +${s*15}%（累積滿就多射一發）`},turbo:{name:"渦輪引擎",icon:"🌪️",desc:s=>`移速 +${(s-1)*6}% → +${s*6}%`},armor:{name:"複合裝甲",icon:"🧱",desc:s=>`生命 +${s*10}%、防禦 +${s*2}（原 +${(s-1)*10}% / +${(s-1)*2}）`},magnet:{name:"磁力裝置",icon:"🧲",desc:s=>`拾取範圍 +${(s-1)*30}% → +${s*30}%`},xp:{name:"經驗加成",icon:"📘",desc:s=>`獲得經驗 +${(s-1)*10}% → +${s*10}%`},cooling:{name:"冷卻系統",icon:"❄️",desc:s=>`技能冷卻 -${(s-1)*8}% → -${s*8}%`}},Oc={hp:{name:"車體強化",icon:"❤️",per:"生命 +5%",max:5},atk:{name:"火藥改良",icon:"⚔️",per:"攻擊 +4%",max:5},magnet:{name:"回收磁鐵",icon:"🧲",per:"拾取範圍 +10%",max:5}};function cg(s){return 60*(s+1)}const Re=(s,t,e,n)=>({x:s,y:t,w:e,h:n}),cn=(s,t,e,n,i,r,a="minion")=>{const o=An[e];return{id:s,name:t==="slime"?o.sname:o.name,family:t,tier:a,render:"model",image:n,crop:i,scale:1,anchor:"bottom",radius:.55,base:e,hp:o.hp,def:o.def,spd:o.spd,dmg:o.dmg,xp:o.xp,ai:r,cd:[1.5,4]}},ji={hpMul:18,dmgMul:1.5,spdMul:.9,scale:1.9,radius:1.05,xp:25},Ia=[cn("ghost-water","ghost","water","elemental-ghost-minions.png",Re(0,0,354,887),"追蹤＋水彈"),cn("ghost-fire","ghost","fire","elemental-ghost-minions.png",Re(354,0,355,887),"追蹤＋火圈預警"),cn("ghost-elec","ghost","elec","elemental-ghost-minions.png",Re(709,0,355,887),"追蹤＋電擊"),cn("ghost-wind","ghost","wind","elemental-ghost-minions.png",Re(1064,0,355,887),"高速追蹤、左右擺動"),cn("ghost-metal","ghost","metal","elemental-ghost-minions.png",Re(1419,0,355,887),"慢速重裝追蹤"),cn("ghost-jelly","ghost","jelly","ghost-jellyfish-and-bomb.png",Re(0,0,768,1024),"死亡分裂 3 隻（小分身不再分裂，計入怪物上限）","special"),cn("ghost-bomb","ghost","bomb","ghost-jellyfish-and-bomb.png",Re(768,0,768,1024),"靠近後蓄力 1 秒自爆（只結算一次）","special"),cn("slime-water","slime","water","slime-minions-six.png",Re(0,0,512,512),"追蹤＋水彈"),cn("slime-fire","slime","fire","slime-minions-six.png",Re(512,0,512,512),"追蹤＋火圈預警"),cn("slime-elec","slime","elec","slime-minions-six.png",Re(1024,0,512,512),"追蹤＋電擊"),cn("slime-moss","slime","wind","slime-minions-six.png",Re(0,512,512,512),"高速追蹤、左右擺動"),cn("slime-metal","slime","metal","slime-minions-six.png",Re(512,512,512,512),"慢速重裝追蹤"),cn("slime-split","slime","jelly","slime-minions-six.png",Re(1024,512,512,512),"死亡分裂 3 隻","special"),...[["mb-knight-slime","騎士史萊姆","slime","knight","water",1,6,1,0,0],["mb-mage-slime","法師史萊姆","slime","mage","elec",1,2,1,1,0],["mb-pirate-slime","海盜史萊姆","slime","pirate","fire",.85,4,1.05,2,0],["mb-miner-slime","礦工史萊姆","slime","miner","metal",.45,10,1.3,0,1],["mb-ninja-slime","忍者史萊姆","slime","ninja","wind",1,0,1,1,1],["mb-pilot-slime","機械駕駛員史萊姆","slime","pilot","metal",.55,14,1.2,2,1],["mb-ghost-general","重裝幽靈將軍","ghost","general","metal",.5,12,1.3,0,0],["mb-fire-mage","火焰幽靈術士","ghost","firemage","fire",.85,2,1,1,0],["mb-thunder-knight","雷電幽靈騎士","ghost","thunder","elec",1.1,8,1.05,0,1],["mb-storm-lord","風暴幽靈領主","ghost","storm","wind",1.1,2,.95,1,1]].map(([s,t,e,n,i,r,a,o,l,c])=>{const u=An[i],h=e==="slime"?512:627;return{id:s,name:t,family:e,tier:"miniboss",render:"model",model:n,image:e==="slime"?"slime-minibosses-six.png":"ghost-minibosses-four.png",crop:Re(l*h,c*h,h,h),scale:ji.scale,anchor:"bottom",radius:ji.radius,base:i,hp:Math.round(u.hp*ji.hpMul*r),def:a,spd:+(u.spd*ji.spdMul*o).toFixed(2),dmg:u.dmg*ji.dmgMul,xp:ji.xp,ai:`沿用「${u.name}」的行為（素材包建議的專屬招式尚未實作）`,cd:[1.5,4],note:"生命隨時間成長：× hpScale(分鐘) × 場地倍率"}}),...["water","fire","elec","wind","metal"].map((s,t)=>{const e=Pa[s];return{id:"boss-ghost-"+s,name:e.name,family:"ghost",tier:"boss",render:"model",image:"elemental-ghost-bosses.png",crop:Re(t===0?0:401+(t-1)*402,0,t===0?401:402,783),scale:4.2,anchor:"bottom",radius:2.3,base:e.type,hp:e.hp,def:e.def,spd:e.spd,dmg:32,xp:0,ai:"三階段："+e.moves.join(" / "),cd:[2.5,2.5],note:s==="fire"||s==="wind"?"外觀採 ghost-fire-and-wind-kings.png 的變體設計，不另建重複敵人":void 0}}),...[["rainbow","slime","boss","slime-rainbow-king.png",Re(0,0,1254,1254)],["primal","slime","boss","slime-primal-king.png",Re(0,0,1254,1254)],["mecha","slime","boss","slime-king-giant-mecha-pilot.png",Re(0,0,1254,1254)],["crystal","ghost","final","ghost-final-bosses-three.png",Re(0,0,591,887)],["sun","ghost","final","ghost-final-bosses-three.png",Re(591,0,591,887)],["sky","ghost","final","ghost-final-bosses-three.png",Re(1182,0,592,887)]].map(([s,t,e,n,i])=>{const r=Pa[s];return{id:(e==="final"?"final-":"boss-slime-")+s,name:r.name,family:t,tier:e,render:"model",model:r.model,image:n,crop:i,scale:e==="final"?5.2:4.2,anchor:"bottom",radius:e==="final"?2.8:2.3,base:r.type,hp:r.hp,def:r.def,spd:r.spd,dmg:e==="final"?36:32,xp:0,ai:"三階段："+r.moves.join(" / "),cd:[2.5,2.5],note:"招式由既有頭目招式組合；素材包建議的專屬招式（屏障、護盾階段等）尚未另做"}})],zc=s=>Ia.find(t=>t.id===s),kc={slime:Ia.filter(s=>s.tier==="miniboss"&&s.family==="slime"),ghost:Ia.filter(s=>s.tier==="miniboss"&&s.family==="ghost")};function Ii(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ge;let c=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Bc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);const m=Bc(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Bc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new je(a,e,n);let l=0;for(let c=0;c<s.length;++c){const u=s[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);o.setComponent(f+h,m,v)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}const Hc=(s,t,e)=>new z(s,t,e);function A(s,t,e,n=1,i=1,r=1,a=0,o=0,l=0){return new le().compose(Hc(s,t,e),new ps().setFromEuler(new vn(a,o,l)),Hc(n,i,r))}function C(s,t,e){const n=s.index?s.toNonIndexed():s.clone();n.applyMatrix4(e);const i=new Xt(t),r=n.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=i.r,a[o*3+1]=i.g,a[o*3+2]=i.b;return n.setAttribute("color",new je(a,3)),n.deleteAttribute("uv"),n}const j=(s,t,e)=>new fi(s,t,e),K=(s,t,e,n=12)=>new Rn(s,t,e,n),F=(s,t=14,e=10)=>new Pe(s,t,e),et=Math.PI/2,hg=new Fe({vertexColors:!0}),jn={};function ug(s){const t=s+":ghost";if(jn[t])return jn[t];const e=An[s].ghostColor||An[s].color,n=new Xt(e).lerp(new Xt(16777215),.35).getHex(),i=[],r=s==="jelly"?13034751:e;i.push(C(F(.55,18,14),r,A(0,0,0,1,1.05,.95))),i.push(C(new qt(.34,.7,10),n,A(.1,-.62,-.08,1,1,1,.3,0,Math.PI+.35)));for(const o of[-1,1])i.push(C(F(.09,10,8),2759186,A(.2*o,.1,.47,1,1.35,.6))),i.push(C(F(.032,6,6),16777215,A(.2*o-.03,.17,.53))),i.push(C(F(.085,8,6),16748448,A(.34*o,-.06,.41,1.2,.7,.35))),i.push(C(F(.14,10,8),r,A(.56*o,-.08,.12)));if(i.push(C(F(.07,8,6),14239071,A(0,-.09,.51,1,.9,.45))),s==="water")i.push(C(new qt(.2,.5,10),e,A(.06,.66,0,1,1,1,0,0,-.25))),i.push(C(F(.1,8,6),14086911,A(.42,.72,0)));else if(s==="fire")i.push(C(new qt(.22,.6,8),16734762,A(0,.72,-.05))),i.push(C(new qt(.16,.42,8),16756778,A(-.26,.58,0,1,1,1,0,0,.4))),i.push(C(new qt(.16,.42,8),16765514,A(.26,.58,0,1,1,1,0,0,-.4)));else if(s==="elec"){i.push(C(j(.14,.4,.1),16761856,A(.08,.82,0,1,1,1,0,0,-.5))),i.push(C(j(.14,.36,.1),16761856,A(-.04,.62,0,1,1,1,0,0,.6)));for(const o of[-1,1])i.push(C(new ae(.1),12577279,A(.72*o,.38,0,.6,1.4,.6)))}else if(s==="wind"){i.push(C(new Dt(.17,.08,8,14),n,A(.05,.68,0)));for(const o of[-1,1])i.push(C(F(.1,8,6),5617738,A(.7*o,.3*o,0,.5,1.4,.3,0,0,.6)))}else if(s==="jelly"){i.push(C(new Pe(.68,18,8,0,Math.PI*2,0,et*.78),12035839,A(0,.14,-.02,1,.92,1)));for(let c=0;c<10;c++){const u=c/10*Math.PI*2;i.push(C(F(.13,8,6),12035839,A(Math.sin(u)*.64,.27+c%2*.04,Math.cos(u)*.64-.02,1,1.25,1)))}i.push(C(F(.13,8,6),16777215,A(.18,.7,.2,1.3,.45,1))),i.push(C(F(.07,6,5),16777215,A(-.22,.66,.26,1.2,.5,1))),i.push(C(F(.05,6,5),14274303,A(-.05,.76,-.1,1.2,.5,1)));for(const c of[-1,1])for(let u=0;u<3;u++)i.push(C(K(.06,.03,.55,6),14274303,A((.5+u*.07)*c,-.08-u*.05,-.28+u*.2,1,1,1,0,0,.12*c)));i.push(C(F(.1,8,6),15267583,A(.62,.86,.1))),i.push(C(F(.06,6,5),15267583,A(-.72,.5,.2)))}else i.push(C(new Pe(.58,16,8,0,Math.PI*2,0,et*.75),9213603,A(0,.1,0))),i.push(C(F(.1,8,6),9213603,A(0,.7,0))),i.push(C(F(.11,10,8),3842303,A(0,-.3,.46))),i.push(C(new Dt(.13,.035,6,12),7108228,A(0,-.3,.46)));const a=Ii(i);return a.computeBoundingSphere(),jn[t]=a,a}function Br(s,t="ghost"){if(t==="ghost"&&s!=="bomb")return ug(s);if(jn[s])return jn[s];const e=An[s].color,n=new Xt(e).lerp(new Xt(16777215),.35).getHex(),i=[],a=s==="bomb"?14433078:{water:6273264,fire:16734762,elec:16765498,wind:8378698,metal:12174544,jelly:10908400}[s],o=new Xt(a).lerp(new Xt(16777215),.45).getHex(),l=9067054,c=15251530,u=f=>i.push(C(K(.045,.045,.95,6),l,A(f,-.05,.22,1,1,1,0,0,-.12)));if(s!=="bomb"){i.push(C(F(.55,18,14),a,A(0,-.04,0,1.12,.92,1))),i.push(C(F(.55,18,10),a,A(0,-.4,0,1.25,.42,1.14))),i.push(C(F(.2,10,8),s==="fire"?16761402:o,A(0,-.3,.42,1.1,.85,.5))),i.push(C(F(.12,8,6),16777215,A(-.3,.3,.36,1.3,.55,.6,0,0,.5))),i.push(C(F(.05,6,5),16777215,A(-.44,.14,.38)));for(const f of[-1,1])i.push(C(F(.1,10,8),3807764,A(.21*f,.06,.5,1,1.2,.6))),i.push(C(F(.036,6,6),16777215,A(.21*f-.035,.12,.56))),i.push(C(F(.09,8,6),16748448,A(.37*f,-.1,.45,1.25,.65,.35)));i.push(C(F(.085,8,6),14239071,A(0,-.1,.55,1.1,.95,.4)))}if(s==="water"){i.push(C(new qt(.3,.6,12),a,A(.08,.6,0,1,1,1,0,0,-.3))),i.push(C(new qt(.13,.3,8),a,A(.1,.92,0,1,1,1,0,0,1))),i.push(C(F(.09,8,6),14086911,A(-.1,1,0))),i.push(C(F(.07,6,5),14086911,A(.36,.34,.36))),i.push(C(F(.26,12,8),15920374,A(.56,-.3,.4,1,.9,.35)));for(let f=-2;f<=2;f++)i.push(C(j(.025,.34,.03),13221846,A(.56+f*.09,-.26,.5,1,1,1,0,0,-f*.22)));i.push(C(new Dt(.26,.035,6,16),c,A(.56,-.3,.4,1,.9,1))),i.push(C(F(.07,8,6),12574975,A(.56,-.5,.48)))}else if(s==="fire")i.push(C(new qt(.24,.7,8),16726554,A(.02,.78,-.02,1,1,1,0,0,-.15))),i.push(C(new qt(.17,.48,8),16747034,A(-.26,.62,0,1,1,1,0,0,.45))),i.push(C(new qt(.17,.48,8),16756778,A(.3,.62,0,1,1,1,0,0,-.5))),i.push(C(new qt(.11,.34,8),16769126,A(.02,.6,.12))),u(.68),i.push(C(F(.19,10,8),16726570,A(.74,.5,.22,1.15,.9,1.15))),i.push(C(K(.1,.1,.06,10),c,A(.74,.69,.22))),i.push(C(K(.1,.1,.06,10),c,A(.74,.31,.22))),i.push(C(F(.07,6,5),16765514,A(.74,.5,.42))),i.push(C(F(.1,8,6),16742954,A(.62,-.5,.22)));else if(s==="elec"){i.push(C(j(.2,.46,.1),16761856,A(.1,.98,0,1,1,1,0,0,-.55))),i.push(C(j(.2,.42,.1),16761856,A(-.02,.7,0,1,1,1,0,0,.5))),i.push(C(new qt(.1,.26,4),16761856,A(-.14,.5,0,1,1,1,0,0,Math.PI-.5)));for(const[f,d]of[[-.66,.34],[-.6,-.34],[.5,.6]])i.push(C(new ae(.1),7332095,A(f,d,.2,.5,1.5,.5,0,0,.5)));u(.7),i.push(C(j(.15,.32,.08),16761856,A(.8,.62,.22,1,1,1,0,0,-.5))),i.push(C(j(.15,.28,.08),16761856,A(.72,.42,.22,1,1,1,0,0,.5))),i.push(C(K(.06,.06,.08,8),3833808,A(.7,.2,.22))),i.push(C(F(.1,8,6),16765498,A(.64,-.5,.22)))}else if(s==="wind"){i.push(C(new Pe(.6,16,8,0,Math.PI*2,0,et*.55),4168238,A(0,.02,0,1.1,.95,1)));for(let m=0;m<7;m++){const v=m/7*Math.PI*2+.3;i.push(C(F(.16,8,6),7128122,A(Math.sin(v)*.5,.3,Math.cos(v)*.46,1,.35,1.5,0,v,0)))}i.push(C(K(.03,.03,.26,6),4168238,A(0,.68,-.05)));for(const m of[-1,1])i.push(C(F(.17,8,6),7128122,A(.19*m,.84,-.05,1.3,.3,.75,0,0,.45*m)));for(let m=0;m<5;m++){const v=m/5*Math.PI*2;i.push(C(F(.07,6,5),16777215,A(-.3+Math.sin(v)*.09,.5+Math.cos(v)*.09,.34,1,1,.5)))}i.push(C(F(.05,6,5),16762394,A(-.3,.5,.38))),u(.7),i.push(C(new Dt(.13,.05,6,12),l,A(.76,.5,.22))),i.push(C(F(.1,8,6),10354490,A(.76,.5,.22))),i.push(C(F(.13,8,6),7128122,A(.9,.7,.22,1.3,.35,.8,0,0,.5))),i.push(C(F(.1,8,6),9363546,A(.64,-.5,.22)))}else if(s==="jelly")for(const f of[-1,1])i.push(C(F(.3,12,10),a,A(.3*f,.3,0,1,.95,.95))),i.push(C(F(.17,10,8),o,A(.24*f,-.32,.44,1,.9,.5))),i.push(C(F(.045,6,5),o,A(.58*f,-.05,.3)));else if(s==="bomb"){i.push(C(F(.55,18,14),a,A(0,0,0,1,1.05,.95))),i.push(C(new qt(.34,.7,10),n,A(.1,-.62,-.08,1,1,1,.3,0,Math.PI+.35)));for(const f of[-1,1])i.push(C(F(.09,10,8),2759186,A(.2*f,.1,.47,1,1.35,.6))),i.push(C(F(.032,6,6),16777215,A(.2*f-.03,.17,.53))),i.push(C(F(.085,8,6),16748448,A(.34*f,-.06,.41,1.2,.7,.35))),i.push(C(F(.14,10,8),a,A(.56*f,-.08,.12)));i.push(C(F(.07,8,6),14239071,A(0,-.09,.51,1,.9,.45)));for(const[f,d,m,v,g]of[[.3,.3,.4,.6,.3],[-.36,-.2,.36,-.5,.34],[.08,-.38,.38,1.2,.28],[-.46,.22,.2,1,.26],[.48,-.12,.2,-.9,.28],[0,.46,.28,.1,.22]]){const p=.535/Math.hypot(f,d*.95,m);i.push(C(F(.5,8,6),16758330,A(f*p,d*p,m*p,.07,g*1.1,.05,0,0,v)))}i.push(C(K(.2,.23,.16,12),8093578,A(0,.6,-.02)));for(let f=0;f<6;f++){const d=f/6*Math.PI*2;i.push(C(F(.035,6,5),12106950,A(Math.sin(d)*.22,.6,Math.cos(d)*.22-.02)))}i.push(C(K(.045,.045,.32,6),14200944,A(.08,.82,-.02,1,1,1,0,0,-.5))),i.push(C(new ae(.19),16770666,A(.2,1,-.02,1,1,.6))),i.push(C(new ae(.19),16754218,A(.2,1,-.02,1,1,.6,0,0,.785)));for(const f of[-1,1])i.push(C(j(.2,.05,.04),2759186,A(.2*f,.27,.5,1,1,1,0,0,-.45*f))),i.push(C(new qt(.08,.24,6),16747050,A(.78*f,.3,0)))}else{i.push(C(new Pe(.62,16,8,0,Math.PI*2,0,et*.72),9410982,A(0,.06,-.02,1.08,1,1))),i.push(C(F(.5,10,8),7108228,A(0,.38,-.06,.09,.62,1.05))),i.push(C(j(.62,.08,.3),9410982,A(0,.34,.5,1,1,1,.45,0,0)));for(let v=-2;v<=2;v++)i.push(C(j(.055,.14,.05),4870492,A(v*.12,.47,.46,1,1,1,-.5,0,0)));for(const v of[-1,1])i.push(C(F(.07,8,6),13686494,A(.62*v,.2,.2))),i.push(C(j(.3,.2,.08),9410982,A(.5*v,-.3,.42,1,1,1,0,.6*v,0))),i.push(C(F(.03,6,5),13686494,A(.44*v,-.3,.5)));i.push(C(K(.3,.3,.07,18),9410982,A(.6,-.26,.5,1,1,1,et,0,0))),i.push(C(new Dt(.29,.035,6,18),7108228,A(.6,-.26,.54))),i.push(C(F(.1,8,6),13686494,A(.6,-.26,.56)));for(let v=0;v<6;v++){const g=v/6*Math.PI*2;i.push(C(F(.028,6,5),13686494,A(.6+Math.sin(g)*.21,-.26+Math.cos(g)*.21,.55)))}}const h=Ii(i);return h.computeBoundingSphere(),jn[s]=h,h}function Fs(){return hg}function zh(s){const t="mb:"+s;if(jn[t])return jn[t];const e=[],n=11844808,i=8029330,r=15251530,a=3842303,o=(v,g=.06)=>{for(const p of[-1,1])e.push(C(F(.1,10,8),2759214,A(.2*p,g,v,1,1.2,.6))),e.push(C(F(.036,6,6),16777215,A(.2*p-.035,g+.06,v+.06))),e.push(C(j(.2,.05,.05),2759214,A(.19*p,g+.17,v+.02,1,1,1,0,0,-.4*p))),e.push(C(F(.09,8,6),16748448,A(.37*p,g-.16,v-.05,1.25,.65,.35)));e.push(C(F(.085,8,6),14239071,A(0,g-.16,v+.05,1.1,.95,.4)))},l=(v,g)=>{e.push(C(j(.16,.62,.05),14870768,A(v,.42,.25,1,1,1,0,0,.12))),e.push(C(new qt(.1,.16,4),14870768,A(v-.045,.8,.25,1,1,.4,0,.785,.12))),e.push(C(j(.36,.08,.09),r,A(v+.04,.08,.25,1,1,1,0,0,.12))),e.push(C(K(.04,.04,.24,6),6965802,A(v+.06,-.08,.25,1,1,1,0,0,.12))),e.push(C(new ae(.05),g,A(v+.04,.08,.31,1,1,.6)))},c=(v,g,p=.02)=>{e.push(C(F(.55,18,14),v,A(0,-.04,0,1.12,.92,1))),e.push(C(F(.55,18,10),v,A(0,-.4,0,1.3,.42,1.18))),e.push(C(F(.12,8,6),g,A(.3,-.34,.48,1,1,.5))),e.push(C(F(.1,8,6),16777215,A(-.36,.2,.4,1.2,.5,.6,0,0,.5))),o(.5,p)},u=(v,g=.14)=>{e.push(C(F(.55,18,14),v,A(0,.04,0,1,1.05,.95))),e.push(C(new qt(.36,.75,10),v,A(.1,-.66,-.06,1,1,1,.3,0,Math.PI+.35))),o(.47,g)},h=(v,g=9067054,p=1)=>e.push(C(K(.045,.045,p,6),g,A(v,0,.24,1,1,1,0,0,v<0?.14:-.14))),f=(v,g,p,_=0)=>{e.push(C(K(.78,.82,.06,20),v,A(0,.44+_,-.12,1,1,.9,-.3,0,0))),e.push(C(new qt(.46,.7,14),v,A(.04,.78+_,-.1,1,1,1,0,0,-.15))),e.push(C(new qt(.16,.4,10),v,A(.3,1.12+_,-.1,1,1,1,0,0,-1.2))),e.push(C(new Dt(.42,.05,6,18),g,A(.01,.54+_,-.1,1,1,1,et-.3,0,0))),e.push(C(new ae(.1),p,A(0,.66+_,.3,1,1.2,.5)))},d=(v,g)=>{e.push(C(new Rn(.56,.82,.46,18,1,!0,Math.PI*.3,Math.PI*1.4),v,A(0,-.3,-.02))),e.push(C(new Dt(.82,.035,6,22,Math.PI*1.4),g,A(0,-.53,-.02,1,1,1,et,0,Math.PI*.8))),e.push(C(new Dt(.55,.05,6,18),v,A(0,-.08,0,1,1,1,et,0,0)))};if(s==="mage"){c(10115808,13213951),f(6961848,r,3852543),d(8013256,r),e.push(C(new ae(.09),3852543,A(0,-.12,.56,1,1.2,.5))),h(-.78),e.push(C(new Dt(.14,.04,6,12,Math.PI*1.5),9067054,A(-.86,.56,.24))),e.push(C(F(.13,10,8),8380671,A(-.86,.6,.24)));for(const g of[-1,1])e.push(C(F(.1,8,6),10115808,A(.7*g,-.16,.3)))}else if(s==="pirate"){c(15747658,16751258),e.push(C(new Dt(.58,.09,8,20),12593722,A(0,.3,-.02,1.08,1,1,et,0,0))),e.push(C(F(.12,8,6),12593722,A(.62,.3,.1)));for(const g of[0,1])e.push(C(F(.14,8,6),12593722,A(.8,.36-g*.2,.06,1.4,.4,.3,0,0,.5-g*1)));e.push(C(F(.6,14,8),2763314,A(0,.54,-.02,1.25,.32,.85))),e.push(C(new Pe(.4,12,6,0,Math.PI*2,0,et),2763314,A(0,.54,-.02,1,.8,1))),e.push(C(new Dt(.6,.035,6,22),r,A(0,.55,-.02,1.25,.85,1,et,0,0)));for(const g of[-1,1])e.push(C(new qt(.14,.3,6),2763314,A(.68*g,.62,-.02,1,1,.6,0,0,-.9*g)));e.push(C(F(.3,10,8),14870768,A(-.82,.42,.25,.42,1.25,.12,0,0,.3))),e.push(C(j(.3,.07,.09),r,A(-.76,.02,.25,1,1,1,0,0,.2))),e.push(C(K(.04,.04,.22,6),6965802,A(-.74,-.12,.25))),e.push(C(F(.1,8,6),15747658,A(-.72,-.16,.3))),e.push(C(j(.4,.26,.26),9067054,A(.56,-.38,.52))),e.push(C(K(.13,.13,.4,10),10119738,A(.56,-.25,.52,1,1,1,0,0,et)));for(const g of[-1,1])e.push(C(j(.05,.42,.3),r,A(.56+g*.15,-.34,.52)));e.push(C(new ae(.05),a,A(.56,-.34,.68)))}else if(s==="miner"){c(16761370,16769162),e.push(C(new Pe(.6,16,8,0,Math.PI*2,0,et*.75),15759914,A(0,.14,-.02,1.05,1,1))),e.push(C(K(.78,.8,.06,20),15759914,A(0,.3,0,1,1,.95))),e.push(C(new Dt(.58,.05,6,20),6969930,A(0,.4,-.02,1,1,1,et,0,0))),e.push(C(K(.15,.15,.1,12),8029330,A(0,.56,.46,1,1,1,et,0,0))),e.push(C(F(.12,10,8),16774048,A(0,.56,.52,1,1,.5))),h(-.8,9067054,.9),e.push(C(F(.3,10,8),11844808,A(-.86,.46,.24,1.5,.28,.3,0,0,.14))),e.push(C(F(.1,8,6),16761370,A(-.74,-.1,.3))),e.push(C(new Dt(.62,.06,6,22),8014378,A(0,-.26,0,1.05,1,.95,et,0,0))),e.push(C(j(.16,.14,.05),13686494,A(0,-.26,.6))),e.push(C(j(.22,.2,.14),8014378,A(.46,-.3,.48)));for(const p of[0,1])e.push(C(new ae(.07),5943551,A(.42+p*.1,-.14+p*.03,.5,.7,1.6,.7)))}else if(s==="ninja"){c(4903050,10154176),e.push(C(new Dt(.5,.07,8,20),2056038,A(0,.34,-.02,1.08,1,1,et,0,0))),e.push(C(F(.1,8,6),2056038,A(.6,.3,-.1)));for(const p of[0,1])e.push(C(F(.16,8,6),2056038,A(.82,.46-p*.24,-.12,1.5,.4,.3,0,0,.6-p*.9)));e.push(C(new Dt(.62,.1,8,20),2056038,A(0,-.3,0,1.08,1,.98,et,0,0))),e.push(C(j(.12,.1,.05),r,A(.3,-.32,.68,1,1,1,0,.4,0)));for(let p=0;p<4;p++)e.push(C(new qt(.1,.3,4),9109440,A(-.74+Math.sin(p*et)*.16,0+Math.cos(p*et)*.16,.42,1,1,.4,0,0,-p*et)));e.push(C(F(.1,8,6),9109440,A(-.74,0,.42,1,1,.5)));for(const p of[-1,1])e.push(C(F(.1,8,6),4903050,A(.66*p,-.2,.34)))}else if(s==="pilot"){e.push(C(F(.5,16,12),13225686,A(0,-.22,0,1.15,.7,1.05))),e.push(C(new Dt(.5,.05,6,20),15764010,A(0,-.08,0,1.12,1,1.02,et,0,0))),e.push(C(K(.17,.17,.08,14),15764010,A(0,-.26,.5,1,1,1,et,0,0))),e.push(C(F(.12,10,8),3858687,A(0,-.26,.54,1,1,.5)));for(const _ of[-1,1]){e.push(C(j(.24,.26,.8),3816774,A(.46*_,-.56,0)));for(const x of[-.4,.4])e.push(C(K(.13,.13,.24,10),3816774,A(.46*_,-.56,x,1,1,1,0,0,et)));e.push(C(K(.07,.07,.26,8),15764010,A(.46*_,-.56,.3,1,1,1,0,0,et))),e.push(C(K(.05,.05,.34,6),8029330,A(.74*_,-.2,.2,1,1,1,0,0,et))),e.push(C(F(.08,8,6),15764010,A(.6*_,-.2,.2))),e.push(C(new Dt(.13,.045,6,12,Math.PI*1.4),10134190,A(1*_,-.2,.2,1,1,1,0,0,_>0?Math.PI*.3:Math.PI*1.3))),e.push(C(K(.12,.12,.08,10),15764010,A(.56*_,.2,0,1,1,1,0,0,et)))}e.push(C(F(.3,14,10),4892912,A(0,.16,.02,1.05,.95,1)));for(const _ of[-1,1])e.push(C(F(.055,8,6),2759214,A(.11*_,.2,.28,1,1.2,.6))),e.push(C(j(.11,.03,.03),2759214,A(.1*_,.29,.29,1,1,1,0,0,-.4*_))),e.push(C(F(.05,6,5),16748448,A(.2*_,.1,.25,1.2,.65,.35))),e.push(C(K(.02,.02,.2,5),8029330,A(.18*_,-.02,.3))),e.push(C(F(.04,6,5),15764010,A(.18*_,.08,.3)));e.push(C(F(.045,6,5),14239071,A(0,.1,.3,1.1,.9,.4)));for(let _=0;_<4;_++)e.push(C(new Dt(.44,.018,5,22,Math.PI),12577279,A(0,0,0,1,1.2,1,0,_*Math.PI/4,0)));e.push(C(K(.14,.18,.08,10),15764010,A(0,.56,0)))}else if(s==="firemage"){u(16756858),f(11020842,r,16734762,.12),d(11020842,r),e.push(C(new ae(.1),16734762,A(0,-.1,.56,1,1.2,.5)));for(const g of[-1,1])e.push(C(new qt(.2,.3,4),11020842,A(.3*g,0,.46,1,1,.3,0,0,.6*g)));h(-.8,8010282),e.push(C(K(.12,.07,.12,8),r,A(-.88,.52,.24))),e.push(C(new qt(.16,.42,8),16734746,A(-.88,.8,.24))),e.push(C(new qt(.1,.28,8),16765514,A(-.86,.74,.3))),e.push(C(new qt(.07,.2,6),16747034,A(-.72,.98,.24)));for(const g of[-1,1])e.push(C(F(.11,8,6),16756858,A(.7*g,-.14,.3)))}else if(s==="thunder"){u(16773258),e.push(C(new Pe(.6,16,8,0,Math.PI*2,0,et*.6),6965944,A(0,.12,-.03,1.02,1,1))),e.push(C(new Dt(.56,.06,6,20),n,A(0,.42,-.02,1,1,1,et,0,0))),e.push(C(new qt(.2,.3,4),n,A(0,.4,.5,1,1,.3,Math.PI,.785,0)));for(const x of[-1,1])e.push(C(j(.16,.36,.08),16765466,A(.42*x,.86,-.02,1,1,1,0,0,-.6*x))),e.push(C(j(.14,.3,.08),16765466,A(.6*x,1.04,-.02,1,1,1,0,0,.3*x))),e.push(C(K(.13,.13,.08,12),9067232,A(.6*x,.3,.05,1,1,1,0,0,et))),e.push(C(F(.24,10,8),6965944,A(.58*x,-.06,.1,1.1,.75,1))),e.push(C(new Dt(.22,.035,6,14),n,A(.58*x,-.12,.1,1.1,1,1,et,0,0))),e.push(C(F(.12,8,6),16773258,A(.74*x,-.28,.28)));e.push(C(j(.1,.16,.04),16765466,A(0,.6,.46,1,1,1,0,0,.4))),e.push(C(new Pe(.57,16,6,0,Math.PI*2,et*1.05,et*.5),6965944,A(0,.04,0,1.03,1.05,.98))),e.push(C(new Dt(.55,.045,6,20),n,A(0,-.08,0,1,1,.95,et,0,0))),e.push(C(j(.12,.2,.04),16765466,A(0,-.3,.52,1,1,1,0,0,.4)));for(let x=-1;x<=1;x++)e.push(C(j(.2,.2,.06),9071320,A(x*.24,-.5,.4-Math.abs(x)*.08,1,1,1,-.2,x*.4,0)));e.push(C(K(.05,.05,.3,6),8029330,A(-.86,-.08,.26))),e.push(C(j(.18,.36,.07),5951743,A(-.9,.3,.26,1,1,1,0,0,-.5))),e.push(C(j(.16,.34,.07),5951743,A(-.84,.58,.26,1,1,1,0,0,.5))),e.push(C(new qt(.09,.26,4),10479871,A(-.96,.84,.26,1,1,.5,0,0,.3)))}else if(s==="storm"){u(11071688),e.push(C(new Dt(.55,.05,6,20),n,A(0,.44,-.02,1,1,1,et+.15,0,0))),e.push(C(new ae(.1),9363546,A(0,.54,.44,1,1.3,.5)));for(const _ of[-1,1])e.push(C(F(.2,8,6),7128202,A(.46*_,.8,-.1,.5,1.4,.25,0,0,-.5*_))),e.push(C(new Dt(.1,.035,5,10,Math.PI*1.5),n,A(.5*_,.5,.2,1,1,1,0,0,_>0?0:Math.PI))),e.push(C(new Dt(.16,.04,5,12,Math.PI*1.5),n,A(.52*_,-.1,.3,1,1,1,0,0,_>0?.5:Math.PI-.5))),e.push(C(F(.11,8,6),11071688,A(.74*_,-.2,.3))),e.push(C(new Dt(.2,.035,5,12,Math.PI*1.3),14090224,A(1*_,.1*_,0,1,1,1,.4,0,_)));d(3840650,n),e.push(C(new ae(.09),9363546,A(0,-.12,.56,1,1.3,.5))),h(-.82,3111530,1.1),e.push(C(new Dt(.16,.045,6,14,Math.PI*1.6),n,A(-.92,.66,.24))),e.push(C(new Dt(.08,.035,6,10,Math.PI*1.5),14090224,A(-.92,.66,.24,1,1,1,0,0,2)))}else if(s==="knight"){e.push(C(F(.55,18,14),3828456,A(0,-.04,0,1.12,.92,1))),e.push(C(F(.55,18,10),3828456,A(0,-.4,0,1.3,.42,1.18))),e.push(C(F(.12,8,6),9416959,A(.34,-.3,.46,1,1,.5))),e.push(C(F(.06,6,5),9416959,A(.16,-.38,.52))),o(.5,.02),e.push(C(new Pe(.62,16,8,0,Math.PI*2,0,et*.7),n,A(0,.08,-.02,1.08,1,1))),e.push(C(new Dt(.6,.04,6,20),i,A(0,.27,-.02,1.08,1,1,et,0,0)));for(let p=-2;p<=2;p++)e.push(C(j(.06,.2,.05),3818064,A(p*.13,.44,.45-Math.abs(p)*.03,1,1,1,-.5,0,0)));e.push(C(K(.05,.07,.12,8),i,A(0,.72,-.02))),e.push(C(F(.07,8,6),r,A(0,.82,-.02))),e.push(C(F(.2,10,8),2775776,A(.26,.8,-.04,1.5,.5,.25,0,0,.25))),e.push(C(F(.12,8,6),2775776,A(.52,.9,-.04,1.3,.5,.25,0,0,.6)));for(const p of[-1,1])e.push(C(K(.13,.13,.07,12),n,A(.66*p,.24,.02,1,1,1,0,0,et))),e.push(C(F(.05,6,5),i,A(.7*p,.24,.02)));l(-.78,a),e.push(C(F(.1,8,6),3828456,A(-.7,-.14,.26))),e.push(C(F(.3,12,8),n,A(.6,-.22,.5,.95,1.15,.3))),e.push(C(new qt(.22,.26,4),n,A(.6,-.56,.5,1,1,.3,Math.PI,.785,0))),e.push(C(new Dt(.28,.035,6,16),i,A(.6,-.2,.55,.95,1.15,1))),e.push(C(new ae(.1),a,A(.6,-.22,.6,1,1.3,.5)))}else{e.push(C(F(.55,18,14),15659775,A(0,.04,0,1,1.05,.95))),e.push(C(new qt(.36,.75,10),15659775,A(.1,-.66,-.06,1,1,1,.3,0,Math.PI+.35))),o(.47,.14),e.push(C(new Pe(.6,16,8,0,Math.PI*2,0,et*.6),3096458,A(0,.12,-.03,1.02,1,1))),e.push(C(new Dt(.56,.06,6,20),n,A(0,.42,-.02,1,1,1,et,0,0))),e.push(C(new ae(.1),a,A(0,.5,.5,1,1.2,.5))),e.push(C(new qt(.09,.2,4),n,A(0,.72,.2)));for(const _ of[-1,1])e.push(C(K(.14,.14,.08,12),n,A(.6*_,.32,.05,1,1,1,0,0,et)));e.push(C(F(.26,10,8),2767520,A(.2,.86,-.18,1.3,.7,.45,0,0,.5))),e.push(C(F(.2,10,8),2767520,A(.52,.98,-.18,1.2,.5,.4,0,0,-.2))),e.push(C(F(.12,8,6),2767520,A(.74,.88,-.18,1,.6,.4,0,0,-.9)));for(const _ of[-1,1])e.push(C(F(.24,10,8),3096458,A(.58*_,-.06,.1,1.1,.75,1))),e.push(C(new Dt(.22,.035,6,14),n,A(.58*_,-.12,.1,1.1,1,1,et,0,0))),e.push(C(F(.11,8,6),15659775,A(.72*_,-.3,.26)));e.push(C(new Pe(.57,16,6,0,Math.PI*2,et*1.05,et*.5),3096458,A(0,.04,0,1.03,1.05,.98))),e.push(C(new Dt(.55,.045,6,20),n,A(0,-.08,0,1,1,.95,et,0,0))),e.push(C(new ae(.09),n,A(0,-.14,.54,1.2,1.2,.5)));for(let _=-1;_<=1;_++)e.push(C(j(.2,.2,.06),4873392,A(_*.24,-.46,.4-Math.abs(_)*.08,1,1,1,-.2,_*.4,0)));l(-.86,a),e.push(C(F(.34,12,8),3096458,A(.62,-.3,.5,.95,1.2,.3))),e.push(C(new qt(.25,.3,4),3096458,A(.62,-.7,.5,1,1,.3,Math.PI,.785,0))),e.push(C(new Dt(.32,.04,6,16),n,A(.62,-.28,.56,.95,1.2,1))),e.push(C(new ae(.11),n,A(.62,-.28,.62,1,1,.4)))}const m=Ii(e);return m.computeBoundingSphere(),jn[t]=m,m}function fg(){const s=new Kt,t=new Kt,e=(_,x=0)=>new Fe({color:_,emissive:x}),n=new He({color:16762938,metalness:.6,roughness:.35}),i=(_,x,y,N,R,I=1,U=1,b=1,M=0,w=0,D=0)=>{const P=new zt(_,x);return P.position.set(y,N,R),P.scale.set(I,U,b),P.rotation.set(M,w,D),t.add(P),P},r=(_,x=0)=>{const y=_.attributes.position,N=new Float32Array(y.count*3),R=new Xt;for(let I=0;I<y.count;I++){const U=(.48+.2*Math.sin(y.getX(I)*2.6+y.getY(I)*3.4+x)+.14*Math.cos(y.getZ(I)*3-y.getY(I)*2))%1;R.setHSL((U+1)%1,.85,.8),N[I*3]=R.r,N[I*3+1]=R.g,N[I*3+2]=R.b}return _.setAttribute("color",new je(N,3)),_},a=Ii([F(.55,24,18).applyMatrix4(A(0,-.02,0,1.12,.98,1)),F(.55,24,12).applyMatrix4(A(0,-.42,0,1.38,.36,1.26))]),o=new zt(r(a),new Fe({vertexColors:!0}));t.add(o);const l=new Fe({vertexColors:!0});for(const _ of[-1,1]){const x=new zt(r(F(.13,10,8),_),l);x.position.set(.66*_,-.12,.3),x.scale.set(1.25,.9,1),t.add(x)}const c=e(2757176),u=new be({color:16777215});for(const _ of[-1,1])i(F(.11,12,10),c,.2*_,.12,.5,1,1.25,.6),i(F(.04,8,6),u,.2*_-.04,.19,.57),i(F(.02,6,5),u,.2*_+.04,.07,.57),i(F(.09,8,6),e(16748464),.38*_,-.02,.45,1.3,.7,.35);i(F(.1,10,8),e(14700666),0,0,.55,1.2,.95,.4),i(F(.06,8,6),e(16751280),0,-.04,.58,1.1,.6,.3),i(F(.13,8,6),u,-.3,.36,.32,1.3,.5,.6,0,0,.5);const h=new zt(r(new ae(.15).toNonIndexed(),2),new be({vertexColors:!0}));h.position.set(0,-.2,.5),h.scale.set(1,1.3,.5),t.add(h);for(const[_,x,y]of[[-.28,-.3,.035],[.3,-.24,.03],[.1,-.02,.022],[-.12,-.12,.025]])i(F(y,6,5),u,_,x,.5);const f=new Kt;f.position.set(.16,.56,0),f.rotation.z=-.22,t.add(f);const d=(_,x,y,N,R)=>{const I=new zt(_,x);return I.position.set(y,N,R),f.add(I),I};d(K(.3,.25,.14,16),n,0,0,0),d(new Dt(.26,.035,6,18),n,0,-.07,0).rotation.x=et;const m=[16726618,3836671,5953594,11033343,16756778];for(let _=0;_<5;_++){const x=_/5*Math.PI*2,y=_===0;d(new qt(.075,y?.3:.22,6),n,Math.sin(x)*.27,y?.2:.16,Math.cos(x)*.27),d(F(y?.06:.048,8,6),n,Math.sin(x)*.27,y?.38:.3,Math.cos(x)*.27);const N=d(new ae(y?.07:.045),new He({color:m[_],emissive:m[_],emissiveIntensity:.5}),Math.sin(x)*.29,.01,Math.cos(x)*.29);N.scale.set(1,1.3,.5),N.rotation.y=x}d(F(.2,10,8),e(11542588),0,.06,0).scale.set(1,.6,1),i(new Rn(.6,.98,.62,22,1,!0,Math.PI*.32,Math.PI*1.36),new Fe({color:11542588,side:sn}),0,-.3,-.02);const v=e(16773852);for(let _=0;_<=14;_++){const x=Math.PI*(.32+1.36*_/14);i(F(.075,7,6),v,Math.sin(x)*.98,-.6,Math.cos(x)*.98)}for(const _ of[-1,1])for(let x=0;x<=5;x++){const y=x/5,N=Math.PI*.32*_,R=.6+.38*y;i(F(.085,7,6),v,Math.sin(N)*R,.02-.62*y,Math.cos(N)*R)}for(let _=0;_<=8;_++){const x=Math.PI*(.32+1.36*_/8);i(F(.08,7,6),v,Math.sin(x)*.6,.03,Math.cos(x)*.6)}for(const _ of[-1,1])i(new Dt(.06,.018,5,10,Math.PI*1.5),n,.93*_,-.46,.22,1,1,1,0,et*_*.8,0);i(new Dt(.5,.028,6,20,Math.PI*.62),n,0,.12,.2,1,.55,1,.5,0,Math.PI*1.19);for(const _ of[-1,1])i(K(.075,.075,.04,12),n,.47*_,-.02,.38,1,1,1,et,0,0);i(new Dt(.66,.06,8,28),n,0,-.4,0,1,1,.8,et,0,0),i(K(.13,.13,.05,14),n,0,-.42,.7,1,1,1,et,0,0),i(F(.1,10,8),new He({color:2779903,emissive:1723103,emissiveIntensity:.8}),0,-.42,.72,1,1,.5);for(const _ of[-1,1])i(new ae(.045),new He({color:13652223,emissive:10498256,emissiveIntensity:.6}),.36*_,-.42,.6,1,1.2,.5);const g=new Kt;g.position.set(-.82,0,.3),g.rotation.z=.2,t.add(g);const p=(_,x,y)=>{const N=new zt(_,x);return N.position.y=y,g.add(N),N};return p(K(.04,.04,.8,8),n,0),p(F(.07,8,6),n,-.42),p(K(.1,.06,.1,10),n,.42),p(r(F(.19,14,10),1),new be({vertexColors:!0}),.62),p(K(.12,.16,.07,10),n,.79),p(new ae(.07),n,.9),t.rotation.x=-.5,s.add(t),s.body=o,s}function dg(){const s=(u,h)=>[Math.cos(h*Math.PI/180)*u,Math.sin(h*Math.PI/180)*u],t=u=>{const h=new Ih,f=s(.52,5),d=s(1.22+u,62),m=s(1.2+u*.6,132+u*20),v=s(.8,92),g=s(.5,78);return h.moveTo(f[0],f[1]),h.quadraticCurveTo(d[0],d[1],m[0],m[1]),h.quadraticCurveTo(v[0],v[1],g[0],g[1]),h.closePath(),h},e=(u,h,f)=>u.applyMatrix4(new le().makeRotationY(f*Math.PI*2/3).multiply(new le().makeTranslation(0,h,0)).multiply(new le().makeRotationX(-et))),n=u=>Ii([0,1,2].map(u)),i=n(u=>e(new kr(t(0),{depth:.1,bevelEnabled:!1,curveSegments:10}),-.05,u)),r=n(u=>e(new kr(t(.26),{depth:.04,bevelEnabled:!1,curveSegments:10}),-.02,u)),a=new Dt(.52,.12,8,26).applyMatrix4(new le().makeRotationX(et)),o=n(u=>new fi(.26,.3,.26).applyMatrix4(new le().makeRotationY(u*Math.PI*2/3+.5).multiply(new le().makeTranslation(.52,0,0)))),l=n(u=>new ae(.1).applyMatrix4(new le().makeRotationY(u*Math.PI*2/3+.5).multiply(new le().makeTranslation(.52,.16,0)))),c=new Kt;for(const[u,h,f,d,m]of[[3363008,3528959,1844560,10134192,3535072],[10100776,16742938,2763318,10134192,16762906],[14212324,16767002,13159636,13672512,16762906],[5910166,16722640,2761784,10134192,16734888]]){const v=new Kt;v.add(new zt(r,new be({color:h})),new zt(i,new He({color:u,metalness:.5,roughness:.35})),new zt(a,new He({color:f,metalness:.5,roughness:.4})),new zt(o,new Fe({color:d})),new zt(l,new be({color:m}))),c.add(v)}return c.scale.setScalar(1.15),c}function sl(){const s=new Kt,t=new Kt,e=(u,h=0)=>new Fe({color:u,emissive:h}),n=u=>new be({color:u}),i=u=>new He({color:u,metalness:.6,roughness:.35}),r=(u,h,f,d,m,v=1,g=1,p=1,_=0,x=0,y=0,N=t)=>{const R=new zt(u,h);return R.position.set(f,d,m),R.scale.set(v,g,p),R.rotation.set(_,x,y),N.add(R),R},a=(u,h,f=2759214,d=!0)=>{for(const m of[-1,1])r(F(.1,12,10),e(f),.2*m,h,u,1,1.2,.6),r(F(.036,8,6),n(16777215),.2*m-.035,h+.06,u+.06),d&&r(j(.2,.05,.05),e(f),.19*m,h+.17,u+.02,1,1,1,0,0,-.4*m),r(F(.09,8,6),e(16748448),.37*m,h-.14,u-.05,1.25,.65,.35);r(F(.09,10,8),e(14239071),0,h-.14,u+.05,1.15,.95,.4)};return{g:s,inner:t,lam:e,glow:n,metal:i,add:r,face:a,ghost:u=>{const h=Ii([F(.55,22,16).applyMatrix4(A(0,.04,0,1,1.05,.95)),new qt(.36,.8,12).applyMatrix4(A(.1,-.7,-.06,1,1,1,.3,0,Math.PI+.35))]),f=r(h,e(u),0,0,0);for(const d of[-1,1])r(F(.14,10,8),e(u),.72*d,-.2,.32);return a(.47,.14),f},cape:(u,h,f=.6,d=1,m=.7)=>{r(new Rn(f,d,m,22,1,!0,Math.PI*.3,Math.PI*1.4),new Fe({color:u,side:sn}),0,-.36,-.02),r(new Dt(d,.04,6,26,Math.PI*1.4),h,0,-.36-m/2,-.02,1,1,1,et,0,Math.PI*.8),r(new Dt(f-.02,.06,6,20),h,0,-.04,0,1,1,1,et,0,0)},done:u=>(t.rotation.x=-.5,s.add(t),s.body=u,s)}}function pg(){const s=sl(),{add:t,lam:e,glow:n}=s,i=16755498,r=e(9407104),a=e(6986286),o=e(8030778),l=e(5220922),c=e(9067054),u=Ii([F(.55,24,18).applyMatrix4(A(0,-.02,0,1.12,.98,1)),F(.55,24,12).applyMatrix4(A(0,-.44,0,1.4,.36,1.28))]),h=t(u,e(i,3348480),0,0,0);s.face(.5,.14,3807764,!1),t(F(.12,8,6),n(16777215),-.3,.36,.34,1.3,.5,.6,0,0,.5);const f=m=>new Yr(m,0);for(let m=0;m<7;m++){const v=m/7*Math.PI*2,g=m===0;t(f(g?.2:.15),r,Math.sin(v)*.36,g?.7:.62,Math.cos(v)*.34,1,g?1.5:1.25,1,0,v,0),m%2&&t(F(.07,6,5),a,Math.sin(v)*.36,.78,Math.cos(v)*.34,1.3,.4,1.3)}t(new Dt(.42,.05,6,20),o,0,.5,0,1,1,1,et,0,0),t(new Dt(.44,.035,6,20),e(9067054),0,.46,0,1,1,1,et,.4,0),t(F(.08,10,8),new He({color:3856490,emissive:1739322,emissiveIntensity:.6}),0,.68,.5,1,1.3,.5);for(const m of[-1,1])t(F(.1,8,6),l,.26*m,.5,.36,1.5,.3,.8,0,0,.5*m);for(let m=0;m<14;m++){const v=m/14*Math.PI*2;t(F(.2,8,6),l,Math.sin(v)*.72,-.2,Math.cos(v)*.66,.8,.22,1.5,.55,v,0)}t(new Dt(.6,.045,6,22),o,0,-.1,0,1.05,1,.95,et,0,0);for(const m of[-1,1])t(f(.17),r,.56*m,-.04,.3,1.3,.9,1),t(new Dt(.15,.03,5,10),o,.56*m,-.04,.3,1,1,1,0,.6*m,0);for(const[m,v]of[[-.3,1],[-.22,.7]])t(K(.025,.03,.1,6),e(16049864),m,0,.5,v,v,v),t(new Pe(.07,8,5,0,Math.PI*2,0,et),e(15764042),m,.05*v,.5,v,v,v);t(new Dt(.7,.06,6,26),o,0,-.42,0,1.05,1,.95,et,0,0),t(K(.19,.19,.08,14),r,.12,-.42,.68,1.2,1,1,et,0,0);for(const m of[.13,.08,.035])t(new Dt(m,.014,4,14),e(6973022),.12,-.42,.73,1.2,1,1);for(const[m,v,g]of[[-.42,-.56,.08],[-.18,-.6,.06],[.4,-.58,.07],[.6,-.5,.05],[-.56,-.44,.05]])t(F(g,8,6),e(12103840),m,v,.56,1.3,.8,.6);t(F(.2,8,6),a,0,-.26,.5,1.6,.5,.4);const d=new Kt;return d.position.set(-.9,.1,.3),d.rotation.z=.35,s.inner.add(d),t(K(.055,.07,.8,8),c,0,0,0,1,1,1,0,0,0,d),t(f(.26),r,0,.5,0,1.25,1,1,0,.4,0,d),t(new Dt(.24,.035,5,12),o,0,.5,0,1,1.1,1,0,et,0,d),t(F(.08,6,5),a,.12,.72,.08,1.4,.4,1.4,0,0,0,d),t(F(.14,10,8),e(i,3348480),-.74,-.16,.36),t(F(.13,10,8),e(i,3348480),.78,.2,.2,1,1.6,1,0,0,-.5),t(F(.11,8,6),e(i,3348480),.9,.42,.2),s.done(h)}function mg(){const s=sl(),{add:t,lam:e,glow:n}=s,i=e(14278118),r=e(2763346),a=e(6965968),o=n(3862783),l=new He({color:16722640,emissive:12587168,emissiveIntensity:.6}),c=e(9080992),u=t(F(.58,22,16),e(14278118),0,.02,0,1.05,1,.92);t(new Dt(.44,.08,8,24),i,0,.14,.42,1,.95,1,-.15,0,0),t(F(.4,16,12),r,0,.14,.3,1,.92,.5),t(F(.19,14,10),e(10124016,2759253),0,.1,.5,1.1,.95,.9);for(const h of[-1,1])t(F(.035,8,6),e(2759214),.07*h,.14,.67,1,1.2,.6),t(F(.03,6,5),e(16748448),.13*h,.08,.64,1.2,.6,.4),t(K(.012,.012,.1,5),c,.1*h,-.02,.66),t(F(.025,6,5),a,.1*h,.03,.66);t(F(.03,6,5),e(14239071),0,.08,.68,1.1,.8,.4),t(K(.08,.07,.04,8),i,0,.29,.5);for(let h=-1;h<=1;h++)t(new qt(.025,.07,4),o,h*.05,.34,.5);t(F(.42,18,12),new He({color:12577279,transparent:!0,opacity:.28,roughness:.1,depthWrite:!1}),0,.14,.4,1,.92,.7);for(let h=0;h<6;h++){const f=h/6*Math.PI*2;t(j(.12,.035,.03),o,Math.sin(f)*.44,.14+Math.cos(f)*.42,.5,1,1,1,0,0,-f)}t(K(.22,.22,.1,16),i,0,-.36,.44,1,1,1,et,0,0),t(F(.15,12,10),o,0,-.36,.5,1,1,.5),t(new Dt(.19,.035,6,16),r,0,-.36,.5),t(F(.42,14,10),r,0,-.42,0,1.1,.6,.9),t(K(.2,.17,.1,10),i,0,.62,.05),t(new ae(.05),l,0,.62,.24,1,1.2,.5);for(let h=-1;h<=1;h++)t(j(.08,h?.16:.24,.08),i,h*.15,h?.74:.78,.05),t(new ae(.06),o,h*.15,h?.87:.95,.05,1,1.3,1);t(K(.02,.02,.5,6),r,.46,.76,-.1,1,1,1,0,0,-.12),t(F(.06,8,6),o,.49,1.02,-.1),t(K(.04,.04,.22,8),r,-.42,.66,-.1);for(const h of[-1,1])t(F(.34,14,10),a,.78*h,.3,0,1.15,.85,1),t(new Dt(.33,.05,6,18),i,.78*h,.18,0,1.15,1,1,et,0,0),t(j(.2,.04,.04),o,.8*h,.46,.26,1,1,1,0,0,.2*h),t(new ae(.06),l,.66*h,.12,.3,1.2,1,.5),t(K(.11,.13,.4,10),r,.86*h,-.12,.06),t(F(.2,12,10),i,.9*h,-.42,.16,1.1,1,1.1),t(K(.09,.09,.3,8),c,.3*h,-.72,0),t(F(.2,12,8),a,.32*h,-.82,.02,1,1.1,1),t(j(.36,.2,.5),i,.34*h,-1.06,.1),t(j(.4,.08,.56),r,.34*h,-1.17,.1),t(j(.14,.05,.04),l,.34*h,-1,.36),t(j(.2,.03,.04),o,.34*h,-1.12,.38);for(const h of[-1,1])t(K(.07,.07,.3,10),c,-.9+h*.08,-.36,.44,1,1,1,et,0,0),t(F(.055,8,6),o,-.9+h*.08,-.36,.6);return t(K(.42,.42,.08,20),r,.98,-.4,.42,1,1,1,et,0,0),t(new Dt(.42,.06,6,22),i,.98,-.4,.46),t(new Dt(.28,.022,5,20,Math.PI*1.3),o,.98,-.4,.48),t(new ae(.13),l,.98,-.4,.5,1,1.2,.4),s.done(u)}function gg(s){const t=sl(),{add:e,lam:n,glow:i,metal:r}=t,a=new Kt;if(t.inner.add(a),t.g.orbit=a,s==="crystal"){const d=t.ghost(14208255),m=n(3810392),v=r(12104904),g=new He({color:11553535,emissive:8002264,emissiveIntensity:.7});e(K(.44,.4,.16,14),m,0,.5,0),e(new Dt(.42,.04,6,18),v,0,.43,0,1,1,1,et,0,0);for(let _=0;_<8;_++){const x=_/8*Math.PI*2,y=_%2===0;e(new qt(.07,y?.46:.3,5),y?v:m,Math.sin(x)*.4,y?.78:.7,Math.cos(x)*.4,1,1,1,Math.cos(x)*.25,0,-Math.sin(x)*.25)}e(new ae(.14),g,0,.86,.1,.7,1.6,.7),e(new ae(.09),g,0,.56,.42,1,1.3,.5),t.cape(3810392,v);for(const _ of[-1,1]){for(let x=0;x<4;x++)e(new ae(.11),g,(.5+x*.1)*_,.06+x*.05,.16-x*.06,.7,1.7,.7,0,0,-(.5+x*.22)*_);e(F(.08,8,6),v,.42*_,-.02,.4)}for(let _=0;_<8;_++){const x=_/8*Math.PI*2;e(new qt(.045,.2,4),v,Math.sin(x)*.2,-.26+Math.cos(x)*.2,.52,1,1,.4,0,0,-x)}e(F(.14,12,10),g,0,-.26,.54,1,1,.5);const p=new Kt;p.position.set(-.86,0,.34),p.rotation.z=.25,t.inner.add(p),e(K(.035,.035,1,6),m,0,0,0,1,1,1,0,0,0,p);for(const[_,x]of[[0,.34],[-.1,.22],[.1,.24]])e(new ae(.1),g,_,.56+x*.3,0,.7,1+x*2,.7,0,0,-_*2,p);for(let _=0;_<3;_++){const x=_/3*Math.PI*2;e(new ae(.12),g,Math.sin(x)*1.1,.45,Math.cos(x)*1.1,.75,1.4,.75,0,0,0,a)}return t.done(d)}if(s==="sun"){const d=t.ghost(16773336),m=r(16762938),v=11542572,g=i(16751130),p=n(16774886);e(K(.66,.66,.05,26),g,0,.5,-.4,1,1,1,et,0,0),e(new Dt(.68,.05,6,28),m,0,.5,-.4);for(let x=0;x<10;x++){const y=x/10*Math.PI*2-et*.2;Math.cos(y)<-.6||e(new qt(.08,.3,4),m,Math.sin(y)*.84,.5+Math.cos(y)*.84,-.4,1,1,.4,0,0,-y)}e(K(.4,.36,.18,14),m,0,.5,.02),e(K(.38,.38,.08,14),n(v),0,.46,.03);for(let x=0;x<7;x++){const y=x/7*Math.PI*2;e(new qt(.07,x?.26:.4,5),m,Math.sin(y)*.36,x?.7:.78,.02+Math.cos(y)*.36),e(F(.035,6,5),p,Math.sin(y+.45)*.39,.5,.02+Math.cos(y+.45)*.39)}e(new ae(.09),new He({color:16722490,emissive:12587040,emissiveIntensity:.6}),0,.6,.4,.8,1.5,.5),t.cape(v,m);for(const x of[-1,1])for(let y=0;y<5;y++)e(new qt(.08,.42,5),m,(.5+y*.08)*x,0+y*.03,.2-y*.07,1,1,.4,0,0,-(1+y*.2)*x);for(let x=0;x<10;x++){const y=x/10*Math.PI*2;e(new qt(.045,.2,4),m,Math.sin(y)*.2,-.28+Math.cos(y)*.2,.52,1,1,.4,0,0,-y)}e(F(.14,12,10),g,0,-.28,.54,1,1,.5);for(let x=-3;x<=3;x++)e(F(.03,6,5),p,x*.1,-.06-(9-x*x)*.012,.5);const _=new Kt;_.position.set(-.88,0,.34),_.rotation.z=.22,t.inner.add(_),e(K(.035,.035,1,6),m,0,0,0,1,1,1,0,0,0,_),e(F(.14,12,10),g,0,.66,0,1,1,1,0,0,0,_);for(let x=0;x<8;x++){const y=x/8*Math.PI*2;e(new qt(.04,.16,4),m,Math.sin(y)*.2,.66+Math.cos(y)*.2,0,1,1,.5,0,0,-y,_)}for(let x=0;x<3;x++){const y=x/3*Math.PI*2;e(F(.12,10,8),g,Math.sin(y)*1.15,.2,Math.cos(y)*1.15,1,1,1,0,0,0,a),e(F(.065,8,6),i(16773280),Math.sin(y)*1.15,.2,Math.cos(y)*1.15,1,1,1,0,0,0,a)}return t.done(d)}const o=t.ghost(13625599),l=r(15251530),c=n(2042442),u=n(15265012),h=i(3862783);e(K(.42,.38,.16,12),c,0,.5,0),e(new Dt(.4,.04,6,18),l,0,.44,0,1,1,1,et,0,0);for(let d=-2;d<=2;d++){const m=d===0?.5:Math.abs(d)===1?.34:.42;e(j(.07,m,.07),l,d*.17,.58+m/2,.02-Math.abs(d)*.08),e(new ae(.07),h,d*.17,.66+m,.02-Math.abs(d)*.08,.7,1.7,.7)}e(new ae(.1),h,0,.58,.38,.8,1.4,.5);for(const d of[-1,1]){for(let m=0;m<3;m++)e(j(.2,.9-m*.16,.06),c,(.62+m*.24)*d,.42-m*.14,-.36,1,1,1,0,0,-(.5+m*.28)*d),e(j(.04,.7-m*.14,.07),h,(.7+m*.24)*d,.42-m*.14,-.34,1,1,1,0,0,-(.5+m*.28)*d);e(F(.22,12,10),c,.6*d,.16,.12),e(new Dt(.15,.04,6,14),l,.62*d,.16,.3),e(F(.12,10,8),h,.62*d,.16,.3,1,1,.5),e(j(.3,.22,.1),u,.5*d,-.12,.36,1,1,1,0,.5*d,.25*d)}t.cape(2042442,l),e(new Rn(.62,.9,.3,22,1,!0,Math.PI*.3,Math.PI*1.4),new Fe({color:15265012,side:sn}),0,-.2,-.02),e(new Dt(.2,.06,6,16),l,0,-.28,.5);for(let d=0;d<8;d++){const m=d/8*Math.PI*2;e(j(.07,.07,.05),l,Math.sin(m)*.26,-.28+Math.cos(m)*.26,.5,1,1,1,0,0,-m)}e(F(.15,12,10),h,0,-.28,.52,1,1,.5);const f=new Kt;f.position.set(-.9,0,.34),f.rotation.z=.22,t.inner.add(f),e(K(.04,.04,1,6),c,0,0,0,1,1,1,0,0,0,f),e(new Dt(.17,.06,6,14),u,0,.66,0,1,1,1,0,0,0,f),e(F(.11,10,8),h,0,.66,0,1,1,.6,0,0,0,f);for(let d=0;d<8;d++){const m=d/8*Math.PI*2;e(j(.06,.08,.06),l,Math.sin(m)*.25,.66+Math.cos(m)*.25,0,1,1,1,0,0,-m,f)}for(let d=0;d<2;d++){const m=d*Math.PI;e(new ae(.1),h,Math.sin(m)*1.2,.5,Math.cos(m)*1.2,.7,1.6,.7,0,0,0,a)}return t.done(o)}function Da(s,t="ghost",e=""){if(e==="primal")return pg();if(e==="mecha")return mg();if(e==="crystal"||e==="sun"||e==="sky")return gg(e);if(e==="rainbow"||t==="slime")return fg();const n=new Kt,i=new Kt,r=new zt(Br(s,t),new Fe({vertexColors:!0}));i.add(r);const a=new He({color:16762938,metalness:.6,roughness:.35}),o=new zt(K(.27,.23,.16,12),a);o.position.set(0,.6,.05),i.add(o);for(let f=0;f<6;f++){const d=f/6*Math.PI*2,m=new zt(new qt(.06,.2,6),a);m.position.set(Math.sin(d)*.24,.76,.05+Math.cos(d)*.24),i.add(m)}const l=new zt(F(.07,10,8),new He({color:An[s].color,emissive:An[s].color,emissiveIntensity:.6}));l.position.set(0,.63,.3),i.add(l);const c=new zt(new Dt(.5,.05,8,24),a);c.rotation.x=et,c.position.y=-.22,i.add(c);const u=new zt(F(.1,10,8),new He({color:3842303,emissive:2258943,emissiveIntensity:.8}));u.position.set(0,-.22,.52),i.add(u);const h=(f,d=0)=>new Fe({color:f,emissive:d});if(s==="fire"||s==="wind"){const f=s==="fire",d=new zt(new Rn(.5,.82,.42,20,1,!0),new Fe({color:f?13116460:5814378,side:sn}));d.position.y=-.4,i.add(d);const m=new zt(new Dt(.82,.04,8,28),f?a:h(16052444));m.rotation.x=et,m.position.y=-.61,i.add(m);for(const g of[-1,1]){const p=new zt(new qt(.06,.18,8),a);p.position.set(.2*g,-.38,.52),i.add(p)}const v=new Kt;if(v.position.y=f?.1:.98,i.add(v),n.orbit=v,f){const g=[16730650,16747034,16763194];for(let p=0;p<9;p++){const _=(p/8-.5)*3.6,x=new zt(new qt(.15,.5+p%2*.2,7),h(g[p%3],5574656));x.position.set(Math.sin(_)*.5,.42+Math.cos(_)*.32,-.22),x.rotation.z=-_*.55,i.add(x)}for(let p=0;p<2;p++){const _=new zt(F(.13,10,8),new be({color:16751146}));_.position.set(p?.95:-.95,p?.25:-.05,0),v.add(_);const x=new zt(F(.07,8,6),new be({color:16773280}));x.position.copy(_.position),v.add(x)}}else{for(const g of[-1,1]){const p=new zt(F(.3,10,8),h(9428074));p.scale.set(1,1.7,.18),p.position.set(.74*g,.12,-.12),p.rotation.z=-.6*g,i.add(p);const _=new zt(F(.3,8,6),a);_.scale.set(.12,1.72,.2),_.position.copy(p.position),_.rotation.z=p.rotation.z,i.add(_)}for(let g=0;g<10;g++){const p=g/10*Math.PI*2,_=new zt(F(.1+g%3*.03,8,6),h(16056310,2245683));_.position.set(Math.sin(p)*.5,g%2*.04,Math.cos(p)*.5),v.add(_)}for(let g=0;g<3;g++){const p=g/3*Math.PI*2,_=new zt(F(.09,6,5),h(7327562));_.scale.set(1,.25,1.8),_.position.set(Math.sin(p)*.95,-.9+g*.25,Math.cos(p)*.95),v.add(_)}}}return i.rotation.x=-.5,n.add(i),n.body=r,n}let No=null;function vg(){if(No)return No;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");return t.shadowColor="rgba(0,0,0,0.9)",t.shadowBlur=9,t.fillStyle="rgba(0,0,0,0.75)",t.fillRect(13,11,38,42),t.fillRect(13,11,38,42),No=new Qa(s)}const Jt=(s,t=.25,e=.6,n=0)=>new He({color:s,metalness:t,roughness:e,emissive:n,emissiveIntensity:n?1:0});function O(s,t,e,n,i,r,a=0,o=0,l=0){const c=new zt(t,e);return c.position.set(n,i,r),c.rotation.set(a,o,l),s.add(c),c}const Fo={};function Vc(s){if(Fo[s])return Fo[s];const t=256,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),i=s==="blue"?["#1f2f8c","#3f9fe8","#eef2f8","#2a55c0"]:s==="red"?["#c2202e","#7c1422","#f1c4b2","#a31a27"]:["#e2a422","#a85a2a","#c47a2a","#b8682c"];n.fillStyle=i[0],n.fillRect(0,0,t,t);let r=s==="blue"?11:s==="red"?29:47;const a=()=>(r=r*16807%2147483647)/2147483647,o=7;for(let c=0;c<o;c++){const u=a()*t,h=a()*t,f=i[1+c%3],d=[];if(s==="yellow"){const m=-.7+a()*.5,v=70+a()*50,g=24+a()*16;for(let p=0;p<10;p++){const _=p/10*Math.PI*2,x=1+(a()-.5)*.35,y=Math.cos(_)*v*x,N=Math.sin(_)*g*x;d.push([y*Math.cos(m)-N*Math.sin(m),y*Math.sin(m)+N*Math.cos(m)])}}else{const m=(a()<.5?.75:-.75)+(a()-.5)*.4,v=80+a()*60,g=30+a()*28,p=(a()-.5)*60;for(const[_,x]of[[-v,-g],[v+p,-g],[v,g],[-v+p,g]])d.push([_*Math.cos(m)-x*Math.sin(m),_*Math.sin(m)+x*Math.cos(m)])}n.fillStyle=f;for(const m of[-t,0,t])for(const v of[-t,0,t])n.beginPath(),d.forEach(([g,p],_)=>_?n.lineTo(u+g+m,h+p+v):n.moveTo(u+g+m,h+p+v)),n.closePath(),n.fill()}const l=new Qa(e);return l.wrapS=l.wrapT=Os,l.colorSpace=Ke,Fo[s]=l}function rl(s){const t=new Kt,e=new Kt,n=new Kt;t.add(e),t.add(n);const i=Jt(2829878,.5,.6),r=Jt(9080729,.7,.4),a=Jt(3816774,.8,.35),o=Jt(16773808,0,.4,16767088),l=s==="blue"?{main:2181320,sub:4886e3,trim:15659768,w:1.3,l:2,tw:.42,th:.5}:s==="red"?{main:12065836,sub:14172491,trim:15844530,w:1.45,l:2.3,tw:.5,th:.55}:s==="orange"?{main:16747054,sub:16086044,trim:15984328,w:1.4,l:2.6,tw:.46,th:.52}:{main:14267482,sub:13081925,trim:10251066,w:1.75,l:2.8,tw:.66,th:.62},c=s!=="orange",u=c?Jt(16777215,.2,.6):Jt(l.main,.05,.55,3346944),h=c?Jt(14211288,.2,.6):Jt(l.sub),f=Jt(l.trim);c&&(u.map=Vc(s),h.map=Vc(s));const d=s==="yellow"?Jt(14262304,.4,.5):s==="red"?Jt(14205088,.3,.6):r,m=l.w/2+l.tw/2-.05,v=l.l+.3,g=Math.round(v/.26),p=v/g,_=Jt(s==="yellow"?7031348:5659494,.5,.55),x=Jt(s==="red"?12065836:s==="yellow"?9067040:2829878,.5,.6),y=[];for(const W of[-1,1]){const G={top:[],bot:[],wheels:[]};y.push(G);for(let Q=0;Q<g;Q++)G.top.push(O(e,j(l.tw+.3,.06,p*.46),_,m*W,l.th-.035,0)),G.bot.push(O(e,j(l.tw+.1,.07,p*.46),_,m*W,.03,0));O(e,j(l.tw,l.th,l.l+.3),i,m*W,l.th/2,0),O(e,K(l.th/2,l.th/2,l.tw,12),i,m*W,l.th/2,(l.l+.3)/2,0,0,et),O(e,K(l.th/2,l.th/2,l.tw,12),i,m*W,l.th/2,-(l.l+.3)/2,0,0,et);for(let Q=0;Q<4;Q++){const ot=new Kt;ot.position.set((m+l.tw/2)*W,l.th*.42,-l.l/2+.15+Q*((l.l-.3)/3)),e.add(ot),G.wheels.push(ot),O(ot,K(l.th*.36,l.th*.36,.08,10),d,0,0,0,0,0,et),O(ot,j(.1,l.th*.66,.07),x,0,0,0),O(ot,j(.1,.07,l.th*.66),x,0,0,0)}O(e,j(l.tw+.12,.08,l.l+.45),u,m*W,l.th+.04,0),O(e,j(l.tw+.13,.085,.12),f,m*W,l.th+.045,l.l/2-.1),O(e,F(.11,10,8),o,(l.w/2-.18)*W,l.th+.2,l.l/2+.02)}if(O(e,j(l.w,.46,l.l),u,0,l.th+.02,0),O(e,j(l.w*.8,.2,l.l*.7),h,0,l.th+.33,-.05),O(e,j(l.w*.5,.06,.5),f,0,l.th+.27,l.l/2-.3),O(e,j(l.w*.7,.26,.5),i,0,l.th+.3,-l.l/2+.2),s==="blue"){const W=Jt(9434879,0,.3,2808063),G=new be({color:8382719,transparent:!0,opacity:.55});for(const Q of[-1,1])O(e,K(.2,.2,.46,10),r,.3*Q,l.th+.42,-l.l/2-.08,et),O(e,K(.23,.23,.1,10),i,.3*Q,l.th+.42,-l.l/2-.02,et),O(e,K(.15,.15,.04,10),W,.3*Q,l.th+.42,-l.l/2-.32,et),O(e,new qt(.13,.5,8),G,.3*Q,l.th+.42,-l.l/2-.58,-et),O(e,j(.05,.05,.3),W,(l.w/2-.1)*Q,l.th+.27,.2)}else for(const W of[-1,1])O(e,K(.09,.09,.4,8),r,.3*W,l.th+.5,-l.l/2+.15,-.5,0,0);const N=l.th+.43;n.position.y=N;const R=[],I=[],U=[],b=[];let M=null;const w=(W,G,Q,ot)=>{const ht=new De;return ht.position.set(G,Q,ot),W.add(ht),R.push(ht),ht};if(s==="blue"){const W=Jt(9434879,0,.3,2808063);O(n,K(.5,.64,.42,8),u,0,.2,-.05,0,Math.PI/8),O(n,K(.32,.42,.14,8),h,0,.46,-.05,0,Math.PI/8);for(const $ of[-1,1])O(n,j(.3,.34,.62),u,.44*$,.2,.02,0,.3*$),O(n,j(.04,.05,.34),r,.62*$,.4,-.05),O(n,new Dt(.12,.035,6,10,Math.PI),W,.2*$,.3,.42,0,et*$);O(n,j(.3,.07,.06),W,0,.5,.2),O(n,j(.14,.04,.08),W,0,.55,-.05),O(n,K(.02,.02,.8,5),i,-.35,.7,-.4);const G=($,at,yt=!1)=>{const lt=new Kt;lt.position.set($,.2,.45),n.add(lt),O(lt,j(.34,.34,.4),a,0,0,.1),O(lt,j(.2,.26,.3),Jt(13214266,.8,.3),.22*($>=0?-1:1),0,0);const Ct=new Kt;Ct.position.z=.3,lt.add(Ct);for(let xt=0;xt<6;xt++){const Ut=xt/6*Math.PI*2;O(Ct,K(.045,.045,.8,6),a,Math.cos(Ut)*.11,Math.sin(Ut)*.11,.4,et)}O(Ct,K(.17,.17,.08,12),r,0,0,.72,et),O(Ct,K(.11,.11,.03,10),W,0,0,.77,et),I.push(Ct),w(lt,0,0,1.15),b.push({o:O(Ct,K(.21,.21,.1,12),i,0,0,.6,et),min:3}),b.push({o:O(Ct,K(.19,.19,.05,12),Q,0,0,.78,et),min:4}),b.push({o:O(lt,j(.4,.4,.08),ot,0,0,.32),min:99,evo:!0}),(at>1||yt)&&b.push({o:lt,min:at,evo:yt}),ht.push({g:lt,x:$})},Q=Jt(9430783,.2,.4,2795775),ot=Jt(16773792,.2,.4,16756768),ht=[];G(0,1),G(.42,5),G(-.42,99,!0);const gt=[];for(const $ of[0,-.36,.36]){const at=O(n,K(.17,.17,.3,10),Jt(13214266,.8,.3),$,.32,-.72,0,0,et);at.visible=!1,gt.push(at)}M=($,at,yt)=>{const lt=at?3:$>=5?2:1,Ct=1+.07*($-1)+(at?.18:0),xt=1+.05*($-1)+(at?.12:0),Ut=lt===2?.21:0;for(const Qt of ht)Qt.g.scale.set(Ct,Ct,xt),Qt.g.position.x=(Qt.x-Ut)*(lt>1?Ct:1);gt.forEach((Qt,st)=>{Qt.visible=yt>[0,2,4][st],Qt.scale.setScalar(1+.1*Math.min(yt,5))})};const te=O(n,j(.7,.12,.3),r,0,.5,-.45);b.push({o:te,min:2})}else if(s==="red"){O(n,K(.6,.72,.44,8),u,0,.22,-.1),O(n,j(.7,.14,.7),f,0,.5,-.15),O(n,j(.5,.36,.3),h,0,.22,.5);const W=new Kt;W.position.set(-.08,.24,.6),n.add(W),O(W,K(.13,.13,.6,10),u,0,0,.3,et),O(W,K(.085,.085,1.9,10),a,0,0,1,et);const G=Jt(12722222,.3,.5),Q=Jt(16765514,0,.3,16753946),ot=Jt(4867908,.8,.4);for(const gt of[.85,1.4])O(W,K(.115,.115,.24,10),G,0,0,gt,et);O(W,j(.28,.2,.34),ot,0,0,1.98);for(const gt of[1.9,2.06])O(W,j(.3,.1,.08),i,0,0,gt);U.push(W),w(W,0,0,2.15);const ht=new Kt;ht.position.set(.36,.14,.55),n.add(ht),O(ht,j(.24,.24,.3),ot,0,0,.08),O(ht,K(.06,.06,.9,8),a,0,0,.6,et),O(ht,K(.085,.085,.18,8),G,0,0,.5,et),O(ht,j(.18,.14,.22),ot,0,0,1.06),w(ht,0,0,1.2),O(n,K(.3,.3,.06,8),f,0,.6,-.15),O(n,K(.2,.2,.1,8),G,0,.62,-.15);for(const gt of[-1,1])O(n,j(.14,.09,.08),Q,.24*gt,.5,.26),O(n,j(.07,.22,.34),i,.68*gt,.24,-.1);b.push({o:O(n,j(.24,.2,.5),f,-.6,.3,-.2),min:3}),b.push({o:O(n,j(.24,.2,.5),f,.6,.3,-.2),min:3}),b.push({o:O(W,K(.15,.15,.12,10),r,0,0,1.6,et),min:5}),b.push({o:O(n,K(.12,.12,.2,10),Jt(7332095,0,.3,3852543),0,.62,-.15),min:99,evo:!0})}else if(s==="orange"){const W=Jt(16764714,.05,.5,3352064),G=Jt(6273264,.3,.12,1925008),Q=f,ot=Jt(13225686,.9,.25),ht=(xt,Ut,Qt,st,ft,L,Ot,ut=0)=>{O(xt,j(Ut,.03,Qt),W,st,ft,L,ut);for(let Tt=0;Tt<Ot;Tt++)O(xt,j(Ut/Ot*.42,.034,Qt*1.25),i,st-Ut/2+(Tt+.5)*(Ut/Ot),ft,L,ut,.6)};n.position.z=.42,O(n,K(.5,.56,.12,14),i,0,.06,0),O(n,j(.88,.3,.8),u,0,.26,0);for(const xt of[-1,1])O(n,j(.04,.16,.44),Q,.45*xt,.24,-.05);O(n,j(.8,.24,.72),G,0,.52,0);for(const xt of[-1,1])for(const Ut of[-1,1])O(n,j(.07,.26,.07),u,.39*xt,.52,.35*Ut);O(n,j(.07,.26,.07),u,0,.52,-.35),O(n,j(.92,.09,.84),Q,0,.68,0),O(n,j(.7,.06,.62),Q,0,.75,0),O(n,K(.11,.13,.06,10),i,0,.8,-.08),O(n,K(.09,.1,.14,10),Jt(16753178,0,.3,16747008),0,.9,-.08),O(n,F(.09,10,8),Jt(16758074,0,.3,16747008),0,.97,-.08),O(n,K(.016,.016,.6,5),i,.34,1.05,-.3),O(n,F(.045,8,6),Jt(16724e3,0,.3,16719888),.34,1.37,-.3);const gt=new Kt;gt.position.set(-.2,.26,.4),n.add(gt),O(gt,j(.26,.2,.3),Q,0,0,.1),O(gt,K(.05,.05,.62,8),a,0,0,.52,et),O(gt,K(.075,.075,.14,8),a,0,0,.84,et),U.push(gt),w(gt,0,0,.93);const te=l.l/2+.52;O(e,j(l.w+1,.52,.1),W,0,.36,te,-.2),O(e,j(l.w+1,.09,.2),ot,0,.09,te+.08,-.2);for(const xt of[-1,1])O(e,j(.1,.56,.22),W,(l.w/2+.5)*xt,.36,te-.06,-.2);for(let xt=-2;xt<=2;xt++)O(e,j(.15,.36,.02),i,xt*.45,.38,te+.064,-.2,0,.55);for(const xt of[-1,1])O(e,j(.14,.14,.5),W,.38*xt,.5,l.l/2+.22,.35),O(e,K(.045,.045,.45,8),ot,.38*xt,.68,l.l/2+.05,et+.5);for(const xt of[-1,1]){ht(e,l.tw+.12,.3,m*xt,l.th+.09,l.l/2+.02,3),ht(e,l.tw+.12,.3,m*xt,l.th+.09,-l.l/2-.02,3);for(let Ut=0;Ut<4;Ut++)O(e,K(l.th*.22,l.th*.22,.1,10),Q,(m+l.tw/2)*xt,l.th*.42,-l.l/2+.15+Ut*((l.l-.3)/3),0,0,et)}const $=l.th+.44,at=-l.l/2+.55;O(e,j(.62,.08,.6),i,-.3,$+.04,at);for(const xt of[-1,1])O(e,j(.05,.2,.6),i,-.3+.3*xt,$+.14,at);O(e,K(.12,.15,.16,8),W,-.3,$+.16,at),O(e,j(.34,.24,.36),Q,-.3,$+.36,at),O(e,j(.36,.06,.16),u,-.3,$+.5,at),O(e,F(.06,8,6),Jt(3842303,0,.3,1732832),-.3,$+.38,at+.18),O(e,K(.03,.03,.3,6),a,-.3,$+.3,at+.3,et);const yt=.42,lt=-l.l/2+.3;O(e,K(.14,.16,.14,10),i,yt,$+.07,lt),O(e,j(.14,.75,.14),W,yt,$+.45,lt-.1,-.3),O(e,j(.12,.12,.75),W,yt,$+.82,lt+.12,-.25),O(e,j(.125,.125,.1),i,yt,$+.86,lt+.28,-.25),O(e,K(.07,.07,.16,8),ot,yt,$+.78,lt-.24,0,0,et),O(e,K(.012,.012,.22,4),i,yt,$+.8,lt+.48),O(e,new Dt(.05,.018,6,10,Math.PI*1.4),W,yt,$+.66,lt+.48,0,et),O(e,j(.4,.2,.28),u,.3,$+.1,.02-.25),O(e,j(.42,.03,.3),h,.3,$+.2,.02-.25),O(e,j(.06,.06,.02),ot,.3,$+.12,.17-.25),O(e,K(.15,.15,.06,12),W,-.5,$+.15,-.05,0,0,et),O(e,K(.11,.11,.16,12),i,-.4,$+.15,-.05,0,0,et),O(e,K(.15,.15,.06,12),W,-.3,$+.15,-.05,0,0,et);for(const xt of[0,1])O(e,K(.07,.07,.36,8),ot,.12+xt*.17,$+.14,-l.l/2-.02),O(e,K(.055,.055,.2,8),ot,.12+xt*.17,$+.36,-l.l/2-.07,-.7);b.push({o:O(n,j(.1,.16,.6),W,-.5,.26,-.02),min:3}),b.push({o:O(n,j(.1,.16,.6),W,.5,.26,-.02),min:3});const Ct=O(n,K(.17,.05,.09,12),Q,-.26,.86,.12,.5);b.push({o:Ct,min:5}),b.push({o:O(n,F(.1,10,8),Jt(8257456,0,.3,2805872),.26,.82,.16),min:99,evo:!0})}else{const W=Jt(8223290),G=Jt(10251066);O(n,j(1.35,.5,1.5),u,0,.26,-.15),O(n,j(1,.5,.5),h,0,.24,.7),O(n,K(.24,.26,.16,10),h,.3,.58,-.3);const Q=Jt(7031348,.6,.5),ot=Jt(9069112,.7,.4);O(n,K(.27,.27,.05,12),Jt(2767450,.3,.2),.3,.6,-.3),O(n,K(.22,.24,.1,12),h,.3,.67,-.3),O(n,K(.16,.16,.05,10),h,-.32,.53,.1);for(const gt of[-1,1]){for(let te=0;te<4;te++)O(n,j(.09,.2,.2),Q,.72*gt,.3,-.62+te*.25);O(e,K(.22,.22,.34,12),ot,.28*gt,l.th+.6,-l.l/2+.25),O(e,K(.17,.17,.02,12),i,.28*gt,l.th+.78,-l.l/2+.25)}for(let gt=0;gt<5;gt++)O(e,j(.2,.2,.09),Q,-.44+gt*.22,l.th+.12,l.l/2+.04);const ht=new Kt;ht.position.set(0,.26,.9),n.add(ht),O(ht,K(.2,.24,.7,10),h,0,0,.3,et),O(ht,K(.11,.12,3,10),u,0,0,1.9,et),O(ht,K(.13,.13,.5,10),W,0,0,1.5,et),O(ht,j(.46,.32,.56),ot,0,0,3.36);for(const gt of[3.22,3.5])O(ht,j(.48,.16,.16),i,0,0,gt);U.push(ht),w(ht,0,0,3.65),b.push({o:O(ht,K(.16,.16,.3,10),G,0,0,2.4,et),min:3}),b.push({o:O(n,j(.3,.3,.9),W,-.82,.25,-.2),min:4}),b.push({o:O(n,j(.3,.3,.9),W,.82,.25,-.2),min:4}),b.push({o:O(ht,K(.22,.22,.16,10),Jt(16747066,0,.3,16734746),0,0,2.9,et),min:99,evo:!0})}const D=(W,G,Q=0)=>{for(const ot of b)ot.o.visible=ot.evo?G:W>=ot.min;M==null||M(W,G,Q)};D(1,!1),e.rotation.order="YXZ",n.rotation.order="YXZ";const P=new zt(new un(1,1),new be({map:vg(),transparent:!0,opacity:.6,depthWrite:!1}));P.geometry.rotateX(-et),P.position.y=.035,P.scale.set((l.w+l.tw*2)*1.75,1,(l.l+.3)*1.6),P.renderOrder=1,t.add(P);const X=l.th*.42,J=W=>(W%v+v)%v,V=(W,G)=>{for(let Q=0;Q<2;Q++){const ot=Q?G:W,ht=y[Q];for(let gt=0;gt<g;gt++)ht.top[gt].position.z=-v/2+J(gt*p+ot),ht.bot[gt].position.z=-v/2+J(gt*p-ot);for(const gt of ht.wheels)gt.rotation.x=ot/X}};return V(0,0),{group:t,hull:e,turret:n,muzzles:R,spin:I,recoil:U,setLevel:D,shadow:P,trackX:m,trackW:l.tw,turretY:N,setTrack:V}}function kh(){const s=new Kt,t=new Kt,e=Jt(3816774,.6,.5),n=Jt(16747054,.05,.55,3346944),i=Jt(3356222,.8,.35),r=Jt(16764714,.05,.5,3352064),a=Jt(15984328),o=Jt(9080729,.7,.4);for(let h=0;h<3;h++){const f=h/3*Math.PI*2+Math.PI/3,d=new Kt;d.rotation.y=f,s.add(d),O(d,j(.2,.14,.42),r,0,.2,.68,.5),O(d,j(.24,.1,.22),e,0,.05,.88)}O(s,K(.6,.64,.2,18),e,0,.24,0),O(s,K(.655,.655,.09,18),r,0,.22,0);for(let h=0;h<9;h++){const f=h/9*Math.PI*2;O(s,j(.1,.092,.03),e,Math.sin(f)*.655,.22,Math.cos(f)*.655,0,f,.6)}O(s,K(.4,.46,.1,14),r,0,.39,0),O(s,K(.24,.3,.24,12),r,0,.54,0),O(s,K(.2,.2,.06,12),o,0,.68,0),t.position.y=.98,s.add(t),O(t,j(.74,.5,.78),n,0,0,0),O(t,j(.6,.6,.7),n,0,0,0),O(t,j(.84,.36,.6),n,0,0,-.02),O(t,j(.3,.03,.72),a,0,.3,0);for(const h of[-1,1])O(t,K(.2,.2,.06,8),o,.42*h,-.02,-.1,0,0,et),O(t,K(.16,.16,.08,8),r,.43*h,-.02,-.1,0,0,et);O(t,j(.16,.14,.05),e,.2,.18,.37),O(t,F(.055,8,6),Jt(16724016,0,.3,16715792),.2,.18,.4),O(t,j(.36,.3,.06),o,0,-.04,.4);for(const h of[-1,1])O(t,K(.03,.03,.16,6),o,.2*h,.37,-.05);O(t,j(.46,.06,.08),n,0,.46,-.05);const l=(h,f)=>{O(h,K(.1,.1,.12,10),i,f,-.04,.47,et),O(h,K(.065,.065,.46,10),i,f,-.04,.7,et),O(h,K(.1,.1,.2,10),i,f,-.04,.98,et)},c=new Kt;t.add(c),l(c,0);const u=new Kt;return t.add(u),l(u,-.13),l(u,.13),u.visible=!1,{group:s,head:t,single:c,twin:u}}function As(s,t,e){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512),i.fillStyle="rgba(255,255,255,0.055)",i.fillRect(0,0,256,256),i.fillRect(256,256,256,256),i.fillStyle="rgba(0,0,0,0.03)",i.fillRect(256,0,256,256),i.fillRect(0,256,256,256);for(let a=0;a<70;a++){const o=Math.random()*512,l=Math.random()*512,c=30+Math.random()*70;i.fillStyle=t[a%t.length];for(const u of[-512,0,512])for(const h of[-512,0,512])i.beginPath(),i.arc(o+u,l+h,c,0,Math.PI*2),i.fill()}if(e){i.fillStyle=e;for(let a=0;a<900;a++)i.fillRect(Math.random()*512,Math.random()*512,2,2)}const r=new Qa(n);return r.wrapS=r.wrapT=Os,r.repeat.set(14,14),r.colorSpace=Ke,r.anisotropy=4,r}function _g(s){const t=new Kt,e=[],n={meadow:{tex:As("#8fd43a",["rgba(120,200,40,0.10)","rgba(170,230,80,0.10)"]),bg:7320878,edge:15400896},city:{tex:As("#73849a",["rgba(90,105,125,0.10)","rgba(140,155,175,0.08)"],"rgba(255,255,255,0.05)"),bg:5595770,edge:16774056},candy:{tex:As("#f7b877",["rgba(255,150,170,0.10)","rgba(200,230,140,0.10)"]),bg:15771752,edge:16773366,img:"assets/arena-candy.jpg"},moon:{tex:As("#c6c2e2",["rgba(170,165,210,0.12)","rgba(225,222,245,0.10)"]),bg:10328260,edge:8384767,img:"assets/arena-moon.jpg"},quarry:{tex:As("#e4cf9f",["rgba(200,175,120,0.10)","rgba(245,228,180,0.12)"],"rgba(120,90,50,0.08)"),bg:11901544,edge:13219583}}[s],i=new zt(new un(220,220),new Fe({map:n.tex}));if(i.rotation.x=-et,t.add(i),n.img){const M=new X1().load(n.img);M.colorSpace=Ke,M.anisotropy=8;const w=new zt(new un(($e+1.2)*2,($e+1.2)*2),new Fe({map:M}));w.rotation.x=-et,t.add(w),i.position.y=-.03}const r=new be({color:n.edge,transparent:!0,opacity:.45}),a=$e+.9;for(const[M,w,D,P]of[[0,-a,a*2,.5],[0,a,a*2,.5],[-a,0,.5,a*2],[a,0,.5,a*2]]){const X=new zt(new un(D,P),r);X.rotation.x=-et,X.position.set(M,.03,w),t.add(X)}const o=new zt(new Ei(0,1,4),new be({color:0,transparent:!0,opacity:0}));t.add(o);const l=(M,w)=>M+Math.random()*(w-M),c=M=>new Fe({color:M}),u=(M,w,D=1)=>{const P=new Kt;O(P,K(.3,.4,1.4,7),c(10115628),0,.7,0),O(P,F(1.3,9,7),c(5814318),0,2.2,0),O(P,F(.95,9,7),c(7327802),.7,2.8,.3),O(P,F(.9,9,7),c(4892710),-.7,2.6,-.2),P.position.set(M,0,w),P.scale.setScalar(D),t.add(P)},h=(M,w,D,P=11119012)=>{const X=new zt(new Yr(1,0),c(P));X.position.set(M,.45*D,w),X.scale.set(D*1.2,D*.8,D),X.rotation.y=l(0,6),t.add(X)},f=(M,w)=>{O(t,K(.03,.03,.3,4),c(4168234),M,.15,w),O(t,F(.14,6,5),c(Math.random()<.5?16777215:16767034),M,.34,w)},d=(M,w,D=1)=>{const P=O(t,j(1.5*D,1.3*D,1.5*D),c(12156991),M,.65*D,w,0,l(0,1.5));O(P,j(1.56*D,.14*D,1.56*D),c(9198632),0,.5*D,0)},m=(M,w)=>{O(t,new qt(.3,.8,8),c(16742954),M,.4,w),O(t,j(.7,.06,.7),c(16742954),M,.03,w)},v=(M,w,D,P,X)=>{const J=l(4,7),V=new Kt;O(V,j(D,J,P),c([15260096,14271136,13161696,15122608][Math.floor(l(0,4))]),0,J/2,0),O(V,j(D+.4,.4,P+.4),c([11883324,5210024,6064730][Math.floor(l(0,3))]),0,J+.2,0),O(V,j(D*.8,.2,1.2),c([15227482,4890840,15773760][Math.floor(l(0,3))]),0,2.2,P/2+.5,.25),O(V,j(D*.5,1.6,.1),c(3819096),0,1,P/2+.02),V.position.set(M,0,w),V.rotation.y=X,t.add(V)},g=(M,w,D)=>{const P=Math.random()<.5?9071871:5941503,X=new He({color:P,emissive:P,emissiveIntensity:.25,roughness:.3});for(let J=0;J<3;J++){const V=O(t,new qt(.45*D,2.2*D*l(.6,1),5),X,M+l(-.5,.5)*D,.9*D,w+l(-.5,.5)*D,l(-.3,.3),0,l(-.3,.3));V.scale.y=l(.8,1.2)}},p=M=>new be({color:M}),_=(M,w,D=1)=>{const P=new Kt,X=c(8013360),J=c(6173474),V=c(16748468);O(P,j(3.4,.9,3.4),J,0,.45,0);for(const W of[-1,1])for(const G of[-1,1])O(P,j(1.45,.4,1.45),X,W*.8,1,G*.8),O(P,j(1.1,.14,1.1),c(9065016),W*.8,1.22,G*.8);for(const[W,G]of[[-1.05,-1],[1.05,1]])for(let Q=0;Q<7;Q++)O(P,F(.17,7,5),V,W+(Q-3)*.2,1.32,G+(Q-3)*-.2+Math.sin(Q*1.6)*.14);for(const[W,G]of[[.95,-.9],[-.95,.9]])O(P,F(.13,7,5),V,W,1.32,G),O(P,F(.1,7,5),V,W-.28,1.3,G+.2);P.position.set(M,0,w),P.rotation.y=l(-.3,.3),P.scale.setScalar(D),t.add(P)},x=(M,w,D=1)=>{const P=new Pe(1,48,20),X=P.attributes.position,J=new Float32Array(X.count*3),V=new Xt(6539383),W=new Xt(16052440);for(let Q=0;Q<X.count;Q++){const ot=X.getX(Q),ht=X.getZ(Q),gt=Math.sin((Math.atan2(ht,ot)+Math.hypot(ot,ht)*1.5)*6)>0?V:W;J[Q*3]=gt.r,J[Q*3+1]=gt.g,J[Q*3+2]=gt.b}P.setAttribute("color",new je(J,3));const G=new zt(P,new Fe({vertexColors:!0}));G.position.set(M,.75*D,w),G.scale.set(1.75*D,.85*D,1.75*D),G.rotation.y=l(0,6),t.add(G)},y=(M,w,D=1)=>{const P=new Kt,X=c(15246912),J=c(16744360);O(P,K(1.8,1.85,.8,26),X,0,.4,0),O(P,K(1.62,1.8,.16,26),c(15906898),0,.86,0);for(let V=0;V<9;V++){const W=V/9*Math.PI*2,G=O(P,F(.42,9,6),c(14259250),Math.sin(W)*1,.92,Math.cos(W)*1);G.scale.y=.3}O(P,K(.95,.95,.12,18),c(15906898),0,.96,0),O(P,F(.62,12,8),J,0,1.08,0).scale.y=.6,O(P,F(.4,10,7),c(16749494),0,1.36,0).scale.y=.6,O(P,new qt(.2,.3,8),J,0,1.6,0),P.position.set(M,0,w),P.rotation.y=l(0,6),P.scale.setScalar(D),t.add(P)},N=(M,w,D=1)=>{const P=new Kt,X=c(4018050),J=c(14080222);O(P,j(3,1.7,3),X,0,.85,0);for(const V of[-1,1]){O(P,j(3.16,.3,.34),J,0,1.62,V*1.36),O(P,j(.34,.3,3.16),J,V*1.36,1.62,0),O(P,j(3.16,.3,.34),J,0,.16,V*1.36),O(P,j(.34,.3,3.16),J,V*1.36,.16,0);for(const W of[-1,1])O(P,j(.62,1.84,.62),c(3425402),V*1.3,.92,W*1.3),O(P,j(.5,.2,.5),J,V*.95,1.74,W*.95,0,Math.PI/4)}O(P,j(2,.08,.5),c(16747038),0,1.74,0),O(P,j(3.06,.3,3.06),c(16747038),0,.9,0),O(P,j(.78,.08,.34),c(2371674),0,1.74,.62);for(let V=-1;V<=1;V++)O(P,j(.18,.1,.18),p(3862783),V*.24,1.76,.62);P.position.set(M,0,w),P.rotation.y=l(-.4,.4),P.scale.setScalar(D),t.add(P)},R=(M,w,D=1)=>{const P=new Kt,X=c(4018050),J=c(14080222);O(P,K(1.9,2,.9,28),J,0,.45,0),O(P,K(1.3,1.3,.16,24),X,0,.94,0),O(P,K(.8,.8,.1,20),c(4873878),0,1.02,0);for(let V=0;V<4;V++){const W=V/4*Math.PI*2;O(P,j(.7,1,.5),X,Math.sin(W)*1.75,.5,Math.cos(W)*1.75,0,W);const G=O(P,new Dt(1.6,.09,5,10,.7),p(3862783),0,.92,0,et,0,W+.44);G.scale.z=.6}P.position.set(M,0,w),P.scale.setScalar(D),t.add(P)},I=(M,w,D)=>{O(t,F(1,10,8),c([16748468,10147946,16765530,9425151][Math.floor(l(0,4))]),M,.55*D,w).scale.set(D,D*1.1,D)},U=(M,w)=>{for(let D=0;D<M;D++){const P=D%4,X=l(-72,72),J=l($e+3.5,$e+14),[V,W]=P===0?[X,-J]:P===1?[X,J]:P===2?[-J,X]:[J,X];w(V,W,P)}},b=(M,w,D)=>e.push({x:M,z:w,r:D});if(s==="meadow"){U(150,(M,w)=>Math.random()<.7?u(M,w,l(.9,1.5)):h(M,w,l(.8,1.8)));for(let M=0;M<160;M++)f(l(-57,57),l(-57,57));for(const[M,w,D]of[[-30,-26,1.6],[34,22,1.8],[-22,38,1.4],[28,-40,1.5]])h(M,w,D),b(M,w,D*1.05)}else if(s==="candy"){U(120,(M,w)=>{const D=Math.random();D<.5?I(M,w,l(.9,2)):D<.7?x(M,w,l(.8,1.3)):D<.87?y(M,w,l(.8,1.3)):_(M,w,l(.8,1.2))});for(const[M,w]of[[-26,-20],[30,24],[-38,34],[40,-36]])_(M,w),b(M,w,2);for(const[M,w]of[[22,-22],[-22,26],[0,-42],[-46,-6]])x(M,w),b(M,w,1.75);for(const[M,w]of[[-10,44],[46,6],[-34,-44],[12,34]])y(M,w),b(M,w,1.9)}else if(s==="moon"){U(120,(M,w)=>{const D=Math.random();D<.72?h(M,w,l(1.2,3),10130628):D<.87?N(M,w,l(.8,1.1)):R(M,w,l(.8,1.2))});for(const[M,w]of[[-24,-24],[28,20],[-40,30],[38,-40]])N(M,w),b(M,w,1.85);for(const[M,w,D]of[[20,-26,1.8],[-20,28,2.2],[2,44,1.6],[-48,-4,2],[48,-8,1.7]])h(M,w,D,10130628),b(M,w,D*1.05);for(const[M,w]of[[-8,-44],[44,40],[-30,-46]])R(M,w),b(M,w,2)}else if(s==="city"){for(let w=-6;w<=6;w++)v(w*11,-$e-8,8,7,0),v(w*11,$e+8,8,7,Math.PI),v(-$e-8,w*11,8,7,et),v($e+8,w*11,8,7,-et);const M=new be({color:16777215,transparent:!0,opacity:.16});for(let w=-5;w<=5;w++)for(let D=-5;D<=5;D++){if((w+D)%2)continue;const P=new zt(new un(.25,4),M);P.rotation.x=-et,P.position.set(w*10.5,.02,D*10.5),t.add(P)}for(const[w,D]of[[-24,-18],[26,-24],[-34,20],[20,30],[40,4],[-8,42],[-44,-40],[44,42]])d(w,D,1.2),b(w,D,1.35);for(let w=0;w<26;w++)m(l(-56,56),(Math.random()<.5?-1:1)*l(52,57))}else{U(170,(M,w)=>Math.random()<.55?h(M,w,l(1.4,3.2),11770482):g(M,w,l(1,1.8)));for(const[M,w,D]of[[-28,-22,1.9],[30,26,2.1],[-36,30,1.6],[24,-38,1.7],[0,44,1.5],[46,-6,1.6]])h(M,w,D,11770482),b(M,w,D*1.05);for(const[M,w]of[[-46,-44],[48,46],[-48,44]])g(M,w,1.3),b(M,w,1.3);for(let M=0;M<10;M++)d(l(-56,56),(Math.random()<.5?-1:1)*l(60,64),1)}return{group:t,obstacles:e,bg:n.bg}}function Zr(s){s.add(new q1(16777215,8952234,1.5));const t=new j1(16774368,1.6);t.position.set(-8,20,10),s.add(t)}let Se=null,Gs,Ws,Ur=null,Zi=0;const Gc={};function Is(){if(Se){Se.state==="suspended"&&Se.resume();return}try{Se=new(window.AudioContext||window.webkitAudioContext),Gs=Se.createGain(),Ws=Se.createGain(),Gs.connect(Se.destination),Ws.connect(Se.destination),Vr(Hr.sfx,Hr.music)}catch{Se=null}}const Hr={sfx:.6,music:.35};function Vr(s,t){Hr.sfx=s,Hr.music=t,Se&&(Gs.gain.value=s*.5,Ws.gain.value=t*.25)}function Ue(s,t,e,n,i,r,a=0){if(!Se)return;const o=Se.currentTime+a,l=Se.createOscillator(),c=Se.createGain();l.type=n,l.frequency.setValueAtTime(s,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c),c.connect(r||Gs),l.start(o),l.stop(o+e+.02)}let Er=null;function Wc(s,t,e){if(!Se)return;if(!Er){Er=Se.createBuffer(1,Se.sampleRate,Se.sampleRate);const o=Er.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}const n=Se.currentTime,i=Se.createBufferSource();i.buffer=Er;const r=Se.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(80,n+s);const a=Se.createGain();a.gain.setValueAtTime(t,n),a.gain.exponentialRampToValueAtTime(.001,n+s),i.connect(r),r.connect(a),a.connect(Gs),i.start(n),i.stop(n+s)}function Ji(s,t){const e=performance.now();return e-(Gc[s]||0)<t?!1:(Gc[s]=e,!0)}const ie={shoot(){Ji("shoot",70)&&Ue(720,320,.05,"square",.08)},pellet(){Ji("pellet",110)&&Ue(520,200,.07,"sawtooth",.1)},cannon(){Ue(180,50,.25,"sawtooth",.3),Wc(.2,.3,900)},boom(s=!1){Ji("boom",60)&&(Wc(s?.5:.25,s?.6:.3,s?700:1400),Ue(120,40,s?.4:.2,"sine",.3))},zap(){Ji("zap",100)&&Ue(1800,300,.12,"sawtooth",.1)},pick(){Ji("pick",45)&&Ue(900,1500,.06,"sine",.12)},coin(){Ue(1200,1800,.1,"triangle",.2),Ue(1600,2400,.12,"triangle",.15,void 0,.07)},hurt(){Ue(220,70,.22,"square",.3)},level(){[523,659,784,1047].forEach((s,t)=>Ue(s,s,.14,"triangle",.25,void 0,t*.08))},skill(){Ue(300,1200,.3,"sawtooth",.2)},ui(){Ue(660,880,.06,"triangle",.18)},warn(){Ji("warn",300)&&Ue(440,440,.12,"square",.1)},boss(){Ue(90,60,1.2,"sawtooth",.4),Ue(135,90,1.2,"sawtooth",.25)},win(){[523,659,784,1047,1319].forEach((s,t)=>Ue(s,s,.3,"triangle",.3,void 0,t*.13))},lose(){[392,330,262,196].forEach((s,t)=>Ue(s,s*.95,.35,"triangle",.3,void 0,t*.2))}},Tr=[110,110,146.8,130.8,110,110,98,130.8],Xc=[440,523,659,523,587,659,784,659,440,523,659,880,784,659,587,523];function qc(s=!1){if(ol(),!Se)return;Ur=setInterval(()=>{if(!Se||Se.state!=="running")return;Zi%2===0&&Ue(Tr[Zi/2%Tr.length|0],Tr[Zi/2%Tr.length|0],.3,"triangle",.5,Ws);const e=Xc[Zi%Xc.length]*(s?.75:1);Zi%4!==3&&Ue(e,e,.16,s?"square":"sine",s?.14:.25,Ws),Zi++},s?150:200)}function ol(){Ur&&clearInterval(Ur),Ur=null}const Ne=Math.PI*2,Ar=1/60,$c=["water","fire","elec","wind","metal","jelly","bomb"],Gt=(s,t)=>s+Math.random()*(t-s),Ua=(s,t)=>{let e=(t-s)%Ne;return e>Math.PI&&(e-=Ne),e<-Math.PI&&(e+=Ne),e},Cs=(s,t,e)=>s+Math.max(-e,Math.min(e,Ua(s,t)));class hn{constructor(t,e,n,i){this.cap=i,this.n=0,this.d=new De,this.c=new Xt,this.mesh=new l1(e,n,i),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,this.c.set(16777215)),this.mesh.count=0,t.add(this.mesh)}begin(){this.n=0}add(t,e,n,i,r,a,o=0,l=0,c=16777215,u=1){if(this.n>=this.cap)return;const h=this.d;h.position.set(t,e,n),h.rotation.set(l,o,0,"YXZ"),h.scale.set(i,r,a),h.updateMatrix(),this.mesh.setMatrixAt(this.n,h.matrix),this.c.set(c),u!==1&&this.c.multiplyScalar(u),this.mesh.setColorAt(this.n,this.c),this.n++}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}class xg{constructor(t,e){this.cfg=t,this.hooks=e,this.scene=new $r,this.camera=new Qe(40,16/9,.5,300),this.input={x:0,z:0,skill:!1,mode:!1,boost:!1,ult:!1,shell:"",sx:NaN,sz:NaN},this.aim=null,this.aimMesh=null,this.shells=[],this.energy=0,this.time=0,this.kills=0,this.eliteKills=0,this.coins=0,this.level=1,this.xp=0,this.rerolls=2,this.pending=1,this.awaiting=!1,this.ended=!1,this.endTimer=-1,this.victory=!1,this.timeScale=1,this.god=!1,this.forceBoss="",this.p={x:0,z:0,r:1,hp:1,maxHp:1,def:0,body:0,turret:0,iframe:0,slowT:0,shield:0,shieldT:0,skillCd:0,skillT:0,bigShot:!1,mode:"near",modeCd:0,fireT:0,fireT2:0,reload:1,target:null,retarget:0,moving:!1,recoil:0,spinV:0,vf:0,w:0,trL:0,trR:0,pitch:0,pitchV:0,roll:0,rollV:0,heave:0,heaveV:0,markD:0},this.s={dmgMul:1,rateMul:1,speedMul:1,pickup:3,cdMul:1},this.weapons=[],this.passives=[],this.ammo=[],this.actives=[],this.laserOn=!1,this.laserLen=12,this.laserTick=0,this.laserMesh=null,this.dashT=0,this.boltCd=0,this.boomCd=0,this.ultFx={x:0,z:0,a:0,w:1,len:1,t:9},this.ultMesh=null,this.enemies=[],this.boss=null,this.bossDef=null,this.bossMesh=null,this.bossSpawned=!1,this.projs=[],this.eprojs=[],this.gems=[],this.items=[],this.mines=[],this.circles=[],this.lines=[],this.parts=[],this.booms=[],this.bolts=[],this.obstacles=[],this.nums=[],this.dustT=0,this.dustColor=16777215,this.marks=[],this.ground={cols:[16777215],size:[.1,.2],vy:[1,2],every:.08,life:[.3,.5],burst:6,mark:[.8,.86,.7]},this.turrets=[],this.deployT=1,this.turretMeshes=[],this.grid=new Map,this.acc=0,this.spawnAcc=0,this.eliteIdx=0,this.volleyId=1,this.shake=0,this.orbitAng=0,this.count=0,this.gInst={},this.mbOrder={},this.mbN={slime:0,ghost:0},this.circleMeshes=[],this.lineMeshes=[],this.boomMeshes=[],this.boltLines=[],this.orbs=[],this.tmp=new z,this.magAcc=0,this.tdef=Cn[t.tank],this.stage=cs[t.stage];const n=_g(t.stage);this.scene.add(n.group),this.obstacles=n.obstacles,this.dustColor=t.stage==="candy"?16769712:t.stage==="moon"?14473458:t.stage==="meadow"?14677416:t.stage==="city"?13226718:15983805,this.ground=t.stage==="candy"?{cols:[16767392,16761466,16751296,16773320,12576922],size:[.1,.2],vy:[.8,2.2],every:.08,life:[.35,.6],burst:7,mark:[.86,.74,.6]}:t.stage==="moon"?{cols:[14473458,12894178,15657727],size:[.16,.3],vy:[.5,1.4],every:.07,life:[.5,.9],burst:8,mark:[.78,.76,.86]}:t.stage==="meadow"?{cols:[6272298,8835642,4889120,11067482,13218426],size:[.08,.16],vy:[1.6,3.6],every:.065,life:[.3,.55],burst:8,mark:[.74,.86,.62]}:t.stage==="city"?{cols:[13226718,11450566,14870768],size:[.14,.24],vy:[.4,1],every:.14,life:[.35,.6],burst:5,mark:[.72,.72,.75]}:{cols:[15983805,14862994,13611644,16314064],size:[.18,.34],vy:[.5,1.5],every:.05,life:[.45,.8],burst:10,mark:[.8,.72,.6]},this.scene.background=new Xt(n.bg),this.scene.fog=new Ka(n.bg,55,110),Zr(this.scene),this.tank=rl(t.tank),this.tank.group.scale.setScalar(this.tdef.scale),this.scene.add(this.tank.group),this.p.r=this.tdef.radius,this.weapons.push({id:"main",lvl:1,evo:!1,t:0}),t.tank==="blue"&&this.weapons.push({id:"orbit",lvl:1,evo:!1,t:0}),this.recalc(),this.p.hp=this.p.maxHp;const i=this.scene,r=u=>new be(u);for(const u of $c){const h=this.stage.family||"ghost";(h!=="slime"||u==="bomb")&&(this.gInst[u]=new hn(i,Br(u,"ghost"),Fs(),220)),h!=="ghost"&&u!=="bomb"&&(this.gInst[u+":slime"]=new hn(i,Br(u,"slime"),Fs(),220))}const a=new zr(1,20);a.rotateX(-Math.PI/2),this.shadowI=new hn(i,a,r({color:0,transparent:!0,opacity:.22,depthWrite:!1}),260);const o=new Ei(.82,1,28);o.rotateX(-Math.PI/2);const l=this.stage.family||"ghost";for(const u of["slime","ghost"])if(l===u||l==="mix")for(const h of kc[u])this.gInst["mb:"+h.model]=new hn(i,zh(h.model),Fs(),6);for(const u of["slime","ghost"])this.mbOrder[u]=kc[u].map(h=>h.id).sort(()=>Math.random()-.5);this.barI=new hn(i,new fi(1,.16,.04),r({color:16777215}),32),this.eliteI=new hn(i,o,r({color:16767050,transparent:!0,opacity:.9,depthWrite:!1}),16),this.projI=new hn(i,new Pe(1,8,6),r({}),500),this.eprojI=new hn(i,new Pe(1,10,8),r({transparent:!0,opacity:.9}),400),this.gemI=new hn(i,new ae(.22),new Fe({emissive:2245734}),450),this.itemI=new hn(i,new nl(.4,0),new Fe({emissive:4469504}),40),this.mineI=new hn(i,new Rn(.42,.5,.22,10),new Fe({}),30);{const u=new un(1,1);u.rotateX(-Math.PI/2),this.markI=new hn(i,u,r({blending:ko,transparent:!0,depthWrite:!1}),t.lowQ?60:150)}this.partI=new hn(i,new Pe(1,5,4),r({transparent:!0,opacity:.85,depthWrite:!1}),t.lowQ?200:600),this.shieldMesh=new zt(new Pe(1.8,20,14),r({color:8378623,transparent:!0,opacity:.28,depthWrite:!1})),this.shieldMesh.visible=!1,i.add(this.shieldMesh);const c=new Ei(.96,1,48);c.rotateX(-Math.PI/2),this.aura=new zt(c,r({color:16777215,transparent:!0,opacity:.18,depthWrite:!1})),i.add(this.aura),this.updateCamera(1)}pl(t){var e;return((e=this.passives.find(n=>n.id===t))==null?void 0:e.lvl)||0}recalc(){const t=this.p,e=this.cfg.perm;this.s.dmgMul=(1+.1*this.pl("firepower"))*(1+.04*(e.atk||0)),this.s.rateMul=1+.08*this.pl("feeder"),this.s.speedMul=1+.06*this.pl("turbo"),this.s.pickup=3*(1+.3*this.pl("magnet"))*(1+.1*(e.magnet||0)),this.s.cdMul=1-.08*this.pl("cooling");const n=t.maxHp;t.maxHp=Math.round(this.tdef.hp*(1+.05*(e.hp||0))*(1+.1*this.pl("armor"))),t.maxHp>n&&n>1&&(t.hp+=t.maxHp-n),t.def=this.tdef.def+2*this.pl("armor"),this.tank.setLevel(this.weapons[0].lvl,this.weapons[0].evo,Math.max(this.pl("feeder"),this.pl("mag")))}get xpNeed(){return ng(this.level)}get skillMax(){return this.tdef.skillCd*this.s.cdMul}update(t){this.acc+=Math.min(t,.1)*this.timeScale;let e=0;for(;this.acc>=Ar&&e<6*this.timeScale;){if(this.acc-=Ar,e++,this.awaiting){this.acc=0;break}this.step(Ar),this.pending>0&&!this.awaiting&&!this.ended&&(this.awaiting=!0,ie.level(),this.hooks.onLevelUp(this.genOptions()))}this.acc>Ar*8&&(this.acc=0)}step(t){if(this.endTimer>=0){this.endTimer-=t,this.fx(t),this.endTimer<0&&!this.ended&&(this.ended=!0,this.hooks.onEnd(this.result()));return}this.bossSpawned||(this.time=Math.min(this.runSec,this.time+t)),this.buildGrid(),this.movePlayer(t),this.director(t),this.updateEnemies(t),this.fireMain(t),this.subWeapons(t),this.updateProjs(t),this.updateEProjs(t),this.updateHazards(t),this.updateLoot(t),this.fx(t),this.enemies.length!==this.count&&(this.enemies=this.enemies.filter(e=>e.alive)),this.count=this.enemies.length}result(){const t=Math.floor(Math.min(this.time,this.runSec)/5)+this.coins+(this.victory?50:0);return{victory:this.victory,time:this.time,kills:this.kills,level:this.level,coins:t,eliteKills:this.eliteKills}}finish(t){this.endTimer>=0||this.ended||(this.victory=t,this.endTimer=t?1.8:1.2,t?(this.eprojs.length=0,this.circles.length=0,this.lines.length=0,ie.win()):(ie.lose(),this.boom(this.p.x,this.p.z,3,16755285),this.tank.group.visible=!1))}buildGrid(){const t=this.grid;t.clear();for(const e of this.enemies){if(!e.alive)continue;const n=(Math.floor(e.x/4)+512)*1024+Math.floor(e.z/4)+512,i=t.get(n);i?i.push(e):t.set(n,[e])}}near(t,e,n,i){const r=n+2.8,a=Math.floor((t-r)/4),o=Math.floor((t+r)/4),l=Math.floor((e-r)/4),c=Math.floor((e+r)/4);for(let u=a;u<=o;u++)for(let h=l;h<=c;h++){const f=this.grid.get((u+512)*1024+h+512);if(f)for(const d of f){if(!d.alive)continue;const m=d.x-t,v=d.z-e,g=m*m+v*v,p=n+d.r;g<=p*p&&i(d,g)}}}nearest(t,e,n,i){let r=null,a=1e9;for(const o of this.enemies){if(!o.alive||i&&i.includes(o))continue;const l=Math.hypot(o.x-t,o.z-e)-o.r;l<n&&l<a&&(a=l,r=o)}return r}densest(t,e){const n=this.p;let i=null,r=-1,a=0;for(const o of this.enemies){if(!o.alive)continue;const l=Math.hypot(o.x-n.x,o.z-n.z);if(l>t)continue;if(++a>60)break;let c=o.boss?6:o.elite?3:1;this.near(o.x,o.z,e*.8,()=>c++);const u=c-l*.02;u>r&&(r=u,i=o)}return i}toughest(t,e){const n=this.p;let i=null,r=-1,a=0;for(const o of this.enemies){if(!o.alive||Math.hypot(o.x-n.x,o.z-n.z)-o.r>t)continue;if(++a>60)break;let c=0;this.near(o.x,o.z,e*.8,()=>c++);const u=o.hp*(1+.03*Math.min(c,10));u>r&&(r=u,i=o)}return i}collide(t,e){for(const i of this.obstacles){const r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a),l=i.r+e;o<l&&o>1e-4&&(t.x=i.x+r/o*l,t.z=i.z+a/o*l)}const n=$e-e*.5;t.x=Math.max(-n,Math.min(n,t.x)),t.z=Math.max(-n,Math.min(n,t.z))}movePlayer(t){const e=this.p,n=this.input;let i=n.x,r=n.z;const a=Math.hypot(i,r);a>1&&(i/=a,r/=a),e.moving=a>.05;const o=this.tdef.feel,l=e.x,c=e.z,u=e.body;let h=this.tdef.speed*this.s.speedMul;e.slowT>0&&(h*=.6,e.slowT-=t),this.cfg.tank==="blue"&&e.skillT>0&&(h*=1.2),this.updateActives(t),this.dashT>0&&(h=Math.max(h,this.tdef.speed)*Ee.boost.speed,e.moving?a<1&&(i/=a,r/=a):(i=Math.sin(e.body),r=Math.cos(e.body),e.moving=!0)),e.moving&&(e.x+=i*h*t,e.z+=r*h*t,e.body=Cs(e.body,Math.atan2(i,r),o.turn*t)),this.collide(e,e.r),this.locomotionFx(t,(e.x-l)/t,(e.z-c)/t,Ua(u,e.body)/t),e.iframe>0&&(e.iframe-=t),e.hp>0&&e.hp<e.maxHp&&(e.hp=Math.min(e.maxHp,e.hp+.8*t)),e.skillT>0&&(e.skillT-=t),e.skillCd>0&&(e.skillCd-=t),e.modeCd>0&&(e.modeCd-=t),e.shieldT>0&&(e.shieldT-=t,e.shieldT<=0&&(e.shield=0)),e.recoil>0&&(e.recoil=Math.max(0,e.recoil-t*4)),n.skill&&(n.skill=!1,this.useSkill()),n.mode&&(n.mode=!1,this.cfg.tank==="red"&&e.modeCd<=0&&(e.mode=e.mode==="near"?"far":"near",e.modeCd=1,e.target=null,ie.ui()))}useSkill(){const t=this.p;t.skillCd>0||(t.skillCd=this.skillMax,ie.skill(),this.cfg.tank==="blue"?t.skillT=6:this.cfg.tank==="orange"?t.skillT=5:this.cfg.tank==="red"?(t.shield=150,t.shieldT=6):t.bigShot=!0,this.burst(t.x,1,t.z,14,16777215,6))}hurt(t,e=!1){const n=this.p;if(n.iframe>0||this.dashT>0||this.endTimer>=0||this.god)return;let i=Math.max(1,t*100/(100+n.def));if(n.shield>0){const r=Math.min(n.shield,i);n.shield-=r,i-=r,n.shield<=0&&(n.shieldT=0)}n.iframe=.7,e&&(n.slowT=1.5),i>0&&(n.hp-=i,this.shake=.3,ie.hurt(),this.burst(n.x,1,n.z,8,16733525,5)),n.hp<=0&&(n.hp=0,this.finish(!1))}spawnPos(){const t=this.p;for(let e=0;e<14;e++){const n=Gt(0,Ne),i=Gt(1,1.2),r=t.x+Math.sin(n)*25*i,a=t.z+Math.cos(n)*17.5*i-2;if(!(Math.abs(r)>$e-1||Math.abs(a)>$e-1)&&!this.obstacles.some(o=>Math.hypot(o.x-r,o.z-a)<o.r+1))return[r,a]}return null}spawn(t,e=!1){const n=this.spawnPos();if(!n)return null;const i=this.stage.family||"ghost";let r=i==="mix"?Math.random()<.5?"slime":"ghost":i;const a=e?zc(this.mbOrder[r][this.mbN[r]++%this.mbOrder[r].length]):null;a?t=a.base:t==="bomb"&&(r="ghost");const o=a||An[t],l=this.et/60,c=eg(l)*this.stage.hpMul,u={type:t,skin:r,mb:a?a.id:void 0,mbk:a?"mb:"+a.model:void 0,x:n[0],z:n[1],hp:o.hp*c,maxHp:o.hp*c,def:o.def,spd:o.spd*(1+l*.012),r:a?a.radius:.55,dmg:o.dmg*(1+l*.05),xp:o.xp,elite:e,boss:!1,alive:!0,flash:0,st:0,t:0,cd:Gt(1.5,4),dx:0,dz:0,ph:Gt(0,Ne),scale:a?a.scale:1,volley:0,volleyN:0,orbitCd:0,phase:1,sum:0};return this.enemies.push(u),u}pickType(){const t=this.stage.unlock;let e=0;const n=[];for(const r of $c)if(this.et>=t[r]){const a=r==="metal"?.55:r==="water"?1.3:r==="jelly"||r==="bomb"?.3:1;n.push([r,a]),e+=a}let i=Math.random()*e;for(const[r,a]of n)if(i-=a,i<=0)return r;return n[0][0]}director(t){if(this.bossSpawned)return;const e=this.enemies.length;for(this.spawnAcc=Math.min(6,this.spawnAcc+tg(this.et/60)*t);this.spawnAcc>=1&&(this.spawnAcc-=1,e<Nc);)this.spawn(this.pickType());if(this.eliteIdx<Fc.length&&this.et>=Fc[this.eliteIdx]){const n=this.spawn(this.pickType(),!0);n&&(this.eliteIdx++,this.hooks.onBanner(`⚔ 小王「${zc(n.mb).name}」出現！`),ie.warn())}this.time>=this.runSec&&this.spawnBoss()}spawnBoss(){if(this.bossSpawned)return;const t=l=>l[Math.floor(Math.random()*l.length)],e=this.stage,n=Pa[this.forceBoss||(e.finalPool&&!this.cfg.quick?t(e.finalPool):e.bossPool?t(e.bossPool):e.bossAlt&&Math.random()<.5?e.bossAlt:e.boss)];this.bossDef=n,this.bossSpawned=!0;const i=this.p;let r=i.z-15;r<-$e+6&&(r=i.z+13);const a=n.hp*this.stage.hpMul*(this.cfg.quick?Q1:1),o={type:n.type,x:i.x,z:r,hp:a,maxHp:a,def:n.def,spd:n.spd,r:n.final?2.8:2.3,dmg:n.final?36:32,xp:0,elite:!1,boss:!0,alive:!0,flash:0,st:0,t:0,cd:2.5,dx:0,dz:0,ph:0,scale:4.2,volley:0,volleyN:0,orbitCd:0,phase:1,sum:4};this.enemies.push(o),this.boss=o,n.final&&(o.scale=5.2),this.bossMesh=Da(n.type,this.stage.family==="slime"?"slime":"ghost",n.model||""),this.bossMesh.scale.setScalar(o.scale),this.scene.add(this.bossMesh),this.boom(o.x,o.z,6,n.color),ie.boss(),this.hooks.onBoss()}eShot(t,e,n,i,r,a,o,l,c,u){this.eprojs.length<380&&this.eprojs.push({x:t,z:e,vx:n*r,vz:i*r,life:a,dmg:o,slow:l,color:c,r:u})}addCircle(t,e,n,i,r,a){this.circles.push({x:t,z:e,r:n,t:0,dur:i,dmg:r,color:a}),ie.warn()}addLine(t,e,n,i,r,a,o){this.lines.push({x:t,z:e,ang:n,len:i,w:r,t:0,dur:a,color:o}),ie.warn()}updateEnemies(t){const e=this.p;for(const n of this.enemies){if(!n.alive||(n.flash>0&&(n.flash-=t),n.orbitCd>0&&(n.orbitCd-=t),n.burnT>0&&(n.burnT-=t,n.burnAcc=(n.burnAcc||0)+t,n.burnAcc>=.5&&(n.burnAcc=0,this.damage(n,n.burn*.5,!1),!n.alive))))continue;const i=e.x-n.x,r=e.z-n.z,a=Math.hypot(i,r)||.001,o=i/a,l=r/a;if(n.boss)this.bossAI(n,t,o,l,a);else{if(a>44){const f=this.spawnPos();f&&(n.x=f[0],n.z=f[1],n.st=0);continue}let c=o,u=l,h=n.spd;if(n.frzImm>0&&(n.frzImm-=t),n.chillT>0&&(n.chillT-=t,h*=1-n.chill),n.type==="water")n.cd-=t,n.cd<=0&&a<13&&(n.cd=Gt(4.5,7.5),this.eShot(n.x,n.z,o,l,6,3.5,n.dmg*.6,!0,7325951,.34));else if(n.type==="fire")n.st===1?(h=0,n.t-=t,n.t<=0&&(n.st=0,n.cd=Gt(3,4.5))):(n.cd-=t,a<10&&n.cd<=0?(n.st=1,n.t=1.1,this.addCircle(e.x,e.z,1.7,1.1,n.dmg*1.4,16742972)):a<5&&(h*=.4));else if(n.type==="elec")n.st===1?(h=0,n.t-=t,n.t<=0&&(n.st=2,n.t=.45)):n.st===2?(c=n.dx,u=n.dz,h=17,n.t-=t,n.t<=0&&(n.st=0,n.cd=Gt(3.5,5))):(n.cd-=t,a<8&&n.cd<=0&&(n.st=1,n.t=.7,n.dx=o,n.dz=l,this.addLine(n.x,n.z,Math.atan2(o,l),8,.9,.7,16769354)));else if(n.type==="bomb")if(n.st===1){if(h=0,n.t-=t,n.t<=0){n.alive=!1,n.circ=null,this.burst(n.x,.8,n.z,14,16747050,7);continue}}else a<2.8&&(n.st=1,n.t=1.1,n.circ={x:n.x,z:n.z,r:2.8,t:0,dur:1.1,dmg:n.dmg*2.2,color:16734762},this.circles.push(n.circ),ie.warn());else if(n.type==="wind"){const f=(Math.sin(this.time*2.2+n.ph)>0?1:-1)*.75,d=Math.cos(f),m=Math.sin(f);c=o*d-l*m,u=o*m+l*d}n.x+=c*h*t,n.z+=u*h*t,n.st!==2&&this.near(n.x,n.z,.1,f=>{if(f===n||f.boss)return;const d=n.x-f.x,m=n.z-f.z,v=Math.hypot(d,m),g=(n.r+f.r)*.92;if(v<g&&v>.001){const p=(g-v)*.35/v;n.x+=d*p,n.z+=m*p}}),this.collide(n,n.r*.8)}a<n.r+e.r&&this.hurt(n.boss&&n.st===2?n.dmg*1.4:n.dmg)}}bossAI(t,e,n,i,r){const a=this.bossDef,o=t.hp/t.maxHp,l=o>.7?1:o>.35?2:3;if(l>t.phase&&(t.phase=l,t.cd=1.4,this.hooks.onBanner(l===2?`${a.name} 進入第二階段`:`${a.name} 進入最終階段`),this.boom(t.x,t.z,5,a.color),ie.boss()),t.st===2){t.x+=t.dx*22*e,t.z+=t.dz*22*e,t.t-=e,this.collide(t,1),t.t<=0&&(t.st=0,a.id==="metal"&&this.addCircle(t.x,t.z,6.5,.9,34,a.color));return}if(t.st===1){t.t-=e,t.t<=0&&(t.st=2,t.t=16/22);return}if(t.q&&(t.qN||0)>0&&(t.qT=(t.qT||0)-e,t.qT<=0)){if(t.qN--,t.q==="spiral"){t.qT=.11,t.qA=(t.qA||0)+.3;for(let c=0;c<3;c++){const u=t.qA+c/3*Ne;this.eShot(t.x,t.z,Math.sin(u),Math.cos(u),6.5,5,20,!1,a.color,.42)}}else{t.qT=.38;const c=Math.atan2(n,i);for(let u=0;u<5;u++){const h=c+(u/4-.5)*.5;this.eShot(t.x,t.z,Math.sin(h),Math.cos(h),11.5,3.2,18,!1,13172688,.36)}}t.qN===0&&(t.q="")}if(t.st===3){t.t-=e;const c=this.p,u=Math.min(1,12/Math.max(r,4))*3.4;if(c.x-=n*u*e,c.z-=i*u*e,this.collide(c,c.r),!this.cfg.lowQ&&Math.random()<.5){const h=Gt(0,Ne),f=Gt(4,9);this.parts.push({x:t.x+Math.sin(h)*f,y:.6,z:t.z+Math.cos(h)*f,vx:-Math.sin(h)*6+Math.cos(h)*4,vy:.5,vz:-Math.cos(h)*6-Math.sin(h)*4,life:.5,max:.5,size:.2,color:14221280})}t.t<=0&&(t.st=0);return}if(r>3.2&&(t.x+=n*t.spd*e,t.z+=i*t.spd*e),t.cd-=e,t.cd<=0){const c=a.moves.slice(0,l);this.bossMove(t,c[Math.floor(Math.random()*c.length)],l,n,i),l===3&&Math.random()<.5&&this.bossMove(t,c[Math.floor(Math.random()*2)]==="dash"?"strikes":"fan",l,n,i),t.cd=l===1?3:l===2?2.4:1.8}if(l===3&&(t.sum-=e,t.sum<=0)){t.sum=8;for(let c=0;c<4;c++)this.enemies.length<Nc&&this.spawn(a.minion)}}bossMove(t,e,n,i,r){const a=this.bossDef,o=this.p;if(e==="fan"){const l=n===3?9:7,c=Math.atan2(i,r);for(let u=0;u<l;u++){const h=c+(u/(l-1)-.5)*1.3;this.eShot(t.x,t.z,Math.sin(h),Math.cos(h),7.5,4.5,20,a.slow,a.color,.45)}}else if(e==="ring"){const c=Gt(0,Ne),u=Math.floor(Gt(0,26));for(let h=0;h<26;h++){const f=(h-u+26)%26;if(f<3||f>=13&&f<16)continue;const d=c+h/26*Ne;this.eShot(t.x,t.z,Math.sin(d),Math.cos(d),5.5,6,22,a.slow,a.color,.45)}}else if(e==="strikes"){const l=n===3?6:4;this.addCircle(o.x,o.z,2.4,.95,26,a.color);for(let c=1;c<l;c++)this.addCircle(o.x+Gt(-8,8),o.z+Gt(-7,7),2.4,.95+c*.12,26,a.color)}else if(e==="dash")t.st=1,t.t=.95,t.dx=i,t.dz=r,this.addLine(t.x,t.z,Math.atan2(i,r),18,t.r*2,.95,a.color);else if(e==="shock")this.addCircle(t.x,t.z,7,1,32,a.color);else if(e==="meteor"){const l=n===3?14:10;for(let c=0;c<l;c++){const u=c%4===0;this.addCircle(o.x+(u?Gt(-1,1):Gt(-11,11)),o.z+(u?Gt(-1,1):Gt(-9,9)),u?2.2:2.8,.9+c*.16,28,a.color)}}else e==="spiral"?(t.q="spiral",t.qN=n===3?26:18,t.qT=0,t.qA=Gt(0,Ne)):e==="gust"?(t.q="gust",t.qN=n===3?4:3,t.qT=.3):e==="vortex"&&(t.st=3,t.t=1.7,this.addCircle(t.x,t.z,6,1.7,34,a.color))}damage(t,e,n=!0){if(!t.alive)return;let i=e*this.s.dmgMul;const r=n&&Math.random()<.05;r&&(i*=1.5),i=Math.max(1,i*100/(100+t.def)),t.hp-=i,t.flash=.08,!this.cfg.lowQ&&(r||t.boss||this.nums.length<22)&&this.nums.length<30&&this.nums.push({x:t.x+Gt(-.8,.8),z:t.z+Gt(-.6,.6),v:Math.round(i),t:0,crit:r}),t.hp<=0&&this.kill(t)}kill(t){if(t.alive=!1,this.kills++,this.energy=Math.min(La,this.energy+og),t.circ){const e=this.circles.indexOf(t.circ);e>=0&&this.circles.splice(e,1),t.circ=null}if(t.type==="jelly"&&!t.mini&&!t.boss){const e=t.elite?5:3;for(let n=0;n<e;n++){const i=n/e*Ne+Gt(0,1),r=An.jelly;this.enemies.push({...t,x:t.x+Math.sin(i)*.7,z:t.z+Math.cos(i)*.7,hp:t.maxHp*.2/(t.elite?6:1),maxHp:t.maxHp*.2/(t.elite?6:1),spd:r.spd*1.25,r:.36,dmg:t.dmg*.5/(t.elite?1.5:1),xp:1,elite:!1,alive:!0,flash:0,scale:.62,mini:!0,ph:Gt(0,Ne),circ:null})}}if(this.burst(t.x,.8,t.z,t.boss?60:t.elite?20:6,An[t.type].color,t.boss?12:5),this.burst(t.x,.8,t.z,t.boss?20:2,16777215,4),t.boss){this.boss=null,this.bossMesh&&(this.scene.remove(this.bossMesh),this.bossMesh=null),this.boom(t.x,t.z,8,16777215,!0);for(const e of this.enemies)e.alive&&(e.alive=!1,this.burst(e.x,.8,e.z,5,An[e.type].color,5));this.finish(!0);return}if(this.dropGem(t.x,t.z,t.xp),t.elite)this.eliteKills++,this.items.push({kind:"coin",x:t.x-.6,z:t.z,v:10}),this.items.push({kind:"repair",x:t.x+.6,z:t.z,v:0}),this.boom(t.x,t.z,2.5,16767050);else if(this.items.length<36){const e=Math.random();e<.012?this.items.push({kind:"coin",x:t.x,z:t.z,v:2}):e<.024&&this.items.push({kind:"heart",x:t.x,z:t.z,v:0})}}dropGem(t,e,n){if(this.gems.length>=420){this.gems[Math.floor(Math.random()*this.gems.length)].v+=n;return}this.gems.push({x:t+Gt(-.3,.3),z:e+Gt(-.3,.3),v:n,pull:!1})}syncTank(){const t=this.p,e=this.tank,n=t.body-t.turret,i=Math.cos(n),r=Math.sin(n);e.group.position.set(t.x,0,t.z),e.hull.rotation.set(t.pitch,t.body,t.roll),e.hull.position.y=t.heave,e.turret.rotation.set(t.pitch*i+t.roll*r,t.turret,-t.pitch*r+t.roll*i),e.turret.position.y=e.turretY+t.heave,e.shadow.rotation.y=t.body}kick(t){const e=this.p,n=this.tdef.feel,i=e.turret-e.body;e.pitchV-=Math.cos(i)*t*n.kick,e.rollV+=Math.sin(i)*t*n.kick,e.heaveV-=t*n.kick*.6}locomotionFx(t,e,n,i){const r=this.p,a=this.tdef.feel,o=this.tank,l=this.tdef.scale,c=this.ground,u=Math.sin(r.body),h=Math.cos(r.body),f=e*u+n*h,d=Math.hypot(e,n),m=o.trackX*l;r.trL+=(f+i*m)*t/l,r.trR+=(f-i*m)*t/l;const v=f-r.vf;if(r.vf=f,r.w=i,r.pitchV-=v*a.gP,r.rollV+=f*i*a.gR*t,r.heaveV-=Math.abs(v)*a.gP*.25,r.pitchV+=(-a.k*r.pitch-a.c*r.pitchV)*t,r.pitch=Math.max(-.15,Math.min(.15,r.pitch+r.pitchV*t)),r.rollV+=(-a.k*r.roll-a.c*r.rollV)*t,r.roll=Math.max(-.13,Math.min(.13,r.roll+r.rollV*t)),r.heaveV+=(-a.k*1.6*r.heave-a.c*1.2*r.heaveV)*t,r.heave=Math.max(-.1,Math.min(.06,r.heave+r.heaveV*t)),d<.3)return;const g=r.x-u*r.r*1.05,p=r.z-h*r.r*1.05;if(!this.cfg.lowQ&&this.parts.length<420){const _=Math.abs(v)>2.2||Math.abs(i)>a.turn*.75;this.dustT-=t*(d/6)*(_?2.2:1);let x=0;this.dustT<=0&&(this.dustT=c.every,x=2),Math.abs(v)>2.2&&(x+=c.burst);for(let y=0;y<x;y++){const N=y%2?1:-1,R=Gt(c.life[0],c.life[1]),I=Gt(.15,.5);this.parts.push({x:g+h*N*m+Gt(-.15,.15),y:.12,z:p-u*N*m+Gt(-.15,.15),vx:-e*I+Gt(-1,1)+h*N*Gt(0,1.2),vy:Gt(c.vy[0],c.vy[1]),vz:-n*I+Gt(-1,1)-u*N*Gt(0,1.2),life:R,max:R,size:Gt(c.size[0],c.size[1]),color:c.cols[Math.floor(Math.random()*c.cols.length)]})}}if(r.markD+=d*t,r.markD>=.5*l){r.markD=0;const _=this.cfg.lowQ?60:150;for(const x of[-1,1])this.marks.push({x:r.x+h*x*m,z:r.z-u*x*m,a:r.body,t:0});this.marks.length>_&&this.marks.splice(0,this.marks.length-_)}}muzzlePos(t,e){return this.tank.muzzles[t].getWorldPosition(e)}shoot(t,e,n,i,r,a,o,l={}){if(this.projs.length>460)return;this.syncTank(),this.tank.group.updateMatrixWorld(!0);const c=this.muzzlePos(e,this.tmp),u=n-c.x,h=i-c.z,f=Math.hypot(u,h)||1;this.projs.push({kind:t,x:c.x,z:c.z,y:c.y,vx:u/f*r,vz:h/f*r,life:a/r,dmg:o,pierce:0,aoe:0,volley:0,hit:null,dist:1e9,target:null,color:16777215,size:.14,split:0,...l,main:!0});const d=this.projs[this.projs.length-1],m=this.pl("mag");if(m&&!l.elem&&(this.magAcc+=.15*m,this.magAcc>=1)){this.magAcc-=1;const v=(Math.random()<.5?-1:1)*(t===2?.14:.1),g=Math.cos(v),p=Math.sin(v);this.projs.push({...d,vx:d.vx*g-d.vz*p,vz:d.vx*p+d.vz*g,hit:d.hit?[]:null})}this.cfg.lowQ||this.parts.push({x:c.x,y:c.y,z:c.z,vx:0,vy:0,vz:0,life:.06,max:.06,size:t===2?.6:.28,color:16771488})}fireMain(t){const e=this.p,n=this.weapons[0],i=n.lvl,r=this.cfg.tank,a=this.tdef,o=this.s.rateMul*(r==="blue"&&e.skillT>0?2.5:1),c=(r==="red"?a[e.mode]:a).range;e.retarget-=t;const u=e.target;(!u||!u.alive||Math.hypot(u.x-e.x,u.z-e.z)-u.r>c*1.05||e.retarget<=0)&&(e.target=r==="yellow"?i>=3?this.toughest(c,a.aoe):this.densest(c,a.aoe):r==="red"&&e.mode==="far"&&i>=3?this.toughest(c,a.far.aoe):this.nearest(e.x,e.z,c),e.retarget=r==="yellow"?.5:.3);const h=e.target;if(h?e.turret=Cs(e.turret,Math.atan2(h.x-e.x,h.z-e.z),14*t):e.moving&&(e.turret=Cs(e.turret,e.body,4*t)),e.spinV+=((h?26:0)-e.spinV)*Math.min(1,t*6),e.fireT-=t*o,e.fireT<-.2&&(e.fireT=-.2),r==="blue"){const f=a.interval/(n.evo?1.5:1);for(e.reload=1,this.laserOn=!1;h&&e.fireT<=0;){e.fireT+=f;const m=Math.min(this.pl("feeder"),this.pl("mag"))>=2||n.evo?3:Math.min(i,4)-1,v=a.dmg*(n.evo?1.5*(1+.15*this.pl("mag")):[1,1.25,1.5,1.85][m]),g=n.evo?3:[0,0,1,i>=4?2:1][m],p=n.evo?3:i>=5?2:1;for(let _=0;_<p;_++){const x=Math.atan2(h.x-e.x,h.z-e.z)+(n.evo?(_-1)*.09+Gt(-.02,.02):Gt(-.05,.05)),y=12;this.shoot(0,_,e.x+Math.sin(x)*y,e.z+Math.cos(x)*y,m===3?50:32,c+1,v,{pierce:g,hit:g?[]:null,color:n.evo?8382719:[16771488,10475775,6287615,4168703][m],size:n.evo?.15:[.11,.14,.16,.11][m],len:[3.2,3.4,3.8,13][m]})}ie.shoot(),this.kick(.07)}}else if(r==="red"){const f=1+(i>=2?.2:0)+(i>=4?.2:0),d=Math.min(i,4)-1,m=p=>{const _=i>=5?7:i>=3?6:5,x=Math.atan2(p.x-e.x,p.z-e.z),y=this.volleyId++;for(let N=0;N<_;N++){const R=x+(N/(_-1)-.5)*.6;this.shoot(1,1,e.x+Math.sin(R)*12,e.z+Math.cos(R)*12,d===3?44:27,a.near.range+.5,a.near.dmg*f*(d===3?1.15:1),{ric:n.evo?5:0,volley:y,pierce:[0,0,1,2][d],hit:d>=2?[]:null,color:[16760944,16769658,16751194,16730730][d],size:[.15,.17,.18,.1][d],len:[2.2,2.4,2.8,10][d]})}ie.pellet()},v=p=>{this.shoot(2,0,p.x,p.z,30,a.far.range+2,a.far.dmg*f,{aoe:a.far.aoe*(i>=3?1.3:1),color:16738890,size:.26,homing:i>=3,target:p,ric:n.evo?10:0}),e.recoil=1,this.kick(1),ie.cannon()},g=e.mode==="near"?a.near.interval:a.far.interval/(i>=5?1.25:1);e.reload=Math.max(0,Math.min(1,1-e.fireT/g)),h&&e.fireT<=0&&(e.fireT+=g,e.mode==="near"?m(h):v(h))}else if(r==="orange"){const f=a.turret,d=1+(i>=2?.25:0)+(i>=5?.25:0),m=f.max+(i>=3?1:0)+(i>=5?1:0),v=f.interval/(i>=5?1.2:1),g=e.skillT>0?2:1;if(e.reload=1,h&&e.fireT<=0&&(e.fireT+=a.interval,this.shoot(0,0,h.x,h.z,30,c+1,a.dmg*d,{color:16761466,size:.14}),e.recoil=.5,this.kick(.35),ie.shoot()),this.deployT-=t*(i>=4?1.4:1),this.deployT<=0){if(this.deployT=f.deployCd,this.turrets.length>=m){const _=this.turrets.shift();this.burst(_.x,.6,_.z,6,16752704,4)}const p={x:e.x-Math.sin(e.body)*1.7,z:e.z-Math.cos(e.body)*1.7,fireT:.3,ang:e.body,born:0};this.collide(p,.6),this.turrets.push(p),this.boom(p.x,p.z,1.6,16752704),ie.ui()}for(const p of this.turrets){if(p.born+=t,p.fireT-=t*o*g,p.fireT>0)continue;const _=this.nearest(p.x,p.z,f.range);if(!_){p.fireT=.12;continue}p.fireT=v,p.ang=Math.atan2(_.x-p.x,_.z-p.z);const x=n.evo?2:1,y=Math.sin(p.ang),N=Math.cos(p.ang);for(let R=0;R<x&&this.projs.length<460;R++){const I=(R-(x-1)/2)*.32;this.projs.push({kind:0,x:p.x+y*.9+N*I,z:p.z+N*.9-y*I,y:.9,vx:y*30,vz:N*30,life:(f.range+1)/30,dmg:f.dmg*d,pierce:0,aoe:0,volley:0,hit:null,dist:1e9,target:null,color:g>1?16773242:16756832,size:.13,split:0,main:!0})}}n.evo&&e.hp>0&&e.hp<e.maxHp&&(e.hp=Math.min(e.maxHp,e.hp+this.turrets.length*t))}else{const f=a.interval*(i>=4?.85:1);if(e.reload=Math.max(0,Math.min(1,1-e.fireT/f)),h&&e.fireT<=0){e.fireT=f;let d=a.dmg*(1+(i>=2?.25:0)+(i>=5?.25:0)),m=a.aoe*(i>=3?1.2:1);e.bigShot&&(e.bigShot=!1,d*=1.5,m*=1.8);const v=Math.hypot(h.x-e.x,h.z-e.z);this.shoot(2,0,h.x,h.z,34,v+4,d,{aoe:m,color:16765514,size:.36,split:0,dist:v,homing:i>=3,target:h}),e.recoil=1,this.kick(e.bigShot?1.3:1),this.shake=Math.max(this.shake,.12),ie.cannon()}}}subWeapons(t){const e=this.p,n=e.skillT>0?mn.orbit.boostSpin:1;this.orbitAng+=t*3*n;let i=0,r=3.2,a=0,o=!1;for(const l of this.weapons){if(l.id==="main")continue;const c=mn[l.id],u=l.lvl-1;if(l.t-=t,l.id==="missile"){if(l.t<=0){l.t=2.4/this.s.rateMul;for(let h=0;h<c.count[u];h++){const f=e.turret+Math.PI+Gt(-1,1);this.projs.push({kind:3,x:e.x,z:e.z,y:1.6,vx:Math.sin(f)*9,vz:Math.cos(f)*9,life:4,dmg:c.dmg[u],pierce:0,aoe:1.8,volley:0,hit:null,dist:1e9,target:null,color:16751178,size:.2,split:l.evo?2:0})}}}else if(l.id==="tesla"){if(l.t<=0){const h=l.evo?10:7,f=l.evo?7:5,d=l.evo?12:c.chains[u];let m=this.nearest(e.x,e.z,h);if(m){l.t=(l.evo?1.1:1.5)/this.s.rateMul;const v=[],g=[e.x,1.4,e.z];for(;m&&v.length<d;)v.push(m),g.push(m.x,1,m.z),m=this.nearest(m.x,m.z,f,v);for(const p of v)this.damage(p,c.dmg[u]*(l.evo?1.2:1)),this.burst(p.x,1,p.z,2,13626111,4);this.bolts.push({pts:g,t:.14}),ie.zap()}else l.t=.2}}else if(l.id==="flame"){const h=l.evo?9:c.range[u],f=l.evo?.84:.42,d=this.nearest(e.x,e.z,h);if(d){const m=Math.atan2(d.x-e.x,d.z-e.z);if(!this.cfg.lowQ||Math.random()<.4)for(let v=0;v<2;v++){const g=m+Gt(-f,f),p=Gt(.7,1)*h/.45;this.parts.push({x:e.x+Math.sin(g),y:1,z:e.z+Math.cos(g),vx:Math.sin(g)*p,vy:Gt(-.5,1),vz:Math.cos(g)*p,life:.4,max:.4,size:Gt(.25,.5),color:Math.random()<.5?16742954:16761402})}if(l.t<=0){l.t=.2/this.s.rateMul;const v=l.evo?15:c.dmg[u];this.near(e.x,e.z,h,g=>{(Math.abs(Ua(m,Math.atan2(g.x-e.x,g.z-e.z)))<f+.15||g.boss)&&this.damage(g,v,!1)})}}}else l.id==="orbit"?(i=l.evo?5:c.count[u],r=l.evo?4.2:3.2,a=l.evo?34:c.dmg[u],o=l.evo):l.id==="mine"&&l.t<=0&&(l.t=c.interval[u],this.mines.length>=14&&this.mines.shift(),this.mines.push({x:e.x,z:e.z,arm:.4,dmg:c.dmg[u],r:c.r[u],evo:l.evo}))}for(;this.orbs.length<i;){const l=dg();this.scene.add(l),this.orbs.push(l)}for(let l=0;l<this.orbs.length;l++){const c=this.orbs[l];if(c.visible=l<i,!c.visible)continue;const u=this.orbitAng+l/i*Ne,h=e.x+Math.sin(u)*r,f=e.z+Math.cos(u)*r;c.position.set(h,1,f),c.rotation.y=-this.orbitAng*4+l;const d=(o?2:0)+(n>1?1:0);for(let m=0;m<4;m++)c.children[m].visible=m===d;this.near(h,f,.9,m=>{m.orbitCd<=0&&(m.orbitCd=.5/n,this.damage(m,a))})}for(let l=this.mines.length-1;l>=0;l--){const c=this.mines[l];if(c.arm>0){c.arm-=t;continue}let u=!1;if(this.near(c.x,c.z,.7,()=>{u=!0}),!!u&&(this.mines.splice(l,1),this.explode(c.x,c.z,c.r,c.dmg,16756810),c.evo))for(let h=0;h<3;h++){const f=Gt(0,Ne);this.explode(c.x+Math.sin(f)*c.r,c.z+Math.cos(f)*c.r,c.r*.6,c.dmg*.5,16742970)}}}explode(t,e,n,i,r){this.near(t,e,n,a=>this.damage(a,i)),this.boom(t,e,n,r),ie.boom(n>3.5),n>3.5&&(this.shake=Math.max(this.shake,.18))}ricochet(t,e,n,i){const r=Gt(0,Ne);for(let a=0;a<n&&this.projs.length<460;a++){const o=r+a/n*Ne;this.projs.push({kind:0,x:t.x,z:t.z,y:.9,vx:Math.sin(o)*24,vz:Math.cos(o)*24,life:.32,dmg:t.dmg*i,pierce:0,aoe:0,volley:0,hit:e?[e]:null,dist:1e9,target:null,color:16757575,size:.12,split:0})}}updateProjs(t){const e=this.projs;for(let n=e.length-1;n>=0;n--){const i=e[n];let r=!1;if(i.kind===3){if((!i.target||!i.target.alive)&&(i.target=this.nearest(i.x,i.z,30)),i.target){const l=Math.atan2(i.target.x-i.x,i.target.z-i.z),c=Math.atan2(i.vx,i.vz),u=Cs(c,l,7*t),h=Math.min(20,Math.hypot(i.vx,i.vz)+26*t);i.vx=Math.sin(u)*h,i.vz=Math.cos(u)*h}!this.cfg.lowQ&&Math.random()<.5&&this.parts.push({x:i.x,y:i.y,z:i.z,vx:0,vy:.5,vz:0,life:.25,max:.25,size:.18,color:14540253})}if(i.homing){if(!i.target||!i.target.alive){let c=0;i.target=null,this.near(i.x,i.z,9,u=>{u.hp>c&&(c=u.hp,i.target=u)})}const l=i.target;if(l){const c=Math.hypot(i.vx,i.vz),u=Cs(Math.atan2(i.vx,i.vz),Math.atan2(l.x-i.x,l.z-i.z),4.5*t);i.vx=Math.sin(u)*c,i.vz=Math.cos(u)*c,i.dist=Math.hypot(l.x-i.x,l.z-i.z)}!this.cfg.lowQ&&Math.random()<.6&&this.parts.push({x:i.x,y:i.y,z:i.z,vx:0,vy:.4,vz:0,life:.3,max:.3,size:.2,color:15263976})}const a=Math.hypot(i.vx,i.vz)*t;i.x+=i.vx*t,i.z+=i.vz*t,i.life-=t,i.dist-=a,i.y>.9&&(i.y-=t*1.5);let o=null;if(this.near(i.x,i.z,i.size,l=>{if(!(o||i.hit&&i.hit.includes(l))){if(i.kind===1)if(l.volley===i.volley){if(l.volleyN>=2)return;l.volleyN++}else l.volley=i.volley,l.volleyN=1;o=l}}),o&&(i.kind<=1?(this.damage(o,i.dmg),i.main&&this.ammo.length&&this.ammoHit(o,i.x,i.z,i.dmg),i.ric&&(this.ricochet(i,o,i.ric,.5),i.ric=0),i.pierce>0&&i.hit?(i.pierce--,i.hit.push(o)):r=!0):r=!0),(i.life<=0||i.kind===2&&i.dist<=0)&&(r=!0),r){if(i.kind>=2&&(o||i.kind===2||i.life<=0)){if(i.main&&this.ammo.length){const l=this.al("burst");l&&(i.aoe*=1+.1*l,i.dmg*=1+.06*l),this.ammoBlast(i.x,i.z,i.aoe,i.dmg)}if(i.elem&&i.elem!=="wind"&&this.shellBlast(i),i.ric&&this.ricochet(i,o,i.ric,.35),this.explode(i.x,i.z,i.aoe,i.dmg,i.color),i.elem==="wind"&&this.shellBlast(i),i.split&&i.kind===2)for(let l=0;l<i.split;l++){const c=Gt(0,Ne),u=i.aoe*.9;this.explode(i.x+Math.sin(c)*u,i.z+Math.cos(c)*u,2,i.dmg*.4,16747066)}if(i.split&&i.kind===3)for(let l=0;l<i.split;l++){const c=Gt(0,Ne);e.push({...i,vx:Math.sin(c)*8,vz:Math.cos(c)*8,life:2.5,dmg:i.dmg*.5,aoe:1.3,size:.14,split:0,target:null,hit:null})}}e[n]=e[e.length-1],e.pop()}}}updateEProjs(t){const e=this.eprojs,n=this.p;for(let i=e.length-1;i>=0;i--){const r=e[i];r.x+=r.vx*t,r.z+=r.vz*t,r.life-=t;let a=r.life<=0||Math.abs(r.x)>$e+2||Math.abs(r.z)>$e+2;!a&&Math.hypot(r.x-n.x,r.z-n.z)<r.r+n.r*.75&&(this.hurt(r.dmg,r.slow),a=!0),a&&(e[i]=e[e.length-1],e.pop())}}updateHazards(t){const e=this.p;for(let n=this.circles.length-1;n>=0;n--){const i=this.circles[n];i.t+=t,i.t>=i.dur&&(Math.hypot(i.x-e.x,i.z-e.z)<i.r+e.r*.4&&this.hurt(i.dmg),this.boom(i.x,i.z,i.r,i.color),ie.boom(i.r>4),this.circles.splice(n,1))}for(let n=this.lines.length-1;n>=0;n--){const i=this.lines[n];i.t+=t,i.t>=i.dur&&this.lines.splice(n,1)}}updateLoot(t){const e=this.p,n=this.s.pickup,i=this.gems;for(let r=i.length-1;r>=0;r--){const a=i[r],o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(!a.pull&&c<n&&(a.pull=!0),a.pull){const u=16+(n-Math.min(n,c))*2;a.x+=o/(c||1)*u*t,a.z+=l/(c||1)*u*t,c<.8&&(this.addXp(a.v),ie.pick(),i[r]=i[i.length-1],i.pop())}}for(let r=this.items.length-1;r>=0;r--){const a=this.items[r];Math.hypot(e.x-a.x,e.z-a.z)<Math.max(1.6,n*.6)&&(a.kind==="coin"?(this.coins+=a.v,ie.coin()):(e.hp=Math.min(e.maxHp,e.hp+e.maxHp*(a.kind==="heart"?.1:.25)),ie.level(),this.burst(e.x,1,e.z,12,8257418,5)),this.items.splice(r,1))}}addXp(t){for(this.xp+=t*(1+.1*this.pl("xp"))*(this.cfg.quick?K1:1);this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.pending++}al(t){var e;return((e=this.ammo.find(n=>n.id===t))==null?void 0:e.lvl)||0}ignite(t,e){t.burn=Math.max(t.burnT>0?t.burn:0,e),t.burnT=3}arc(t,e,n,i,r){const a=t?[t]:[],o=[e,1,n];let l=e,c=n;for(let u=0;u<r;u++){const h=this.nearest(l,c,6,a);if(!h)break;a.push(h),o.push(h.x,1,h.z),l=h.x,c=h.z,this.damage(h,i,!1)}o.length>3&&this.boltCd<=0&&this.bolts.length<10&&(this.boltCd=.06,this.bolts.push({pts:o,t:.1}))}ammoTouch(t,e,n=1){if(!t.alive)return;let i=this.al("knock");if(i&&!t.boss){const r=t.x-this.p.x,a=t.z-this.p.z,o=Math.hypot(r,a)||1,l=nn.knock.k[i-1]*n*(t.elite?.5:1);t.x+=r/o*l,t.z+=a/o*l}i=this.al("ap"),i&&this.damage(t,e*nn.ap.pct[i-1]*n*(t.elite||t.boss?2:1)*(100+t.def)/100,!1)}ammoHit(t,e,n,i){this.ammoTouch(t,i);const r=this.al("burst");if(r){const a=nn.burst.r[r-1];this.near(e,n,a,o=>{o!==t&&this.damage(o,i*nn.burst.pct[r-1],!1)}),this.boomCd<=0&&(this.boomCd=.07,this.boom(e,n,a,nn.burst.color))}}ammoBlast(t,e,n,i){(this.al("ap")||this.al("knock"))&&this.near(t,e,n,r=>this.ammoTouch(r,i,.6))}shellRange(){return this.cfg.tank==="yellow"?this.tdef.range:this.tdef.far.range}shellAoe(t){return(this.cfg.tank==="yellow"?this.tdef.aoe:this.tdef.far.aoe)*Je[t].aoe}shellReady(t){const e=this.shells.find(n=>n.id===t);return!!e&&e.cd<=0&&this.energy>=Je[t].cost&&this.p.hp>0}clampAim(t,e){const n=this.p,i=t-n.x,r=e-n.z,a=Math.hypot(i,r),o=this.shellRange();return a>o?[n.x+i/a*o,n.z+r/a*o]:[t,e]}fireShell(t,e=NaN,n=NaN){const i=this.shells.find(v=>v.id===t),r=Je[t],a=this.p,o=this.tdef,l=this.weapons[0].lvl;if(!this.shellReady(t)||!i)return;const c=this.cfg.tank==="yellow",u=this.shellRange(),h=c?o.aoe:o.far.aoe;let f;if(Number.isFinite(e)&&Number.isFinite(n)){const v=this.clampAim(e,n);f={x:v[0],z:v[1]}}else{const v=this.toughest(u,h);if(!v)return;f={x:v.x,z:v.z}}const d=c?o.dmg*(1+(l>=2?.25:0)+(l>=5?.25:0)):o.far.dmg*(1+(l>=2?.2:0)+(l>=4?.2:0)),m=Math.hypot(f.x-a.x,f.z-a.z);this.energy-=r.cost,i.cd=r.cd*this.s.cdMul,a.turret=Math.atan2(f.x-a.x,f.z-a.z),this.shoot(2,0,f.x,f.z,t==="nuke"?22:30,m+6,d*r.mul[i.lvl-1],{aoe:h*r.aoe,color:r.color,size:t==="nuke"?.7:.45,dist:m,elem:t,elv:i.lvl}),a.recoil=1,this.kick(t==="nuke"?2:1.3),this.shake=Math.max(this.shake,.2),ie.cannon(),ie.skill()}shellBlast(t){const e=Je[t.elem],n=t.elv-1;if(t.elem==="nuke"){this.shake=.7,ie.boom(!0),this.boom(t.x,t.z,t.aoe,16777215,!0),this.boom(t.x,t.z,t.aoe*.6,e.color,!0),this.burst(t.x,1.5,t.z,40,e.color,12);return}this.near(t.x,t.z,t.aoe,i=>{if(i.alive)if(t.elem==="fire")this.ignite(i,t.dmg*e.pct[n]);else{if(i.boss)return;if(t.elem==="wind"){const r=i.x-t.x,a=i.z-t.z,o=Math.hypot(r,a)||1,l=e.push[n]*(i.elite?.5:1),c=$e-1;i.x=Math.max(-c,Math.min(c,i.x+r/o*l)),i.z=Math.max(-c,Math.min(c,i.z+a/o*l))}else t.elem==="ice"?(i.chill=1,i.chillT=e.dur[n]*(i.elite?.5:1)):(i.chill=e.slow[n],i.chillT=3)}}),this.boom(t.x,t.z,t.aoe,e.color,!0),t.elem==="elec"&&this.arc(null,t.x,t.z,t.dmg*e.pct[n],e.n[n])}updateActives(t){const e=this.p,n=this.input;this.boltCd>0&&(this.boltCd-=t),this.boomCd>0&&(this.boomCd-=t);for(const a of this.actives){const o=Ee[a.id],l=o.charges[a.lvl-1];a.charges<l&&(a.cd-=t,a.cd<=0&&(a.charges++,a.cd=o.cd[a.lvl-1]*this.s.cdMul))}(this.cfg.tank==="red"||this.cfg.tank==="yellow")&&(this.energy=Math.min(La,this.energy+rg*t));for(const a of this.shells)a.cd>0&&(a.cd-=t);if(n.shell){const a=n.shell;n.shell="",this.fireShell(a,n.sx,n.sz),n.sx=n.sz=NaN}this.aim&&!this.shellReady(this.aim.id)&&(this.aim=null);const i=this.actives.find(a=>a.id==="boost"),r=this.actives.find(a=>a.id==="ult");if(n.boost&&(n.boost=!1,i&&i.charges>0&&this.dashT<=0)){const a=Ee.boost;i.charges===a.charges[i.lvl-1]&&(i.cd=a.cd[i.lvl-1]*this.s.cdMul),i.charges--,this.dashT=a.dur[i.lvl-1],ie.skill(),this.burst(e.x,.8,e.z,16,12577279,7),this.boom(e.x,e.z,2.4,12577279)}if(this.dashT>0){this.dashT-=t;const a=Ee.boost.dmg[((i==null?void 0:i.lvl)||1)-1];this.near(e.x,e.z,e.r+.7,o=>{if(!(o.orbitCd>0)&&(o.orbitCd=.5,this.damage(o,a,!1),!o.boss)){const l=o.x-e.x,c=o.z-e.z,u=Math.hypot(l,c)||1;o.x+=l/u*1.6,o.z+=c/u*1.6}}),!this.cfg.lowQ&&this.parts.length<500&&this.parts.push({x:e.x+Gt(-.5,.5),y:Gt(.3,1.2),z:e.z+Gt(-.5,.5),vx:0,vy:.5,vz:0,life:.3,max:.3,size:.24,color:13627135})}if(n.ult&&(n.ult=!1,r&&r.charges>0)){const a=Ee.ult,o=r.lvl-1;r.charges===a.charges[o]&&(r.cd=a.cd[o]*this.s.cdMul),r.charges--,this.fireUlt(a.dmg[o],a.w[o],a.len)}}fireUlt(t,e,n){const i=this.p,r=i.target?Math.atan2(i.target.x-i.x,i.target.z-i.z):i.turret,a=Math.sin(r),o=Math.cos(r);i.turret=r;for(const l of this.enemies){if(!l.alive)continue;const c=l.x-i.x,u=l.z-i.z,h=c*a+u*o,f=Math.abs(c*o-u*a);h>-1&&h<n&&f<e/2+l.r&&this.damage(l,t)}for(let l=this.eprojs.length-1;l>=0;l--){const c=this.eprojs[l],u=c.x-i.x,h=c.z-i.z,f=u*a+h*o;f>-1&&f<n&&Math.abs(u*o-h*a)<e/2+.5&&this.eprojs.splice(l,1)}for(let l=3;l<n;l+=5)this.boom(i.x+a*l,i.z+o*l,e*1.1,16773808,!0);this.ultFx={x:i.x,z:i.z,a:r,w:e,len:n,t:0},i.recoil=1,this.kick(1.8),this.shake=.45,ie.cannon(),ie.boom(!0)}syncBoost(){if(this.cfg.tank!=="blue")return;const t=this.pl("turbo"),e=t>=Ee.boost.turbo[1]?2:t>=Ee.boost.turbo[0]?1:0;if(!e)return;const n=this.actives.find(i=>i.id==="boost");n?n.lvl<e&&(n.lvl=e,this.hooks.onBanner("⏩ 加速器升級：衝刺 6 秒")):(this.actives.push({id:"boost",lvl:e,charges:1,cd:0}),this.hooks.onBanner("⏩ 加速器啟動！按 Shift 衝刺"))}get runSec(){return this.cfg.quick?J1:Uc}get et(){return this.time*Uc/this.runSec}reroll(){return this.rerolls<=0||!this.awaiting?null:(this.rerolls--,this.genOptions())}genOptions(){const t=[],e=[],n=Oh[this.cfg.tank];for(const h of this.weapons){const f=h.id==="main",d=f?n:mn[h.id],m=f?this.tdef.weaponName:d.name,v=f?this.tdef.weaponIcon:d.icon,g=d.pairs?d.pairs.every(p=>this.pl(p)>=d.pairLv):h.lvl>=(f?3:bn)&&this.pl(d.pair)>=3;h.lvl<bn&&!(h.evo&&d.pairs)&&t.push({kind:"weapon",id:h.id,name:m,icon:v,tag:`武器 Lv.${h.lvl} → ${h.lvl+1}`,desc:d.lv[h.lvl]}),!h.evo&&g&&e.push({kind:"evo",id:h.id,name:d.evoName,icon:v,tag:"★ 武器進化",desc:d.evoDesc})}if(this.weapons.length<ig)for(const h of Object.keys(mn))mn[h].tanks&&!mn[h].tanks.includes(this.cfg.tank)||this.weapons.some(f=>f.id===h)||t.push({kind:"weapon",id:h,name:mn[h].name,icon:mn[h].icon,tag:"新武器",desc:mn[h].lv[0]});for(const h of this.passives)h.lvl<bn&&t.push({kind:"passive",id:h.id,name:Wn[h.id].name,icon:Wn[h.id].icon,tag:`被動 Lv.${h.lvl} → ${h.lvl+1}`,desc:Wn[h.id].desc(h.lvl+1)});if(this.passives.length<sg)for(const h of Object.keys(Wn))this.passives.some(f=>f.id===h)||t.push({kind:"passive",id:h,name:Wn[h].name,icon:Wn[h].icon,tag:"新被動",desc:Wn[h].desc(1)});const i=[],r=[];for(const h of this.ammo)h.lvl<bn&&t.push({kind:"ammo",id:h.id,name:nn[h.id].name,icon:nn[h.id].icon,tag:`砲彈 Lv.${h.lvl} → ${h.lvl+1}`,desc:nn[h.id].desc(h.lvl+1)});if(this.ammo.length<lg)for(const h of Object.keys(nn))this.al(h)||i.push({kind:"ammo",id:h,name:nn[h].name,icon:nn[h].icon,tag:"改裝砲彈",desc:nn[h].desc(1)});for(const h of this.actives)h.lvl<bn&&!Ee[h.id].auto&&t.push({kind:"active",id:h.id,name:Ee[h.id].name,icon:Ee[h.id].icon,tag:`主動技能 Lv.${h.lvl} → ${h.lvl+1}`,desc:Ee[h.id].lv[h.lvl]});for(const h of Object.keys(Ee))!this.actives.some(f=>f.id===h)&&!Ee[h].auto&&!Ee[h].off&&r.push({kind:"active",id:h,name:Ee[h].name,icon:Ee[h].icon,tag:"新主動技能",desc:Ee[h].lv[0]});t.push(...i,...r);const a=this.shells.filter(h=>!Je[h.id].evoOnly).length>=(ag[this.cfg.tank]||0);for(const h of Object.keys(Je)){const f=Je[h],d=this.shells.find(m=>m.id===h);f.tanks.includes(this.cfg.tank)&&(d?d.lvl<bn&&t.push({kind:"shell",id:h,name:f.name,icon:f.icon,tag:`大招砲彈 Lv.${d.lvl} → ${d.lvl+1}`,desc:f.desc(d.lvl+1)}):!f.evoOnly&&!a&&this.level>=(f.minLevel||0)&&t.push({kind:"shell",id:h,name:f.name,icon:f.icon,tag:"新大招砲彈",desc:f.desc(1)}))}const o=e.slice(0,3),l=h=>{if(o.length<3&&h.length){const f=h[Math.floor(Math.random()*h.length)];o.push(f);const d=t.indexOf(f);d>=0&&t.splice(d,1)}},c=t.filter(h=>h.kind==="shell"&&!this.shells.some(f=>f.id===h.id));if(this.time<.5&&this.level===1){for(const h of[...c,...r].sort(()=>Math.random()-.5))if(o.length<3){o.push(h);const f=t.indexOf(h);f>=0&&t.splice(f,1)}}for(this.shells.length||l(c),this.level>=6&&!this.actives.length&&l(r);o.length<3&&t.length;)o.push(t.splice(Math.floor(Math.random()*t.length),1)[0]);const u=[{kind:"heal",id:"heal",name:"緊急修復",icon:"🔧",tag:"補給",desc:"立即回復 30% 生命"},{kind:"coin",id:"coin",name:"金幣補給",icon:"🪙",tag:"補給",desc:"獲得 15 金幣"},{kind:"heal",id:"heal2",name:"完整檢修",icon:"🧰",tag:"補給",desc:"立即回復 30% 生命"}];for(;o.length<3;)o.push(u[o.length]);return o}choose(t){if(t.kind==="weapon"){const e=this.weapons.find(n=>n.id===t.id);e?e.lvl=Math.min(bn,e.lvl+1):this.weapons.push({id:t.id,lvl:1,evo:!1,t:0})}else if(t.kind==="passive"){const e=this.passives.find(n=>n.id===t.id);e?e.lvl=Math.min(bn,e.lvl+1):this.passives.push({id:t.id,lvl:1}),this.syncBoost()}else if(t.kind==="evo"){const e=this.weapons.find(n=>n.id===t.id);e&&(e.evo=!0),t.id==="main"&&this.cfg.tank==="yellow"&&!this.shells.some(n=>n.id==="nuke")&&(this.shells.push({id:"nuke",lvl:1,cd:0}),this.energy=Math.max(this.energy,Je.nuke.cost))}else if(t.kind==="ammo"){const e=this.ammo.find(n=>n.id===t.id);e?e.lvl=Math.min(bn,e.lvl+1):this.ammo.push({id:t.id,lvl:1})}else if(t.kind==="active"){const e=this.actives.find(n=>n.id===t.id);e?(e.lvl=Math.min(bn,e.lvl+1),e.charges=Math.min(Ee[e.id].charges[e.lvl-1],e.charges+1)):this.actives.push({id:t.id,lvl:1,charges:1,cd:Ee[t.id].cd[0]})}else if(t.kind==="shell"){const e=this.shells.find(n=>n.id===t.id);e?e.lvl=Math.min(bn,e.lvl+1):this.shells.push({id:t.id,lvl:1,cd:0})}else t.kind==="heal"?this.p.hp=Math.min(this.p.maxHp,this.p.hp+this.p.maxHp*.3):this.coins+=15;return this.recalc(),this.pending=Math.max(0,this.pending-1),this.pending>0?this.genOptions():(this.awaiting=!1,null)}burst(t,e,n,i,r,a){this.cfg.lowQ&&(i=Math.ceil(i/3));for(let o=0;o<i;o++){const l=Gt(0,Ne),c=Gt(.3,1)*a,u=Gt(.25,.55);this.parts.push({x:t,y:e,z:n,vx:Math.sin(l)*c,vy:Gt(1,4),vz:Math.cos(l)*c,life:u,max:u,size:Gt(.1,.22),color:r})}}boom(t,e,n,i,r=!1){this.booms.length<40&&this.booms.push({x:t,z:e,r:n,color:i,t:0,dur:r?.7:.28})}fx(t){const e=this.parts;e.length>600&&e.splice(0,e.length-600);for(let n=e.length-1;n>=0;n--){const i=e[n];if(i.life-=t,i.life<=0){e[n]=e[e.length-1],e.pop();continue}i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vy-=6*t,i.y<.1&&(i.y=.1)}for(let n=this.booms.length-1;n>=0;n--){const i=this.booms[n];i.t+=t,i.t>=i.dur&&this.booms.splice(n,1)}for(let n=this.bolts.length-1;n>=0;n--){const i=this.bolts[n];i.t-=t,i.t<=0&&this.bolts.splice(n,1)}for(let n=this.nums.length-1;n>=0;n--){const i=this.nums[n];i.t+=t,i.t>=.6&&(this.nums[n]=this.nums[this.nums.length-1],this.nums.pop())}for(const n of this.marks)n.t+=t;for(;this.marks.length&&this.marks[0].t>=4.5;)this.marks.shift();this.shake>0&&(this.shake-=t)}updateCamera(t){const e=this.p,n=this.camera,i=e.x,r=e.z+14,a=25;n.position.x+=(i-n.position.x)*t,n.position.z+=(r-n.position.z)*t,n.position.y=a,this.shake>0&&this.cfg.shake&&(n.position.x+=Gt(-1,1)*this.shake*.6,n.position.z+=Gt(-1,1)*this.shake*.6),n.lookAt(n.position.x,0,n.position.z-14+.5)}render(t,e){var a;const n=this.p,i=this.tank,r=e;this.syncTank(),n.moving&&(i.hull.rotation.x+=Math.sin(r*34)*.005),i.setTrack(n.trL,n.trR);{const o=this.tdef.scale,l=this.ground.mark,c=i.trackW*o*1.05,u=.52*o;this.markI.begin();for(const h of this.marks){const f=Math.min(1,h.t/4.5),d=f*f,m=l[0]+(1-l[0])*d,v=l[1]+(1-l[1])*d,g=l[2]+(1-l[2])*d;this.markI.add(h.x,.025,h.z,c,1,u,h.a,0,Math.round(m*255)<<16|Math.round(v*255)<<8|Math.round(g*255))}this.markI.end()}for(const o of i.spin)o.rotation.z+=n.spinV*t*this.timeScale*(this.awaiting?0:1);for(const o of i.recoil)o.position.z=((a=o.userData).z0??(a.z0=o.position.z))-n.recoil*.35;(this.endTimer<0||this.victory)&&(i.group.visible=!(n.iframe>0&&Math.floor(r*20)%2===0)),this.shieldMesh.visible=n.shield>0,this.shieldMesh.position.set(n.x,1,n.z),this.aura.position.set(n.x,.04,n.z),this.aura.scale.setScalar(this.s.pickup),this.updateCamera(Math.min(1,t*10));for(const o in this.gInst)this.gInst[o].begin();this.shadowI.begin(),this.eliteI.begin(),this.barI.begin();for(const o of this.turrets)this.shadowI.add(o.x,.02,o.z,.75,1,.75);for(const o of this.enemies){if(!o.alive)continue;if(o.boss){const m=this.bossMesh;m.position.set(o.x,2.6*o.scale/4.2+(this.bossDef.model==="mecha"?2.2:0)+Math.sin(r*2)*.25,o.z);const v=o.st===1?1+Math.sin(r*30)*.05:1;m.scale.set(o.scale*v,o.scale/v,o.scale*v),m.body.material.emissive.setScalar(o.flash>0?.5:0),m.orbit&&(m.orbit.rotation.y=r*1.8),this.shadowI.add(o.x,.02,o.z,2.6*o.scale/4.2,1,2.6*o.scale/4.2);continue}let l=o.scale,c=o.flash>0?2.6:1;o.st===1&&(l*=1+Math.sin(r*28)*.1,c=1.7);const u=o.skin==="slime"&&o.type!=="bomb",h=u?Math.abs(Math.sin(r*4+o.ph)):0,f=u?1+(.5-h)*.16:1,d=u?(.62+h*.28)*o.scale:.95*o.scale+Math.sin(r*3+o.ph)*.12;if(this.gInst[o.mbk?o.mbk:u?o.type+":slime":o.type].add(o.x,d,o.z,l*f,l/f,l*f,o.st===2?0:Math.sin(r*2+o.ph)*.15,-.5,o.burnT>0?16756858:o.chillT>0?o.chill===1?9423103:16774048:16777215,c),this.shadowI.add(o.x,.02,o.z,.5*o.scale,1,.5*o.scale),o.elite){this.eliteI.add(o.x,.05,o.z,1.5,1,1.5);const m=Math.max(0,o.hp/o.maxHp),v=3.3,g=o.z-1.1;this.barI.add(o.x,v,g,2.3,1.5,1,0,-.6,1710626),this.barI.add(o.x-1.1*(1-m),v+.02,g+.03,2.2*m,1,1,0,-.6,16751146)}}for(const o in this.gInst)this.gInst[o].end();if(this.shadowI.end(),this.eliteI.end(),this.barI.end(),this.laserOn&&this.p.hp>0){if(!this.laserMesh){const h=(m,v)=>{const g=new un(1,1);return g.rotateX(-Math.PI/2),g.translate(0,0,.5),new zt(g,new be({color:m,transparent:!0,opacity:v,depthWrite:!1}))};this.laserMesh=new Kt;const f=h(4168703,.55),d=h(16777215,.95);d.scale.x=.35,d.position.y=.01,this.laserMesh.add(f,d),this.scene.add(this.laserMesh)}const o=this.laserMesh,l=Math.sin(this.p.turret),c=Math.cos(this.p.turret),u=1.4*this.tdef.scale;o.visible=!0,o.position.set(this.p.x+l*u,1.15,this.p.z+c*u),o.rotation.y=this.p.turret,o.scale.set(.75+Math.sin(r*40)*.12,1,this.laserLen-u)}else this.laserMesh&&(this.laserMesh.visible=!1);if(this.aim){this.aimMesh||(this.aimMesh=new zt(new Ei(.88,1,48),new be({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,side:sn})),this.aimMesh.rotation.x=-Math.PI/2,this.aimMesh.renderOrder=5,this.scene.add(this.aimMesh));const o=this.clampAim(this.aim.x,this.aim.z),l=this.shellAoe(this.aim.id);this.aimMesh.visible=!0,this.aimMesh.position.set(o[0],.12,o[1]),this.aimMesh.scale.setScalar(l),this.aimMesh.material.color.setHex(Je[this.aim.id].color)}else this.aimMesh&&(this.aimMesh.visible=!1);if(this.ultFx.t<.45){if(this.ultFx.t+=t,!this.ultMesh){const u=new un(1,1);u.rotateX(-Math.PI/2),u.translate(0,0,.5),this.ultMesh=new zt(u,new be({color:16774856,transparent:!0,depthWrite:!1})),this.scene.add(this.ultMesh)}const o=this.ultFx,l=Math.min(1,o.t/.45),c=this.ultMesh;c.visible=!0,c.position.set(o.x,1,o.z),c.rotation.y=o.a,c.scale.set(o.w*(1-l*.7),1,o.len),c.material.opacity=.95*(1-l)}else this.ultMesh&&(this.ultMesh.visible=!1);for(let o=0;o<Math.max(this.turrets.length,this.turretMeshes.length);o++){let l=this.turretMeshes[o];l||(l=kh(),this.scene.add(l.group),this.turretMeshes[o]=l);const c=this.turrets[o];if(l.group.visible=!!c,!c)continue;const u=this.weapons[0].evo,h=Math.min(1,c.born*6);l.group.position.set(c.x,0,c.z),l.group.scale.setScalar(1.1*h*(n.skillT>0?1.12+Math.sin(r*24)*.04:1)),l.head.rotation.y=c.ang,l.twin.visible=u,l.single.visible=!u}this.projI.begin();for(const o of this.projs){const l=o.len??(o.kind===0?3.2:o.kind===1?2.2:1.5);this.projI.add(o.x,o.y,o.z,o.size,o.size,o.size*l,Math.atan2(o.vx,o.vz),0,o.color)}this.projI.end(),this.eprojI.begin();for(const o of this.eprojs)this.eprojI.add(o.x,.9,o.z,o.r,o.r,o.r,0,0,o.color);this.eprojI.end(),this.gemI.begin();for(const o of this.gems)this.gemI.add(o.x,.4+Math.sin(r*4+o.x)*.08,o.z,1,1.3,1,r*2+o.x,0,o.v>=20?16739029:o.v>=4?16765514:o.v>=2?8257418:6280447);this.gemI.end(),this.itemI.begin();for(const o of this.items)this.itemI.add(o.x,.7+Math.sin(r*3)*.12,o.z,o.kind==="heart"?.6:1,o.kind==="heart"?.6:1,o.kind==="coin"?.35:o.kind==="heart"?.6:1,r*3,0,o.kind==="coin"?16763955:o.kind==="heart"?7208826:16733559);this.itemI.end(),this.mineI.begin();for(const o of this.mines)this.mineI.add(o.x,.12,o.z,1,1,1,0,0,o.arm>0?6711922:Math.floor(r*4)%2?16730682:9058868);this.mineI.end(),this.partI.begin();for(const o of this.parts){const l=o.life/o.max,c=o.size*(.4+l*.6);this.partI.add(o.x,o.y,o.z,c,c,c,0,0,o.color)}this.partI.end();for(let o=0;o<Math.max(this.circles.length,this.circleMeshes.length);o++){let l=this.circleMeshes[o];if(!l){l=new Kt;const u=new Ei(.93,1,40);u.rotateX(-Math.PI/2);const h=new zr(1,40);h.rotateX(-Math.PI/2),l.add(new zt(u,new be({color:16724016,transparent:!0,opacity:.95,depthWrite:!1}))),l.add(new zt(h,new be({color:16724016,transparent:!0,opacity:.3,depthWrite:!1}))),this.scene.add(l),this.circleMeshes[o]=l}const c=this.circles[o];l.visible=!!c,c&&(l.position.set(c.x,.06,c.z),l.children[0].scale.setScalar(c.r),l.children[1].scale.setScalar(c.r*Math.min(1,c.t/c.dur)))}for(let o=0;o<Math.max(this.lines.length,this.lineMeshes.length);o++){let l=this.lineMeshes[o];if(!l){const u=new un(1,1);u.rotateX(-Math.PI/2),u.translate(0,0,.5),l=new zt(u,new be({color:16724016,transparent:!0,opacity:.35,depthWrite:!1})),this.scene.add(l),this.lineMeshes[o]=l}const c=this.lines[o];l.visible=!!c,c&&(l.position.set(c.x,.06,c.z),l.rotation.y=c.ang,l.scale.set(c.w,1,c.len),l.material.opacity=.25+.25*Math.abs(Math.sin(c.t*14)))}for(let o=0;o<Math.max(this.booms.length,this.boomMeshes.length);o++){let l=this.boomMeshes[o];l||(l=new zt(new Pe(1,16,10),new be({transparent:!0,depthWrite:!1})),this.scene.add(l),this.boomMeshes[o]=l);const c=this.booms[o];if(l.visible=!!c,!c)continue;const u=c.t/c.dur,h=c.r*(.35+.65*Math.sqrt(u));l.position.set(c.x,.3,c.z),l.scale.set(h,h*.35,h);const f=l.material;f.color.set(c.color),f.opacity=.6*(1-u)}for(let o=0;o<Math.max(this.bolts.length,this.boltLines.length);o++){let l=this.boltLines[o];if(!l){const f=new Ge;f.setAttribute("position",new je(new Float32Array(120),3)),l=new c1(f,new Ah({color:12576511})),l.frustumCulled=!1,this.scene.add(l),this.boltLines[o]=l}const c=this.bolts[o];if(l.visible=!!c,!c)continue;const u=l.geometry.attributes.position,h=Math.min(40,c.pts.length/3);for(let f=0;f<h;f++)u.setXYZ(f,c.pts[f*3]+Gt(-.15,.15),c.pts[f*3+1],c.pts[f*3+2]+Gt(-.15,.15));u.needsUpdate=!0,l.geometry.setDrawRange(0,h)}}project(t,e,n,i,r){const a=this.tmp.set(t,e,n).project(this.camera);return{x:(a.x*.5+.5)*i,y:(-a.y*.5+.5)*r}}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.userData.shared,t.isInstancedMesh&&t.dispose()})}}const Na="dream-tank-save"+(new URLSearchParams(location.search).has("debug")?"-debug":""),Mg=1;function Gr(){return{v:Mg,coins:0,tanks:{blue:!0,red:!0,yellow:!1,orange:!1},perm:{hp:0,atk:0,magnet:0},clears:{meadow:0,candy:0,city:0,moon:0,quarry:0},best:{},settings:{sfx:.6,music:.35,shake:!0,flash:!0,lowQ:!1},sel:{tank:"blue",stage:"meadow",mode:"stage"}}}const Rs=(s,t,e,n)=>Number.isFinite(s)?Math.max(t,Math.min(e,Math.floor(s))):n;function yg(s){var n,i,r;const t=Gr();if(!s||typeof s!="object")throw new Error("bad save");t.coins=Rs(s.coins,0,9999999,0);for(const a of Object.keys(t.tanks))t.tanks[a]=a==="blue"||a==="red"?!0:!!((n=s.tanks)!=null&&n[a]);for(const a of Object.keys(t.perm))t.perm[a]=Rs((i=s.perm)==null?void 0:i[a],0,5,0);for(const a of Object.keys(t.clears))t.clears[a]=Rs((r=s.clears)==null?void 0:r[a],0,99999,0);if(s.best&&typeof s.best=="object")for(const a of[...Object.keys(t.clears),...Object.keys(t.clears).map(o=>"quick:"+o)]){const o=s.best[a];o&&(t.best[a]={time:Rs(o.time,0,99999,0),kills:Rs(o.kills,0,9999999,0)})}const e=s.settings||{};return t.settings.sfx=Number.isFinite(e.sfx)?Math.max(0,Math.min(1,e.sfx)):t.settings.sfx,t.settings.music=Number.isFinite(e.music)?Math.max(0,Math.min(1,e.music)):t.settings.music,t.settings.shake=e.shake!==!1,t.settings.flash=e.flash!==!1,t.settings.lowQ=!!e.lowQ,s.sel&&t.tanks[s.sel.tank]&&(t.sel.tank=s.sel.tank),s.sel&&s.sel.stage in t.clears&&(t.sel.stage=s.sel.stage),s.sel&&s.sel.mode==="quick"&&(t.sel.mode="quick"),t}function Sg(){let s=null;try{return s=localStorage.getItem(Na),s?{data:yg(JSON.parse(s)),error:!1}:{data:Gr(),error:!1}}catch{try{s&&localStorage.setItem(Na+"_backup",s)}catch{}return{data:Gr(),error:!0}}}function In(s){try{localStorage.setItem(Na,JSON.stringify(s))}catch{}}function bg(){const s=Gr();return In(s),s}const js=document.getElementById("game"),Jn=document.getElementById("ui"),Ie=new r1({canvas:js,antialias:!0}),Bh=Sg();let Rt=Bh.data,we="garage",pt=null,Fa=!1;const al=new URLSearchParams(location.search).has("debug");al&&iu(()=>import("./debugbot-CCU-oS1s.js"),[],import.meta.url);Vr(Rt.settings.sfx,Rt.settings.music);const gn=s=>{const t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild},ll=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;function cl(s){const t=gn(`<div class="toast">${s}</div>`);Jn.appendChild(t),setTimeout(()=>t.remove(),2600)}const Ri=new $r;Ri.background=new Xt(2502730);const Xs=new Qe(36,16/9,.1,100);Xs.position.set(0,4.2,8.5);Xs.lookAt(0,.9,0);Zr(Ri);{const s=new zt(new Rn(4.2,4.5,.3,48),new He({color:3820144,roughness:.7}));s.position.y=-.15,Ri.add(s);const t=new zt(new Dt(4.2,.06,8,64),new be({color:16764746}));t.rotation.x=Math.PI/2,Ri.add(t)}let Xn=null;function Yc(s){Xn&&Ri.remove(Xn.group),Xn=rl(s),Xn.group.scale.setScalar(Cn[s].scale),Ri.add(Xn.group)}const Oo={};function Hh(s,t=260,e=200,n=1){if(Oo[s]&&t===260)return Oo[s];const i=new $r;i.background=new Xt(14673650),Zr(i);const r=rl(s);r.setLevel(n,n>5,Math.min(5,n)),r.group.rotation.y=.75,r.turret.rotation.y=.25,i.add(r.group);const a=new Qe(30,1.3,.1,50);a.position.set(0,3.2,6.2),a.lookAt(0,.7,0);const o=Ie.getSize(new vt),l=Ie.getPixelRatio();Ie.setPixelRatio(1),Ie.setSize(t,e,!1),Ie.render(i,a);const c=Ie.domElement.toDataURL("image/jpeg",.85);return t===260&&(Oo[s]=c),Ie.setPixelRatio(l),Ie.setSize(o.x,o.y,!1),c}function Jr(){const s=window.innerWidth,t=window.innerHeight;Ie.setPixelRatio(Rt.settings.lowQ?1:Math.min(window.devicePixelRatio,2)),Ie.setSize(s,t,!1),Xs.aspect=s/t,Xs.updateProjectionMatrix(),pt&&(pt.camera.aspect=s/t,pt.camera.fov=s/t<1?62:40,pt.camera.updateProjectionMatrix())}window.addEventListener("resize",Jr);const Oa=s=>!cs[s].needClear||Rt.clears[cs[s].needClear]>0;function Vh(){for(const s of Object.keys(Cn)){const t=Cn[s];!Rt.tanks[s]&&t.needClear&&Rt.clears[t.needClear]>0&&(Rt.tanks[s]=!0,cl(`已解鎖 ${t.name}！`))}}function qn(){we="garage",Jn.innerHTML="",ol(),Rt.tanks[Rt.sel.tank]||(Rt.sel.tank="blue"),Oa(Rt.sel.stage)||(Rt.sel.stage="meadow"),Yc(Rt.sel.tank);const s=Cn[Rt.sel.tank],t=gn(`<div class="garage">
    <div class="g-head"><h1>夢幻戰車大冒險</h1><span class="sub">俯視角怪海生存 · 自動攻擊 · 升級三選一</span><span class="spacer"></span>
      <span class="coin">🪙 ${Rt.coins}</span><button class="btn" data-a="dex">幽靈圖鑑</button><button class="btn" data-a="set">⚙ 設定</button></div>
    <div class="panel" id="tanks"><h2>選擇戰車</h2></div>
    <div class="g-center"><div class="stats">
      <span>生命 <b>${Math.round(s.hp*(1+.05*Rt.perm.hp))}</b></span><span>防禦 <b>${s.def}</b></span><span>移速 <b>${s.speed}</b></span><span>主武器 <b>${s.weaponName}</b></span>
      <span class="full">${s.desc}</span><span class="full">專屬技能 ${s.skillIcon} <b>${s.skillName}</b>：${s.skillDesc}（冷卻 ${s.skillCd} 秒）</span></div></div>
    <div class="panel" id="right"><h2>遊戲模式</h2><div class="modes"><button class="mode ${Rt.sel.mode!=="quick"?"sel":""}" data-m="stage"><b>🏁 關卡模式</b><span>10 分鐘 · 打倒頭目通關，解鎖下一個場地</span></button><button class="mode ${Rt.sel.mode==="quick"?"sel":""}" data-m="quick"><b>⚡ 一般模式</b><span>約 5 分鐘 · 快節奏一場，不影響關卡進度</span></button></div><h2 style="margin-top:10px">選擇場地</h2><div id="stages"></div><h2 style="margin-top:10px">永久強化</h2><div id="perms"></div>
      <div class="note">裝備系統（主武器模組 / 裝甲 / 引擎）尚未開放，將於後續版本加入。</div></div>
    <div class="g-foot"><span class="hint">WASD / 方向鍵 移動　Space 技能　E 紅車切換模式　Shift 衝刺（藍車）/ Q 大招 / 數字鍵 瞄準大招砲彈、滑鼠左鍵點地面發射　ESC 暫停　升級時可按 1 2 3 選擇</span>
      <button class="btn primary start" data-a="start">出擊！</button></div></div>`),e=t.querySelector("#tanks");for(const a of Object.keys(Cn)){const o=Cn[a],l=Rt.tanks[a],c=gn(`<div class="card ${Rt.sel.tank===a?"sel":""} ${l?"":"locked"}"><img src="${o.img||Hh(a)}" alt="${o.name}"><div><div class="nm">${l?"":"🔒 "}${o.name}</div><div class="ds">${o.role}</div>
      ${l?`<div class="ds">${o.desc}</div>`:`<div class="lk">${o.unlockText}</div><div class="row"><button class="btn" ${Rt.coins>=o.price?"":"disabled"}>🪙 ${o.price} 解鎖</button></div>`}</div></div>`);c.addEventListener("click",u=>{if(Is(),l){Rt.sel.tank=a,ie.ui(),In(Rt),qn();return}u.target.tagName==="BUTTON"&&Rt.coins>=o.price?(Rt.coins-=o.price,Rt.tanks[a]=!0,Rt.sel.tank=a,ie.coin(),In(Rt),qn()):Yc(a)}),e.appendChild(c)}t.querySelectorAll(".mode").forEach(a=>a.addEventListener("click",()=>{Is(),Rt.sel.mode=a.dataset.m,ie.ui(),In(Rt),qn()}));const n=Rt.sel.mode==="quick",i=t.querySelector("#stages");for(const a of Object.keys(cs)){const o=cs[a],l=Oa(a),c=Rt.best[(n?"quick:":"")+a],u=gn(`<div class="card ${Rt.sel.stage===a?"sel":""} ${l?"":"locked"}"><img src="${o.img}" alt="${o.name}"><div><div class="nm">${l?"":"🔒 "}${o.name}${Rt.clears[a]?" ✅":""}</div>
      <div class="ds">${o.desc}</div>${l?c?`<div class="lk">最佳 ${ll(c.time)} · 擊殺 ${c.kills}</div>`:"":`<div class="lk">${o.unlockText}</div>`}</div></div>`);u.addEventListener("click",()=>{if(Is(),!l){cl(o.unlockText);return}Rt.sel.stage=a,ie.ui(),In(Rt),qn()}),i.appendChild(u)}const r=t.querySelector("#perms");for(const a of Object.keys(Oc)){const o=Oc[a],l=Rt.perm[a],c=cg(l),u=l>=o.max,h=gn(`<div class="perm"><span>${o.icon} ${o.name}</span><span class="pips">${"●".repeat(l)}${"○".repeat(o.max-l)}</span><span class="grow ds" style="font-size:12px;opacity:.7">每級${o.per}</span>
      <button class="btn" ${u||Rt.coins<c?"disabled":""}>${u?"已滿級":`🪙 ${c}`}</button></div>`);h.querySelector("button").addEventListener("click",()=>{u||Rt.coins<c||(Is(),Rt.coins-=c,Rt.perm[a]=l+1,ie.coin(),In(Rt),qn())}),r.appendChild(h)}t.querySelector("[data-a=start]").addEventListener("click",qh),t.querySelector("[data-a=set]").addEventListener("click",()=>Gh(!1)),t.querySelector("[data-a=dex]").addEventListener("click",wg),Jn.appendChild(t)}function wg(){ie.ui();const t=gn(`<div class="modal"><div class="box"><h2 style="font-size:22px">幽靈圖鑑</h2><img src="assets/elemental-ghost-minions.jpg" alt="五屬性小幽靈">
    <table><tr><th>屬性</th><th>行為</th><th>應對</th></tr>${[["水","中速接近，偶爾發射緩速水泡","注意彈道，避免連續減速"],["火","停下蓄力後朝你的位置落下火球","趁蓄力移動，離開紅圈"],["電","短暫預警後直線突進","橫向閃避"],["風","速度快，沿斜線接近","避免停留角落"],["金屬","移動慢，生命與防禦高","持續輸出或用範圍攻擊"],["分裂水母（水）","被擊敗後分裂成 3 隻又小又快的水母","保持距離再擊殺，別在身邊打爆"],["自爆火球（火）","衝到身邊後停下發紅，1 秒後爆炸","看到紅圈立刻離開，或在蓄力時搶先擊殺"]].map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td></tr>`).join("")}</table>
    <img src="assets/ghost-variants-jelly-bomb.jpg" alt="分裂水母與自爆火球">
    <img src="assets/elemental-ghost-bosses.jpg" alt="五屬性頭目"><img src="assets/ghost-kings-fire-wind.jpg" alt="火之與風之幽靈王"><div class="note">五位幽靈王：草原會遇到水之或風之幽靈王，城市會遇到雷電或火之幽靈王，礦區是金屬幽靈王。</div>
    <div class="btnrow"><button class="btn primary">關閉</button></div></div></div>`);t.querySelector("button").addEventListener("click",()=>t.remove()),Jn.appendChild(t)}function Gh(s){var n,i,r,a;ie.ui();const t=Rt.settings,e=gn(`<div class="modal"><div class="box"><h2 style="font-size:22px">${s?"暫停":"設定"}</h2>
    <div class="r"><span>音效音量</span><input type="range" min="0" max="1" step="0.05" value="${t.sfx}" data-k="sfx"></div>
    <div class="r"><span>音樂音量</span><input type="range" min="0" max="1" step="0.05" value="${t.music}" data-k="music"></div>
    <div class="r"><span>畫面震動</span><input type="checkbox" ${t.shake?"checked":""} data-k="shake"></div>
    <div class="r"><span>低畫質（降低解析度與粒子）</span><input type="checkbox" ${t.lowQ?"checked":""} data-k="lowQ"></div>
    <div class="btnrow">${s?'<button class="btn primary" data-a="resume">繼續戰鬥</button><button class="btn danger" data-a="quit">放棄並返回車庫</button>':'<button class="btn primary" data-a="close">關閉</button><button class="btn danger" data-a="reset">重置存檔</button>'}</div></div></div>`);e.querySelectorAll("input").forEach(o=>o.addEventListener("input",()=>{const l=o.dataset.k;t[l]=o.type==="checkbox"?o.checked:parseFloat(o.value),Vr(t.sfx,t.music),pt&&(pt.cfg.shake=t.shake,pt.cfg.lowQ=t.lowQ),Jr(),In(Rt)})),(n=e.querySelector("[data-a=close]"))==null||n.addEventListener("click",()=>e.remove()),(i=e.querySelector("[data-a=resume]"))==null||i.addEventListener("click",()=>{e.remove(),we="battle"}),(r=e.querySelector("[data-a=quit]"))==null||r.addEventListener("click",()=>{pt&&!pt.ended&&$h(pt.result())}),(a=e.querySelector("[data-a=reset]"))==null||a.addEventListener("click",()=>{confirm("確定要重置所有存檔資料嗎？金幣、解鎖與強化都會清除，無法復原。")&&(Rt=bg(),Vr(Rt.settings.sfx,Rt.settings.music),qn())}),e.id="settings",Jn.appendChild(e)}let It=null;function Eg(){var n;Jn.innerHTML="";const s=Cn[pt.cfg.tank],t=gn(`<div class="hud">
    <div class="top"><span class="timer">00:00</span><span class="lv">Lv.1</span><div class="xpwrap"><div class="xpbar"></div></div>
      <span class="stat" data-k="kills">💀 0</span><span class="stat" data-k="coins">🪙 0</span><button class="pausebtn" title="暫停 (ESC)">⏸</button></div>
    <div class="bossbar hidden"><div class="bn"></div><div class="bw"><i></i></div></div>
    <div class="hpbar"><i></i></div><div class="shield hidden"></div>
    <div class="banner"></div>
    <div class="energy hidden"><i></i><span>能量</span></div>
    <div class="tip">WASD 移動，戰車會自動攻擊。收集晶石升級！</div>
    <div class="bottom"><div class="slots" style="display:flex;gap:6px;align-items:flex-end"></div><span class="sep"></span>
      ${pt.cfg.tank==="red"?'<button class="mode"><span class="mt">近程散射</span><span class="k">E 切換</span></button>':""}
      ${Object.keys(Je).map(i=>`<button class="act shl hidden" data-shell="${i}">${Je[i].icon}<span class="k">${Je[i].key}</span><span class="ch">${Je[i].cost}</span><span class="cdt hidden"></span></button>`).join("")}
      <button class="act hidden" data-act="boost">${Ee.boost.icon}<span class="k">Shift</span><span class="ch"></span><span class="cdt hidden"></span></button>
      <button class="act ult hidden" data-act="ult">${Ee.ult.icon}<span class="k">Q</span><span class="ch"></span><span class="cdt hidden"></span></button>
      <button class="skill" title="${s.skillName}：${s.skillDesc}">${s.skillIcon}<span class="k">Space</span><span class="cdt hidden"></span></button></div>
    <div class="stick hidden"><i></i></div><div class="dns">${'<b class="dn"></b>'.repeat(30)}</div></div>`);Jn.appendChild(t);const e=i=>t.querySelector(i);It={root:t,timer:e(".timer"),lv:e(".lv"),xp:e(".xpbar"),kills:e("[data-k=kills]"),coins:e("[data-k=coins]"),boss:e(".bossbar"),bossName:e(".bn"),bossHp:e(".bw i"),hp:e(".hpbar"),hpI:e(".hpbar i"),shield:e(".shield"),banner:e(".banner"),tip:e(".tip"),slots:e(".slots"),skill:e(".skill"),cdt:e(".cdt"),mode:e(".mode"),mt:e(".mt"),stick:e(".stick"),knob:e(".stick i"),dns:[...t.querySelectorAll(".dn")],sig:""},e(".pausebtn").addEventListener("click",ul),It.skill.addEventListener("pointerdown",i=>{i.stopPropagation(),pt&&(pt.input.skill=!0)}),It.shl={},It.energy=e(".energy"),It.energyI=e(".energy i"),t.querySelectorAll(".shl").forEach(i=>{const r=i.dataset.shell;It.shl[r]={el:i,cdt:i.querySelector(".cdt"),k:i.querySelector(".k")},i.addEventListener("pointerdown",a=>{a.stopPropagation(),Yh(r)})}),It.acts={},t.querySelectorAll(".act").forEach(i=>{const r=i.dataset.act;r&&(It.acts[r]={el:i,ch:i.querySelector(".ch"),cdt:i.querySelector(".cdt")},i.addEventListener("pointerdown",a=>{a.stopPropagation(),pt&&(pt.input[r]=!0)}))}),(n=It.mode)==null||n.addEventListener("pointerdown",i=>{i.stopPropagation(),pt&&(pt.input.mode=!0)}),setTimeout(()=>{It&&(It.tip.style.opacity="0")},7e3)}let jc=0;function Zc(s){It&&(It.banner.textContent=s,It.banner.classList.add("show"),clearTimeout(jc),jc=setTimeout(()=>It==null?void 0:It.banner.classList.remove("show"),2200))}function Tg(){var r;const s=pt,t=s.p;It.timer.textContent=s.bossSpawned?"頭目戰":ll(s.runSec-s.time),It.lv.textContent=`Lv.${s.level}`,It.xp.style.width=`${Math.min(100,s.xp/s.xpNeed*100)}%`,It.kills.textContent=`💀 ${s.kills}`,It.coins.textContent=`🪙 ${s.coins}`;const e=s.project(t.x,0,t.z,window.innerWidth,window.innerHeight);It.hp.style.left=`${e.x}px`,It.hp.style.top=`${e.y+40+14*Cn[s.cfg.tank].scale*Cn[s.cfg.tank].scale}px`,It.hpI.style.width=`${t.hp/t.maxHp*100}%`,It.hp.classList.toggle("low",t.hp/t.maxHp<.3),It.shield.classList.toggle("hidden",t.shield<=0),It.shield.style.left=`${e.x}px`,It.shield.style.top=`${e.y+39}px`,It.shield.style.width=`${Math.min(84,t.shield/150*84)}px`,s.boss?(It.boss.classList.remove("hidden"),It.bossName.textContent=`${s.bossDef.name}　第 ${s.boss.phase} 階段`,It.bossHp.style.width=`${Math.max(0,s.boss.hp/s.boss.maxHp*100)}%`):It.boss.classList.add("hidden");const n=t.skillCd>0;It.skill.classList.toggle("cd",n),It.cdt.classList.toggle("hidden",!n),n&&(It.cdt.textContent=Math.ceil(t.skillCd)),It.mode&&(It.mt.textContent=t.mode==="near"?"近程散射":"遠程主砲",It.mode.classList.toggle("far",t.mode==="far"),It.mode.style.opacity=t.modeCd>0?"0.55":"1");for(const a of["boost","ult"]){const o=s.actives.find(h=>h.id===a),l=It.acts[a];if(l.el.classList.toggle("hidden",!o),!o)continue;const c=Ee[a].charges[o.lvl-1],u=o.charges<=0;l.el.classList.toggle("cd",u),l.el.title=`${Ee[a].name} Lv.${o.lvl}`,l.ch.textContent=c>1?`×${o.charges}`:"",l.cdt.classList.toggle("hidden",!u),u&&(l.cdt.textContent=Math.ceil(o.cd))}It.energy.classList.toggle("hidden",!s.shells.length),It.energyI.style.width=`${s.energy/La*100}%`;for(const a of Object.keys(Je)){const o=s.shells.find(f=>f.id===a),l=It.shl[a],c=Je[a];if(l.el.classList.toggle("hidden",!o),!o)continue;const u=s.shells.indexOf(o)+1;l.k.textContent=String(u),l.el.style.order=String(u),l.el.classList.toggle("aim",((r=s.aim)==null?void 0:r.id)===a);const h=o.cd>0;l.el.classList.toggle("cd",h||s.energy<c.cost),l.el.title=`${c.name} Lv.${o.lvl}（能量 ${c.cost}）`,l.cdt.classList.toggle("hidden",!h),h&&(l.cdt.textContent=Math.ceil(o.cd))}for(let a=0;a<It.dns.length;a++){const o=It.dns[a],l=s.nums[a];if(!l){o.style.display!=="none"&&(o.style.display="none");continue}const c=s.project(l.x,1.6,l.z,window.innerWidth,window.innerHeight),u=l.t/.6;o.style.display="",o.textContent=String(l.v),o.className=l.crit?"dn crit":"dn",o.style.transform=`translate(${c.x.toFixed(0)}px,${(c.y-u*34).toFixed(0)}px) translate(-50%,-50%) scale(${(l.crit?1.35:1)*(u<.15?.6+u*2.7:1)})`,o.style.opacity=String(u>.6?(1-u)/.4:1)}const i=s.weapons.map(a=>a.id+a.lvl+a.evo).join()+"|"+s.passives.map(a=>a.id+a.lvl).join()+"|"+s.ammo.map(a=>a.id+a.lvl).join();if(i!==It.sig){It.sig=i;const a=Cn[s.cfg.tank];It.slots.innerHTML=s.weapons.map((o,l)=>{const c=o.id==="main"?a.weaponIcon:mn[o.id].icon,u=o.id==="main"?o.evo?Oh[s.cfg.tank].evoName:a.weaponName:o.evo?mn[o.id].evoName:mn[o.id].name;return`<div class="slot ${o.evo?"evo":""}" title="${u}">${c}<span class="l">${o.evo?"★":"Lv"+o.lvl}</span>${l===0?'<span class="rl"></span>':""}</div>`}).join("")+'<span class="sep"></span>'+s.passives.map(o=>`<div class="slot pas" title="${Wn[o.id].name}">${Wn[o.id].icon}<span class="l">${o.lvl}</span></div>`).join("")+(s.ammo.length?'<span class="sep"></span>':"")+s.ammo.map(o=>`<div class="slot pas ammo" title="${nn[o.id].name}">${nn[o.id].icon}<span class="l">${o.lvl}</span></div>`).join(""),It.rl=It.slots.querySelector(".rl")}It.rl&&(It.rl.style.width=`${s.p.reload*100}%`)}function hl(s){var i;we="levelup",(i=document.getElementById("levelup"))==null||i.remove();const t=gn(`<div class="modal" id="levelup"><h2>${pt.time<.5&&pt.level===1?"選擇起始技能":`升級！Lv.${pt.level-pt.pending+1}`}</h2><div class="sub">${pt.time<.5&&pt.level===1?"開場先挑一種技能再出發":"選擇一項強化"}</div><div class="opts"></div></div>`),e=t.querySelector(".opts");s.forEach((r,a)=>{const o=gn(`<button class="opt ${r.kind==="evo"?"evo":r.kind==="ammo"||r.kind==="shell"?"ammo":r.kind==="active"?"active":""}"><span class="ic">${r.icon}</span><span class="nm">${r.name}</span><span class="tg">${r.tag}</span><span class="ds">${r.desc}</span><span class="ky">按 ${a+1} 選擇</span></button>`);o.addEventListener("click",()=>Xh(r)),e.appendChild(o)});const n=gn(`<button class="reroll" ${pt.rerolls>0?"":"disabled"}>🔄 更新技能（剩 ${pt.rerolls} 次）<span class="ky">按 R</span></button>`);n.addEventListener("click",Wh),t.appendChild(n),t.opts=s,Jn.appendChild(t)}function Wh(){if(we!=="levelup"||!pt)return;const s=pt.reroll();s&&(ie.ui(),hl(s))}function Xh(s){var e;if(we!=="levelup"||!pt)return;ie.ui();const t=pt.choose(s);(e=document.getElementById("levelup"))==null||e.remove(),t?hl(t):(we="battle",qs=performance.now())}function ul(){we!=="battle"||!pt||pt.endTimer>=0||(we="paused",Gh(!0))}function qh(){Is(),ie.ui(),!(!Rt.tanks[Rt.sel.tank]||!Oa(Rt.sel.stage))&&(In(Rt),Fa=!1,pt=new xg({tank:Rt.sel.tank,stage:Rt.sel.stage,perm:{...Rt.perm},shake:Rt.settings.shake,lowQ:Rt.settings.lowQ,quick:Rt.sel.mode==="quick"},{onLevelUp:hl,onEnd:$h,onBanner:Zc,onBoss:()=>{Zc(`⚠ ${pt.bossDef.name} 現身！`),qc(!0)}}),al&&(window.battle=pt),Eg(),Jr(),we="battle",qs=performance.now(),qc(!1))}function $h(s){var u,h;if(Fa||!pt)return;Fa=!0,we="result",ol();const t=pt.cfg.stage,e=!!pt.cfg.quick,n=!e&&s.victory&&!Rt.clears[t],i=n?100:0,r=s.coins+i;Rt.coins+=r,s.victory&&!e&&(Rt.clears[t]=(Rt.clears[t]||0)+1);const a=(e?"quick:":"")+t,o=Rt.best[a];(!o||s.time>o.time||s.time===o.time&&s.kills>o.kills)&&(Rt.best[a]={time:Math.floor(s.time),kills:s.kills}),Vh(),In(Rt),(u=document.getElementById("settings"))==null||u.remove(),(h=document.getElementById("levelup"))==null||h.remove();const l=gn(`<div class="modal ${s.victory?"win":"lose"}"><h2>${s.victory?"🏆 通關成功！":"戰車被擊毀…"}</h2><div class="box">
    <div class="r"><span>模式</span><b>${e?"⚡ 一般模式":"🏁 關卡模式"}</b></div><div class="r"><span>場地</span><b>${cs[t].name}</b></div><div class="r"><span>生存時間</span><b>${ll(s.time)}</b></div>
    <div class="r"><span>擊殺數</span><b>${s.kills}</b></div><div class="r"><span>等級</span><b>Lv.${s.level}</b></div><div class="r"><span>擊敗精英</span><b>${s.eliteKills}</b></div>
    ${n?'<div class="r"><span>首次通關獎勵</span><b>🪙 +100</b></div>':""}<div class="r"><span>獲得金幣</span><b>🪙 +${r}</b></div>
    <div class="btnrow"><button class="btn primary" data-a="back">返回車庫</button><button class="btn" data-a="again">再戰一次</button></div></div></div>`),c=()=>{pt==null||pt.dispose(),pt=null,It=null};l.querySelector("[data-a=back]").addEventListener("click",()=>{c(),qn()}),l.querySelector("[data-a=again]").addEventListener("click",()=>{c(),qh()}),Jn.appendChild(l)}const wn=new Set;window.addEventListener("keydown",s=>{var e,n;const t=s.key.toLowerCase();if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(t)&&s.preventDefault(),!s.repeat){if(wn.add(t),we==="levelup"&&s.code==="KeyR"){Wh();return}if(we==="levelup"&&["1","2","3"].includes(t)){const i=document.getElementById("levelup"),r=(e=i==null?void 0:i.opts)==null?void 0:e[+t-1];r&&Xh(r);return}if(t==="escape"&&we==="battle"&&(pt!=null&&pt.aim)){pt.aim=null;return}if(t==="escape"){we==="battle"?ul():we==="paused"&&((n=document.getElementById("settings"))==null||n.remove(),we="battle",qs=performance.now());return}if(!(we!=="battle"||!pt)){if(t===" "&&(pt.input.skill=!0),t==="e"&&(pt.input.mode=!0),t==="shift"&&(pt.input.boost=!0),t==="q"&&(pt.input.ult=!0),/^[1-9]$/.test(t)){const i=pt.shells[+t-1];i&&Yh(i.id)}new URLSearchParams(location.search).has("debug")&&(t==="]"&&(pt.timeScale=pt.timeScale===1?8:1),t==="g"&&(pt.god=!pt.god),t==="b"&&(pt.time=pt.runSec))}}});window.addEventListener("keyup",s=>wn.delete(s.key.toLowerCase()));window.addEventListener("blur",()=>{wn.clear(),we==="battle"&&ul()});const hs={x:innerWidth/2,y:innerHeight/2},Jc=new Z1,Ag=new oi(new z(0,1,0),0),zo=new z,Kc=new vt;function fl(s,t){if(!pt)return null;const e=js.getBoundingClientRect();return Kc.set((s-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1),Jc.setFromCamera(Kc,pt.camera),Jc.ray.intersectPlane(Ag,zo)?[zo.x,zo.z]:null}function Yh(s){var e;if(!pt||we!=="battle")return;if(((e=pt.aim)==null?void 0:e.id)===s){pt.aim=null;return}if(!pt.shellReady(s))return;const t=fl(hs.x,hs.y)||[pt.p.x,pt.p.z];pt.aim={id:s,x:t[0],z:t[1]},ie.ui()}window.addEventListener("pointermove",s=>{s.pointerType==="mouse"&&(hs.x=s.clientX,hs.y=s.clientY)});js.addEventListener("contextmenu",s=>s.preventDefault());const Be={id:-1,ox:0,oy:0,x:0,z:0};js.addEventListener("pointerdown",s=>{if(we==="battle"&&(pt!=null&&pt.aim)){if(s.button===2){pt.aim=null;return}const t=fl(s.clientX,s.clientY);t&&(pt.input.sx=t[0],pt.input.sz=t[1],pt.input.shell=pt.aim.id),pt.aim=null;return}s.pointerType==="mouse"||we!=="battle"||Be.id!==-1||(Be.id=s.pointerId,Be.ox=s.clientX,Be.oy=s.clientY,Be.x=Be.z=0,It&&(It.stick.classList.remove("hidden"),It.stick.style.left=`${s.clientX}px`,It.stick.style.top=`${s.clientY}px`,It.knob.style.transform=""))});window.addEventListener("pointermove",s=>{if(s.pointerId!==Be.id)return;let t=s.clientX-Be.ox,e=s.clientY-Be.oy;const n=Math.hypot(t,e),i=55;n>i&&(t*=i/n,e*=i/n),Be.x=t/i,Be.z=e/i,It&&(It.knob.style.transform=`translate(${t}px, ${e}px)`)});const jh=s=>{s.pointerId===Be.id&&(Be.id=-1,Be.x=Be.z=0,It==null||It.stick.classList.add("hidden"))};window.addEventListener("pointerup",jh);window.addEventListener("pointercancel",jh);function Cg(){if(!pt)return;if(pt.aim){const e=fl(hs.x,hs.y);e&&(pt.aim.x=e[0],pt.aim.z=e[1])}js.style.cursor=pt.aim?"crosshair":"";let s=0,t=0;(wn.has("a")||wn.has("arrowleft"))&&(s-=1),(wn.has("d")||wn.has("arrowright"))&&(s+=1),(wn.has("w")||wn.has("arrowup"))&&(t-=1),(wn.has("s")||wn.has("arrowdown"))&&(t+=1),Be.id!==-1&&(s=Be.x,t=Be.z),pt.input.x=s,pt.input.z=t}let qs=performance.now();function Zh(s){requestAnimationFrame(Zh),Jh(s)}function Jh(s){const t=Math.min(.1,(s-qs)/1e3);if(qs=s,pt)we==="battle"&&(Cg(),pt.update(t)),pt.render(we==="battle"?t:0,s/1e3),It&&we!=="result"&&Tg(),Ie.render(pt.scene,pt.camera);else{if(Xn){Xn.group.rotation.y=s/1e3*.5,Xn.turret.rotation.y=Math.sin(s/1400)*.5;for(const e of Xn.spin)e.rotation.z+=t*6}Ie.render(Ri,Xs)}}Jr();qn();{const s=JSON.stringify(Rt.tanks);Vh(),JSON.stringify(Rt.tanks)!==s&&(In(Rt),qn())}Bh.error&&cl("存檔讀取失敗，已保留備份並建立新存檔");requestAnimationFrame(Zh);al&&(window.tick=()=>Jh(performance.now()),window.thumb=Hh,window.turretShot=(s="turret")=>{const t=new $r;if(t.background=new Xt(14673650),Zr(t),s==="turret"){const a=kh();a.group.rotation.y=.75,t.add(a.group)}else s==="minibosses"?(window.mbs||["mage","pirate","miner","ninja","pilot","firemage","thunder","storm"]).forEach((a,o)=>{const l=new zt(zh(a),Fs());l.position.set(o%4*1.3-1.95,o<4?1.25:-.05,0),l.rotation.set(.1,-.2,0),l.scale.setScalar(.56),t.add(l)}):s==="ghosts"?["water","fire","elec","wind","metal","jelly","bomb"].forEach((a,o)=>{const l=new zt(Br(a,window.skin||"slime"),Fs());l.position.set(o%4*1.25-1.9,o<4?1.35:.1,0),l.rotation.set(.1,-.25,0),l.scale.setScalar(.72),t.add(l)}):s==="kings"?["primal","mecha","crystal","sun","sky"].forEach((a,o)=>{const l=Da("water","ghost",a);l.position.set(o*1.15-2.3,.8,0),l.rotation.x=.35,l.scale.setScalar(.62),t.add(l)}):["fire","wind"].forEach((a,o)=>{const l=Da(a,o?"slime":"ghost");l.position.set(o?1.15:-1.15,.9,0),l.rotation.x=.35,l.scale.setScalar(1.15),t.add(l)});const e=new Qe(30,780/400,.1,50);e.position.set(0,2.6,4.6),e.lookAt(0,.7,0);const n=Ie.getSize(new vt),i=Ie.getPixelRatio();Ie.setPixelRatio(1),Ie.setSize(780,400,!1),Ie.render(t,e);const r=Ie.domElement.toDataURL("image/jpeg",.85);return Ie.setPixelRatio(i),Ie.setSize(n.x,n.y,!1),r});
