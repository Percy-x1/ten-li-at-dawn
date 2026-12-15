var $l=Object.defineProperty;var Kl=(i,e,t)=>e in i?$l(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Fi=(i,e,t)=>Kl(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function Zl({movement:i,sound:e,qualityChange:t,ctx:n}){const r=w=>document.querySelector(w),s=document.body,{renderer:a}=n,o=r("#panel"),l=a.domElement;let c,h=null,f="walk",d=performance.now(),m=0;const x=(w,_)=>w.setAttribute("aria-pressed",_);function g(){clearTimeout(c),s.classList.remove("idle"),!(!o.hidden||matchMedia("(pointer:coarse)").matches&&i.mode!=="film")&&(c=setTimeout(()=>s.classList.add("idle"),i.mode==="film"?2250:9200))}function p(w){o.hidden=!w,r("#settings").setAttribute("aria-expanded",w),g(),w&&(s.classList.remove("hidden"),document.pointerLockElement&&document.exitPointerLock(),i.clear())}function u(){const w=i.mode==="fly",_=i.mode==="film";s.dataset.mode=i.mode,r("#fly span").textContent=w?"飞行":"步行",x(r("#fly"),w),r("#movie span").textContent=_?"退出巡游":"电影巡游",x(r("#movie"),_),r("#switchtip").textContent=w?"升降":"飞行",r("#shortcut").textContent=w?"Q / E":"V",p(!1)}function S(w){h=w,e.enable(w),x(r("#audio"),e.enabled)}function M(){i.mode==="film"?i.setMode(f):(f=i.mode,i.setMode("film")),u()}function E(){i.setMode(i.mode==="fly"?"walk":"fly"),u()}function y(w){i.jump(w),u()}async function b(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.classList.toggle("hidden")}}r("#settings").onclick=()=>p(o.hidden),r("#close").onclick=()=>p(!1),r("#movie").onclick=M,r("#fly").onclick=E,r("#audio").onclick=()=>S(!e.enabled),r("#full").onclick=b,document.addEventListener("fullscreenchange",()=>x(r("#full"),!!document.fullscreenElement)),document.addEventListener("pointerlockchange",()=>{s.classList.toggle("locked",!!document.pointerLockElement),g()});const A=[...document.querySelectorAll(".quality button")];return A.forEach((w,_)=>w.onclick=()=>{A.forEach(v=>x(v,v===w)),t(_)}),r("#brightness").oninput=w=>{const _=Number(w.target.value);r("#ev").value=(_>0?"+":"")+_+" EV",n.brightness=2**_},r("#sway").onchange=w=>i.toggleBobbing(w.target.checked),document.querySelectorAll(".locations button").forEach((w,_)=>w.onclick=()=>y(_)),addEventListener("pointermove",g),addEventListener("pointerdown",w=>{g(),w.target===l&&p(!1),h===null&&(w.target===l||w.target.closest("#movie,#fly,#stick,.locations"))&&S(!0)}),addEventListener("keydown",w=>{if(!(w.repeat||w.altKey||w.ctrlKey||w.metaKey)&&!(w.target.tagName==="INPUT"&&w.code!=="Escape"))switch(g(),h===null&&["KeyC","KeyV","KeyW","KeyA","KeyS","KeyD"].includes(w.code)&&S(!0),w.code){case"KeyC":M();break;case"KeyV":E();break;case"KeyF":b();break;case"KeyM":S(!e.enabled);break;case"KeyR":y(0);break;case"KeyH":p(!1),s.classList.toggle("hidden");break;case"KeyG":p(o.hidden);break;case"Escape":s.classList.remove("hidden"),o.hidden?i.mode==="film"&&M():p(!1);break}}),document.addEventListener("visibilitychange",()=>{h&&e.enable(!document.hidden)}),g(),function(_){m++,_-d>750&&(o.hidden||(r("#stats").textContent=Math.round(1e3*m/(_-d))+" FPS"),m=0,d=_)}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ro="181",Jl=0,ec=1,Ql=2,al=1,ol=2,kn=3,ui=0,Xt=1,It=2,Xn=0,sr=1,tc=2,nc=3,Fa=4,ef=5,Ti=100,tf=101,nf=102,rf=103,sf=104,af=200,of=201,cf=202,lf=203,Oa=204,Ba=205,ff=206,uf=207,df=208,hf=209,pf=210,mf=211,xf=212,gf=213,_f=214,za=0,Ns=1,Va=2,or=3,ka=4,Ga=5,Ha=6,Wa=7,cl=0,vf=1,Mf=2,fi=0,bf=1,Sf=2,yf=3,ll=4,Ef=5,Tf=6,wf=7,fl=300,cr=301,lr=302,Fs=303,Xa=304,Hs=306,Ci=1e3,vn=1001,qa=1002,an=1003,Af=1004,Qr=1005,bt=1006,Zs=1007,Mn=1008,Pn=1009,ul=1010,dl=1011,Br=1012,Co=1013,di=1014,Zt=1015,un=1016,Po=1017,Do=1018,zr=1020,hl=35902,pl=35899,ml=1021,xl=1022,dn=1023,Vr=1026,kr=1027,Ws=1028,Lo=1029,Uo=1030,Io=1031,No=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,Ya=35840,ja=35841,$a=35842,Ka=35843,Za=36196,Ja=37492,Qa=37496,eo=37808,to=37809,no=37810,io=37811,ro=37812,so=37813,ao=37814,oo=37815,co=37816,lo=37817,fo=37818,uo=37819,ho=37820,po=37821,mo=36492,xo=36494,go=36495,_o=36283,vo=36284,Mo=36285,bo=36286,Rf=3200,Cf=3201,gl=0,Pf=1,ai="",Lt="srgb",Pi="srgb-linear",Os="linear",ct="srgb",Oi=7680,ic=519,Df=512,Lf=513,Uf=514,_l=515,If=516,Nf=517,Ff=518,Of=519,rc=35044,Fo=35048,sc="300 es",Rn=2e3,Bs=2001;function vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){const i=Gr("canvas");return i.style.display="block",i}const ac={};function oc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ge(...i){const e="THREE."+i.shift();console.warn(e,...i)}function yt(...i){const e="THREE."+i.shift();console.error(e,...i)}function Hr(...i){const e=i.join(" ");e in ac||(ac[e]=!0,Ge(...i))}function zf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,So=180/Math.PI;function Xr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Vf(i,e){return(i%e+e)%e}function Qs(i,e,t){return(1-t)*i+t*e}function gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kf={clamp:Ye};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],d=s[a+0],m=s[a+1],x=s[a+2],g=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==d||c!==m||h!==x){let p=l*d+c*m+h*x+f*g;p<0&&(d=-d,m=-m,x=-x,g=-g,p=-p);let u=1-o;if(p<.9995){const S=Math.acos(p),M=Math.sin(S);u=Math.sin(u*S)/M,o=Math.sin(o*S)/M,l=l*u+d*o,c=c*u+m*o,h=h*u+x*o,f=f*u+g*o}else{l=l*u+d*o,c=c*u+m*o,h=h*u+x*o,f=f*u+g*o;const S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],d=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+h*f+l*m-c*d,e[t+1]=l*x+h*d+c*f-o*m,e[t+2]=c*x+h*m+o*d-l*f,e[t+3]=h*x-o*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),d=l(n/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=d*h*f+c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f-d*m*x;break;case"YXZ":this._x=d*h*f+c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f+d*m*x;break;case"ZXY":this._x=d*h*f-c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f-d*m*x;break;case"ZYX":this._x=d*h*f-c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f+d*m*x;break;case"YZX":this._x=d*h*f+c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f-d*m*x;break;case"XZY":this._x=d*h*f-c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f+d*m*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,t=0,n=0){ee.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new ee,cc=new hi;class We{constructor(e,t,n,r,s,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],x=n[8],g=r[0],p=r[3],u=r[6],S=r[1],M=r[4],E=r[7],y=r[2],b=r[5],A=r[8];return s[0]=a*g+o*S+l*y,s[3]=a*p+o*M+l*b,s[6]=a*u+o*E+l*A,s[1]=c*g+h*S+f*y,s[4]=c*p+h*M+f*b,s[7]=c*u+h*E+f*A,s[2]=d*g+m*S+x*y,s[5]=d*p+m*M+x*b,s[8]=d*u+m*E+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*s,m=c*s-a*l,x=t*f+n*d+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=f*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=m*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new We,lc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){const i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ai?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:Os,toXYZ:lc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:lc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const nt=Gf();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Hf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Gr("canvas")),Bi.width=e.width,Bi.height=e.height;const r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wf=0;class Oo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(na(r[a].image)):s.push(na(r[a]))}else s=na(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Xf=0;const ia=new ee;class Nt extends dr{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=vn,r=vn,s=bt,a=Mn,o=dn,l=Pn,c=Nt.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Xr(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=fl;Nt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],x=l[9],g=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,E=(m+1)/2,y=(u+1)/2,b=(h+d)/4,A=(f+g)/4,w=(x+p)/4;return M>E&&M>y?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=A/n):E>y?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=b/r,s=w/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=w/s),this.set(n,r,s,t),this}let S=Math.sqrt((p-x)*(p-x)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(f-g)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Nt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends qf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ml extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bo extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),ts.subVectors(this.max,_r),zi.subVectors(e.a,_r),Vi.subVectors(e.b,_r),ki.subVectors(e.c,_r),Zn.subVectors(Vi,zi),Jn.subVectors(ki,Vi),gi.subVectors(zi,ki);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-gi.y,gi.x,0];return!ra(t,zi,Vi,ki,ts)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,zi,Vi,ki,ts))?!1:(ns.crossVectors(Zn,Jn),t=[ns.x,ns.y,ns.z],ra(t,zi,Vi,ki,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],mn=new ee,es=new Kn,zi=new ee,Vi=new ee,ki=new ee,Zn=new ee,Jn=new ee,gi=new ee,_r=new ee,ts=new ee,ns=new ee,_i=new ee;function ra(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){_i.fromArray(i,s);const o=r.x*Math.abs(_i.x)+r.y*Math.abs(_i.y)+r.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yf=new Kn,vr=new ee,sa=new ee;class pi{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(sa)),this.expandByPoint(vr.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const In=new ee,aa=new ee,is=new ee,Qn=new ee,oa=new ee,rs=new ee,ca=new ee;class jf{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){aa.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(aa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=Qn.dot(this.direction),l=-Qn.dot(is),c=Qn.lengthSq(),h=Math.abs(1-a*a);let f,d,m,x;if(h>0)if(f=a*l-o,d=a*o-l,x=s*h,f>=0)if(d>=-x)if(d<=x){const g=1/h;f*=g,d*=g,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(aa).addScaledVector(is,d),m}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){oa.subVectors(t,e),rs.subVectors(n,e),ca.crossVectors(oa,rs);let a=this.direction.dot(ca),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);const l=o*this.direction.dot(rs.crossVectors(Qn,rs));if(l<0)return null;const c=o*this.direction.dot(oa.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(ca);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,r,s,a,o,l,c,h,f,d,m,x,g,p){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,f,d,m,x,g,p)}set(e,t,n,r,s,a,o,l,c,h,f,d,m,x,g,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=x,u[11]=g,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*h,m=a*f,x=o*h,g=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,m=l*f,x=c*h,g=c*f;t[0]=d+g*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,m=l*f,x=c*h,g=c*f;t[0]=d-g*o,t[4]=-a*f,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,m=a*f,x=o*h,g=o*f;t[0]=l*h,t[4]=x*c-m,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*f,t[8]=x*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+x,t[10]=d-g*f}else if(e.order==="XZY"){const d=a*l,m=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+g,t[5]=a*h,t[9]=m*f-x,t[2]=x*f-m,t[6]=o*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Kf)}lookAt(e,t,n){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ei.crossVectors(n,en),ei.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ei.crossVectors(n,en)),ei.normalize(),ss.crossVectors(en,ei),r[0]=ei.x,r[4]=ss.x,r[8]=en.x,r[1]=ei.y,r[5]=ss.y,r[9]=en.y,r[2]=ei.z,r[6]=ss.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],x=n[2],g=n[6],p=n[10],u=n[14],S=n[3],M=n[7],E=n[11],y=n[15],b=r[0],A=r[4],w=r[8],_=r[12],v=r[1],C=r[5],V=r[9],D=r[13],P=r[2],k=r[6],I=r[10],G=r[14],z=r[3],K=r[7],ne=r[11],de=r[15];return s[0]=a*b+o*v+l*P+c*z,s[4]=a*A+o*C+l*k+c*K,s[8]=a*w+o*V+l*I+c*ne,s[12]=a*_+o*D+l*G+c*de,s[1]=h*b+f*v+d*P+m*z,s[5]=h*A+f*C+d*k+m*K,s[9]=h*w+f*V+d*I+m*ne,s[13]=h*_+f*D+d*G+m*de,s[2]=x*b+g*v+p*P+u*z,s[6]=x*A+g*C+p*k+u*K,s[10]=x*w+g*V+p*I+u*ne,s[14]=x*_+g*D+p*G+u*de,s[3]=S*b+M*v+E*P+y*z,s[7]=S*A+M*C+E*k+y*K,s[11]=S*w+M*V+E*I+y*ne,s[15]=S*_+M*D+E*G+y*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],x=e[3],g=e[7],p=e[11],u=e[15];return x*(+s*l*f-r*c*f-s*o*d+n*c*d+r*o*m-n*l*m)+g*(+t*l*m-t*c*d+s*a*d-r*a*m+r*c*h-s*l*h)+p*(+t*c*f-t*o*m-s*a*f+n*a*m+s*o*h-n*c*h)+u*(-r*o*h-t*l*f+t*o*d+r*a*f-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],x=e[12],g=e[13],p=e[14],u=e[15],S=f*p*c-g*d*c+g*l*m-o*p*m-f*l*u+o*d*u,M=x*d*c-h*p*c-x*l*m+a*p*m+h*l*u-a*d*u,E=h*g*c-x*f*c+x*o*m-a*g*m-h*o*u+a*f*u,y=x*f*l-h*g*l-x*o*d+a*g*d+h*o*p-a*f*p,b=t*S+n*M+r*E+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=S*A,e[1]=(g*d*s-f*p*s-g*r*m+n*p*m+f*r*u-n*d*u)*A,e[2]=(o*p*s-g*l*s+g*r*c-n*p*c-o*r*u+n*l*u)*A,e[3]=(f*l*s-o*d*s-f*r*c+n*d*c+o*r*m-n*l*m)*A,e[4]=M*A,e[5]=(h*p*s-x*d*s+x*r*m-t*p*m-h*r*u+t*d*u)*A,e[6]=(x*l*s-a*p*s-x*r*c+t*p*c+a*r*u-t*l*u)*A,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*m+t*l*m)*A,e[8]=E*A,e[9]=(x*f*s-h*g*s-x*n*m+t*g*m+h*n*u-t*f*u)*A,e[10]=(a*g*s-x*o*s+x*n*c-t*g*c-a*n*u+t*o*u)*A,e[11]=(h*o*s-a*f*s-h*n*c+t*f*c+a*n*m-t*o*m)*A,e[12]=y*A,e[13]=(h*g*r-x*f*r+x*n*d-t*g*d-h*n*p+t*f*p)*A,e[14]=(x*o*r-a*g*r-x*n*l+t*g*l+a*n*p-t*o*p)*A,e[15]=(a*f*r-h*o*r+h*n*l-t*f*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,d=s*c,m=s*h,x=s*f,g=a*h,p=a*f,u=o*f,S=l*c,M=l*h,E=l*f,y=n.x,b=n.y,A=n.z;return r[0]=(1-(g+u))*y,r[1]=(m+E)*y,r[2]=(x-M)*y,r[3]=0,r[4]=(m-E)*b,r[5]=(1-(d+u))*b,r[6]=(p+S)*b,r[7]=0,r[8]=(x+M)*A,r[9]=(p-S)*A,r[10]=(1-(d+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Gi.set(r[0],r[1],r[2]).length();const a=Gi.set(r[4],r[5],r[6]).length(),o=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xn.copy(this);const c=1/s,h=1/a,f=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Rn,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r);let x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===Rn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Bs)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Rn,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),m=-(n+r)/(n-r);let x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===Rn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===Bs)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new ee,xn=new Ze,$f=new ee(0,0,0),Kf=new ee(1,1,1),ei=new ee,ss=new ee,en=new ee,uc=new Ze,dc=new hi;class Dn{constructor(e=0,t=0,n=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zf=0;const hc=new ee,Hi=new hi,Nn=new Ze,as=new ee,Mr=new ee,Jf=new ee,Qf=new hi,pc=new ee(1,0,0),mc=new ee(0,1,0),xc=new ee(0,0,1),gc={type:"added"},eu={type:"removed"},Wi={type:"childadded",child:null},la={type:"childremoved",child:null};class Ft extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new ee,t=new Dn,n=new hi,r=new ee(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new We}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Mr,as,this.up):Nn.lookAt(as,Mr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Hi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ft.DEFAULT_UP=new ee(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new ee,Fn=new ee,fa=new ee,On=new ee,Xi=new ee,qi=new ee,_c=new ee,ua=new ee,da=new ee,ha=new ee,pa=new mt,ma=new mt,xa=new mt;class _n{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),Fn.subVectors(n,t),fa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Fn),l=gn.dot(fa),c=Fn.dot(Fn),h=Fn.dot(fa),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-o*h)*d,x=(a*h-o*l)*d;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return pa.setScalar(0),ma.setScalar(0),xa.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),xa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,s.x),a.addScaledVector(ma,s.y),a.addScaledVector(xa,s.z),a}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),Fn.subVectors(e,t),gn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Xi.subVectors(r,n),qi.subVectors(s,n),ua.subVectors(e,n);const l=Xi.dot(ua),c=qi.dot(ua);if(l<=0&&c<=0)return t.copy(n);da.subVectors(e,r);const h=Xi.dot(da),f=qi.dot(da);if(h>=0&&f<=h)return t.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Xi,a);ha.subVectors(e,s);const m=Xi.dot(ha),x=qi.dot(ha);if(x>=0&&m<=x)return t.copy(s);const g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(qi,o);const p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return _c.subVectors(s,r),o=(f-h)/(f-h+(m-x)),t.copy(r).addScaledVector(_c,o);const u=1/(p+g+d);return a=g*u,o=d*u,t.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},os={h:0,s:0,l:0};function ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Vf(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ga(a,s,e+1/3),this.g=ga(a,s,e),this.b=ga(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Sl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return nt.workingToColorSpace(zt.copy(this),e),Math.round(Ye(zt.r*255,0,255))*65536+Math.round(Ye(zt.g*255,0,255))*256+Math.round(Ye(zt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(zt.copy(this),t);const n=zt.r,r=zt.g,s=zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Lt){nt.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,r=zt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(os);const n=Qs(ti.h,os.h,t),r=Qs(ti.s,os.s,t),s=Qs(ti.l,os.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Je;Je.NAMES=Sl;let tu=0;class qr extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=sr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xs extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hn=nu();function nu(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function iu(i){Math.abs(i)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),Hn.floatView[0]=i;const e=Hn.uint32View[0],t=e>>23&511;return Hn.baseTable[t]+((e&8388607)>>Hn.shiftTable[t])}function ru(i){const e=i>>10;return Hn.uint32View[0]=Hn.mantissaTable[Hn.offsetTable[e]+(i&1023)]+Hn.exponentTable[e],Hn.floatView[0]}class cs{static toHalfFloat(e){return iu(e)}static fromHalfFloat(e){return ru(e)}}const Tt=new ee,ls=new je;let su=0;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Zt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}}class yl extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class El extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let au=0;const ln=new Ze,_a=new Ft,Yi=new ee,tn=new Kn,br=new Kn,Pt=new ee;class Ot extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?El:yl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(tn.min,br.min),tn.expandByPoint(Pt),Pt.addVectors(tn.max,br.max),tn.expandByPoint(Pt)):(tn.expandByPoint(br.min),tn.expandByPoint(br.max))}tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Pt.add(Yi)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new ee,l[w]=new ee;const c=new ee,h=new ee,f=new ee,d=new je,m=new je,x=new je,g=new ee,p=new ee;function u(w,_,v){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,_),x.fromBufferAttribute(s,v),h.sub(c),f.sub(c),m.sub(d),x.sub(d);const C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(C),o[w].add(g),o[_].add(g),o[v].add(g),l[w].add(p),l[_].add(p),l[v].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,_=S.length;w<_;++w){const v=S[w],C=v.start,V=v.count;for(let D=C,P=C+V;D<P;D+=3)u(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new ee,E=new ee,y=new ee,b=new ee;function A(w){y.fromBufferAttribute(r,w),b.copy(y);const _=o[w];M.copy(_),M.sub(y.multiplyScalar(y.dot(_))).normalize(),E.crossVectors(b,_);const C=E.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,C)}for(let w=0,_=S.length;w<_;++w){const v=S[w],C=v.start,V=v.count;for(let D=C,P=C+V;D<P;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const r=new ee,s=new ee,a=new ee,o=new ee,l=new ee,c=new ee,h=new ee,f=new ee;if(e)for(let d=0,m=e.count;d<m;d+=3){const x=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let m=0,x=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let u=0;u<h;u++)d[x++]=c[m++]}return new bn(d,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vc=new Ze,vi=new jf,fs=new pi,Mc=new ee,us=new ee,ds=new ee,hs=new ee,va=new ee,ps=new ee,bc=new ee,ms=new ee;class Et extends Ft{constructor(e=new Ot,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(va.fromBufferAttribute(f,e),a?ps.addScaledVector(va,h):ps.addScaledVector(va.sub(t),h))}t.add(ps)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(s),vi.copy(e.ray).recast(e.near),!(fs.containsPoint(vi.origin)===!1&&(vi.intersectSphere(fs,Mc)===null||vi.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(vc.copy(s).invert(),vi.copy(e.ray).applyMatrix4(vc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const p=d[x],u=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,y=M;E<y;E+=3){const b=o.getX(E),A=o.getX(E+1),w=o.getX(E+2);r=xs(this,u,e,n,c,h,f,b,A,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=x,u=g;p<u;p+=3){const S=o.getX(p),M=o.getX(p+1),E=o.getX(p+2);r=xs(this,a,e,n,c,h,f,S,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const p=d[x],u=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,y=M;E<y;E+=3){const b=E,A=E+1,w=E+2;r=xs(this,u,e,n,c,h,f,b,A,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=x,u=g;p<u;p+=3){const S=p,M=p+1,E=p+2;r=xs(this,a,e,n,c,h,f,S,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ou(i,e,t,n,r,s,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ui,o),l===null)return null;ms.copy(o),ms.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ms);return c<t.near||c>t.far?null:{distance:c,point:ms.clone(),object:i}}function xs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,us),i.getVertexPosition(l,ds),i.getVertexPosition(c,hs);const h=ou(i,e,t,n,us,ds,hs,bc);if(h){const f=new ee;_n.getBarycoord(bc,us,ds,hs,f),r&&(h.uv=_n.getInterpolatedAttribute(r,o,l,c,f,new je)),s&&(h.uv1=_n.getInterpolatedAttribute(s,o,l,c,f,new je)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,f,new ee),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new ee,materialIndex:0};_n.getNormal(us,ds,hs,d.normal),h.face=d,h.barycoord=f}return h}class Yr extends Ot{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function x(g,p,u,S,M,E,y,b,A,w,_){const v=E/A,C=y/w,V=E/2,D=y/2,P=b/2,k=A+1,I=w+1;let G=0,z=0;const K=new ee;for(let ne=0;ne<I;ne++){const de=ne*C-D;for(let me=0;me<k;me++){const $=me*v-V;K[g]=$*S,K[p]=de*M,K[u]=P,c.push(K.x,K.y,K.z),K[g]=0,K[p]=0,K[u]=b>0?1:-1,h.push(K.x,K.y,K.z),f.push(me/A),f.push(1-ne/w),G+=1}}for(let ne=0;ne<w;ne++)for(let de=0;de<A;de++){const me=d+de+k*ne,$=d+de+k*(ne+1),_e=d+(de+1)+k*(ne+1),be=d+(de+1)+k*ne;l.push(me,$,be),l.push($,_e,be),z+=6}o.addGroup(m,z,_),m+=z,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=fr(i[t]);for(const r in n)e[r]=n[r]}return e}function cu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const lu={clone:fr,merge:Ht};var fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=cu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class wl extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new ee,Sc=new je,yc=new je;class sn extends wl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,yc),t.subVectors(yc,Sc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,$i=1;class du extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(ji,$i,e,t);r.layers=this.layers,this.add(r);const s=new sn(ji,$i,e,t);s.layers=this.layers,this.add(s);const a=new sn(ji,$i,e,t);a.layers=this.layers,this.add(a);const o=new sn(ji,$i,e,t);o.layers=this.layers,this.add(o);const l=new sn(ji,$i,e,t);l.layers=this.layers,this.add(l);const c=new sn(ji,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Al extends Nt{constructor(e=[],t=cr,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hu extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yr(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Xn});s.uniforms.tEquirect.value=t;const a=new Et(r,s),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=bt),new du(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Rr extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pu={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),u=this._getHandJoint(c,g);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class zo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new zo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rl extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hr extends Nt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=an,h=an,f,d){super(null,a,o,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ki=new Ze,Ec=new Ze,gs=[],Tc=new Kn,mu=new Ze,Sr=new Et,yr=new pi;class Wr extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Tc.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Tc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),yr.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ki),Ec.multiplyMatrices(n,Ki),Sr.matrixWorld=Ec,Sr.raycast(e,gs);for(let a=0,o=gs.length;a<o;a++){const l=gs[a];l.instanceId=s,l.object=this,t.push(l)}gs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(r*this.count),r,this.count,Ws,Zt));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ba=new ee,xu=new ee,gu=new We;class si{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ba.subVectors(n,t).cross(xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ba),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gu.getNormalMatrix(e),r=this.coplanarPoint(ba).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new pi,_u=new je(.5,.5),_s=new ee;class Ii{constructor(e=new si,t=new si,n=new si,r=new si,s=new si,a=new si){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],m=s[7],x=s[8],g=s[9],p=s[10],u=s[11],S=s[12],M=s[13],E=s[14],y=s[15];if(r[0].setComponents(c-a,m-h,u-x,y-S).normalize(),r[1].setComponents(c+a,m+h,u+x,y+S).normalize(),r[2].setComponents(c+o,m+f,u+g,y+M).normalize(),r[3].setComponents(c-o,m-f,u-g,y-M).normalize(),n)r[4].setComponents(l,d,p,E).normalize(),r[5].setComponents(c-l,m-d,u-p,y-E).normalize();else if(r[4].setComponents(c-l,m-d,u-p,y-E).normalize(),t===Rn)r[5].setComponents(c+l,m+d,u+p,y+E).normalize();else if(t===Bs)r[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=_u.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vo extends Nt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends Nt{constructor(e,t,n=di,r,s,a,o=an,l=an,c,h=Vr,f=1){if(h!==Vr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cl extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vu{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],d=n[r+1]-h,m=(a-h)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new je:new ee);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new ee,r=[],s=[],a=[],o=new ee,l=new Ze;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new ee)}s[0]=new ee,a[0]=new ee;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Ye(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Ye(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Go(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,m*=h,r(a,o,d,m)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const vs=new ee,Sa=new Go,ya=new Go,Ea=new Go;class Pl extends vu{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ee){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(vs.subVectors(r[0],r[1]).add(r[0]),c=vs);const f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(vs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=vs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),Sa.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,g,p),ya.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,g,p),Ea.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ya.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ea.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Sa.calc(l),ya.calc(l),Ea.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ee().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class pr extends Ot{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=e/o,d=t/l,m=[],x=[],g=[],p=[];for(let u=0;u<h;u++){const S=u*d-a;for(let M=0;M<c;M++){const E=M*f-s;x.push(E,-S,0),g.push(0,0,1),p.push(M/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<o;S++){const M=S+c*u,E=S+c*(u+1),y=S+1+c*(u+1),b=S+1+c*u;m.push(M,E,b),m.push(E,y,b)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class jr extends Ot{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new ee,d=new ee,m=[],x=[],g=[],p=[];for(let u=0;u<=n;u++){const S=[],M=u/n;let E=0;u===0&&a===0?E=.5/t:u===n&&l===Math.PI&&(E=-.5/t);for(let y=0;y<=t;y++){const b=y/t;f.x=-e*Math.cos(r+b*s)*Math.sin(a+M*o),f.y=e*Math.cos(a+M*o),f.z=e*Math.sin(r+b*s)*Math.sin(a+M*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(b+E,1-M),S.push(c++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<t;S++){const M=h[u][S+1],E=h[u][S],y=h[u+1][S],b=h[u+1][S+1];(u!==0||a>0)&&m.push(M,E,b),(u!==n-1||l<Math.PI)&&m.push(E,y,b)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qs extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mu extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bu extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ir={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Su{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){const m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const yu=new Su;class $r{constructor(e){this.manager=e!==void 0?e:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}$r.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class Eu extends Error{constructor(e,t){super(e),this.response=t}}class Tu extends $r{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ir.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:r});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Bn[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,x=m!==0;let g=0;const p=new ReadableStream({start(u){S();function S(){f.read().then(({done:M,value:E})=>{if(M)u.close();else{g+=E.byteLength;const y=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:m});for(let b=0,A=h.length;b<A;b++){const w=h[b];w.onProgress&&w.onProgress(y)}u.enqueue(E),S()}},M=>{u.error(M)})}}});return new Response(p)}else throw new Eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(x=>m.decode(x))}}}).then(c=>{Ir.add(`file:${e}`,c);const h=Bn[e];delete Bn[e];for(let f=0,d=h.length;f<d;f++){const m=h[f];m.onLoad&&m.onLoad(c)}}).catch(c=>{const h=Bn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bn[e];for(let f=0,d=h.length;f<d;f++){const m=h[f];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Zi=new WeakMap;class wu extends $r{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ir.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Zi.get(a);f===void 0&&(f=[],Zi.set(a,f)),f.push({onLoad:t,onError:r})}return a}const o=Gr("img");function l(){h(),t&&t(this);const f=Zi.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onLoad&&m.onLoad(this)}Zi.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),Ir.remove(`image:${e}`);const d=Zi.get(this)||[];for(let m=0;m<d.length;m++){const x=d[m];x.onError&&x.onError(f)}Zi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ir.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Au extends $r{constructor(e){super(e)}load(e,t,n,r){const s=this,a=new hr,o=new Tu(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(r!==void 0)r(h);else{h(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:vn,a.wrapT=c.wrapT!==void 0?c.wrapT:vn,a.magFilter=c.magFilter!==void 0?c.magFilter:bt,a.minFilter=c.minFilter!==void 0?c.minFilter:bt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Mn),c.mipmapCount===1&&(a.minFilter=bt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,r),a}}class Ru extends $r{constructor(e){super(e)}load(e,t,n,r){const s=new Nt,a=new wu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Cu extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ta=new Ze,wc=new ee,Ac=new ee;class Pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),Ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ho extends wl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Du extends Pu{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lu extends Cu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Uu extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Iu extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Rc(i,e,t,n){const r=Nu(n);switch(t){case ml:return i*e;case Ws:return i*e/r.components*r.byteLength;case Lo:return i*e/r.components*r.byteLength;case Uo:return i*e*2/r.components*r.byteLength;case Io:return i*e*2/r.components*r.byteLength;case xl:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case No:return i*e*4/r.components*r.byteLength;case As:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mo:case xo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _o:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nu(i){switch(i){case Pn:case ul:return{byteLength:1,components:1};case Br:case dl:case un:return{byteLength:2,components:1};case Po:case Do:return{byteLength:2,components:4};case di:case Co:case Zt:return{byteLength:4,components:1};case hl:case pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dl(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Fu(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){const x=f[d],g=f[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Zu=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ad=`#define PI 3.141592653589793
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
} // validated`,od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,md=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ed=`#ifdef USE_GRADIENTMAP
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
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rd=`uniform bool receiveShadow;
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
#endif`,Cd=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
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
#endif`,Nd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Fd=`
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,th=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ih=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sh=`#ifdef USE_NORMALMAP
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
#endif`,ah=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ch=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ph=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_h=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bh=`float getShadowMask() {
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
}`,Sh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yh=`#ifdef USE_SKINNING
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
#endif`,Eh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Th=`#ifdef USE_SKINNING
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
#endif`,wh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ah=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ch=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ph=`#ifdef USE_TRANSMISSION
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
#endif`,Dh=`#ifdef USE_TRANSMISSION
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
#endif`,Lh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oh=`uniform sampler2D t2D;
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
}`,Bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gh=`#include <common>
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
}`,Hh=`#if DEPTH_PACKING == 3200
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
}`,Wh=`#define DISTANCE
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
}`,Xh=`#define DISTANCE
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
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jh=`uniform float scale;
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
}`,$h=`uniform vec3 diffuse;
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
}`,Kh=`#include <common>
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
}`,Zh=`uniform vec3 diffuse;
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
}`,Jh=`#define LAMBERT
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
}`,Qh=`#define LAMBERT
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
}`,ep=`#define MATCAP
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
}`,tp=`#define MATCAP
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
}`,np=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,rp=`#define PHONG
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
}`,sp=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,op=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,lp=`#define TOON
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
}`,fp=`uniform float size;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,hp=`uniform vec3 color;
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
}`,pp=`uniform float rotation;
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
}`,mp=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Ou,alphahash_pars_fragment:Bu,alphamap_fragment:zu,alphamap_pars_fragment:Vu,alphatest_fragment:ku,alphatest_pars_fragment:Gu,aomap_fragment:Hu,aomap_pars_fragment:Wu,batching_pars_vertex:Xu,batching_vertex:qu,begin_vertex:Yu,beginnormal_vertex:ju,bsdfs:$u,iridescence_fragment:Ku,bumpmap_pars_fragment:Zu,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ed,clipping_planes_vertex:td,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:rd,color_vertex:sd,common:ad,cube_uv_reflection_fragment:od,defaultnormal_vertex:cd,displacementmap_pars_vertex:ld,displacementmap_vertex:fd,emissivemap_fragment:ud,emissivemap_pars_fragment:dd,colorspace_fragment:hd,colorspace_pars_fragment:pd,envmap_fragment:md,envmap_common_pars_fragment:xd,envmap_pars_fragment:gd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Cd,envmap_vertex:vd,fog_vertex:Md,fog_pars_vertex:bd,fog_fragment:Sd,fog_pars_fragment:yd,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Td,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Ad,lights_pars_begin:Rd,lights_toon_fragment:Pd,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Ud,lights_physical_fragment:Id,lights_physical_pars_fragment:Nd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:Gd,map_fragment:Hd,map_pars_fragment:Wd,map_particle_fragment:Xd,map_particle_pars_fragment:qd,metalnessmap_fragment:Yd,metalnessmap_pars_fragment:jd,morphinstance_vertex:$d,morphcolor_vertex:Kd,morphnormal_vertex:Zd,morphtarget_pars_vertex:Jd,morphtarget_vertex:Qd,normal_fragment_begin:eh,normal_fragment_maps:th,normal_pars_fragment:nh,normal_pars_vertex:ih,normal_vertex:rh,normalmap_pars_fragment:sh,clearcoat_normal_fragment_begin:ah,clearcoat_normal_fragment_maps:oh,clearcoat_pars_fragment:ch,iridescence_pars_fragment:lh,opaque_fragment:fh,packing:uh,premultiplied_alpha_fragment:dh,project_vertex:hh,dithering_fragment:ph,dithering_pars_fragment:mh,roughnessmap_fragment:xh,roughnessmap_pars_fragment:gh,shadowmap_pars_fragment:_h,shadowmap_pars_vertex:vh,shadowmap_vertex:Mh,shadowmask_pars_fragment:bh,skinbase_vertex:Sh,skinning_pars_vertex:yh,skinning_vertex:Eh,skinnormal_vertex:Th,specularmap_fragment:wh,specularmap_pars_fragment:Ah,tonemapping_fragment:Rh,tonemapping_pars_fragment:Ch,transmission_fragment:Ph,transmission_pars_fragment:Dh,uv_pars_fragment:Lh,uv_pars_vertex:Uh,uv_vertex:Ih,worldpos_vertex:Nh,background_vert:Fh,background_frag:Oh,backgroundCube_vert:Bh,backgroundCube_frag:zh,cube_vert:Vh,cube_frag:kh,depth_vert:Gh,depth_frag:Hh,distanceRGBA_vert:Wh,distanceRGBA_frag:Xh,equirect_vert:qh,equirect_frag:Yh,linedashed_vert:jh,linedashed_frag:$h,meshbasic_vert:Kh,meshbasic_frag:Zh,meshlambert_vert:Jh,meshlambert_frag:Qh,meshmatcap_vert:ep,meshmatcap_frag:tp,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:rp,meshphong_frag:sp,meshphysical_vert:ap,meshphysical_frag:op,meshtoon_vert:cp,meshtoon_frag:lp,points_vert:fp,points_frag:up,shadow_vert:dp,shadow_frag:hp,sprite_vert:pp,sprite_frag:mp},Se={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},En={basic:{uniforms:Ht([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ht([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ht([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ht([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ht([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ht([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ht([Se.points,Se.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ht([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ht([Se.common,Se.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ht([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ht([Se.sprite,Se.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ht([Se.common,Se.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ht([Se.lights,Se.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};En.physical={uniforms:Ht([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ms={r:0,b:0,g:0},bi=new Dn,xp=new Ze;function gp(i,e,t,n,r,s,a){const o=new Je(0);let l=s===!0?0:1,c,h,f=null,d=0,m=null;function x(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?t:e).get(E)),E}function g(M){let E=!1;const y=x(M);y===null?u(o,l):y&&y.isColor&&(u(y,1),E=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,E){const y=x(E);y&&(y.isCubeTexture||y.mapping===Hs)?(h===void 0&&(h=new Et(new Yr(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:fr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),bi.copy(E.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(bi)),h.material.toneMapped=nt.getTransfer(y.colorSpace)!==ct,(f!==y||d!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Et(new pr(2,2),new Vt({name:"BackgroundMaterial",uniforms:fr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,E){M.getRGB(Ms,Tl(i)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,E,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),l=E,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:g,addToRenderList:p,dispose:S}}function _p(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(v,C,V,D,P){let k=!1;const I=f(D,V,C);s!==I&&(s=I,c(s.object)),k=m(v,D,V,P),k&&x(v,D,V,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,E(v,C,V,D),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,C,V){const D=V.wireframe===!0;let P=n[v.id];P===void 0&&(P={},n[v.id]=P);let k=P[C.id];k===void 0&&(k={},P[C.id]=k);let I=k[D];return I===void 0&&(I=d(l()),k[D]=I),I}function d(v){const C=[],V=[],D=[];for(let P=0;P<t;P++)C[P]=0,V[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:D,object:v,attributes:{},index:null}}function m(v,C,V,D){const P=s.attributes,k=C.attributes;let I=0;const G=V.getAttributes();for(const z in G)if(G[z].location>=0){const ne=P[z];let de=k[z];if(de===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;I++}return s.attributesNum!==I||s.index!==D}function x(v,C,V,D){const P={},k=C.attributes;let I=0;const G=V.getAttributes();for(const z in G)if(G[z].location>=0){let ne=k[z];ne===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),P[z]=de,I++}s.attributes=P,s.attributesNum=I,s.index=D}function g(){const v=s.newAttributes;for(let C=0,V=v.length;C<V;C++)v[C]=0}function p(v){u(v,0)}function u(v,C){const V=s.newAttributes,D=s.enabledAttributes,P=s.attributeDivisors;V[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),P[v]!==C&&(i.vertexAttribDivisor(v,C),P[v]=C)}function S(){const v=s.newAttributes,C=s.enabledAttributes;for(let V=0,D=C.length;V<D;V++)C[V]!==v[V]&&(i.disableVertexAttribArray(V),C[V]=0)}function M(v,C,V,D,P,k,I){I===!0?i.vertexAttribIPointer(v,C,V,P,k):i.vertexAttribPointer(v,C,V,D,P,k)}function E(v,C,V,D){g();const P=D.attributes,k=V.getAttributes(),I=C.defaultAttributeValues;for(const G in k){const z=k[G];if(z.location>=0){let K=P[G];if(K===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const ne=K.normalized,de=K.itemSize,me=e.get(K);if(me===void 0)continue;const $=me.buffer,_e=me.type,be=me.bytesPerElement,Q=_e===i.INT||_e===i.UNSIGNED_INT||K.gpuType===Co;if(K.isInterleavedBufferAttribute){const J=K.data,xe=J.stride,Ee=K.offset;if(J.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)u(z.location+ve,J.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<z.locationSize;ve++)M(z.location+ve,de/z.locationSize,_e,ne,xe*be,(Ee+de/z.locationSize*ve)*be,Q)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)u(z.location+J,K.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<z.locationSize;J++)p(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<z.locationSize;J++)M(z.location+J,de/z.locationSize,_e,ne,de*be,de/z.locationSize*J*be,Q)}}else if(I!==void 0){const ne=I[G];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(z.location,ne);break;case 3:i.vertexAttrib3fv(z.location,ne);break;case 4:i.vertexAttrib4fv(z.location,ne);break;default:i.vertexAttrib1fv(z.location,ne)}}}}S()}function y(){w();for(const v in n){const C=n[v];for(const V in C){const D=C[V];for(const P in D)h(D[P].object),delete D[P];delete C[V]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const V in C){const D=C[V];for(const P in D)h(D[P].object),delete D[P];delete C[V]}delete n[v.id]}function A(v){for(const C in n){const V=n[C];if(V[v.id]===void 0)continue;const D=V[v.id];for(const P in D)h(D[P].object),delete D[P];delete V[v.id]}}function w(){_(),a=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function vp(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];t.update(m,n,1)}function l(c,h,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const w=A===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zt&&!w)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:y,maxSamples:b}}function bp(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new si,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||r;return r=d,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){const x=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!r||x===null||x.length===0||s&&!p)s?h(null):c();else{const S=s?0:n,M=S*4;let E=u.clippingState||null;l.value=E,E=h(x,d,M,m);for(let y=0;y!==M;++y)E[y]=t[y];u.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,x){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,x!==!0||p===null){const u=m+g*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,E=m;M!==g;++M,E+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Sp(i){let e=new WeakMap;function t(a,o){return o===Fs?a.mapping=cr:o===Xa&&(a.mapping=lr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fs||o===Xa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const oi=4,Cc=[.125,.215,.35,.446,.526,.582],wi=20,yp=256,Er=new Ho,Pc=new Je;let wa=null,Aa=0,Ra=0,Ca=!1;const Ep=new ee;class yo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Ep}=s;wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Aa,Ra),this._renderer.xr.enabled=Ca,e.scissorTest=!1,Ji(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:un,format:dn,colorSpace:Pi,depthBuffer:!1},r=Dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Tp(s)),this._blurMaterial=Ap(s,e,t),this._ggxMaterial=wp(s,e,t)}return r}_compileMaterial(e){const t=new Et(new Ot,e);this._renderer.compile(t,Er)}_sceneToCubeUV(e,t,n,r,s){const l=new sn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Pc),f.toneMapping=fi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Yr,new Xs({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,p=g.material;let u=!1;const S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,u=!0):(p.color.copy(Pc),u=!0);for(let M=0;M<6;M++){const E=M%3;E===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):E===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const y=this._cubeSize;Ji(r,E*y,M>2?y:0,y,y),f.setRenderTarget(r),u&&f.render(g,l),f.render(e,l)}f.toneMapping=m,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===cr||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ji(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Er)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),d=.05+c*.95,m=f*d,{_lodMax:x}=this,g=this._sizeLods[n],p=3*g*(n>x-oi?n-x+oi:0),u=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,Ji(s,p,u,3*g,2*g),r.setRenderTarget(s),r.render(o,Er),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,Ji(e,p,u,3*g,2*g),r.setRenderTarget(e),r.render(o,Er)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&yt("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[r];f.material=c;const d=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*wi-1),g=s/x,p=isFinite(s)?1+Math.floor(h*g):wi;p>wi&&Ge(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);const u=[];let S=0;for(let A=0;A<wi;++A){const w=A/g,_=Math.exp(-w*w/2);u.push(_),A===0?S+=_:A<p&&(S+=2*_)}for(let A=0;A<u.length;A++)u[A]=u[A]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-n;const E=this._sizeLods[r],y=3*E*(r>M-oi?r-M+oi:0),b=4*(this._cubeSize-E);Ji(t,y,b,3*E,2*E),l.setRenderTarget(t),l.render(f,Er)}}function Tp(i){const e=[],t=[],n=[];let r=i;const s=i-oi+1+Cc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-oi?l=Cc[a-i+oi-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,g=3,p=2,u=1,S=new Float32Array(g*x*m),M=new Float32Array(p*x*m),E=new Float32Array(u*x*m);for(let b=0;b<m;b++){const A=b%3*2/3-1,w=b>2?0:-1,_=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];S.set(_,g*x*b),M.set(d,p*x*b);const v=[b,b,b,b,b,b];E.set(v,u*x*b)}const y=new Ot;y.setAttribute("position",new bn(S,g)),y.setAttribute("uv",new bn(M,p)),y.setAttribute("faceIndex",new bn(E,u)),n.push(new Et(y,null)),r>oi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Dc(i,e,t){const n=new $n(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ji(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wp(i,e,t){return new Vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ys(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ap(i,e,t){const n=new Float32Array(wi),r=new ee(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Lc(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Uc(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ys(){return`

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
	`}function Rp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fs||l===Xa,h=l===cr||l===lr;if(c||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yo(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new yo(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Cp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Hr("WebGLRenderer: "+n+" extension not supported."),r}}}function Pp(i,e,t,n){const r={},s=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)e.update(d[m],i.ARRAY_BUFFER)}function c(f){const d=[],m=f.index,x=f.attributes.position;let g=0;if(m!==null){const S=m.array;g=m.version;for(let M=0,E=S.length;M<E;M+=3){const y=S[M+0],b=S[M+1],A=S[M+2];d.push(y,b,b,A,A,y)}}else if(x!==void 0){const S=x.array;g=x.version;for(let M=0,E=S.length/3-1;M<E;M+=3){const y=M+0,b=M+1,A=M+2;d.push(y,b,b,A,A,y)}}else return;const p=new(vl(d)?El:yl)(d,1);p.version=g;const u=s.get(f);u&&e.remove(u),s.set(f,p)}function h(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Dp(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),t.update(m,n,1)}function c(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,d*a,x),t.update(m,n,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,x);let p=0;for(let u=0;u<x;u++)p+=m[u];t.update(p,n,1)}function f(d,m,x,g){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/a,m[u],g[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,g,0,x);let u=0;for(let S=0;S<x;S++)u+=m[S]*g[S];t.update(u,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Up(i,e,t){const n=new WeakMap,r=new mt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let E=o.attributes.position.count*M,y=1;E>e.maxTextureSize&&(y=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const b=new Float32Array(E*y*4*f),A=new Ml(b,E,y,f);A.type=Zt,A.needsUpdate=!0;const w=M*4;for(let v=0;v<f;v++){const C=p[v],V=u[v],D=S[v],P=E*y*4*v;for(let k=0;k<C.count;k++){const I=k*w;m===!0&&(r.fromBufferAttribute(C,k),b[P+I+0]=r.x,b[P+I+1]=r.y,b[P+I+2]=r.z,b[P+I+3]=0),x===!0&&(r.fromBufferAttribute(V,k),b[P+I+4]=r.x,b[P+I+5]=r.y,b[P+I+6]=r.z,b[P+I+7]=0),g===!0&&(r.fromBufferAttribute(D,k),b[P+I+8]=r.x,b[P+I+9]=r.y,b[P+I+10]=r.z,b[P+I+11]=D.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new je(E,y)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Ip(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Ll=new Nt,Ic=new ko(1,1),Ul=new Ml,Il=new Bo,Nl=new Al,Nc=[],Fc=[],Oc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Nc[r];if(s===void 0&&(s=new Float32Array(r),Nc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function js(i,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Np(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function zp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;zc.set(n),i.uniformMatrix2fv(this.addr,!1,zc),Ct(t,n)}}function Vp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Bc.set(n),i.uniformMatrix3fv(this.addr,!1,Bc),Ct(t,n)}}function kp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),Ct(t,n)}}function Gp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function qp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Kp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ic.compareFunction=_l,s=Ic):s=Ll,t.setTexture2D(e||s,r)}function Zp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Il,r)}function Jp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nl,r)}function Qp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ul,r)}function e0(i){switch(i){case 5126:return Np;case 35664:return Fp;case 35665:return Op;case 35666:return Bp;case 35674:return zp;case 35675:return Vp;case 35676:return kp;case 5124:case 35670:return Gp;case 35667:case 35671:return Hp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return Yp;case 36295:return jp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Qp}}function t0(i,e){i.uniform1fv(this.addr,e)}function n0(i,e){const t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function i0(i,e){const t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function r0(i,e){const t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function s0(i,e){const t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a0(i,e){const t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o0(i,e){const t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c0(i,e){i.uniform1iv(this.addr,e)}function l0(i,e){i.uniform2iv(this.addr,e)}function f0(i,e){i.uniform3iv(this.addr,e)}function u0(i,e){i.uniform4iv(this.addr,e)}function d0(i,e){i.uniform1uiv(this.addr,e)}function h0(i,e){i.uniform2uiv(this.addr,e)}function p0(i,e){i.uniform3uiv(this.addr,e)}function m0(i,e){i.uniform4uiv(this.addr,e)}function x0(i,e,t){const n=this.cache,r=e.length,s=js(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ll,s[a])}function g0(i,e,t){const n=this.cache,r=e.length,s=js(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Il,s[a])}function _0(i,e,t){const n=this.cache,r=e.length,s=js(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Nl,s[a])}function v0(i,e,t){const n=this.cache,r=e.length,s=js(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ul,s[a])}function M0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return r0;case 35674:return s0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return f0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return h0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}class b0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}}class S0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M0(t.type)}}class y0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function Vc(i,e){i.seq.push(e),i.map[e.id]=e}function E0(i,e,t){const n=i.name,r=n.length;for(Pa.lastIndex=0;;){const s=Pa.exec(n),a=Pa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vc(t,c===void 0?new b0(o,i,e):new S0(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new y0(o),Vc(t,f)),t=f}}}class Ds{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);E0(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function kc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const T0=37297;let w0=0;function A0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gc=new We;function R0(i){nt._getMatrix(Gc,nt.workingColorSpace,i);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Os:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+A0(i.getShaderSource(e),o)}else return s}function C0(i,e){const t=R0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function P0(i,e){let t;switch(e){case bf:t="Linear";break;case Sf:t="Reinhard";break;case yf:t="Cineon";break;case ll:t="ACESFilmic";break;case Tf:t="AgX";break;case wf:t="Neutral";break;case Ef:t="Custom";break;default:Ge("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new ee;function D0(){nt.getLuminanceCoefficients(bs);const i=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function U0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cr(i){return i!==""}function Wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(N0,O0)}const F0=new Map;function O0(i,e){let t=qe[e];if(t===void 0){const n=F0.get(e);if(n!==void 0)t=qe[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eo(t)}const B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(i){return i.replace(B0,z0)}function z0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function V0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function k0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function H0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cl:e="ENVMAP_BLENDING_MULTIPLY";break;case vf:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function W0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function X0(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=V0(t),c=k0(t),h=G0(t),f=H0(t),d=W0(t),m=L0(t),x=U0(s),g=r.createProgram();let p,u,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cr).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cr).join(`
`),u.length>0&&(u+=`
`)):(p=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),u=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?qe.tonemapping_pars_fragment:"",t.toneMapping!==fi?P0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,C0("linearToOutputTexel",t.outputColorSpace),D0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Eo(a),a=Wc(a,t),a=Xc(a,t),o=Eo(o),o=Wc(o,t),o=Xc(o,t),a=qc(a),o=qc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=S+p+a,E=S+u+o,y=kc(r,r.VERTEX_SHADER,M),b=kc(r,r.FRAGMENT_SHADER,E);r.attachShader(g,y),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){const V=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(b)||"",k=V.trim(),I=D.trim(),G=P.trim();let z=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,b);else{const ne=Hc(r,y,"vertex"),de=Hc(r,b,"fragment");yt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+ne+`
`+de)}else k!==""?Ge("WebGLProgram: Program Info Log:",k):(I===""||G==="")&&(K=!1);K&&(C.diagnostics={runnable:z,programLog:k,vertexShader:{log:I,prefix:p},fragmentShader:{log:G,prefix:u}})}r.deleteShader(y),r.deleteShader(b),w=new Ds(r,g),_=I0(r,g)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,T0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}let q0=0;class Y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new j0(e),t.set(e,n)),n}}class j0{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}}function $0(i,e,t,n,r,s,a){const o=new bl,l=new Y0,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,v,C,V,D){const P=V.fog,k=D.geometry,I=_.isMeshStandardMaterial?V.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||I),z=G&&G.mapping===Hs?G.image.height:null,K=x[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=ne!==void 0?ne.length:0;let me=0;k.morphAttributes.position!==void 0&&(me=1),k.morphAttributes.normal!==void 0&&(me=2),k.morphAttributes.color!==void 0&&(me=3);let $,_e,be,Q;if(K){const $e=En[K];$=$e.vertexShader,_e=$e.fragmentShader}else $=_.vertexShader,_e=_.fragmentShader,l.update(_),be=l.getVertexShaderID(_),Q=l.getFragmentShaderID(_);const J=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ee=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Te=!!_.map,Xe=!!_.matcap,we=!!G,Fe=!!_.aoMap,F=!!_.lightMap,Le=!!_.bumpMap,Ie=!!_.normalMap,et=!!_.displacementMap,Re=!!_.emissiveMap,st=!!_.metalnessMap,De=!!_.roughnessMap,Be=_.anisotropy>0,N=_.clearcoat>0,T=_.dispersion>0,U=_.iridescence>0,H=_.sheen>0,B=_.transmission>0,L=Be&&!!_.anisotropyMap,X=N&&!!_.clearcoatMap,j=N&&!!_.clearcoatNormalMap,te=N&&!!_.clearcoatRoughnessMap,ie=U&&!!_.iridescenceMap,W=U&&!!_.iridescenceThicknessMap,q=H&&!!_.sheenColorMap,re=H&&!!_.sheenRoughnessMap,le=!!_.specularMap,oe=!!_.specularColorMap,ge=!!_.specularIntensityMap,O=B&&!!_.transmissionMap,pe=B&&!!_.thicknessMap,fe=!!_.gradientMap,ue=!!_.alphaMap,he=_.alphaTest>0,ce=!!_.alphaHash,ye=!!_.extensions;let ke=fi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ke=i.toneMapping);const at={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:_e,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&D.instanceColor!==null,instancingMorph:Ee&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Pi,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:Xe,envMap:we,envMapMode:we&&G.mapping,envMapCubeUVHeight:z,aoMap:Fe,lightMap:F,bumpMap:Le,normalMap:Ie,displacementMap:d&&et,emissiveMap:Re,normalMapObjectSpace:Ie&&_.normalMapType===Pf,normalMapTangentSpace:Ie&&_.normalMapType===gl,metalnessMap:st,roughnessMap:De,anisotropy:Be,anisotropyMap:L,clearcoat:N,clearcoatMap:X,clearcoatNormalMap:j,clearcoatRoughnessMap:te,dispersion:T,iridescence:U,iridescenceMap:ie,iridescenceThicknessMap:W,sheen:H,sheenColorMap:q,sheenRoughnessMap:re,specularMap:le,specularColorMap:oe,specularIntensityMap:ge,transmission:B,transmissionMap:O,thicknessMap:pe,gradientMap:fe,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:he,alphaHash:ce,combine:_.combine,mapUv:Te&&g(_.map.channel),aoMapUv:Fe&&g(_.aoMap.channel),lightMapUv:F&&g(_.lightMap.channel),bumpMapUv:Le&&g(_.bumpMap.channel),normalMapUv:Ie&&g(_.normalMap.channel),displacementMapUv:et&&g(_.displacementMap.channel),emissiveMapUv:Re&&g(_.emissiveMap.channel),metalnessMapUv:st&&g(_.metalnessMap.channel),roughnessMapUv:De&&g(_.roughnessMap.channel),anisotropyMapUv:L&&g(_.anisotropyMap.channel),clearcoatMapUv:X&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:j&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:W&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:q&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&g(_.sheenRoughnessMap.channel),specularMapUv:le&&g(_.specularMap.channel),specularColorMapUv:oe&&g(_.specularColorMap.channel),specularIntensityMapUv:ge&&g(_.specularIntensityMap.channel),transmissionMapUv:O&&g(_.transmissionMap.channel),thicknessMapUv:pe&&g(_.thicknessMap.channel),alphaMapUv:ue&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ie||Be),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Te||ue),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===It,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ye&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&_.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function u(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(S(v,_),M(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function M(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function E(_){const v=x[_.type];let C;if(v){const V=En[v];C=lu.clone(V.uniforms)}else C=_.uniforms;return C}function y(_,v){let C;for(let V=0,D=h.length;V<D;V++){const P=h[V];if(P.cacheKey===v){C=P,++C.usedTimes;break}}return C===void 0&&(C=new X0(i,v,_,s),h.push(C)),C}function b(_){if(--_.usedTimes===0){const v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:E,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:w}}function K0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $c(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,d,m,x,g,p){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=g,u.group=p),e++,u}function o(f,d,m,x,g,p){const u=a(f,d,m,x,g,p);m.transmission>0?n.push(u):m.transparent===!0?r.push(u):t.push(u)}function l(f,d,m,x,g,p){const u=a(f,d,m,x,g,p);m.transmission>0?n.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||Z0),n.length>1&&n.sort(d||jc),r.length>1&&r.sort(d||jc)}function h(){for(let f=e,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function J0(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new $c,i.set(n,[a])):r>=s.length?(a=new $c,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new Je};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function em(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let tm=0;function nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function im(i){const e=new Q0,t=em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ee);const r=new ee,s=new Ze,a=new Ze;function o(c){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,x=0,g=0,p=0,u=0,S=0,M=0,E=0,y=0,b=0,A=0;c.sort(nm);for(let _=0,v=c.length;_<v;_++){const C=c[_],V=C.color,D=C.intensity,P=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*D,f+=V.g*D,d+=V.b*D;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],D);A++}else if(C.isDirectionalLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,z=t.get(C);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=I,m++}else if(C.isSpotLight){const I=e.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(V).multiplyScalar(D),I.distance=P,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[g]=I;const G=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,G.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[g]=G.matrix,C.castShadow){const z=t.get(C);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=k,E++}g++}else if(C.isRectAreaLight){const I=e.get(C);I.color.copy(V).multiplyScalar(D),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=I,p++}else if(C.isPointLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){const G=C.shadow,z=t.get(C);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=C.shadow.matrix,M++}n.point[x]=I,x++}else if(C.isHemisphereLight){const I=e.get(C);I.skyColor.copy(C.color).multiplyScalar(D),I.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[u]=I,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==m||w.pointLength!==x||w.spotLength!==g||w.rectAreaLength!==p||w.hemiLength!==u||w.numDirectionalShadows!==S||w.numPointShadows!==M||w.numSpotShadows!==E||w.numSpotMaps!==y||w.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,w.directionalLength=m,w.pointLength=x,w.spotLength=g,w.rectAreaLength=p,w.hemiLength=u,w.numDirectionalShadows=S,w.numPointShadows=M,w.numSpotShadows=E,w.numSpotMaps=y,w.numLightProbes=A,n.version=tm++)}function l(c,h){let f=0,d=0,m=0,x=0,g=0;const p=h.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){const M=c[u];if(M.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(M.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Kc(i){const e=new im(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function rm(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Kc(i),e.set(r,[o])):s>=a.length?(o=new Kc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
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
}`;function om(i,e,t){let n=new Ii;const r=new je,s=new je,a=new mt,o=new Mu({depthPacking:Cf}),l=new bu,c={},h=t.maxTextureSize,f={[ui]:Xt,[Xt]:ui,[It]:It},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:sm,fragmentShader:am}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ot;x.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Et(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let u=this.type;this.render=function(b,A,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const _=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Xn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const D=u!==kn&&this.type===kn,P=u===kn&&this.type!==kn;for(let k=0,I=b.length;k<I;k++){const G=b[k],z=G.shadow;if(z===void 0){Ge("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const K=z.getFrameExtents();if(r.multiply(K),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,z.mapSize.y=s.y)),z.map===null||D===!0||P===!0){const de=this.type!==kn?{minFilter:an,magFilter:an}:{};z.map!==null&&z.map.dispose(),z.map=new $n(r.x,r.y,de),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ne=z.getViewportCount();for(let de=0;de<ne;de++){const me=z.getViewport(de);a.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),V.viewport(a),z.updateMatrices(G,de),n=z.getFrustum(),E(A,w,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===kn&&S(z,w),z.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(_,v,C)};function S(b,A){const w=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $n(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,w,d,g,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,w,m,g,null)}function M(b,A,w,_){let v=null;const C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)v=C;else if(v=w.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const V=v.uuid,D=A.uuid;let P=c[V];P===void 0&&(P={},c[V]=P);let k=P[D];k===void 0&&(k=v.clone(),P[D]=k,A.addEventListener("dispose",y)),v=k}if(v.visible=A.visible,v.wireframe=A.wireframe,_===kn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const V=i.properties.get(v);V.light=w}return v}function E(b,A,w,_,v){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=e.update(b),P=b.material;if(Array.isArray(P)){const k=D.groups;for(let I=0,G=k.length;I<G;I++){const z=k[I],K=P[z.materialIndex];if(K&&K.visible){const ne=M(b,K,_,v);b.onBeforeShadow(i,b,A,w,D,ne,z),i.renderBufferDirect(w,null,D,ne,b,z),b.onAfterShadow(i,b,A,w,D,ne,z)}}}else if(P.visible){const k=M(b,P,_,v);b.onBeforeShadow(i,b,A,w,D,k,null),i.renderBufferDirect(w,null,D,k,b,null),b.onAfterShadow(i,b,A,w,D,k,null)}}const V=b.children;for(let D=0,P=V.length;D<P;D++)E(V[D],A,w,_,v)}function y(b){b.target.removeEventListener("dispose",y);for(const w in c){const _=c[w],v=b.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const cm={[za]:Ns,[Va]:Ha,[ka]:Wa,[or]:Ga,[Ns]:za,[Ha]:Va,[Wa]:ka,[Ga]:or};function lm(i,e){function t(){let O=!1;const pe=new mt;let fe=null;const ue=new mt(0,0,0,0);return{setMask:function(he){fe!==he&&!O&&(i.colorMask(he,he,he,he),fe=he)},setLocked:function(he){O=he},setClear:function(he,ce,ye,ke,at){at===!0&&(he*=ke,ce*=ke,ye*=ke),pe.set(he,ce,ye,ke),ue.equals(pe)===!1&&(i.clearColor(he,ce,ye,ke),ue.copy(pe))},reset:function(){O=!1,fe=null,ue.set(-1,0,0,0)}}}function n(){let O=!1,pe=!1,fe=null,ue=null,he=null;return{setReversed:function(ce){if(pe!==ce){const ye=e.get("EXT_clip_control");ce?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),pe=ce;const ke=he;he=null,this.setClear(ke)}},getReversed:function(){return pe},setTest:function(ce){ce?J(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ce){fe!==ce&&!O&&(i.depthMask(ce),fe=ce)},setFunc:function(ce){if(pe&&(ce=cm[ce]),ue!==ce){switch(ce){case za:i.depthFunc(i.NEVER);break;case Ns:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){O=ce},setClear:function(ce){he!==ce&&(pe&&(ce=1-ce),i.clearDepth(ce),he=ce)},reset:function(){O=!1,fe=null,ue=null,he=null,pe=!1}}}function r(){let O=!1,pe=null,fe=null,ue=null,he=null,ce=null,ye=null,ke=null,at=null;return{setTest:function($e){O||($e?J(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function($e){pe!==$e&&!O&&(i.stencilMask($e),pe=$e)},setFunc:function($e,qt,pn){(fe!==$e||ue!==qt||he!==pn)&&(i.stencilFunc($e,qt,pn),fe=$e,ue=qt,he=pn)},setOp:function($e,qt,pn){(ce!==$e||ye!==qt||ke!==pn)&&(i.stencilOp($e,qt,pn),ce=$e,ye=qt,ke=pn)},setLocked:function($e){O=$e},setClear:function($e){at!==$e&&(i.clearStencil($e),at=$e)},reset:function(){O=!1,pe=null,fe=null,ue=null,he=null,ce=null,ye=null,ke=null,at=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,u=null,S=null,M=null,E=null,y=null,b=null,A=new Je(0,0,0),w=0,_=!1,v=null,C=null,V=null,D=null,P=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,G=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=G>=2);let K=null,ne={};const de=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),$=new mt().fromArray(de),_e=new mt().fromArray(me);function be(O,pe,fe,ue){const he=new Uint8Array(4),ce=i.createTexture();i.bindTexture(O,ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<fe;ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(pe+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ce}const Q={};Q[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(or),Le(!1),Ie(ec),J(i.CULL_FACE),Fe(Xn);function J(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ee(O,pe){return f[O]!==pe?(i.bindFramebuffer(O,pe),f[O]=pe,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ve(O,pe){let fe=m,ue=!1;if(O){fe=d.get(pe),fe===void 0&&(fe=[],d.set(pe,fe));const he=O.textures;if(fe.length!==he.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ye=he.length;ce<ye;ce++)fe[ce]=i.COLOR_ATTACHMENT0+ce;fe.length=he.length,ue=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ue=!0);ue&&i.drawBuffers(fe)}function Te(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const Xe={[Ti]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};Xe[rf]=i.MIN,Xe[sf]=i.MAX;const we={[af]:i.ZERO,[of]:i.ONE,[cf]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[ff]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(O,pe,fe,ue,he,ce,ye,ke,at,$e){if(O===Xn){g===!0&&(xe(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),O!==ef){if(O!==p||$e!==_){if((u!==Ti||E!==Ti)&&(i.blendEquation(i.FUNC_ADD),u=Ti,E=Ti),$e)switch(O){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",O);break}else switch(O){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fa:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",O);break}S=null,M=null,y=null,b=null,A.set(0,0,0),w=0,p=O,_=$e}return}he=he||pe,ce=ce||fe,ye=ye||ue,(pe!==u||he!==E)&&(i.blendEquationSeparate(Xe[pe],Xe[he]),u=pe,E=he),(fe!==S||ue!==M||ce!==y||ye!==b)&&(i.blendFuncSeparate(we[fe],we[ue],we[ce],we[ye]),S=fe,M=ue,y=ce,b=ye),(ke.equals(A)===!1||at!==w)&&(i.blendColor(ke.r,ke.g,ke.b,at),A.copy(ke),w=at),p=O,_=!1}function F(O,pe){O.side===It?xe(i.CULL_FACE):J(i.CULL_FACE);let fe=O.side===Xt;pe&&(fe=!fe),Le(fe),O.blending===sr&&O.transparent===!1?Fe(Xn):Fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const ue=O.stencilWrite;o.setTest(ue),ue&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function Ie(O){O!==Jl?(J(i.CULL_FACE),O!==C&&(O===ec?i.cullFace(i.BACK):O===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),C=O}function et(O){O!==V&&(I&&i.lineWidth(O),V=O)}function Re(O,pe,fe){O?(J(i.POLYGON_OFFSET_FILL),(D!==pe||P!==fe)&&(i.polygonOffset(pe,fe),D=pe,P=fe)):xe(i.POLYGON_OFFSET_FILL)}function st(O){O?J(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function De(O){O===void 0&&(O=i.TEXTURE0+k-1),K!==O&&(i.activeTexture(O),K=O)}function Be(O,pe,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+k-1:fe=K);let ue=ne[fe];ue===void 0&&(ue={type:void 0,texture:void 0},ne[fe]=ue),(ue.type!==O||ue.texture!==pe)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(O,pe||Q[O]),ue.type=O,ue.texture=pe)}function N(){const O=ne[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function H(){try{i.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function B(){try{i.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function j(){try{i.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function te(){try{i.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ie(){try{i.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function W(){try{i.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function q(O){$.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function re(O){_e.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function le(O,pe){let fe=c.get(pe);fe===void 0&&(fe=new WeakMap,c.set(pe,fe));let ue=fe.get(O);ue===void 0&&(ue=i.getUniformBlockIndex(pe,O.name),fe.set(O,ue))}function oe(O,pe){const ue=c.get(pe).get(O);l.get(pe)!==ue&&(i.uniformBlockBinding(pe,ue,O.__bindingPointIndex),l.set(pe,ue))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ne={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,u=null,S=null,M=null,E=null,y=null,b=null,A=new Je(0,0,0),w=0,_=!1,v=null,C=null,V=null,D=null,P=null,$.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:xe,bindFramebuffer:Ee,drawBuffers:ve,useProgram:Te,setBlending:Fe,setMaterial:F,setFlipSided:Le,setCullFace:Ie,setLineWidth:et,setPolygonOffset:Re,setScissorTest:st,activeTexture:De,bindTexture:Be,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:U,texImage2D:ie,texImage3D:W,updateUBOMapping:le,uniformBlockBinding:oe,texStorage2D:j,texStorage3D:te,texSubImage2D:H,texSubImage3D:B,compressedTexSubImage2D:L,compressedTexSubImage3D:X,scissor:q,viewport:re,reset:ge}}function fm(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return m?new OffscreenCanvas(N,T):Gr("canvas")}function g(N,T,U){let H=1;const B=Be(N);if((B.width>U||B.height>U)&&(H=U/Math.max(B.width,B.height)),H<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const L=Math.floor(H*B.width),X=Math.floor(H*B.height);f===void 0&&(f=x(L,X));const j=T?x(L,X):f;return j.width=L,j.height=X,j.getContext("2d").drawImage(N,0,0,L,X),Ge("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+L+"x"+X+")."),j}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),N;return N}function p(N){return N.generateMipmaps}function u(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,T,U,H,B=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let L=T;if(T===i.RED&&(U===i.FLOAT&&(L=i.R32F),U===i.HALF_FLOAT&&(L=i.R16F),U===i.UNSIGNED_BYTE&&(L=i.R8)),T===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(L=i.R8UI),U===i.UNSIGNED_SHORT&&(L=i.R16UI),U===i.UNSIGNED_INT&&(L=i.R32UI),U===i.BYTE&&(L=i.R8I),U===i.SHORT&&(L=i.R16I),U===i.INT&&(L=i.R32I)),T===i.RG&&(U===i.FLOAT&&(L=i.RG32F),U===i.HALF_FLOAT&&(L=i.RG16F),U===i.UNSIGNED_BYTE&&(L=i.RG8)),T===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(L=i.RG8UI),U===i.UNSIGNED_SHORT&&(L=i.RG16UI),U===i.UNSIGNED_INT&&(L=i.RG32UI),U===i.BYTE&&(L=i.RG8I),U===i.SHORT&&(L=i.RG16I),U===i.INT&&(L=i.RG32I)),T===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(L=i.RGB8UI),U===i.UNSIGNED_SHORT&&(L=i.RGB16UI),U===i.UNSIGNED_INT&&(L=i.RGB32UI),U===i.BYTE&&(L=i.RGB8I),U===i.SHORT&&(L=i.RGB16I),U===i.INT&&(L=i.RGB32I)),T===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),U===i.UNSIGNED_INT&&(L=i.RGBA32UI),U===i.BYTE&&(L=i.RGBA8I),U===i.SHORT&&(L=i.RGBA16I),U===i.INT&&(L=i.RGBA32I)),T===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),T===i.RGBA){const X=B?Os:nt.getTransfer(H);U===i.FLOAT&&(L=i.RGBA32F),U===i.HALF_FLOAT&&(L=i.RGBA16F),U===i.UNSIGNED_BYTE&&(L=X===ct?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function E(N,T){let U;return N?T===null||T===di||T===zr?U=i.DEPTH24_STENCIL8:T===Zt?U=i.DEPTH32F_STENCIL8:T===Br&&(U=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===di||T===zr?U=i.DEPTH_COMPONENT24:T===Zt?U=i.DEPTH_COMPONENT32F:T===Br&&(U=i.DEPTH_COMPONENT16),U}function y(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==bt?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function b(N){const T=N.target;T.removeEventListener("dispose",b),w(T),T.isVideoTexture&&h.delete(T)}function A(N){const T=N.target;T.removeEventListener("dispose",A),v(T)}function w(N){const T=n.get(N);if(T.__webglInit===void 0)return;const U=N.source,H=d.get(U);if(H){const B=H[T.__cacheKey];B.usedTimes--,B.usedTimes===0&&_(N),Object.keys(H).length===0&&d.delete(U)}n.remove(N)}function _(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const U=N.source,H=d.get(U);delete H[T.__cacheKey],a.memory.textures--}function v(N){const T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let B=0;B<T.__webglFramebuffer[H].length;B++)i.deleteFramebuffer(T.__webglFramebuffer[H][B]);else i.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)i.deleteFramebuffer(T.__webglFramebuffer[H]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const U=N.textures;for(let H=0,B=U.length;H<B;H++){const L=n.get(U[H]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(U[H])}n.remove(N)}let C=0;function V(){C=0}function D(){const N=C;return N>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),C+=1,N}function P(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function k(N,T){const U=n.get(N);if(N.isVideoTexture&&st(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&U.__version!==N.version){const H=N.image;if(H===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(U,N,T);return}}else N.isExternalTexture&&(U.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+T)}function I(N,T){const U=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&U.__version!==N.version){Q(U,N,T);return}else N.isExternalTexture&&(U.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+T)}function G(N,T){const U=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&U.__version!==N.version){Q(U,N,T);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+T)}function z(N,T){const U=n.get(N);if(N.version>0&&U.__version!==N.version){J(U,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+T)}const K={[Ci]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},ne={[an]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Zs]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},de={[Df]:i.NEVER,[Of]:i.ALWAYS,[Lf]:i.LESS,[_l]:i.LEQUAL,[Uf]:i.EQUAL,[Ff]:i.GEQUAL,[If]:i.GREATER,[Nf]:i.NOTEQUAL};function me(N,T){if(T.type===Zt&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===bt||T.magFilter===Zs||T.magFilter===Qr||T.magFilter===Mn||T.minFilter===bt||T.minFilter===Zs||T.minFilter===Qr||T.minFilter===Mn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,K[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,K[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,K[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ne[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,de[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==Qr&&T.minFilter!==Mn||T.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(N,T){let U=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",b));const H=T.source;let B=d.get(H);B===void 0&&(B={},d.set(H,B));const L=P(T);if(L!==N.__cacheKey){B[L]===void 0&&(B[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),B[L].usedTimes++;const X=B[N.__cacheKey];X!==void 0&&(B[N.__cacheKey].usedTimes--,X.usedTimes===0&&_(T)),N.__cacheKey=L,N.__webglTexture=B[L].texture}return U}function _e(N,T,U){return Math.floor(Math.floor(N/U)/T)}function be(N,T,U,H){const L=N.updateRanges;if(L.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,U,H,T.data);else{L.sort((W,q)=>W.start-q.start);let X=0;for(let W=1;W<L.length;W++){const q=L[X],re=L[W],le=q.start+q.count,oe=_e(re.start,T.width,4),ge=_e(q.start,T.width,4);re.start<=le+1&&oe===ge&&_e(re.start+re.count-1,T.width,4)===oe?q.count=Math.max(q.count,re.start+re.count-q.start):(++X,L[X]=re)}L.length=X+1;const j=i.getParameter(i.UNPACK_ROW_LENGTH),te=i.getParameter(i.UNPACK_SKIP_PIXELS),ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let W=0,q=L.length;W<q;W++){const re=L[W],le=Math.floor(re.start/4),oe=Math.ceil(re.count/4),ge=le%T.width,O=Math.floor(le/T.width),pe=oe,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,ge,O,pe,fe,U,H,T.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,j),i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function Q(N,T,U){let H=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(H=i.TEXTURE_3D);const B=$(N,T),L=T.source;t.bindTexture(H,N.__webglTexture,i.TEXTURE0+U);const X=n.get(L);if(L.version!==X.__version||B===!0){t.activeTexture(i.TEXTURE0+U);const j=nt.getPrimaries(nt.workingColorSpace),te=T.colorSpace===ai?null:nt.getPrimaries(T.colorSpace),ie=T.colorSpace===ai||j===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let W=g(T.image,!1,r.maxTextureSize);W=De(T,W);const q=s.convert(T.format,T.colorSpace),re=s.convert(T.type);let le=M(T.internalFormat,q,re,T.colorSpace,T.isVideoTexture);me(H,T);let oe;const ge=T.mipmaps,O=T.isVideoTexture!==!0,pe=X.__version===void 0||B===!0,fe=L.dataReady,ue=y(T,W);if(T.isDepthTexture)le=E(T.format===kr,T.type),pe&&(O?t.texStorage2D(i.TEXTURE_2D,1,le,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,le,W.width,W.height,0,q,re,null));else if(T.isDataTexture)if(ge.length>0){O&&pe&&t.texStorage2D(i.TEXTURE_2D,ue,le,ge[0].width,ge[0].height);for(let he=0,ce=ge.length;he<ce;he++)oe=ge[he],O?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,oe.width,oe.height,q,re,oe.data):t.texImage2D(i.TEXTURE_2D,he,le,oe.width,oe.height,0,q,re,oe.data);T.generateMipmaps=!1}else O?(pe&&t.texStorage2D(i.TEXTURE_2D,ue,le,W.width,W.height),fe&&be(T,W,q,re)):t.texImage2D(i.TEXTURE_2D,0,le,W.width,W.height,0,q,re,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,le,ge[0].width,ge[0].height,W.depth);for(let he=0,ce=ge.length;he<ce;he++)if(oe=ge[he],T.format!==dn)if(q!==null)if(O){if(fe)if(T.layerUpdates.size>0){const ye=Rc(oe.width,oe.height,T.format,T.type);for(const ke of T.layerUpdates){const at=oe.data.subarray(ke*ye/oe.data.BYTES_PER_ELEMENT,(ke+1)*ye/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,ke,oe.width,oe.height,1,q,at)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,oe.width,oe.height,W.depth,q,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,le,oe.width,oe.height,W.depth,0,oe.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,oe.width,oe.height,W.depth,q,re,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,le,oe.width,oe.height,W.depth,0,q,re,oe.data)}else{O&&pe&&t.texStorage2D(i.TEXTURE_2D,ue,le,ge[0].width,ge[0].height);for(let he=0,ce=ge.length;he<ce;he++)oe=ge[he],T.format!==dn?q!==null?O?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,oe.width,oe.height,q,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,he,le,oe.width,oe.height,0,oe.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,oe.width,oe.height,q,re,oe.data):t.texImage2D(i.TEXTURE_2D,he,le,oe.width,oe.height,0,q,re,oe.data)}else if(T.isDataArrayTexture)if(O){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,le,W.width,W.height,W.depth),fe)if(T.layerUpdates.size>0){const he=Rc(W.width,W.height,T.format,T.type);for(const ce of T.layerUpdates){const ye=W.data.subarray(ce*he/W.data.BYTES_PER_ELEMENT,(ce+1)*he/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,W.width,W.height,1,q,re,ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,q,re,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,W.width,W.height,W.depth,0,q,re,W.data);else if(T.isData3DTexture)O?(pe&&t.texStorage3D(i.TEXTURE_3D,ue,le,W.width,W.height,W.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,q,re,W.data)):t.texImage3D(i.TEXTURE_3D,0,le,W.width,W.height,W.depth,0,q,re,W.data);else if(T.isFramebufferTexture){if(pe)if(O)t.texStorage2D(i.TEXTURE_2D,ue,le,W.width,W.height);else{let he=W.width,ce=W.height;for(let ye=0;ye<ue;ye++)t.texImage2D(i.TEXTURE_2D,ye,le,he,ce,0,q,re,null),he>>=1,ce>>=1}}else if(ge.length>0){if(O&&pe){const he=Be(ge[0]);t.texStorage2D(i.TEXTURE_2D,ue,le,he.width,he.height)}for(let he=0,ce=ge.length;he<ce;he++)oe=ge[he],O?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,q,re,oe):t.texImage2D(i.TEXTURE_2D,he,le,q,re,oe);T.generateMipmaps=!1}else if(O){if(pe){const he=Be(W);t.texStorage2D(i.TEXTURE_2D,ue,le,he.width,he.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,re,W)}else t.texImage2D(i.TEXTURE_2D,0,le,q,re,W);p(T)&&u(H),X.__version=L.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function J(N,T,U){if(T.image.length!==6)return;const H=$(N,T),B=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+U);const L=n.get(B);if(B.version!==L.__version||H===!0){t.activeTexture(i.TEXTURE0+U);const X=nt.getPrimaries(nt.workingColorSpace),j=T.colorSpace===ai?null:nt.getPrimaries(T.colorSpace),te=T.colorSpace===ai||X===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,q=[];for(let ce=0;ce<6;ce++)!ie&&!W?q[ce]=g(T.image[ce],!0,r.maxCubemapSize):q[ce]=W?T.image[ce].image:T.image[ce],q[ce]=De(T,q[ce]);const re=q[0],le=s.convert(T.format,T.colorSpace),oe=s.convert(T.type),ge=M(T.internalFormat,le,oe,T.colorSpace),O=T.isVideoTexture!==!0,pe=L.__version===void 0||H===!0,fe=B.dataReady;let ue=y(T,re);me(i.TEXTURE_CUBE_MAP,T);let he;if(ie){O&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ge,re.width,re.height);for(let ce=0;ce<6;ce++){he=q[ce].mipmaps;for(let ye=0;ye<he.length;ye++){const ke=he[ye];T.format!==dn?le!==null?O?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye,0,0,ke.width,ke.height,le,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye,ge,ke.width,ke.height,0,ke.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye,0,0,ke.width,ke.height,le,oe,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye,ge,ke.width,ke.height,0,le,oe,ke.data)}}}else{if(he=T.mipmaps,O&&pe){he.length>0&&ue++;const ce=Be(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ge,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(W){O?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,q[ce].width,q[ce].height,le,oe,q[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ge,q[ce].width,q[ce].height,0,le,oe,q[ce].data);for(let ye=0;ye<he.length;ye++){const at=he[ye].image[ce].image;O?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye+1,0,0,at.width,at.height,le,oe,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye+1,ge,at.width,at.height,0,le,oe,at.data)}}else{O?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,le,oe,q[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ge,le,oe,q[ce]);for(let ye=0;ye<he.length;ye++){const ke=he[ye];O?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye+1,0,0,le,oe,ke.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye+1,ge,le,oe,ke.image[ce])}}}p(T)&&u(i.TEXTURE_CUBE_MAP),L.__version=B.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function xe(N,T,U,H,B,L){const X=s.convert(U.format,U.colorSpace),j=s.convert(U.type),te=M(U.internalFormat,X,j,U.colorSpace),ie=n.get(T),W=n.get(U);if(W.__renderTarget=T,!ie.__hasExternalTextures){const q=Math.max(1,T.width>>L),re=Math.max(1,T.height>>L);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,L,te,q,re,T.depth,0,X,j,null):t.texImage2D(B,L,te,q,re,0,X,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,B,W.__webglTexture,0,et(T)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,B,W.__webglTexture,L),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(N,T,U){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const H=T.depthTexture,B=H&&H.isDepthTexture?H.type:null,L=E(T.stencilBuffer,B),X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=et(T);Re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,L,T.width,T.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,N)}else{const H=T.textures;for(let B=0;B<H.length;B++){const L=H[B],X=s.convert(L.format,L.colorSpace),j=s.convert(L.type),te=M(L.internalFormat,X,j,L.colorSpace),ie=et(T);U&&Re(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,te,T.width,T.height):Re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(T.depthTexture);H.__renderTarget=T,(!H.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const B=H.__webglTexture,L=et(T);if(T.depthTexture.format===Vr)Re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else if(T.depthTexture.format===kr)Re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Te(N){const T=n.get(N),U=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const H=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),H){const B=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,H.removeEventListener("dispose",B)};H.addEventListener("dispose",B),T.__depthDisposeCallback=B}T.__boundDepthTexture=H}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const H=N.texture.mipmaps;H&&H.length>0?ve(T.__webglFramebuffer[0],N):ve(T.__webglFramebuffer,N)}else if(U){T.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[H]),T.__webglDepthbuffer[H]===void 0)T.__webglDepthbuffer[H]=i.createRenderbuffer(),Ee(T.__webglDepthbuffer[H],N,!1);else{const B=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,L)}}else{const H=N.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ee(T.__webglDepthbuffer,N,!1);else{const B=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,L)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(N,T,U){const H=n.get(N);T!==void 0&&xe(H.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Te(N)}function we(N){const T=N.texture,U=n.get(N),H=n.get(T);N.addEventListener("dispose",A);const B=N.textures,L=N.isWebGLCubeRenderTarget===!0,X=B.length>1;if(X||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=T.version,a.memory.textures++),L){U.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer[j]=[];for(let te=0;te<T.mipmaps.length;te++)U.__webglFramebuffer[j][te]=i.createFramebuffer()}else U.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)U.__webglFramebuffer[j]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(X)for(let j=0,te=B.length;j<te;j++){const ie=n.get(B[j]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Re(N)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let j=0;j<B.length;j++){const te=B[j];U.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[j]);const ie=s.convert(te.format,te.colorSpace),W=s.convert(te.type),q=M(te.internalFormat,ie,W,te.colorSpace,N.isXRRenderTarget===!0),re=et(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,q,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,U.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(U.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),me(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xe(U.__webglFramebuffer[j][te],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else xe(U.__webglFramebuffer[j],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(T)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let j=0,te=B.length;j<te;j++){const ie=B[j],W=n.get(ie);let q=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,W.__webglTexture),me(q,ie),xe(U.__webglFramebuffer,N,ie,i.COLOR_ATTACHMENT0+j,q,0),p(ie)&&u(q)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,H.__webglTexture),me(j,T),T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xe(U.__webglFramebuffer[te],N,T,i.COLOR_ATTACHMENT0,j,te);else xe(U.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,j,0);p(T)&&u(j),t.unbindTexture()}N.depthBuffer&&Te(N)}function Fe(N){const T=N.textures;for(let U=0,H=T.length;U<H;U++){const B=T[U];if(p(B)){const L=S(N),X=n.get(B).__webglTexture;t.bindTexture(L,X),u(L),t.unbindTexture()}}}const F=[],Le=[];function Ie(N){if(N.samples>0){if(Re(N)===!1){const T=N.textures,U=N.width,H=N.height;let B=i.COLOR_BUFFER_BIT;const L=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(N),j=T.length>1;if(j)for(let ie=0;ie<T.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);const te=N.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ie=0;ie<T.length;ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);const W=n.get(T[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,U,H,0,0,U,H,B,i.NEAREST),l===!0&&(F.length=0,Le.length=0,F.push(i.COLOR_ATTACHMENT0+ie),N.depthBuffer&&N.resolveDepthBuffer===!1&&(F.push(L),Le.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ie=0;ie<T.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);const W=n.get(T[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function et(N){return Math.min(r.maxSamples,N.samples)}function Re(N){const T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function st(N){const T=a.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function De(N,T){const U=N.colorSpace,H=N.format,B=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||U!==Pi&&U!==ai&&(nt.getTransfer(U)===ct?(H!==dn||B!==Pn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",U)),T}function Be(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=V,this.setTexture2D=k,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=Xe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Re}function um(i,e){function t(n,r=ai){let s;const a=nt.getTransfer(r);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ul)return i.BYTE;if(n===dl)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===xl)return i.RGB;if(n===dn)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===Uo)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===As||n===Rs||n===Cs||n===Ps)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===ja||n===$a||n===Ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Za||n===Ja)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eo||n===to||n===no||n===io||n===ro||n===so||n===ao||n===oo||n===co||n===lo||n===fo||n===uo||n===ho||n===po)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===eo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===xo||n===go)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mo)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===vo||n===Mo||n===bo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_o)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hm=`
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

}`;class pm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vt({vertexShader:dm,fragmentShader:hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mm extends dr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,x=null;const g=typeof XRWebGLBinding<"u",p=new pm,u={},S=t.getContextAttributes();let M=null,E=null;const y=[],b=[],A=new je;let w=null;const _=new sn;_.viewport=new mt;const v=new sn;v.viewport=new mt;const C=[_,v],V=new Iu;let D=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=y[Q];return J===void 0&&(J=new Ma,y[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=y[Q];return J===void 0&&(J=new Ma,y[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=y[Q];return J===void 0&&(J=new Ma,y[Q]=J),J.getHandSpace()};function k(Q){const J=b.indexOf(Q.inputSource);if(J===-1)return;const xe=y[J];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,c||a),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",G);for(let Q=0;Q<y.length;Q++){const J=b[Q];J!==null&&(b[Q]=null,y[Q].disconnect(J))}D=null,P=null,p.reset();for(const Q in u)delete u[Q];e.setRenderTarget(M),m=null,d=null,f=null,r=null,E=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",I),r.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?kr:Vr,Ee=S.stencil?zr:di);const Te={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new $n(d.textureWidth,d.textureHeight,{format:dn,type:Pn,depthTexture:new ko(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new $n(m.framebufferWidth,m.framebufferHeight,{format:dn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Q){for(let J=0;J<Q.removed.length;J++){const xe=Q.removed[J],Ee=b.indexOf(xe);Ee>=0&&(b[Ee]=null,y[Ee].disconnect(xe))}for(let J=0;J<Q.added.length;J++){const xe=Q.added[J];let Ee=b.indexOf(xe);if(Ee===-1){for(let Te=0;Te<y.length;Te++)if(Te>=b.length){b.push(xe),Ee=Te;break}else if(b[Te]===null){b[Te]=xe,Ee=Te;break}if(Ee===-1)break}const ve=y[Ee];ve&&ve.connect(xe)}}const z=new ee,K=new ee;function ne(Q,J,xe){z.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);const Ee=z.distanceTo(K),ve=J.projectionMatrix.elements,Te=xe.projectionMatrix.elements,Xe=ve[14]/(ve[10]-1),we=ve[14]/(ve[10]+1),Fe=(ve[9]+1)/ve[5],F=(ve[9]-1)/ve[5],Le=(ve[8]-1)/ve[0],Ie=(Te[8]+1)/Te[0],et=Xe*Le,Re=Xe*Ie,st=Ee/(-Le+Ie),De=st*-Le;if(J.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(De),Q.translateZ(st),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ve[10]===-1)Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Be=Xe+st,N=we+st,T=et-De,U=Re+(Ee-De),H=Fe*we/N*Be,B=F*we/N*Be;Q.projectionMatrix.makePerspective(T,U,H,B,Be,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function de(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let J=Q.near,xe=Q.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),V.near=v.near=_.near=J,V.far=v.far=_.far=xe,(D!==V.near||P!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,P=V.far),V.layers.mask=Q.layers.mask|6,_.layers.mask=V.layers.mask&3,v.layers.mask=V.layers.mask&5;const Ee=Q.parent,ve=V.cameras;de(V,Ee);for(let Te=0;Te<ve.length;Te++)de(ve[Te],Ee);ve.length===2?ne(V,_,v):V.projectionMatrix.copy(_.projectionMatrix),me(Q,V,Ee)};function me(Q,J,xe){xe===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=So*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(Q){return u[Q]};let $=null;function _e(Q,J){if(h=J.getViewerPose(c||a),x=J,h!==null){const xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ee=!1;xe.length!==V.cameras.length&&(V.cameras.length=0,Ee=!0);for(let we=0;we<xe.length;we++){const Fe=xe[we];let F=null;if(m!==null)F=m.getViewport(Fe);else{const Ie=f.getViewSubImage(d,Fe);F=Ie.viewport,we===0&&(e.setRenderTargetTextures(E,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(E))}let Le=C[we];Le===void 0&&(Le=new sn,Le.layers.enable(we),Le.viewport=new mt,C[we]=Le),Le.matrix.fromArray(Fe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Fe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(F.x,F.y,F.width,F.height),we===0&&(V.matrix.copy(Le.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ee===!0&&V.cameras.push(Le)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const we=f.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&p.init(we,r.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let we=0;we<xe.length;we++){const Fe=xe[we].camera;if(Fe){let F=u[Fe];F||(F=new Cl,u[Fe]=F);const Le=f.getCameraImage(Fe);F.sourceTexture=Le}}}}for(let xe=0;xe<y.length;xe++){const Ee=b[xe],ve=y[xe];Ee!==null&&ve!==void 0&&ve.update(Ee,J,c||a)}$&&$(Q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}const be=new Dl;be.setAnimationLoop(_e),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}}const Si=new Dn,xm=new Ze;function gm(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Tl(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,S,M,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),h(p,u)):u.isMeshStandardMaterial?(s(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,E)):u.isMeshMatcapMaterial?(s(p,u),x(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),g(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,S,M):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Xt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Xt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const S=e.get(u),M=S.envMap,E=S.envMapRotation;M&&(p.envMap.value=M,Si.copy(E),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),p.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(Si)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,S,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=M*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,S){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function g(p,u){const S=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _m(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const E=M.program;n.uniformBlockBinding(S,E)}function c(S,M){let E=r[S.id];E===void 0&&(x(S),E=h(S),r[S.id]=E,S.addEventListener("dispose",p));const y=M.program;n.updateUBOMapping(S,y);const b=e.render.frame;s[S.id]!==b&&(d(S),s[S.id]=b)}function h(S){const M=f();S.__bindingPointIndex=M;const E=i.createBuffer(),y=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,E),E}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=r[S.id],E=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,A=E.length;b<A;b++){const w=Array.isArray(E[b])?E[b]:[E[b]];for(let _=0,v=w.length;_<v;_++){const C=w[_];if(m(C,b,_,y)===!0){const V=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let P=0;for(let k=0;k<D.length;k++){const I=D[k],G=g(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,V+P,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,M,E,y){const b=S.value,A=M+"_"+E;if(y[A]===void 0)return typeof b=="number"||typeof b=="boolean"?y[A]=b:y[A]=b.clone(),!0;{const w=y[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return y[A]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function x(S){const M=S.uniforms;let E=0;const y=16;for(let A=0,w=M.length;A<w;A++){const _=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,C=_.length;v<C;v++){const V=_[v],D=Array.isArray(V.value)?V.value:[V.value];for(let P=0,k=D.length;P<k;P++){const I=D[P],G=g(I),z=E%y,K=z%G.boundary,ne=z+K;E+=K,ne!==0&&y-ne<G.storage&&(E+=y-ne),V.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=G.storage}}}const b=E%y;return b>0&&(E+=y-b),S.__size=E,S.__cache={},this}function g(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ge("WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const E=a.indexOf(M.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function u(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}const vm=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let zn=null;function Mm(){return zn===null&&(zn=new hr(vm,32,32,Uo,un),zn.minFilter=bt,zn.magFilter=bt,zn.wrapS=vn,zn.wrapT=vn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class bm{constructor(e={}){const{canvas:t=Bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=new Set([No,Io,Lo]),g=new Set([Pn,di,Br,zr,Po,Do]),p=new Uint32Array(4),u=new Int32Array(4);let S=null,M=null;const E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=Lt;let w=0,_=0,v=null,C=-1,V=null;const D=new mt,P=new mt;let k=null;const I=new Je(0);let G=0,z=t.width,K=t.height,ne=1,de=null,me=null;const $=new mt(0,0,z,K),_e=new mt(0,0,z,K);let be=!1;const Q=new Ii;let J=!1,xe=!1;const Ee=new Ze,ve=new ee,Te=new mt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function Fe(){return v===null?ne:1}let F=n;function Le(R,Y){return t.getContext(R,Y)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ro}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){const Y="webgl2";if(F=Le(Y,R),F===null)throw Le(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let Ie,et,Re,st,De,Be,N,T,U,H,B,L,X,j,te,ie,W,q,re,le,oe,ge,O,pe;function fe(){Ie=new Cp(F),Ie.init(),ge=new um(F,Ie),et=new Mp(F,Ie,e,ge),Re=new lm(F,Ie),et.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),st=new Lp(F),De=new K0,Be=new fm(F,Ie,Re,De,et,ge,st),N=new Sp(b),T=new Rp(b),U=new Fu(F),O=new _p(F,U),H=new Pp(F,U,st,O),B=new Ip(F,H,U,st),re=new Up(F,et,Be),ie=new bp(De),L=new $0(b,N,T,Ie,et,O,ie),X=new gm(b,De),j=new J0,te=new rm(Ie),q=new gp(b,N,T,Re,B,m,l),W=new om(b,B,et),pe=new _m(F,st,et,Re),le=new vp(F,Ie,st),oe=new Dp(F,Ie,st),st.programs=L.programs,b.capabilities=et,b.extensions=Ie,b.properties=De,b.renderLists=j,b.shadowMap=W,b.state=Re,b.info=st}fe();const ue=new mm(b,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(z,K,!1))},this.getSize=function(R){return R.set(z,K)},this.setSize=function(R,Y,se=!0){if(ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,K=Y,t.width=Math.floor(R*ne),t.height=Math.floor(Y*ne),se===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(z*ne,K*ne).floor()},this.setDrawingBufferSize=function(R,Y,se){z=R,K=Y,ne=se,t.width=Math.floor(R*se),t.height=Math.floor(Y*se),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,Y,se,ae){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,Y,se,ae),Re.viewport(D.copy($).multiplyScalar(ne).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,Y,se,ae){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,Y,se,ae),Re.scissor(P.copy(_e).multiplyScalar(ne).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){Re.setScissorTest(be=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,se=!0){let ae=0;if(R){let Z=!1;if(v!==null){const Me=v.texture.format;Z=x.has(Me)}if(Z){const Me=v.texture.type,Ae=g.has(Me),Pe=q.getClearColor(),Ce=q.getClearAlpha(),ze=Pe.r,Ve=Pe.g,Ne=Pe.b;Ae?(p[0]=ze,p[1]=Ve,p[2]=Ne,p[3]=Ce,F.clearBufferuiv(F.COLOR,0,p)):(u[0]=ze,u[1]=Ve,u[2]=Ne,u[3]=Ce,F.clearBufferiv(F.COLOR,0,u))}else ae|=F.COLOR_BUFFER_BIT}Y&&(ae|=F.DEPTH_BUFFER_BIT),se&&(ae|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),q.dispose(),j.dispose(),te.dispose(),De.dispose(),N.dispose(),T.dispose(),B.dispose(),O.dispose(),pe.dispose(),L.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Yo),ue.removeEventListener("sessionend",jo),mi.stop()};function he(R){R.preventDefault(),oc("WebGLRenderer: Context Lost."),A=!0}function ce(){oc("WebGLRenderer: Context Restored."),A=!1;const R=st.autoReset,Y=W.enabled,se=W.autoUpdate,ae=W.needsUpdate,Z=W.type;fe(),st.autoReset=R,W.enabled=Y,W.autoUpdate=se,W.needsUpdate=ae,W.type=Z}function ye(R){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){const Y=R.target;Y.removeEventListener("dispose",ke),at(Y)}function at(R){$e(R),De.remove(R)}function $e(R){const Y=De.get(R).programs;Y!==void 0&&(Y.forEach(function(se){L.releaseProgram(se)}),R.isShaderMaterial&&L.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,se,ae,Z,Me){Y===null&&(Y=Xe);const Ae=Z.isMesh&&Z.matrixWorld.determinant()<0,Pe=Hl(R,Y,se,ae,Z);Re.setMaterial(ae,Ae);let Ce=se.index,ze=1;if(ae.wireframe===!0){if(Ce=H.getWireframeAttribute(se),Ce===void 0)return;ze=2}const Ve=se.drawRange,Ne=se.attributes.position;let Ke=Ve.start*ze,ot=(Ve.start+Ve.count)*ze;Me!==null&&(Ke=Math.max(Ke,Me.start*ze),ot=Math.min(ot,(Me.start+Me.count)*ze)),Ce!==null?(Ke=Math.max(Ke,0),ot=Math.min(ot,Ce.count)):Ne!=null&&(Ke=Math.max(Ke,0),ot=Math.min(ot,Ne.count));const _t=ot-Ke;if(_t<0||_t===1/0)return;O.setup(Z,ae,Pe,se,Ce);let vt,ft=le;if(Ce!==null&&(vt=U.get(Ce),ft=oe,ft.setIndex(vt)),Z.isMesh)ae.wireframe===!0?(Re.setLineWidth(ae.wireframeLinewidth*Fe()),ft.setMode(F.LINES)):ft.setMode(F.TRIANGLES);else if(Z.isLine){let Oe=ae.linewidth;Oe===void 0&&(Oe=1),Re.setLineWidth(Oe*Fe()),Z.isLineSegments?ft.setMode(F.LINES):Z.isLineLoop?ft.setMode(F.LINE_LOOP):ft.setMode(F.LINE_STRIP)}else Z.isPoints?ft.setMode(F.POINTS):Z.isSprite&&ft.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Hr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))ft.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Oe=Z._multiDrawStarts,xt=Z._multiDrawCounts,tt=Z._multiDrawCount,Jt=Ce?U.get(Ce).bytesPerElement:1,Ni=De.get(ae).currentProgram.getUniforms();for(let Qt=0;Qt<tt;Qt++)Ni.setValue(F,"_gl_DrawID",Qt),ft.render(Oe[Qt]/Jt,xt[Qt])}else if(Z.isInstancedMesh)ft.renderInstances(Ke,_t,Z.count);else if(se.isInstancedBufferGeometry){const Oe=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,xt=Math.min(se.instanceCount,Oe);ft.renderInstances(Ke,_t,xt)}else ft.render(Ke,_t)};function qt(R,Y,se){R.transparent===!0&&R.side===It&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,Jr(R,Y,se),R.side=ui,R.needsUpdate=!0,Jr(R,Y,se),R.side=It):Jr(R,Y,se)}this.compile=function(R,Y,se=null){se===null&&(se=R),M=te.get(se),M.init(Y),y.push(M),se.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==se&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights();const ae=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Me=Z.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){const Pe=Me[Ae];qt(Pe,se,Z),ae.add(Pe)}else qt(Me,se,Z),ae.add(Me)}),M=y.pop(),ae},this.compileAsync=function(R,Y,se=null){const ae=this.compile(R,Y,se);return new Promise(Z=>{function Me(){if(ae.forEach(function(Ae){De.get(Ae).currentProgram.isReady()&&ae.delete(Ae)}),ae.size===0){Z(R);return}setTimeout(Me,10)}Ie.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let pn=null;function Gl(R){pn&&pn(R)}function Yo(){mi.stop()}function jo(){mi.start()}const mi=new Dl;mi.setAnimationLoop(Gl),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){pn=R,ue.setAnimationLoop(R),R===null?mi.stop():mi.start()},ue.addEventListener("sessionstart",Yo),ue.addEventListener("sessionend",jo),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Y),Y=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,Y,v),M=te.get(R,y.length),M.init(Y),y.push(M),Ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(Ee,Rn,Y.reversedDepth),xe=this.localClippingEnabled,J=ie.init(this.clippingPlanes,xe),S=j.get(R,E.length),S.init(),E.push(S),ue.enabled===!0&&ue.isPresenting===!0){const Me=b.xr.getDepthSensingMesh();Me!==null&&$s(Me,Y,-1/0,b.sortObjects)}$s(R,Y,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(de,me),we=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,we&&q.addToRenderList(S,R),this.info.render.frame++,J===!0&&ie.beginShadows();const se=M.state.shadowsArray;W.render(se,R,Y),J===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=S.opaque,Z=S.transmissive;if(M.setupLights(),Y.isArrayCamera){const Me=Y.cameras;if(Z.length>0)for(let Ae=0,Pe=Me.length;Ae<Pe;Ae++){const Ce=Me[Ae];Ko(ae,Z,R,Ce)}we&&q.render(R);for(let Ae=0,Pe=Me.length;Ae<Pe;Ae++){const Ce=Me[Ae];$o(S,R,Ce,Ce.viewport)}}else Z.length>0&&Ko(ae,Z,R,Y),we&&q.render(R),$o(S,R,Y);v!==null&&_===0&&(Be.updateMultisampleRenderTarget(v),Be.updateRenderTargetMipmap(v)),R.isScene===!0&&R.onAfterRender(b,R,Y),O.resetDefaultState(),C=-1,V=null,y.pop(),y.length>0?(M=y[y.length-1],J===!0&&ie.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?S=E[E.length-1]:S=null};function $s(R,Y,se,ae){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){ae&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);const Ae=B.update(R),Pe=R.material;Pe.visible&&S.push(R,Ae,Pe,se,Te.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const Ae=B.update(R),Pe=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Te.copy(Ae.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(Pe)){const Ce=Ae.groups;for(let ze=0,Ve=Ce.length;ze<Ve;ze++){const Ne=Ce[ze],Ke=Pe[Ne.materialIndex];Ke&&Ke.visible&&S.push(R,Ae,Ke,se,Te.z,Ne)}}else Pe.visible&&S.push(R,Ae,Pe,se,Te.z,null)}}const Me=R.children;for(let Ae=0,Pe=Me.length;Ae<Pe;Ae++)$s(Me[Ae],Y,se,ae)}function $o(R,Y,se,ae){const{opaque:Z,transmissive:Me,transparent:Ae}=R;M.setupLightsView(se),J===!0&&ie.setGlobalState(b.clippingPlanes,se),ae&&Re.viewport(D.copy(ae)),Z.length>0&&Zr(Z,Y,se),Me.length>0&&Zr(Me,Y,se),Ae.length>0&&Zr(Ae,Y,se),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ko(R,Y,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[ae.id]===void 0&&(M.state.transmissionRenderTarget[ae.id]=new $n(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?un:Pn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const Me=M.state.transmissionRenderTarget[ae.id],Ae=ae.viewport||D;Me.setSize(Ae.z*b.transmissionResolutionScale,Ae.w*b.transmissionResolutionScale);const Pe=b.getRenderTarget(),Ce=b.getActiveCubeFace(),ze=b.getActiveMipmapLevel();b.setRenderTarget(Me),b.getClearColor(I),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),we&&q.render(se);const Ve=b.toneMapping;b.toneMapping=fi;const Ne=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),J===!0&&ie.setGlobalState(b.clippingPlanes,ae),Zr(R,se,ae),Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ot=0,_t=Y.length;ot<_t;ot++){const vt=Y[ot],{object:ft,geometry:Oe,material:xt,group:tt}=vt;if(xt.side===It&&ft.layers.test(ae.layers)){const Jt=xt.side;xt.side=Xt,xt.needsUpdate=!0,Zo(ft,se,ae,Oe,xt,tt),xt.side=Jt,xt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me))}b.setRenderTarget(Pe,Ce,ze),b.setClearColor(I,G),Ne!==void 0&&(ae.viewport=Ne),b.toneMapping=Ve}function Zr(R,Y,se){const ae=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Me=R.length;Z<Me;Z++){const Ae=R[Z],{object:Pe,geometry:Ce,group:ze}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&ae!==null&&(Ve=ae),Pe.layers.test(se.layers)&&Zo(Pe,Y,se,Ce,Ve,ze)}}function Zo(R,Y,se,ae,Z,Me){R.onBeforeRender(b,Y,se,ae,Z,Me),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(b,Y,se,ae,R,Me),Z.transparent===!0&&Z.side===It&&Z.forceSinglePass===!1?(Z.side=Xt,Z.needsUpdate=!0,b.renderBufferDirect(se,Y,ae,Z,R,Me),Z.side=ui,Z.needsUpdate=!0,b.renderBufferDirect(se,Y,ae,Z,R,Me),Z.side=It):b.renderBufferDirect(se,Y,ae,Z,R,Me),R.onAfterRender(b,Y,se,ae,Z,Me)}function Jr(R,Y,se){Y.isScene!==!0&&(Y=Xe);const ae=De.get(R),Z=M.state.lights,Me=M.state.shadowsArray,Ae=Z.state.version,Pe=L.getParameters(R,Z.state,Me,Y,se),Ce=L.getProgramCacheKey(Pe);let ze=ae.programs;ae.environment=R.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(R.isMeshStandardMaterial?T:N).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",ke),ze=new Map,ae.programs=ze);let Ve=ze.get(Ce);if(Ve!==void 0){if(ae.currentProgram===Ve&&ae.lightsStateVersion===Ae)return Qo(R,Pe),Ve}else Pe.uniforms=L.getUniforms(R),R.onBeforeCompile(Pe,b),Ve=L.acquireProgram(Pe,Ce),ze.set(Ce,Ve),ae.uniforms=Pe.uniforms;const Ne=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=ie.uniform),Qo(R,Pe),ae.needsLights=Xl(R),ae.lightsStateVersion=Ae,ae.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.lightProbe.value=Z.state.probe,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.directionalShadowMap.value=Z.state.directionalShadowMap,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotShadowMap.value=Z.state.spotShadowMap,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMap.value=Z.state.pointShadowMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=Ve,ae.uniformsList=null,Ve}function Jo(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=Ds.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Qo(R,Y){const se=De.get(R);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Hl(R,Y,se,ae,Z){Y.isScene!==!0&&(Y=Xe),Be.resetTextureUnits();const Me=Y.fog,Ae=ae.isMeshStandardMaterial?Y.environment:null,Pe=v===null?b.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Pi,Ce=(ae.isMeshStandardMaterial?T:N).get(ae.envMap||Ae),ze=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ve=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ne=!!se.morphAttributes.position,Ke=!!se.morphAttributes.normal,ot=!!se.morphAttributes.color;let _t=fi;ae.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(_t=b.toneMapping);const vt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ft=vt!==void 0?vt.length:0,Oe=De.get(ae),xt=M.state.lights;if(J===!0&&(xe===!0||R!==V)){const kt=R===V&&ae.id===C;ie.setState(ae,R,kt)}let tt=!1;ae.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==xt.state.version||Oe.outputColorSpace!==Pe||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==Ce||ae.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==ze||Oe.vertexTangents!==Ve||Oe.morphTargets!==Ne||Oe.morphNormals!==Ke||Oe.morphColors!==ot||Oe.toneMapping!==_t||Oe.morphTargetsCount!==ft)&&(tt=!0):(tt=!0,Oe.__version=ae.version);let Jt=Oe.currentProgram;tt===!0&&(Jt=Jr(ae,Y,Z));let Ni=!1,Qt=!1,xr=!1;const gt=Jt.getUniforms(),Yt=Oe.uniforms;if(Re.useProgram(Jt.program)&&(Ni=!0,Qt=!0,xr=!0),ae.id!==C&&(C=ae.id,Qt=!0),Ni||V!==R){Re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(F,"projectionMatrix",R.projectionMatrix),gt.setValue(F,"viewMatrix",R.matrixWorldInverse);const jt=gt.map.cameraPosition;jt!==void 0&&jt.setValue(F,ve.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&gt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&gt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,Qt=!0,xr=!0)}if(Z.isSkinnedMesh){gt.setOptional(F,Z,"bindMatrix"),gt.setOptional(F,Z,"bindMatrixInverse");const kt=Z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),gt.setValue(F,"boneTexture",kt.boneTexture,Be))}Z.isBatchedMesh&&(gt.setOptional(F,Z,"batchingTexture"),gt.setValue(F,"batchingTexture",Z._matricesTexture,Be),gt.setOptional(F,Z,"batchingIdTexture"),gt.setValue(F,"batchingIdTexture",Z._indirectTexture,Be),gt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&gt.setValue(F,"batchingColorTexture",Z._colorsTexture,Be));const cn=se.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&re.update(Z,se,Jt),(Qt||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,gt.setValue(F,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Yt.envMap.value=Ce,Yt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&(Yt.envMapIntensity.value=Y.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Mm()),Qt&&(gt.setValue(F,"toneMappingExposure",b.toneMappingExposure),Oe.needsLights&&Wl(Yt,xr),Me&&ae.fog===!0&&X.refreshFogUniforms(Yt,Me),X.refreshMaterialUniforms(Yt,ae,ne,K,M.state.transmissionRenderTarget[R.id]),Ds.upload(F,Jo(Oe),Yt,Be)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ds.upload(F,Jo(Oe),Yt,Be),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&gt.setValue(F,"center",Z.center),gt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),gt.setValue(F,"normalMatrix",Z.normalMatrix),gt.setValue(F,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const kt=ae.uniformsGroups;for(let jt=0,Ks=kt.length;jt<Ks;jt++){const xi=kt[jt];pe.update(xi,Jt),pe.bind(xi,Jt)}}return Jt}function Wl(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Xl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(R,Y,se){const ae=De.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),De.get(R.texture).__webglTexture=Y,De.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const se=De.get(R);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0};const ql=F.createFramebuffer();this.setRenderTarget=function(R,Y=0,se=0){v=R,w=Y,_=se;let ae=!0,Z=null,Me=!1,Ae=!1;if(R){const Ce=De.get(R);if(Ce.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(F.FRAMEBUFFER,null),ae=!1;else if(Ce.__webglFramebuffer===void 0)Be.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Be.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ne=R.depthTexture;if(Ce.__boundDepthTexture!==Ne){if(Ne!==null&&De.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(R)}}const ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ae=!0);const Ve=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?Z=Ve[Y][se]:Z=Ve[Y],Me=!0):R.samples>0&&Be.useMultisampledRTT(R)===!1?Z=De.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?Z=Ve[se]:Z=Ve,D.copy(R.viewport),P.copy(R.scissor),k=R.scissorTest}else D.copy($).multiplyScalar(ne).floor(),P.copy(_e).multiplyScalar(ne).floor(),k=be;if(se!==0&&(Z=ql),Re.bindFramebuffer(F.FRAMEBUFFER,Z)&&ae&&Re.drawBuffers(R,Z),Re.viewport(D),Re.scissor(P),Re.setScissorTest(k),Me){const Ce=De.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,se)}else if(Ae){const Ce=Y;for(let ze=0;ze<R.textures.length;ze++){const Ve=De.get(R.textures[ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,se,Ce)}}else if(R!==null&&se!==0){const Ce=De.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,se)}C=-1},this.readRenderTargetPixels=function(R,Y,se,ae,Z,Me,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){Re.bindFramebuffer(F.FRAMEBUFFER,Ce);try{const ze=R.textures[Pe],Ve=ze.format,Ne=ze.type;if(!et.textureFormatReadable(Ve)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ne)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-ae&&se>=0&&se<=R.height-Z&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(Y,se,ae,Z,ge.convert(Ve),ge.convert(Ne),Me))}finally{const ze=v!==null?De.get(v).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,Y,se,ae,Z,Me,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(Y>=0&&Y<=R.width-ae&&se>=0&&se<=R.height-Z){Re.bindFramebuffer(F.FRAMEBUFFER,Ce);const ze=R.textures[Pe],Ve=ze.format,Ne=ze.type;if(!et.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ke),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(Y,se,ae,Z,ge.convert(Ve),ge.convert(Ne),0);const ot=v!==null?De.get(v).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,ot);const _t=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zf(F,_t,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.deleteBuffer(Ke),F.deleteSync(_t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,se=0){const ae=Math.pow(2,-se),Z=Math.floor(R.image.width*ae),Me=Math.floor(R.image.height*ae),Ae=Y!==null?Y.x:0,Pe=Y!==null?Y.y:0;Be.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,Ae,Pe,Z,Me),Re.unbindTexture()};const Yl=F.createFramebuffer(),jl=F.createFramebuffer();this.copyTextureToTexture=function(R,Y,se=null,ae=null,Z=0,Me=null){Me===null&&(Z!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Z,Z=0):Me=0);let Ae,Pe,Ce,ze,Ve,Ne,Ke,ot,_t;const vt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(se!==null)Ae=se.max.x-se.min.x,Pe=se.max.y-se.min.y,Ce=se.isBox3?se.max.z-se.min.z:1,ze=se.min.x,Ve=se.min.y,Ne=se.isBox3?se.min.z:0;else{const cn=Math.pow(2,-Z);Ae=Math.floor(vt.width*cn),Pe=Math.floor(vt.height*cn),R.isDataArrayTexture?Ce=vt.depth:R.isData3DTexture?Ce=Math.floor(vt.depth*cn):Ce=1,ze=0,Ve=0,Ne=0}ae!==null?(Ke=ae.x,ot=ae.y,_t=ae.z):(Ke=0,ot=0,_t=0);const ft=ge.convert(Y.format),Oe=ge.convert(Y.type);let xt;Y.isData3DTexture?(Be.setTexture3D(Y,0),xt=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Be.setTexture2DArray(Y,0),xt=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(Y,0),xt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);const tt=F.getParameter(F.UNPACK_ROW_LENGTH),Jt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=F.getParameter(F.UNPACK_SKIP_PIXELS),Qt=F.getParameter(F.UNPACK_SKIP_ROWS),xr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);const gt=R.isDataArrayTexture||R.isData3DTexture,Yt=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const cn=De.get(R),kt=De.get(Y),jt=De.get(cn.__renderTarget),Ks=De.get(kt.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,jt.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let xi=0;xi<Ce;xi++)gt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(R).__webglTexture,Z,Ne+xi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(Y).__webglTexture,Me,_t+xi)),F.blitFramebuffer(ze,Ve,Ae,Pe,Ke,ot,Ae,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||De.has(R)){const cn=De.get(R),kt=De.get(Y);Re.bindFramebuffer(F.READ_FRAMEBUFFER,Yl),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,jl);for(let jt=0;jt<Ce;jt++)gt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,Z,Ne+jt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,Z),Yt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,Me,_t+jt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,Me),Z!==0?F.blitFramebuffer(ze,Ve,Ae,Pe,Ke,ot,Ae,Pe,F.COLOR_BUFFER_BIT,F.NEAREST):Yt?F.copyTexSubImage3D(xt,Me,Ke,ot,_t+jt,ze,Ve,Ae,Pe):F.copyTexSubImage2D(xt,Me,Ke,ot,ze,Ve,Ae,Pe);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yt?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(xt,Me,Ke,ot,_t,Ae,Pe,Ce,ft,Oe,vt.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,Me,Ke,ot,_t,Ae,Pe,Ce,ft,vt.data):F.texSubImage3D(xt,Me,Ke,ot,_t,Ae,Pe,Ce,ft,Oe,vt):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,Ke,ot,Ae,Pe,ft,Oe,vt.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,Ke,ot,vt.width,vt.height,ft,vt.data):F.texSubImage2D(F.TEXTURE_2D,Me,Ke,ot,Ae,Pe,ft,Oe,vt);F.pixelStorei(F.UNPACK_ROW_LENGTH,tt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Jt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,xr),Me===0&&Y.generateMipmaps&&F.generateMipmap(xt),Re.unbindTexture()},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&Be.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Be.setTextureCube(R,0):R.isData3DTexture?Be.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Be.setTexture2DArray(R,0):Be.setTexture2D(R,0),Re.unbindTexture()},this.resetState=function(){w=0,_=0,v=null,Re.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const{sin:rn,cos:Ss,abs:Ri,max:Sm,min:Fl,hypot:Nr}=Math;function Ln(i=872){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ym=i=>Fl(Sm(i,0),1);function it(i,e,t){const n=ym((t-i)/(e-i));return n*n*(3-2*n)}const on=(i,e,t)=>i+(e-i)*t;function hn(i){return 2-3.1*rn(i*.118)+it(6,34,Ri(i))*(6.8*rn(i*.077)+3.7*rn(i*.161))}function Yn(i){return 3.54+.36*rn(.258*i)+.28*rn(.68*i)+it(8,20,Ri(i))*(.6+1.2*rn(.14*i))}function Ut(i,e){const t=Ri(i-hn(e))-Yn(e),n=Nr(i,e),r=rn(.28*i+.18*e)*Ss(e*.243-.095*i),s=rn(i*.93+e*.74)*Ss(e*.88-i*.7),a=.028*s+.014*rn(i*1.31-e*1.22)+.007*rn(i*2.76+e*2.2),o=-.88+.137*r+.06*s;if(t<0)return o*it(0,-2.7,t)+a*it(0,-.6,t);const l=it(0,1.87+.45*r,t);let c=(.82+.17*r+.12*rn(.25*i+.317*e))*l+a*it(0,.43,t);const h=.5+.215*rn(i*.089+e*.063)+.175*Ss(e*.136-i*.064)+.09*Ss(i*.245+e*.1);return c+=it(3,18,t)*it(9,30,n)*h*2.85,c+=it(8,60,t)*it(17,84,n)*(6+h*20+3.5*rn(e*.061+i*.03)),c+=it(23,110,t)*it(45,150,n)*(15+h*21),c=on(c,.82,(1-it(.48,2.3,Ri(e)))*it(.17,1.24,t)*(1-it(5.2,7,Ri(i-2)))),c=on(c,.94,1-it(3.9,6.8,Nr(i-12,e+6))),c=on(c,.93,1-it(2.5,4,Nr(i+10,e-3))),c}function Da(...i){const e=new Pl(i.map(([t,n])=>new ee(t,0,n)));return e.getSpacedPoints(Math.ceil(e.getLength()/.34)).map(t=>[t.x,t.z])}const Wn=[...Da([-8.8,53],[-11.4,45],[-9.6,36],[-13.3,29],[-10.7,22],[-9.1,17],[-7,12],[-6.45,8.1],[-5.8,4.6],[-5.15,1.3],[-4.24,.27],[-3,0]).slice(0,-1),...Da([-3,0],[7,0]).slice(0,-1),...Da([7,0],[8.55,-.24],[10,-2],[11,-4],[12,-6])];function Di(i,e){if(e>55||e<-8||i<-16||i>14)return 99;let t=1e5;for(let n=0;n<Wn.length;n++){const r=Wn[n],s=r[1]-e,a=r[0]-i;t=Fl(t,a*a+s*s)}return Math.sqrt(t)}function Em(i,e){return!(Ri(i-hn(e))<Yn(e)+.54||Di(i,e)<1.48||Nr(i-12,e+6)<4.4||Nr(i+10,e-3)<2.5||i>-5.3&&i<9.6&&Ri(e)<1.9)}const{sin:Qi,cos:Tr,hypot:er,min:Tm,max:ys,abs:Zc}=Math,Es=kf.clamp,Jc=i=>new Pl(i.map(e=>new ee(...e))),tr=[["花径初晴",13,60,[[-6.42,2.53,11],[-6.04,2.24,8.5],[-5.74,2.1,5.1],[-5.08,2.27,1.53],[-3.36,2.31,.1]],[[1.24,3.06,0],[.42,2.8,0],[-1.25,2.31,-.65],[1,2.61,-.42],[4.55,3.16,-.6]]],["树下小酌",10,49,[[-7.21,2.13,4.96],[-7.46,2.03,3.55],[-7.8,2.32,2.46],[-8.35,2.54,1.28]],[[-10,1.92,3],[-10,1.86,3],[-10,1.85,3],[-10,2.06,3.12]]],["溪上落英",15,63,[[-.99,.44,9.4],[-.28,.27,6.5],[1.42,.43,2.1],[2.05,.47,0],[2.82,.38,-2.4],[3.71,.67,-5.55],[4.5,1.26,-8]],[[2.4,1.24,.3],[2.1,.72,-.3],[3.4,.62,-5],[4.1,.67,-8],[5.06,.74,-10],[5.95,1.35,-11.8],[9,2.43,-12.7]]],["檐角听风",14,59,[[7.52,3.39,1.16],[6.03,4.01,-1.48],[4.72,4.83,-4.15],[4.5,4.71,-7.02],[4.18,4.06,-9.33]],[[11.94,3.78,-6],[12,4.01,-6],[12,4.53,-6],[12,4.42,-6],[12.4,3.94,-6]]],["花间照影",11,53,[[-5.66,2.53,11.56],[-5.2,2.01,10.87],[-4.7,1.52,9.96],[-4.21,1.16,8.56]],[[-3.78,3.81,10.23],[-3.02,3.51,9.21],[-1.67,2.6,7.49],[1.97,1.66,2.94]]],["云开十里",23,57,[[.05,1.24,6.2],[-.67,4.53,8.74],[-2.39,8.6,11.14],[-6.83,14.92,17.79],[-11.44,22.04,26.9],[-16.13,31.63,37.5],[-22.13,40.5,45]],[[2.6,2.06,-.21],[2.61,2.58,.02],[3.66,3.5,-1.7],[4.4,5.39,-4.52],[5.02,9.13,-9.27],[6,12.12,-17.5],[7.66,18.35,-29.3]]]].map(([i,e,t,n,r])=>({name:i,duration:e,fov:t,eye:Jc(n),target:Jc(r)}));function wm(i,e,t,n){const{camera:r,renderer:s}=i,a=s.domElement,o=new Set,l=new je,c=new ee,h=[[-6.42,e.floor(-6.42,11)+1.58,11,1.24,3.06,0],[-7.5,e.floor(-7.5,5.33)+1.58,5.33,-10,1.84,3],[2,3.86,0,12,3.96,-6],[12,2.94,-6,2,2.18,.1],[-.48,1.36,6.67,1.67,1.44,0],[-12,22,29,4,9,-8]];let f="walk",d=0,m=0,x=0,g=!1,p=0,u=0,S=-1,M=-1,E=61,y,b=!0,A,w,_,v;const C=t.trees.filter($=>er($.x,$.z)<93),V=($,_e)=>{var be;return e.collides($,_e)||((be=n.collides)==null?void 0:be.call(n,$,_e))||C.some(Q=>($-Q.x)**2+(_e-Q.z)**2<(Q.r+.18)**2)};r.rotation.order="YXZ";const D=document.getElementById("transition"),P=document.getElementById("stick");function k($,_e,be,Q,J,xe,Ee=61){r.position.set($,_e,be),r.lookAt(Q,J,xe),d=r.rotation.y,m=r.rotation.x,r.fov=E=Ee,r.updateProjectionMatrix(),b=!0,c.setScalar(0)}function I(){o.clear(),l.set(0,0),c.setScalar(0),M=S=-1,P.firstElementChild.style.transform=""}function G($){if(f!==$){if(I(),f==="film"&&(k(...y),D.style.opacity="0"),$==="film"){const _e=r.position.clone(),be=r.getWorldDirection(new ee);y=[..._e.toArray(),..._e.add(be).toArray(),E],p=u=0,document.pointerLockElement&&document.exitPointerLock()}else if($==="walk"){let{x:_e,z:be}=r.position;if(er(_e,be)>78||V(_e,be)){let Q=!1;for(let J=0;J<170;J++){const xe=2.4*J,Ee=.29*Math.sqrt(J),ve=_e+Ee*Qi(xe),Te=be+Ee*Tr(xe);if(er(ve,Te)<78&&!V(ve,Te)){_e=ve,be=Te,Q=!0;break}}Q||(_e=-6.42,be=11)}r.position.set(_e,e.floor(_e,be)+1.58,be)}f=$,b=!0}}function z($){G($===5||$===4?"fly":"walk"),I(),k(...h[$])}function K($,_e){const be=tr[$],Q=_e,J=Q*.58+.42*(Q*Q*(3-2*Q));be.eye.getPointAt(J,r.position),r.lookAt(be.target.getPointAt(J)),r.fov=be.fov-2.35*J+ys(0,1-r.aspect)*21,r.updateProjectionMatrix();const xe=Math.min(Q*be.duration,(1-Q)*be.duration);D.style.opacity=String(1-it(.02,.76,xe))}function ne($){if(f==="film")u+=$,u>=tr[p].duration&&(u-=tr[p].duration,p=(p+1)%tr.length,b=!0),K(p,u/tr[p].duration);else{const be=+o.has("KeyA"),J=+o.has("KeyD")-be+l.x,xe=+o.has("KeyS")-o.has("KeyW")+l.y,Ee=+(o.has("KeyE")||o.has("Space"))-+(o.has("KeyQ")||o.has("ControlLeft")),ve=o.has("ShiftLeft")||o.has("ShiftRight"),Te=f==="fly",Xe=(ve?2.35:1)*(Te?4.15:1.86)/ys(1,er(J,xe,Te?Ee:0));d+=$*1.48*(+o.has("ArrowLeft")-o.has("ArrowRight")),m=Es(m+$*1.23*(+o.has("ArrowUp")-o.has("ArrowDown")),-1.51,1.51);const we=xe*(Te?Tr(m):1),Fe=1-Math.exp(-$*13.5);c.lerp(new ee(J*Tr(d)+we*Qi(d),Te?Ee-xe*Qi(m):0,-J*Qi(d)+we*Tr(d)).multiplyScalar(Xe),Fe),c.lengthSq()<1e-5&&c.setScalar(0);const F=r.position;let Le=c.length()*$;const Ie=Math.ceil(Le/.067);for(let st=0;st<Ie;st++){const De=F.x+c.x*$/Ie,Be=F.z+c.z*$/Ie;if(Te)er(De,Be)<99&&(F.x=De,F.z=Be),F.y=Es(F.y+c.y*$/Ie,Math.max(.16,Ut(F.x,F.z)+.24),86);else{const N=(T,U)=>er(T,U)<78&&!V(T,U)&&Zc(e.floor(F.x,F.z)-e.floor(T,U))<.37;N(De,F.z)&&(F.x=De),N(F.x,Be)&&(F.z=Be)}}x+=Le*4.15;const et=Te||g?0:Tm(1,c.length()*.62);Te||(F.y+=(e.floor(F.x,F.z)+1.58+.026*et*Qi(x)-F.y)*(1-Math.exp(-$*26))),r.rotation.set(m+.002*et*Tr(x),d,.0039*et*Qi(x*.5),"YXZ");const Re=E+ys(0,1-r.aspect)*21;Zc(r.fov-Re)>.002&&(r.fov=Re,r.updateProjectionMatrix())}const _e=b;return b=!1,_e}function de($,_e,be){d-=$*be,m=Es(m-_e*be,-1.51,1.51)}a.addEventListener("pointerdown",$=>{f==="film"||$.button!==0||document.pointerLockElement||(a.setPointerCapture($.pointerId),A=$.clientX,w=$.clientY,S=$.pointerId)}),a.addEventListener("dblclick",()=>{var $;f!=="film"&&a.requestPointerLock&&(($=a.requestPointerLock())==null||$.catch(()=>{}))}),addEventListener("pointermove",$=>{f!=="film"&&(document.pointerLockElement===a?de($.movementX,$.movementY,.0021):$.pointerId===S?(de($.clientX-A,$.clientY-w,1.88/ys(530,innerHeight)),A=$.clientX,w=$.clientY):$.pointerId===M&&(l.set($.clientX-_,$.clientY-v).multiplyScalar(1/31).clampLength(0,1),P.firstElementChild.style.transform="translate("+l.x*31+"px,"+l.y*31+"px)"))});const me=$=>{var _e;$.pointerId===S&&(S=-1),$.pointerId===M&&(M=-1,l.set(0,0),P.firstElementChild.style.transform=""),(_e=$.target.dataset)!=null&&_e.key&&o.delete($.target.dataset.key)};return addEventListener("pointerup",me),addEventListener("pointercancel",me),P.onpointerdown=$=>{M=$.pointerId,_=$.clientX,v=$.clientY,P.setPointerCapture(M)},document.querySelectorAll("[data-key]").forEach($=>$.onpointerdown=_e=>{$.setPointerCapture(_e.pointerId),o.add($.dataset.key)}),a.onwheel=$=>{f!=="film"&&(E=Es(E+$.deltaY*.027,32,81))},addEventListener("keydown",$=>{$.ctrlKey||$.metaKey||$.altKey||$.target.tagName==="INPUT"||["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","ShiftLeft","ShiftRight","ControlLeft"].includes($.code)&&($.preventDefault(),f!=="film"&&o.add($.code))}),addEventListener("keyup",$=>o.delete($.code)),addEventListener("blur",I),z(0),{get mode(){return f},setMode:G,jump:z,place:k,update:ne,frameShot:K,shots:tr,toggleBobbing($){g=!$},get shot(){return p},clear:I}}function Am(i){const e=Ln(3471),t=[0,0,0],n=[];for(let x=0;x<10;x++){const g=x*Math.PI*.2,p=Math.cos(g),u=Math.sin(g)*(.77+p*.23);t.push(u,.25*u*u+.16*p*p,p-(x===0?.16:0)),n.push(0,1+x,1+(x+1)%10)}const r=[];function s(x,g){const p=new Uu;p.setAttribute("position",new lt(t,3)),p.setIndex(n);const u=[];for(let E=0;E<x;E++)if(g)u.push(e()*2-1,e(),e(),e());else{const y=e()*6.283,b=Math.sqrt(e())*(e()<.63?22:52),A=b*Math.cos(y)-3,w=b*Math.sin(y)+6;u.push(A,Math.max(Ut(A,w),0),w,e())}p.setAttribute("seed",new zs(new Float32Array(u),4)),p.instanceCount=x;const S=new Vt({side:It,uniforms:{clock:i.windTime,sun:{value:i.sunDir}},vertexShader:`
        uniform float clock;
        uniform vec3 sun;
        attribute vec4 seed;
        varying vec3 tint;
        varying vec2 petal;
        mat2 turn(float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c);}
        void main(){
          float r=seed.w,t=clock,phase=628.3*r;
          petal=position.xz;
          vec3 p=position,center;
          float amp=fract(r*87.3);
          float size=.011+.012*amp;
          float glow=.84;
          ${g?`
          float z=mod(seed.z*90.+(.158+.08*amp)*t,90.)-45.;
          float x=2.-3.1*sin(.118*z)+smoothstep(6.,34.,abs(z))*(6.8*sin(z*.077)+3.7*sin(z*.161));
          float w=3.54+.36*sin(.258*z)+.28*sin(.68*z)+smoothstep(8.,20.,abs(z))*(.6+1.2*sin(.14*z));
          center=vec3(x+seed.x*w*.954+.057*sin(t*.57+phase),.009+.002*sin(t*1.4+phase),z);
          p.xz=turn(t*.34+phase+.36*cos(.77*t+phase))*p.xz;
          glow+=.24*sin(center.x*4.+center.z)*sin(center.z*2.2);
          `:`
          float f=fract(phase+t*(.036+.035*amp));
          float breeze=sin(seed.x*.78+seed.z*.43-t*1.64);
          float swirl=phase+t*(1.12+amp*.91);
          center=seed.xyz+vec3(
            (f-.5)*(3.+amp*3.)+.32*cos(swirl)+.12*breeze,
            (1.-f)*(5.2+amp*3.)+.19*sin(swirl*.77)+.1*breeze,
            .39*sin(swirl*.93)+f*.87);
          p.xz=turn(swirl*2.2)*p.xz;
          p.xy=turn(phase+swirl*.87+sin(swirl))*p.xy;
          p.yz=turn(.8+cos(swirl*1.3))*p.yz;
          size*=smoothstep(0.,.07,f)*(1.-smoothstep(.945,1.,f));
          size*=smoothstep(.065,.62,length(cameraPosition-center));
          glow+=.66*pow(max(0.,dot(normalize(center-cameraPosition),sun)),3.)+.34*cos(swirl*2.);
          `}
          tint=mix(vec3(.96,.109,.187),vec3(1.,.83,.85),fract(r*191.27))*glow;
          tint=mix(tint,vec3(.65,.73,.85),smoothstep(15.,67.,distance(cameraPosition,center)));
          gl_Position=projectionMatrix*viewMatrix*vec4(center+p*size,1.);
        }`,fragmentShader:`
        varying vec3 tint;
        varying vec2 petal;
        void main(){
          float vein=pow(abs(cos(atan(petal.x,petal.y+1.03)*15.)),18.);
          gl_FragColor=vec4(tint*mix(vec3(1.,.31,.4),vec3(1.4,1.07,1.03),smoothstep(-.94,.77,petal.y))*(1.+.105*vein),1.);
        }`}),M=new Et(p,S);M.name=g?"逐水落花":"飞花",M.frustumCulled=!1,M.layers.set(1),i.scene.add(M),r.push([p,x])}s(6840,!1),s(2410,!0);const a=document.createElement("canvas");a.width=256,a.height=256;const o=a.getContext("2d"),l=o.createRadialGradient(44,153,3,49,144,173);l.addColorStop(0,"#764122"),l.addColorStop(.37,"#ffb83d"),l.addColorStop(.71,"#fff0af"),l.addColorStop(.83,"#ec9c4f"),l.addColorStop(1,"#291c17"),o.beginPath(),o.moveTo(12,118),o.bezierCurveTo(48,35,236,-7,237,23),o.bezierCurveTo(223,94,201,126,161,139),o.bezierCurveTo(209,190,151,251,109,232),o.bezierCurveTo(52,222,42,172,12,118),o.fillStyle=l,o.fill(),o.strokeStyle="#251b16",o.lineWidth=10,o.stroke(),o.clip();for(let x=0;x<16;x++){const g=(x-4)*.14;o.beginPath(),o.moveTo(14,132),o.lineTo(14+260*Math.cos(g),132+260*Math.sin(g)),o.strokeStyle="#3b2316a1",o.lineWidth=2,o.stroke()}for(let x=0;x<8;x++)o.fillStyle="#fffae4",o.beginPath(),o.arc(214-x*7,38+x*11,4,0,Math.PI*2),o.fill();const c=new Vo(a);c.colorSpace=Lt;const h=new Xs({map:c,side:It,alphaTest:.38}),f=new qs({color:3613981,roughness:.61}),d=[[-5.8,2.01,7.2],[-9.4,2.25,2.4],[7,2.04,-3.1],[.6,1.34,5.6],[-8,2.6,18.2],[11.6,2.83,-8]].map((x,g)=>{const p=new Rr,u=[];for(const M of[-1,1]){const E=new pr(.061,.057);E.rotateX(-Math.PI*.5),E.translate(.028,0,0);const y=new Et(E,h);y.scale.x=M,y.layers.set(1),p.add(y),u.push(y)}const S=new Et(new jr(1,8,6),f);return S.scale.set(.003,.003,.021),S.layers.set(1),p.add(S),i.scene.add(p),{pos:x,b:p,wings:u,k:g*67.95}});function m(x,g){for(const[p,u]of r)p.instanceCount=Math.floor(u*[.48,.82,1][g]);for(const{pos:p,b:u,wings:S,k:M}of d){const E=x*.54+M,y=.29+.93*Math.sin(36*x+M+2*Math.sin(4*x+M));u.position.set(p[0]+1.56*Math.sin(E)+.16*Math.sin(E*4.3),p[1]+.47*Math.cos(2.3*E)+.053*Math.sin(x*6.7+M),p[2]+1.4*Math.cos(E*.87)),u.rotation.set(.25*Math.sin(E*3),Math.atan2(-Math.cos(E),.87*Math.sin(.87*E)),Math.sin(E*2.7)*.37),S[0].rotation.z=-y,S[1].rotation.z=y}}return{update:m}}const{min:Ol,max:Pr,hypot:Qc,sin:ci,PI:Rm,exp:Vs}=Math,el=2*Rm,Cm=(i,e=0,t=1)=>Ol(t,Pr(e,i));function tl(i,e,t,n){const r=Ln(e),s=24e3,a=i.createBuffer(1,Math.round(s*t),s),o=a.getChannelData(0),l=o.length,c=Float32Array.from({length:4096},(g,p)=>ci(el*p/4096)),h=Ln(e+839);function f(g,p,u,S,M){const E=Math.floor(g*s)%l,y=Math.ceil(4.6*s*S),b=Vs(-1/(s*S)),A=Vs(-1/(s*S*1.5)),w=4096*p/s,_=1/(s*(45e-5+97e-5*r())),v=n?.31:.11;let C=u,V=w*M,D=0,P=0,k=0;for(let I=0;I<y;I++){const G=E+I;D+=w-V;const z=h()*2-1;P=.39*P+.61*(z+k),k=z,o[G<l?G:G-l]+=(c[D&4095]+v*P)*C*Ol(1,I*_),C*=b,V*=A}}const d=Math.round(t*(n?24:61));for(let g=0;g<d;g++){const p=r()*t,u=el*p/t,S=.8+.15*ci(u*5)+.17*ci(u*13+1)+.11*ci(u*23-2),M=n?1240*2.42**r():624*2.27**r(),E=S*(.59+.46*r()**2),y=.045+.125*r(),b=n?3+Math.floor(6*r()):5+Math.floor(9*r());for(let A=0;A<b;A++){const w=M*(.73+.82*r())*(1+.21*A/b),_=(.5+.59*r())*(1350/w)**.24;f(p+y*r()**1.7,w,E*_*(.33+.7*r()),(.003+.0058*r())*_,.015+.085*r())}if(n&&r()<.117){const A=890+870*r();f(p,A,.93*E,.008+.006*r(),.052+.125*r()),f(p+.009+.008*r(),A*(1.42+.66*r()),.52*E,.006,.092)}}let m=0;for(const g of o)m+=g*g;const x=.065/Math.sqrt(m/l);for(let g=0;g<l;g++)o[g]*=x;return a}function Pm(){const i=Ln(28216);let e,t,n,r,s,a,o,l,c,h,f=!1,d,m=0,x=-1;function g(w,_){const v=e.createGain();return v.gain.value=_,v.connect(w),v}function p(w,_,v,C=.67){const V=e.createBiquadFilter();return V.type=_,V.frequency.value=v,V.Q.value=C,V.connect(w),V}function u(w,_){const v=e.createStereoPanner();return v.pan.value=_,v.connect(w),v}function S(w,_,v=1){const C=e.createBufferSource();C.buffer=_,C.playbackRate.value=v,C.loop=!0,C.connect(w),C.start(0,i()*_.duration)}function M(){const w=window.AudioContext||window.webkitAudioContext;e=new w({latencyHint:"playback"}),t=g(e.destination,0);const _=e.createBuffer(1,Math.round(e.sampleRate*5.1),e.sampleRate),v=_.getChannelData(0);for(let C=0;C<v.length;C++)v[C]=i()*2-1;n=g(t,0),r=g(t,0);for(const C of[-1,1]){const V=u(n,C*.78);S(p(p(V,"highpass",65),"lowpass",C<0?234:315),_,.94+C*.06);const D=u(r,C*.92);S(p(p(D,"lowpass",4900),"highpass",950),_,.79+C*.13)}l=u(t,0),s=g(p(u(l,-.23),"highpass",485),0),a=g(p(u(l,.24),"lowpass",4800),0),o=g(l,0),S(p(p(o,"lowpass",6350),"highpass",1720),_,.82),S(s,tl(e,813,11.71,!1)),S(a,tl(e,497,17.37,!0)),c=g(t,.86),h=e.createDelay(.6),h.delayTime.value=.194,h.connect(p(g(t,.21),"lowpass",3e3)),h.connect(p(g(h,.24),"lowpass",3e3)),m=e.currentTime+1.4}const E=[[[0,.17,1950,2690,2470],[.203,.12,2480,2930,2550],[.435,.22,2280,2850,1620]],[[0,.13,2480,2970,1740],[.184,.098,2060,2680,1800],[.38,.12,2090,2590,2330],[.55,.24,2200,2960,1870]],[[0,.24,1620,2140,1990],[.34,.095,2150,2650,2220],[.475,.09,2430,2830,2390],[.59,.11,2500,2670,2030]],[[0,.088,2940,3580,2100],[.143,.085,3120,3770,2070],[.287,.09,3100,3570,2210]]];function y(w,_){const v=E[Math.floor(i()*E.length)],C=i()*1.8-.9,V=.89+.17*i(),D=.85+.31*i(),P=(.013+.015*i())*Vs(-_*.022),k=u(c,C);k.connect(h);const I=i()<.43?2:1;let G;for(let z=0;z<I;z++)for(const[K,ne,de,me,$]of v){const _e=w+.05+K*D+z*1.12,be=ne*D,Q=V*(.982+.036*i())*(1-.026*z),J=P*(.72+i()*.28);for(const xe of[1,2]){const Ee=e.createOscillator(),ve=g(k,0),Te=J*(xe===1?1:.069),Xe=Ee.frequency;Xe.setValueAtTime(de*Q*xe,_e),Xe.exponentialRampToValueAtTime(me*Q*xe,_e+be*.34),Xe.exponentialRampToValueAtTime($*Q*xe,_e+be);const we=ve.gain;we.setValueAtTime(0,_e),we.linearRampToValueAtTime(Te,_e+be*.14),we.linearRampToValueAtTime(Te*.76,_e+be*.56),we.exponentialRampToValueAtTime(1e-5,_e+be),Ee.connect(ve),Ee.start(_e),Ee.stop(_e+be+.005),G=Ee}}G.onended=()=>k.disconnect(),m=w+3.9+6.6*i()}function b(w=!0){if(clearTimeout(d),!w&&!e)return!1;try{e||M(),f=!!w,f&&e.resume().catch(()=>{f=!1});const _=e.currentTime;t.gain.cancelScheduledValues(_),t.gain.setTargetAtTime(f?.88:0,_,f?.33:.063),f||(d=setTimeout(()=>{f||e.suspend().catch(()=>{})},490)),x=-1}catch(_){f=!1,console.warn("环境音无法启动",_)}return f}function A(w,_){if(!f||!e)return;const v=e.currentTime;if(v-x<.071)return;x=v;const{x:C,y:V,z:D}=_.position,P=Pr(0,V-Ut(C,D)-1.5),k=Vs(-.095*P),I=hn(D+.5)-hn(D-.5),G=(hn(D)-C)/(1+I*I),z=-I*G,K=Qc(G,z),ne=Qc(Pr(0,K-Yn(D+z)*.84),Pr(0,V-.41)),de=(G*_.matrixWorld.elements[0]+z*_.matrixWorld.elements[2])/Pr(2.1,K),me=.5+.22*ci(w*.58)+.19*ci(w*.83+.91)+.09*ci(w*1.41),$=(_e,be)=>_e.setTargetAtTime(be,v,.25);$(n.gain,(.045+.058*me)*(1+.24*(1-k))),$(r.gain,(.002+.007*me)*(.28+.72*k)),$(l.pan,Cm(.74*de,-1,1)),$(o.gain,(.008+.002*ci(w*2.7))/(1+(ne/3.65)**2.2)),$(s.gain,.1465/(1+(ne/3.85)**1.97)),$(a.gain,.176/(1+(ne/3.24)**2.18)),v>=m&&y(v,P)}return{enable:b,update:A,get enabled(){return f}}}class Dm extends Au{constructor(e){super(e),this.type=un}parse(e){const a=function(w,_){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},f=function(w,_,v){_=_||1024;let V=w.pos,D=-1,P=0,k="",I=String.fromCharCode.apply(null,new Uint16Array(w.subarray(V,V+128)));for(;0>(D=I.indexOf(`
`))&&P<_&&V<w.byteLength;)k+=I,P+=I.length,V+=128,I+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(V,V+128)));return-1<D?(w.pos+=P+D+1,k+I.slice(0,D)):!1},d=function(w){const _=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let k,I;for((w.pos>=w.byteLength||!(k=f(w)))&&a(1,"no header found"),(I=k.match(_))||a(3,"bad initial token"),P.valid|=1,P.programtype=I[1],P.string+=k+`
`;k=f(w),k!==!1;){if(P.string+=k+`
`,k.charAt(0)==="#"){P.comments+=k+`
`;continue}if((I=k.match(v))&&(P.gamma=parseFloat(I[1])),(I=k.match(C))&&(P.exposure=parseFloat(I[1])),(I=k.match(V))&&(P.valid|=2,P.format=I[1]),(I=k.match(D))&&(P.valid|=4,P.height=parseInt(I[1],10),P.width=parseInt(I[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||a(3,"missing format specifier"),P.valid&4||a(3,"missing image size specifier"),P},m=function(w,_,v){const C=_;if(C<8||C>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);C!==(w[2]<<8|w[3])&&a(3,"wrong scanline width");const V=new Uint8Array(4*_*v);V.length||a(4,"unable to allocate buffer space");let D=0,P=0;const k=4*C,I=new Uint8Array(4),G=new Uint8Array(k);let z=v;for(;z>0&&P<w.byteLength;){P+4>w.byteLength&&a(1),I[0]=w[P++],I[1]=w[P++],I[2]=w[P++],I[3]=w[P++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=C)&&a(3,"bad rgbe scanline format");let K=0,ne;for(;K<k&&P<w.byteLength;){ne=w[P++];const me=ne>128;if(me&&(ne-=128),(ne===0||K+ne>k)&&a(3,"bad scanline data"),me){const $=w[P++];for(let _e=0;_e<ne;_e++)G[K++]=$}else G.set(w.subarray(P,P+ne),K),K+=ne,P+=ne}const de=C;for(let me=0;me<de;me++){let $=0;V[D]=G[me+$],$+=C,V[D+1]=G[me+$],$+=C,V[D+2]=G[me+$],$+=C,V[D+3]=G[me+$],D+=4}z--}return V},x=function(w,_,v,C){const V=w[_+3],D=Math.pow(2,V-128)/255;v[C+0]=w[_+0]*D,v[C+1]=w[_+1]*D,v[C+2]=w[_+2]*D,v[C+3]=1},g=function(w,_,v,C){const V=w[_+3],D=Math.pow(2,V-128)/255;v[C+0]=cs.toHalfFloat(Math.min(w[_+0]*D,65504)),v[C+1]=cs.toHalfFloat(Math.min(w[_+1]*D,65504)),v[C+2]=cs.toHalfFloat(Math.min(w[_+2]*D,65504)),v[C+3]=cs.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;const u=d(p),S=u.width,M=u.height,E=m(p.subarray(p.pos),S,M);let y,b,A;switch(this.type){case Zt:A=E.length/4;const w=new Float32Array(A*4);for(let v=0;v<A;v++)x(E,v*4,w,v*4);y=w,b=Zt;break;case un:A=E.length/4;const _=new Uint16Array(A*4);for(let v=0;v<A;v++)g(E,v*4,_,v*4);y=_,b=un;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:M,data:y,header:u.string,gamma:u.gamma,exposure:u.exposure,type:b}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(a,o){switch(a.type){case Zt:case un:a.colorSpace=Pi,a.minFilter=bt,a.magFilter=bt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,r)}}async function Lm(i){const e=new URL(""+new URL("spruit_sunrise_1k-BqDVzDox.hdr",import.meta.url).href,import.meta.url),t=await new Dm().setDataType(Zt).loadAsync(e.href),{data:n,width:r,height:s}=t.image;let a=0,o=0;for(let f=0;f<s*.43;f+=4)for(let d=0;d<r;d+=4){const m=(f*r+d)*4;a+=n[m+1],o++}const l=.51*o/a;for(let f=0;f<n.length;f+=4){const d=Math.min(l,5/(n[f]+.001));n[f]*=d*.88,n[f+1]*=d,n[f+2]*=d*1.09}t.mapping=Fs;const c=new yo(i.renderer),h=c.fromEquirectangular(t);i.scene.environment=h.texture,i.scene.environmentIntensity=.86,t.dispose(),c.dispose()}const ht=80,ii=16,ri=ht*ii,nr=ri*ht;function Um(i){const e=new Bo(new Uint8Array(nr*4),ht,ii,ht);return e.format=dn,e.minFilter=e.magFilter=bt,e.unpackAlignment=1,{apply:r=>{if(!r.isMeshStandardMaterial||r.userData.gridGI)return r;r.userData.gridGI=!0;const s=r.onBeforeCompile,a=r.customProgramCacheKey();return r.customProgramCacheKey=()=>a+"-bounce2",r.onBeforeCompile=function(o,...l){s.call(this,o,...l),o.uniforms.tIrradiance={value:e},o.vertexShader=`varying vec3 vGridCoord;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vGridCoord=((vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition+vec3(40.,2.,40.))/vec3(80.,16.,80.);`),o.fragmentShader=`varying vec3 vGridCoord;
uniform highp sampler3D tIrradiance;
`+o.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        vec3 ng=inverseTransformDirection(geometryNormal,viewMatrix);
        vec3 gp=vGridCoord+ng*vec3(.007,.034,.007);
        vec3 bd=abs(gp-.5);
        float wt=1.-smoothstep(.39,.50,max(max(bd.x,bd.z),bd.y-.1));
        vec4 giProbe=mix(vec4(.035,.026,.024,.98),texture(tIrradiance,gp),wt);
        irradiance+=giProbe.rgb*PI;
        iblIrradiance*=giProbe.a;
        radiance*=mix(.23,1.,giProbe.a);`)},r},bake:r=>{const s=new Uint8Array(nr),a=[[0,0,0,0,0],[.16,.19,.063,1,.21],[.72,.22,.32,.48,.43],[.08,.036,.018,.63,.27],[.22,.23,.22,1,.23],[.22,.06,.025,1,.26],[.04,.085,.077,1,.15]];for(let g=0;g<ht;g++)for(let p=0;p<ht;p++){const u=p-39.5,S=g-39.5,M=Ut(u,S),E=Math.abs(u-hn(S))<Yn(S)?6:Di(u,S)<1?4:1;for(let y=0;y<ii;y++){const b=y-1.5,A=p+y*ht+g*ri;b<Math.max(0,M)&&(s[A]=E),Math.abs(S)<1.25&&Math.abs(u-2)<5.1&&Math.abs(b-(2.28-.057*(u-2)**2))<.55&&(s[A]=4);const w=Math.hypot(u-12,S+6);w<4&&Math.abs(b-(7.1-.57*w))<.55&&(s[A]=5)}}for(const g of r){const p=Math.floor(g.x+40),u=Math.floor(g.z+40);if(p<-5||p>=ht+5||u<-5||u>=ht+5)continue;const S=Ut(g.x,g.z)+2,M=Math.max(1.65,Math.min(4.6,g.h*.55));for(let E=Math.ceil(S);E<Math.min(ii,S+g.h);E++){E<S+g.h*.58&&p>=0&&p<ht&&u>=0&&u<ht&&(s[p+E*ht+u*ri]=3);const y=M*M*(1-((E-S-g.h*.74)/(g.h*.26))**2);for(let b=Math.max(0,u-4);b<=Math.min(ht-1,u+4);b++)for(let A=Math.max(0,p-4);A<=Math.min(ht-1,p+4);A++)(A-p)**2+(b-u)**2<y&&(s[A+E*ht+b*ri]=2)}}const{x:o,y:l,z:c}=i.sunDir,h=new Float32Array(nr*3),f=new Float32Array(nr*3),d=e.image.data;for(let g=0;g<nr;g++){if(!s[g])continue;const p=Math.floor(g/ri),u=Math.floor(g/ht)%ii,S=g%ht;let M=1;for(let b=1;b<31;b++){const A=S+.5+o*b|0,w=u+.5+l*b|0,_=Math.floor(p+.5+c*b);if(A>=ht||w>=ii||_<0||(M*=1-a[s[A+w*ht+_*ri]][3],M<.01))break}const E=a[s[g]],y=M*E[4]*1.9;h[3*g]=E[0]*(.27+y),h[3*g+1]=E[1]*(.34+.68*y),h[3*g+2]=E[2]*(.46+.4*y)}const m=24,x=[];for(let g=0;g<m;g++){const p=1-(2*g+1)/m,u=Math.sqrt(1-p*p),S=[];for(let M=1;M<12;M++){const E=Math.round(u*M*Math.sin(g*2.39996)),y=Math.round(p*M),b=Math.round(u*M*Math.cos(g*2.39996));S.push([E,y,b,E+y*ht+b*ri])}x.push(S)}for(let g=0;g<2;g++){for(let p=0;p<nr;p++){if(!g&&!s[p])continue;const u=Math.floor(p/ri),S=Math.floor(p/ht)%ii,M=p%ht;let E=0,y=0,b=0,A=0;for(let w=0;w<m;w++){const _=x[w];let v=1;for(let C=0;C<_.length;C++){const V=_[C];if(M+V[0]<0||M+V[0]>=ht||S+V[1]<0||S+V[1]>=ii||u+V[2]<0||u+V[2]>=ht)break;const D=p+V[3];if(!s[D])continue;const P=v*a[s[D]][3],k=P/(1+.055*C*C);if(E+=k*h[D*3],y+=k*h[D*3+1],b+=k*h[D*3+2],w<m/2&&(A+=k*2),v-=P,v<.04)break}}if(g){const w=316.2/m;d[4*p]=Math.min(255,E*w),d[4*p+1]=Math.min(255,y*w),d[4*p+2]=Math.min(255,b*w),d[4*p+3]=Math.min(255,255*(1-.87*A/m))}else{const w=a[s[p]];f[p*3]=E*w[0]/m,f[p*3+1]=y*w[1]/m,f[p*3+2]=b*w[2]/m}}if(!g)for(let p=0;p<h.length;p++)h[p]+=f[p]}e.needsUpdate=!0},volume:e}}function Im(i){const{scene:e,sunDir:t,windTime:n,renderer:r}=i,s=Ln(884),a=64,o=new Uint8Array(a*a*a);for(let x=0;x<o.length;x++)o[x]=s()*255;const l=new Bo(o,a,a,a);l.format=Ws,l.minFilter=l.magFilter=bt,l.wrapS=l.wrapT=l.wrapR=Ci,l.needsUpdate=!0,e.fog=new zo(12044765,.0068);const c=new Et(new jr(1160,48,32),new Vt({side:Xt,depthWrite:!1,fog:!1,uniforms:{sun:{value:t},clock:n,field:{value:l}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sun;
      uniform highp sampler3D field;
      uniform float clock;
      float n(vec3 p){return texture(field,p/64.).r;}
      float cloud(vec3 p){
        return n(p)*.52+n(2.11*p)*.265+n(4.52*p)*.135+n(10.2*p)*.08;
      }
      void main(){
        vec3 v=normalize(ray);
        float h=max(v.y,0.);
        float d=length(sun-v);
        float g=exp(-1.9*d*d);
        vec3 c=mix(vec3(.80,.79,.98),vec3(1.38,.79,.313),g);
        c=mix(c,mix(vec3(.5,.56,.85),vec3(1.18,.544,.381),g),smoothstep(.026,.29,h));
        c=mix(c,vec3(.13,.415,.70),smoothstep(.18,.60,h));
        c=mix(c,vec3(.055,.17,.38),smoothstep(.42,1.,h));
        if(h>.01){
          // March a stratified cloud layer. Density and the sunward sample
          // share the same moving volume, with smaller high cirrus above.
          vec3 p=vec3(v.x,0.,v.z)*3.15/(h+.054)+vec3(clock*.004,4.,0.);
          float veil=cloud(p*vec3(.80,1.,2.9));
          c=mix(c,vec3(1.29,1.12,1.15),smoothstep(.48,.72,veil)*.36);
          float tr=1.;
          vec3 a=vec3(0.);
          for(int i=0;i<8;i++){
            float f=(float(i)+.5)/8.;
            vec3 q=p+v*(f*.73/(h+.06))+vec3(0.,f*1.45,0.);
            float den=cloud(q)-.529-.18*pow(abs(2.*f-1.),2.);
            if(den>0.){
              float w=1.-exp(-den*.86/(h+.25));
              float shine=clamp(.64+4.*(den+.529-cloud(q+sun*.36)),0.,1.);
              vec3 col=mix(vec3(.52,.463,.56),vec3(1.52,1.20,.99),shine)+vec3(.8,.39,.12)*g;
              a+=col*tr*w;
              tr*=1.-w;
            }
          }
          c=mix(c,c*tr+a,smoothstep(.02,.18,h)*.84);
        }
        c+=vec3(1.23,.55,.096)*exp(-6.6*d)+vec3(.95,.46,.14)*.0045/(.0036+d*d);
        c+=vec3(16.,11.,5.)*(1.-smoothstep(.016,.0175,d));
        gl_FragColor=vec4(c,1.);
      }`}));c.frustumCulled=!1,c.renderOrder=12,c.name="朝霞与层云",e.add(c);const h=new Lu(16766103,6.65);h.castShadow=!0,h.shadow.mapSize.setScalar(3072),h.shadow.bias=-14e-5,h.shadow.normalBias=.023,h.shadow.radius=1.65,Object.assign(h.shadow.camera,{top:17,bottom:-10,left:-25,right:25,near:.1,far:135}),h.shadow.camera.updateProjectionMatrix(),e.add(h,h.target),r.shadowMap.enabled=!0,r.shadowMap.type=ol,r.shadowMap.autoUpdate=!1;const f=new ee(1,2,0);let d=-1;function m(x,g,p,u=!1){(x-d>[.4,.21,.11][p]||u)&&(d=x,Math.hypot(g.position.x-f.x,g.position.z-f.z)>11&&(f.copy(g.position),f.y=Math.min(f.y,12)),t.set(.404,.257+.059*(1-Math.exp(-x/160)),-.91).normalize(),h.target.position.copy(f),h.position.copy(f).addScaledVector(t,68),r.shadowMap.needsUpdate=!0)}return{update:m,sun:h,noise:l}}const Nm=new Ho(-1,1,1,-1,0,1);class Fm extends Ot{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const Om=new Fm;class Bm{constructor(e){this._mesh=new Et(Om,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const zm=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,Wo=`
uniform sampler2D depthTex;
uniform vec2 planes;
varying vec2 vUv;
float eyeZ(vec2 p){
  return planes.x*planes.y/(planes.y-texture2D(depthTex,p).r*(planes.y-planes.x));
}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}`,Vm=`${Wo}
uniform sampler2D history,frame;
uniform float stepTime;
void main(){
  float l=0.,diopters=0.,total=0.;
  for(int i=0;i<81;i++){
    vec2 p=(vec2(i%9,i/9)-4.)/9.;
    float w=exp(-dot(p,p)*3.);
    l+=w*log(.027+min(1.6,lum(texture2D(frame,.5+p).rgb)));
    total+=w;
    diopters+=min(2.,1./eyeZ(.5+p*.125));
  }
  float e=clamp(.882*pow(.29/exp(l/total),.48),.67,1.38);
  vec2 prev=texture2D(history,vec2(.5)).xy;
  vec2 target=vec2(e,diopters/81.);
  gl_FragColor=vec4(prev.x<.001?target:mix(prev,target,1.-exp(-stepTime*vec2(1.32,3.6))),0.,1.);
}`,km=`${Wo}
#include <packing>
uniform sampler2D shadowTex;
uniform highp sampler3D field;
uniform float clock;
uniform mat4 toLight,world,projInv;
uniform vec3 sun;
uniform vec2 pixel;
uniform int steps;
vec3 ray(vec2 uv){return (projInv*vec4(uv*2.-1.,0.,1.)).xyz;}
vec3 positionAt(vec2 uv){return ray(uv)*eyeZ(uv);}
float rand(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
float occlusion(float seed){
  // Reconstruct all five normals at actual depth texel centers. When the
  // full-size/volume ratio is fractional, samples on boundaries can read
  // the same row twice and produce a false horizon across a flat surface.
  vec2 tapUV=(floor(vUv/pixel)+.5)*pixel;
  vec3 P=positionAt(tapUV);
  vec3 A=positionAt(tapUV+vec2(pixel.x,0.))-P;
  vec3 B=P-positionAt(tapUV-vec2(pixel.x,0.));
  vec3 C=positionAt(tapUV+vec2(0.,pixel.y))-P;
  vec3 D=P-positionAt(tapUV-vec2(0.,pixel.y));
  vec3 normal=normalize(cross(abs(A.z)<abs(B.z)?A:B,abs(C.z)<abs(D.z)?C:D));
  float ao=0.;
  vec2 o=vec2(cos(seed*6.283),sin(seed*6.283));
  for(int i=0;i<10;i++){
    o=mat2(-.73737,.67549,-.67549,-.73737)*o;
    vec2 uv=tapUV+o*vec2(projInv[1][1]/projInv[0][0],1.)*(.015+float(i)*.039)/max(1.8,-P.z);
    vec3 d=positionAt((floor(uv/pixel)+.5)*pixel)-P;
    float len=length(d);
    ao+=max(0.,(dot(normal,d)-.004)/max(.0001,len)-.115)*(1.-smoothstep(.035,.92,len));
  }
  return 1.-clamp(ao*.29,0.,.56);
}
void main(){
  vec3 vr=ray(vUv),dir=mat3(world)*vr;
  float len=length(dir);
  dir/=len;
  float z=eyeZ(vUv),dist=min(52.,len*z);
  float seed=rand(gl_FragCoord.xy),ao=z<29.?occlusion(seed):1.;
  vec3 eye=world[3].xyz;
  vec3 lo=(toLight*vec4(eye,1.)).xyz;
  vec3 ld=mat3(toLight)*dir;
  float dt=dist/float(steps);
  float fog=0.,beam=0.;
  for(int i=0;i<32;i++){
    if(i>=steps)break;
    float t=dt*(float(i)+seed);
    vec3 p=eye+t*dir;
    vec3 sh=lo+t*ld;
    float density=exp(-max(0.,p.y-1.)*.215);
    float mist=texture(field,p*vec3(.0019,.008,.0017)+vec3(.7-clock*.00051,.45,.029)).r;
    density*=.36+mist*mist*1.76;
    fog+=density;
    float edge=max(abs(sh.x-.5),abs(sh.y-.5));
    float lit=.43;
    if(edge<.5){
      float s=unpackRGBAToDepth(texture2D(shadowTex,sh.xy));
      lit=mix(step(sh.z-.00006,s),.43,smoothstep(.41,.5,edge));
    }
    beam+=lit*density*exp(-t*.043);
  }
  float forward=max(0.,dot(dir,sun));
  float mie=.52+2.34*pow(forward,6.)+4.6*pow(forward,54.);
  gl_FragColor=vec4(ao,1.-exp(-fog*dt*.0047),beam*dt*.0073*mie,min(z,150.));
}`,Gm=`${Wo}
uniform sampler2D frame,fx,adapted;
uniform vec2 pixel;
uniform float grade,film;
vec3 at(vec2 p){return texture2D(frame,p).rgb;}
void main(){
  vec2 q=vUv*2.-1.;
  vec2 p=.5+q*(.495+.00245*dot(q,q));
  vec2 lens=texture2D(adapted,vec2(.5)).xy;
  float z=eyeZ(p);
  float coc=clamp(abs(lens.y-1./z)*(.0026+.0022*film),0.,.0087);
  vec3 col=at(p);
  vec3 shine=vec3(0.);
  vec2 base=vec2(pixel.x/pixel.y,1.);
  vec2 o=vec2(1.,0.);
  vec3 bokeh=vec3(0.);
  float weight=0.;
  for(int i=0;i<12;i++){
    o=mat2(-.73737,.67549,-.67549,-.73737)*o;
    float k=(float(i)+.5)/12.;
    vec2 delta=o*base;
    if(coc>pixel.y*.45){
      vec3 c=at(p+delta*sqrt(k)*coc);
      float b=1.+min(3.,lum(c));
      bokeh+=c*b;weight+=b;
    }
    vec3 L=at(p+delta*(.0017+.029*k*k));
    shine+=min(vec3(2.75),L)*smoothstep(.62,1.5,lum(L));
  }
  if(weight>0.)col=(col+bokeh)/(1.+weight);
  else{
    vec3 aa=.25*(at(p+pixel*vec2(.62,.62))+at(p+pixel*vec2(-.62,.62))+
      at(p+pixel*vec2(.62,-.62))+at(p-pixel*.62));
    col=mix(col,aa,.49);
  }
  // Depth-aware sampling keeps the shafts behind the object edges.
  vec4 f=texture2D(fx,p);
  float continuity=1.-smoothstep(.04,.58,abs(f.a-z)/max(z,.1));
  col*=mix(1.,f.r,continuity);
  col=mix(col,vec3(.71,.77,.89),f.g*(.34+.28*continuity));
  col+=f.b*vec3(1.,.60,.25)*(.62+.38*continuity);
  col+=shine*.0065;
  // Keep the cool diffuse toe separate from warm sunlit highlights.
  col*=mix(vec3(.95,.996,1.025),vec3(1.04,.99,.98),smoothstep(.018,.335,lum(col)));
  col*=lens.x*grade*(1.-.079*dot(q,q));
  gl_FragColor=vec4(max(col,vec3(0.)),1.);
  #include <tonemapping_fragment>
  // Lift the black point slightly and cool the toe of the film curve.
  gl_FragColor.rgb=mix(vec3(.002,.004,.009),gl_FragColor.rgb,.995);
  #include <colorspace_fragment>
  float grain=fract(52.982*fract(.06711056*gl_FragCoord.x+.00583715*gl_FragCoord.y))-.5;
  gl_FragColor.rgb+=grain*.006;
}`;function Hm(i,e,t){const{camera:n,renderer:r,sunDir:s,windTime:a,scene:o}=i;r.toneMapping=ll;const l=(b=!1)=>new $n(1,1,{type:un,depthBuffer:b,depthTexture:b?new ko(1,1,di):null}),c=l(!0),h=l(!0),f=l(),d=[l(),l()];let m=0;e.setupWater(c.texture,c.depthTexture);const x={pixel:{value:new je},clock:a,sun:{value:s},field:{value:t.noise},frame:{value:h.texture},depthTex:{value:h.depthTexture},planes:{value:new je(n.near,n.far)},raw:{value:c.texture},rawZ:{value:c.depthTexture},history:{value:null},adapted:{value:null},stepTime:{value:0},shadowTex:{value:null},toLight:{value:t.sun.shadow.matrix},world:{value:n.matrixWorld},projInv:{value:n.projectionMatrixInverse},steps:{value:16},fx:{value:f.texture},grade:{value:1},film:{value:0}};function g(b,A=!1,w=!1){return new Bm(new Vt({vertexShader:zm,fragmentShader:b,uniforms:x,toneMapped:w,depthFunc:Ns,depthTest:A,depthWrite:A}))}const p=g(`uniform sampler2D raw,rawZ;varying vec2 vUv;
  void main(){gl_FragColor=texture2D(raw,vUv);gl_FragDepth=texture2D(rawZ,vUv).r;}`,!0),u=g(Vm),S=g(km),M=g(Gm,!1,!0);function E(b,A,w){c.setSize(b,A),h.setSize(b,A);const _=[.29,.46,.57][w];f.setSize(Math.round(b*_),Math.round(A*_)),x.pixel.value.set(1/b,1/A),x.steps.value=[10,19,30][w]}function y(b,A,w=1){r.setRenderTarget(c),r.render(o,n),x.shadowTex.value=t.sun.shadow.map.texture,r.setRenderTarget(h),p.render(r),r.autoClear=!1,r.render(e.waterScene,n),r.autoClear=!0,x.stepTime.value=b,x.history.value=d[m].texture,m=1-m,r.setRenderTarget(d[m]),u.render(r),r.setRenderTarget(f),S.render(r),x.adapted.value=d[m].texture,x.grade.value=w,x.film.value=A?1:0,r.setRenderTarget(null),M.render(r)}return{resize:E,render:y}}const{sin:rt,cos:St,sqrt:Dr,abs:Sn,min:ur,max:Wt,floor:Ai,PI:Gn}=Math,Kt=2*Gn,Ue=(...i)=>new ee(...i),Fr=i=>ur(1,Wt(0,i)),Or=(i,e,t)=>i+(e-i)*t,nn=(i,e)=>Ue(i.x,i.y+e,i.z),Ls=(i,e,t)=>i.clone().lerp(e,t),Mt=(i,e=1)=>new Je(i).multiplyScalar(e);function nl(i,e){const t=i?256:512,n=t*t,r=Ln(e),s=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),l=new Uint8Array(n*4),c=new Uint8Array(n*4),h=new Uint8Array(n*4);function f(x,g,p,u){const S=Float32Array.from({length:g*p},()=>r()-.5);for(let M=0;M<t;M++){const E=M/t*p,y=Ai(E),b=E-y,A=b*b*(3-2*b),w=y*g,_=(y+1)%p*g;for(let v=0;v<t;v++){const C=v/t*g,V=Ai(C),D=C-V,P=D*D*(3-2*D),k=(V+1)%g;x[v+M*t]+=u*Or(Or(S[w+V],S[w+k],P),Or(S[_+V],S[_+k],P),A)}}}for(let x=4;x<=128;x*=2)f(x<32?s:a,x,i?Wt(2,x/10|0):x,x<32?1:.7);const d=x=>Wt(0,ur(255,x|0));for(let x=0;x<n;x++){const g=x*4,p=s[x],u=a[x],S=r()-.5,M=rt(Kt*(x%t*39/t+.55*p+.24*u)),E=i?M**8*.19:.19*Wt(0,1-Sn(p+u*.29-.23)*17),y=203+31*p+36*u+43*S-190*E,b=i?0:Fr((p*.6+u*.35+S*.27-.28)*2.3);l[g]=d(y-64*b),l[g+1]=d(y-38*b),l[g+2]=d(y-93*b),l[g+3]=255,o[x]=(i?.04:.17)*p+.09*u+(i?.04:.14)*S-.38*E,h[g+1]=d(221+50*p+53*u+85*S),h[g+3]=255}for(let x=0;x<t;x++)for(let g=0;g<t;g++){const p=(g+x*t)*4,u=(o[(g-1+t)%t+x*t]-o[(g+1)%t+x*t])*2.2,S=(o[g+(x-1+t)%t*t]-o[g+(x+1)%t*t])*2.2,M=127.5/Dr(u*u+S*S+1);c[p]=127.5+u*M,c[p+1]=127.5+S*M,c[p+2]=127.5+M,c[p+3]=255}function m(x,g=!1){const p=new hr(x,t,t);return p.wrapS=p.wrapT=Ci,p.generateMipmaps=!0,p.minFilter=Mn,p.magFilter=bt,p.anisotropy=4,g&&(p.colorSpace=Lt),p.needsUpdate=!0,p}return{map:m(l,!0),normalMap:m(c),roughnessMap:m(h)}}let Gt=class{constructor(e,t){this.name=e,this.material=t,this.p=[],this.uv=[],this.c=[],this.i=[],this.seams=[]}point(e,t,n,r,s=1){this.p.push(e.x,e.y,e.z),this.uv.push(n,r),this.c.push(t.r*s,t.g*s,t.b*s)}patch(e,t,n,r,s=1,a=1,o=null,l=0,c=0){const h=this.p.length/3;for(let f=0;f<=t;f++)for(let d=0;d<=e;d++){const m=d/e,x=f/t,g=n(m,x);if(this.point(g,r,s*m+l,a*x+c,o?o(m,x,g):1),d&&f){const p=h+f*(e+1)+d,u=p-e-2;this.i.push(u,u+1,p,p,p-1,u)}}}panel(e,t,n,r,s,a=1){this.patch(1,1,(o,l)=>Ls(Ls(e,t,o),Ls(r,n,o),l),s,e.distanceTo(t)*a,e.distanceTo(r)*a,null,(e.x+e.z)*.73,e.y*.85)}beam(e,t,n,r,s,a=.006,o=Ue(0,1,0)){const l=t.clone().sub(e).normalize();Sn(l.dot(o))>.998&&(o=Ue(1,0,0));const c=l.clone().cross(o).normalize(),h=c.clone().cross(l).normalize();n*=.5,r*=.5;const f=ur(a,n*.55,r*.55),d=f>0?[[n-f,r],[-n+f,r],[-n,r-f],[-n,-r+f],[-n+f,-r],[n-f,-r],[n,-r+f],[n,r-f]]:[[n,r],[-n,r],[-n,-r],[n,-r]],m=d.length,x=e.distanceTo(t),g=(u,[S,M])=>u.clone().addScaledVector(c,S).addScaledVector(h,M);for(let u=0;u<m;u++){const S=d[u],M=d[(u+1)%m];this.patch(1,1,(E,y)=>g(y?t:e,E?S:M),s,Math.hypot(S[0]-M[0],S[1]-M[1]),x,null,.63*e.x+.41*e.z,e.y*.5)}const p=this.p.length/3;for(const u of[e,t])for(const S of d)this.point(g(u,S),s,S[0]+e.x,S[1]+e.z,.88);for(let u=1;u<m-1;u++)this.i.push(p,p+u,p+u+1,p+m,p+m+u+1,p+m+u)}lathe(e,t,n,r=24,s=null){const a=Wt(...t.map(h=>h[0])),o=t.at(-1)[1],l=this.p.length/3,c=!s&&t.at(-1)[0]===0&&t.at(-2)[1]===o;c&&(t=t.slice(0,-1));for(let h=0;h<t.length;h++)this.seams.push([l+h*(r+1),l+h*(r+1)+r]);if(this.patch(r,t.length-1,(h,f)=>{const[d,m]=t[Math.round(f*(t.length-1))],x=-h*Kt,g=e.clone().add(Ue(d*St(x),m,d*rt(x)));return s?s(g,x,d,m):g},n,a*Kt,o-t[0][1],(h,f)=>.72+.28*Fr(f*4),e.x,e.z),c){const h=t.at(-1)[0],f=nn(e,o),d=this.p.length/3;this.point(f,n,f.x,f.z);for(let m=0;m<r;m++){const x=-m/r*Kt,g=f.clone().add(Ue(h*St(x),0,h*rt(x)));this.point(g,n,g.x,g.z),this.i.push(d,d+m+1,d+(m+1)%r+1)}}}pipe(e,t,n,r=7,s=!1){const a=e.map((o,l)=>{const c=e[ur(l+1,e.length-1)].clone().sub(e[Wt(0,l-1)]).normalize();let h=c.clone().cross(s?Ue(0,0,1):Ue(0,1,0)).normalize();return h.lengthSq()<.5&&(h=Ue(1,0,0)),[h,c.clone().cross(h).normalize()]});this.patch(r,e.length-1,(o,l)=>{const c=Math.round(l*(e.length-1)),[h,f]=a[c],d=typeof t=="number"?t:t(l);return e[c].clone().addScaledVector(h,d*St(Kt*o)).addScaledVector(f,d*rt(Kt*o))},n,Kt*(typeof t=="number"?t:t(.5)),e[0].distanceTo(e.at(-1)))}add(e,t=!0){if(!this.p.length)return;const n=new Ot;n.setAttribute("position",new lt(this.p,3)),n.setAttribute("uv",new lt(this.uv,2)),n.setAttribute("color",new lt(this.c,3)),n.setIndex(this.i),n.computeVertexNormals();const r=n.attributes.normal,s=Ue(),a=Ue();for(const[l,c]of this.seams)s.fromBufferAttribute(r,l).add(a.fromBufferAttribute(r,c)).normalize(),r.setXYZ(l,s.x,s.y,s.z),r.setXYZ(c,s.x,s.y,s.z);this.seams=null,n.computeBoundingSphere();const o=new Et(n,this.material);return o.name=this.name,o.castShadow=t,o.receiveShadow=!0,e.add(o),this.p=this.c=this.i=this.uv=null,o}};const Dt=i=>.87+1.41*(1-((i-2)/5)**2),yi=1.36,Wm=Math.atan2(4,-2),ks=i=>Wm+i*Gn/3,Vn=i=>ks(i)-Gn/6;function il(i,e){let t=-1e6;for(let n=0;n<6;n++)t=Wt(t,(i-12)*St(ks(n))+(e+6)*rt(ks(n)));return t}function Xm({scene:i,gi:e}){const t=Ln(90231),n=(U=1)=>(t()-.5)*2*U,r=nl(!1,601),s=nl(!0,270);function a(U,H={},B={},L=null){const X=new qs({vertexColors:!0,side:It,roughness:U,...H,...B});return L&&L(X),e(X),X}function o(U){U.customProgramCacheKey=()=>"garden-stone-v2",U.onBeforeCompile=H=>{H.vertexShader=`varying vec3 vStone;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vStone=transformed;`),H.fragmentShader=`varying vec3 vStone;
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec3 patina=texture2D(map, vec2(vStone.x*.6+vStone.z*.21,vStone.y*.28+vStone.z*.29)).rgb;
        float waterline=1.-smoothstep(.13,.38, vStone.y+.26*(patina.g-.55));
        float damp=1.-smoothstep(.25,1.51,vStone.y+.11*patina.g);
        float moss=smoothstep(.016,.29,patina.g-patina.b+.12*damp*patina.r+.03);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.43,.136),moss);
        diffuseColor.rgb*=mix(1.,.38,waterline)*(.77+.36*patina.g);
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor *= 1. - waterline*.53;`)}}const l=a(.95,r,{},o),c=a(.71,s),h=a(.68,r,{normalScale:new je(.58,.58)}),f=a(.47,s,{metalness:.61}),d=a(.28,r,{normalScale:new je(.12,.12)}),m=new Gt("旧青石 · 花径",l),x=new Gt("月洞桥 · 桥身",l),g=new Gt("月洞桥 · 望柱与阑额",l),p=new Gt("听花亭 · 台基",l),u=new Gt("听花亭 · 檐柱与斗拱",c),S=new Gt("听花亭 · 筒瓦与戗脊",h),M=new Gt("听花亭 · 铜饰与风铃",f),E=new Gt("石几与鼓墩",l),y=new Gt("桃花酿 · 釉陶与青瓷",d),b=new Gt("泥封与绳结",c),A=new Gt("绢灯",a(.81,s,{emissive:16745268,emissiveIntensity:1.51},U=>{U.customProgramCacheKey=()=>"suspended-silk",U.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float s=vMapUv.x*12.;
        float y=vMapUv.y;
        float silhouette=pow(abs(dot(normal,normalize(vViewPosition))),.74);
        float arc=pow(max(0.,sin(3.14159265*y)),1.25);
        float seam=smoothstep(.018,.094,abs(fract(s+.5)-.5));
        float silk=.80+.20*texture2D(map, vMapUv*vec2(.7,2.)).r;
        float trim=1.-smoothstep(.001,.01,abs(abs(y-.5)-.378));
        totalEmissiveRadiance *= vec3(1.,.22+.60*arc,.5)*arc*silk*mix(.43,1.,seam)*(.23+.88*silhouette);
        diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.65,.26,.041),trim);
      `)}})),w=new Gt("接触阴影",new Xs({vertexColors:!0,transparent:!0,depthWrite:!1,side:It,blending:Fa,premultipliedAlpha:!0,fog:!1,toneMapped:!1}));function _(U,H,B,L=Ut,X=.78){w.patch(12,12,(j,te)=>{const ie=U+(j-.5)*B*2,W=H+(te-.5)*B*2;return Ue(ie,(typeof L=="number"?L:L(ie,W))+.002,W)},Mt(16777215),1,1,(j,te)=>{const ie=Fr((Math.hypot(2*j-1,2*te-1)-.25)/.75);return 1-X*(1-ie*ie*(3-2*ie))})}const v=new Gt("石上落英",a(.86)),C=new Gt("石缝薜荔",v.material),V=[],D=[];let P,k;const I=(U,H,B)=>V.push([U,H,B]),G=(U=1)=>Mt(11843250,U+n(.13)),z=(U=1)=>Mt(10067869,U+n(.11)),K=(U=1)=>Mt(9320740,U+n(.09)),ne=(U=1)=>Mt(5710875,U+n(.09)),de=(U=1)=>Mt(5332837,U+n(.1)),me=(U=1)=>Mt(13932626,U+n(.1));function $(U,H,B,L,X,j){for(let te=0;te<j;te++){const ie=U+n(B),W=H+n(L),q=(typeof X=="number"?X:X(ie,W))+.003+t()*.003,re=t()*Kt,le=.011+t()*.014,oe=Mt([16746656,16757695,16766426,15776964][Ai(t()*4)],.78+t()*.25);v.patch(2,2,(ge,O)=>{const pe=(O-.5)*le*1.42,fe=(ge-.5)*le*(O===.5?1:.38);return Ue(ie+pe*St(re)+fe*rt(re),q+le*(ge-.5)**2*.43,W+pe*rt(re)-fe*St(re))},oe)}}function _e(){const U=[];let H=0;for(let L=1;L<Wn.length-1;L++){const[X,j]=Wn[L],[te,ie]=Wn[L-1],[W,q]=Wn[L+1];if(H-=Math.hypot(X-te,j-ie),H>0)continue;H=.39+t()*.23;const re=Math.atan2(q-ie,W-te),le=t()<.45?3:2;for(let oe=0;oe<le;oe++){const ge=(oe-(le-1)*.5)*1.48/le+n(.105),O=X-rt(re)*ge+n(.08),pe=j+St(re)*ge+n(.08);O>-2.96&&O<6.96&&Sn(pe)<1.35||il(O,pe)<2.93||U.push([O,pe])}}const B=(L,X,j,te)=>{const ie=[];for(let W=0;W<L.length;W++){const[q,re]=L[W],[le,oe]=L[(W+1)%L.length],ge=q*X+re*j-te,O=le*X+oe*j-te;ge<=0&&ie.push([q,re]),ge<0!=O<0&&ie.push([Or(q,le,ge/(ge-O)),Or(re,oe,ge/(ge-O))])}return ie};for(const[L,X]of U){const j=.43+t()*.16;let te=Array.from({length:9},(fe,ue)=>{const he=Kt*ue/9,ce=j*(1+n(.13));return[St(he)*ce,rt(he)*ce]});for(const[fe,ue]of U){const he=fe-L,ce=ue-X,ye=he*he+ce*ce;ye>1.85||ye<1e-8||(te=B(te,he,ce,ye*.5-.007*Dr(ye)))}if(Sn(X)<1.4&&(te=L<2?B(te,1,0,-3-L):B(te,-1,0,L-7)),te.length<3)continue;const ie=Mt([9674143,11053989,9082520,11712177][Ai(t()*4)],.98+n(.17)),W=.044+n(.014),q=n(.022),re=n(.022),le=(fe,ue)=>Ut(fe,ue)+W+q*(fe-L)+re*(ue-X),oe=(fe,ue,he)=>{const[ce,ye]=te[fe];return Ue(L+ce*ue,le(L+ce*ue,X+ye*ue)+he,X+ye*ue)},ge=Ue(L,le(L,X)+.005,X),O=m.p.length/3;m.point(ge,ie,L,X,1.12);const pe=[];for(let fe=0;fe<te.length;fe++){const ue=oe(fe,.91,n(.004));pe.push(ue),m.point(ue,ie,ue.x,ue.z,.94+n(.08));const he=(fe+1)%te.length;m.i.push(O,O+he+1,O+fe+1)}for(let fe=0;fe<te.length;fe++){const ue=(fe+1)%te.length;m.panel(pe[fe],pe[ue],oe(ue,1,-.02),oe(fe,1,-.02),ie),m.panel(oe(fe,1,-.02),oe(ue,1,-.02),oe(ue,1,-.12),oe(fe,1,-.12),ie.clone().multiplyScalar(.63))}$(L,X,.14,.14,(fe,ue)=>le(fe,ue)+.004,2+Ai(t()*11))}}function be(){const U=(H,B,L)=>Ue(2+(3.28+B)*St(H),-.08+(1.82+B)*rt(H),L);for(const H of[-1,1]){const B=H*1.1;for(let L=0;L<33;L++){const X=Gn*L/33,j=Gn*(L+1)/33,te=U(X,0,B),ie=U(j,0,B);x.panel(te,ie,Ue(ie.x,Dt(ie.x)-.12,B),Ue(te.x,Dt(te.x)-.12,B),z(.81));const W=L===16?.375:.294,q=H*(L===16?1.18:1.157),re=G(.94),le=.0019,oe=U(X+le,0,q),ge=U(j-le,0,q),O=U(j-le,W,q),pe=U(X+le,W,q);x.panel(oe,ge,O,pe,re),x.panel(O,pe,U(X+le,W,B),U(j-le,W,B),G(.86)),x.panel(ge,oe,U(X+le,0,B),U(j-le,0,B),z(.72)),H===1&&x.panel(te,ie,U(j,0,-B),U(X,0,-B),z(.51));for(const fe of[.035,.26]){const ue=fe===.26?.012:.022;x.beam(U(X,fe,q),U(j,fe,q),ue,ue*1.65,G(),0,Ue(0,0,1))}}for(const L of[-1,1]){const X=2+L*3.28,j=2+L*5;x.panel(Ue(X,-.5,B),Ue(j,-.5,B),Ue(j,Dt(j)-.11,B),Ue(X,Dt(X)-.11,B),z(.56));for(let te=0;te<7;te++){const ie=-.38+te*.29,W=Dr(Wt(0,1-((ie+.08)/2.115)**2))*3.575;for(let q=0;q<6;q++){const re=Wt(W,q*.83-te%2*.41),le=ur(5,(q+1)*.83-te%2*.41);if(le-re<.06||Dt(re+2)<ie+.17)continue;const oe=(1.117+n(.007))*H,ge=(fe,ue)=>{const he=Dr(Wt(0,1-((ie+ue+.08)/2.115)**2))*3.575;return Ue(2+L*Wt(fe,he),ur(Dt(2+fe)-.135,ie+ue),oe)},O=re+.008,pe=le-.008;Dt(2+pe)-.14<ie||x.panel(ge(O,0),ge(pe,0),ge(pe,.278),ge(O,.278),z(.58+Fr(ie)*.24))}}for(let te=0;te<3;te++)x.beam(Ue(X,-.325+te*.245,0),Ue(j,-.325+te*.245,0),2.51-te*.045,.24,z(.48+te*.19),.017);x.panel(Ue(j,-.42,-B),Ue(j,-.42,B),Ue(j,Dt(j)-.12,B),Ue(j,Dt(j)-.12,-B),z())}for(let L=0;L<9;L++){const X=-2.84+L*1.21,j=Dt(X),te=H*1.037,ie=q=>Ue(X,j+q,te);if(g.beam(ie(-.14),ie(.79),.185,.185,G(),.015),g.beam(ie(.015),ie(.135),.235,.235,G(.8),.012),g.beam(ie(.687),ie(.744),.225,.225,G(),.011),g.beam(ie(.792),ie(.842),.222,.222,G(1.11),.01),g.lathe(ie(.837),[[.09,0],[.068,.032],[.066,.057],[.081,.071],[.084,.088],[.073,.11],[.039,.145],[.019,.164],[0,.17]],G(),16,(q,re,le,oe)=>q.add(Ue(St(re),0,rt(re)).multiplyScalar(.012*St(8*re)*rt(Gn*oe/.17)))),L===8)continue;const W=(q,re)=>Ue(X+1.21*q,Dt(X+1.21*q)+re,te);for(let q=0;q<3;q++){const re=q/3,le=(q+1)/3;g.beam(W(re,.055),W(le,.055),.168,.143,G(.89),.008),g.beam(W(re,.617),W(le,.617),.156,.124,G(1.12),.012),g.beam(W(re,.294),W(le,.294),.112,.062,G(),.007),g.beam(W(re,.198),W(le,.198),.078,.162,z(.97),0)}for(const q of[.19,.81])g.beam(W(q,.304),W(q,.57),.083,.095,G(),.006);for(const q of[-1,1])for(const re of[-1,1])g.beam(W(.5+.156*q,.44),W(.5,.44+.136*re),.082,.043,G(.95),0)}}for(let H=0;H<26;H++){const B=-3+H*10/26,L=B+10/26;x.beam(Ue(B,Dt(B)-.162,0),Ue(L,Dt(L)-.162,0),2.413,.097,G(.85),.01),x.beam(Ue(B+.002,Dt(B)-.067,0),Ue(L-.002,Dt(L)-.067,0),2.34,.124,G(.97),.009),$((B+L)/2,0,.16,.91,X=>Dt(X)-.006,8)}}const Q=(U,H,B)=>Ue(12+St(U)*H,yi+B,-6+rt(U)*H),J=(U,H,B,L)=>Ls(Q(Vn(U),H,L),Q(Vn(U+1),H,L),B),xe=Dr(3)*.5;function Ee(U,H,B,L,X){for(let j=0;j<6;j++){const te=Q(Vn(j),U,H),ie=Q(Vn(j+1),U,H);L.panel(te,ie,nn(ie,-B),nn(te,-B),X),L.panel(te,ie,Q(0,0,H),Q(0,0,H),X,.72)}}function ve(){Ee(3.46,-.265,.53,p,z(.9)),Ee(3.145,-.14,.18,p,G(.89)),Ee(2.835,-.026,.151,p,G(.95));for(let U=0;U<6;U++){for(let L=0;L<3;L++){const X=2.835-.45*L,j=X-.442;for(let te=0;te<4-L;te++){const ie=te/(4-L)+.002,W=(te+1)/(4-L)-.002;p.panel(J(U,X,ie,0),J(U,X,W,0),J(U,j,W,0),J(U,j,ie,0),G(.98))}}const H=(L,X,j=2.42)=>J(U,j,L,X),B=(L,X=2.42)=>Q(Vn(U),X,L);I(B(0).x,B(0).z,.33),_(B(0).x,B(0).z,.54,yi,.62),p.lathe(B(0),[[.269,-.014],[.269,.071],[.235,.09],[.239,.138],[.217,.19],[.199,.197],[.204,.235],[.17,.252],[0,.252]],G(.88)),u.lathe(B(.23),[[.167,0],[.166,.11],[.157,1.24],[.146,2.87],[.144,3.09]],K(1.17),24);for(const L of[.24,.284,2.33,2.38,2.54,2.8])M.lathe(B(L),[[.152,0],[.169,.006],[.169,.018],[.151,.024]],me(.84),18);for(const[L,X,j,te]of[[2.57,.195,.223,1.05],[2.718,.236,.051,1.3],[2.91,.17,.14,.93],[3.115,.242,.13,1.15]])u.beam(H(-.058,L),H(1.058,L),X,j,K(te));M.beam(H(.05,2.493),H(.95,2.493),.199,.014,me(),0),M.beam(H(.05,2.636),H(.95,2.636),.199,.014,me(),0);for(let L=0;L<3;L++){const X=2.82+L*.174,j=2.43+L*.185;u.beam(B(X-.06,j-.155),B(X-.06,j+.155),.245,.16,ne(.98)),u.beam(B(X+.015,j-.29),B(X+.015,j+.39),.147,.125,K(1.32));const te=.268+.114*L,ie=(W,q,re)=>B(X+re,j).add(Ue(rt(Vn(U)),0,-St(Vn(U))).multiplyScalar(q*W));for(const W of[-1,1])u.beam(ie(W,0,0),ie(W,te*.66,0),.12,.105,K()),u.beam(ie(W,te*.61,0),ie(W,te,.088),.122,.106,K()),u.beam(ie(W,te-.067,.12),ie(W,te+.068,.12),.179,.097,ne(1.6))}for(const L of[0,1]){const X=L===1?-1:1;for(let j=0;j<4;j++)u.beam(H(L+.04*X,2.41-.065*j),H(L+X*(.226-.046*j),2.41-.065*j),.112,.08,K())}if(U%3!==0){for(const X of[.12,.88])_(H(X,0,2.18).x,H(X,0,2.18).z,.34,yi,.57),u.beam(H(X,.012,2.18),H(X,.4,2.18),.245,.125,ne()),u.beam(H(X,.16,2.18),H(X,.48,2.51),.081,.102,K());u.beam(H(.026,.418,2.19),H(.974,.418,2.19),.448,.085,K(.94),.011),u.beam(H(.03,.321,2.19),H(.97,.321,2.19),.354,.129,ne()),u.beam(H(.025,.903,2.66),H(.975,.903,2.66),.147,.085,K(1.24),.01);const L=(X,j)=>H(X,.456+.443*j,2.42+.246*j*j);for(let X=0;X<15;X++){const j=.076+X*.0605;u.beam(L(j,0),L(j,.5),.043,.037,K(),0),u.beam(L(j,.5),L(j,1),.043,.037,K(),0)}u.beam(L(.03,.51),L(.97,.51),.052,.031,K(),0);for(let X=1;X<=8;X++){const j=H(X/9,0,2.22);I(j.x,j.z,.311)}}}Ee(1.494,-.001,.05,p,G(1.1));for(let U=0;U<21;U++)$(12+n(1.66),-6+n(1.66),.24,.24,yi,6);Te()}function Te(){const U=(B,L)=>{const X=Sn(2*B-1);return 3.32+2.18*Wt(0,1-L)**2.25+.58*X**2.68*L**3.3+.15*L**6};for(let B=0;B<6;B++){const L=(W,q,re=0)=>J(B,4.03*q,W,U(W,q)+re);u.patch(14,15,(W,q)=>L(W,q,-.151),ne(.89),2.45,2.7),S.patch(24,18,(W,q)=>L(W,q,.001),de(.82),2.9,3.3);for(let W=0;W<16;W++){const q=W/16,re=(W+1)/16;u.beam(L(q,.975,-.082),L(re,.975,-.082),.128,.189,K(1.03),0),u.beam(L(q,.94,-.182),L(re,.94,-.182),.091,.062,ne(1.3),0),M.beam(L(q,.993,-.093),L(re,.993,-.093),.034,.015,me(.92),0);const le=Array.from({length:18},(O,pe)=>L(q,(pe+1)/18,.026));S.pipe(le,O=>.009+.059*O,de(1.25),7);const oe=L(q,1.018,.023);S.pipe([le.at(-1),oe,L(q,1.019,.023)],O=>O===1?.001:.076,de(1.39),9);const ge=(W+.5)/16;u.pipe([L(ge,.42,-.17),L(ge,.61,-.202),L(ge,.77,-.208),L(ge,.91,-.2),L(ge,.983,-.166)],.043,K(.89),6)}for(let W=3;W<=17;W++){const q=W/17;S.pipe(Array.from({length:11},(re,le)=>L(le/10,q,.011)),.016,de(.89),4)}const X=Array.from({length:22},(W,q)=>{const re=.08+q/21*1.005;return L(0,re,.102+Wt(0,re-.91)**2*8)}),j=Array.from({length:13},(W,q)=>L(0,q/12,-.2));u.pipe(j,.122,K(.73),8),S.pipe(X,W=>.088+.07*rt(W*Gn*.9)-.053*W**5,de(1.19),9),S.pipe(X.map(W=>nn(W,.111)),W=>.074-.032*W,de(1.48),7);for(let W=17;W<21;W++){const q=nn(X[W],.13);S.lathe(q,[[.068,0],[.053,.067],[.059,.082],[.031,.12],[0,.161]],de(1.05),8)}const te=L(0,.974,-.17);Xe(te,B);const ie=Q(Vn(B),3.42,3.4);u.beam(Q(Vn(B),2.34,2.83),ie,.125,.15,ne());for(const W of[1.15,1.94,2.79]){const q=U(.5,W/4.03)-.243;u.beam(J(B,W,0,q),J(B,W,1,q),.142,.174,K(.86))}}const H=Q(0,0,5.14);S.lathe(H,[[.22,0],[.28,.164],[.293,.255],[.26,.302],[.28,.345],[.187,.388],[.187,.405],[.29,.477],[.242,.536],[.086,.578]],de(1.33),28),M.lathe(nn(H,.55),[[.105,0],[.135,.02],[.116,.087],[.184,.154],[.2,.246],[.171,.312],[.089,.397],[.058,.526],[.075,.545],[.06,.636],[0,.801]],me(.92),24)}function Xe(U,H){const B=[M,A,u].map(te=>({batch:te,start:te.p.length})),X=nn(U,-.635);M.pipe([U,nn(X,.205)],.009,me(),5,!0);const j=[[.092,-.224],[.138,-.203],[.181,-.138],[.204,-.064],[.209,0],[.204,.064],[.181,.138],[.138,.203],[.092,.224]];A.patch(36,8,(te,ie)=>{const[W,q]=j[Math.round(ie*8)];return X.clone().add(Ue(W*St(te*Kt),q,W*rt(te*Kt)))},Mt(15217428));for(let te=0;te<12;te++){const ie=Kt*te/12;M.pipe(j.map(([W,q])=>X.clone().add(Ue(W*St(ie),q,W*rt(ie)))),.0035,me(),4,!0)}for(const te of[-1,1]){const ie=nn(X,te*.229);M.lathe(ie,[[0,-.031],[.117,-.031],[.111,.027],[0,.027]],me(.8),12)}M.pipe([nn(X,-.24),nn(X,-.36)],.009,me(),5,!0),u.lathe(nn(X,-.57),[[.036,0],[.015,.206],[.036,.23],[.017,.263],[0,.27]],Mt(14103571),10),M.lathe(nn(X,-.379),[[.015,0],[.023,.024],[.015,.051]],me(),8);for(const te of B)te.rest=new Float32Array(te.batch.p.slice(te.start));D.push({parts:B,pivot:U,phase:H*1.19})}function we(){const U=Ue(-10,.93,3);I(U.x,U.z,.86),_(-10,3,.99,Ut,.83),_(-10.49,3.54,.386),_(-10.85,3.2,.33),_(-10.19,2.866,.262,1.7,.71),E.lathe(U,[[.39,-.12],[.39,.072],[.368,.087],[.353,.124],[.297,.128],[.288,.163],[.242,.193],[.184,.25],[.179,.288],[.19,.298],[.194,.318],[.169,.332],[.157,.406],[.172,.487],[.209,.506],[.226,.528],[.212,.55],[.285,.585],[.339,.618],[.413,.627]],z(),36),E.lathe(U,[[0,.617],[.63,.617],[.663,.635],[.672,.674],[.676,.726],[.69,.737],[.68,.759],[.652,.77],[0,.77]],G(1.07),64);for(let L=0;L<4;L++){const X=.7+L*Gn*.5+n(.13),j=1.14+n(.08),te=U.x+St(X)*j,ie=U.z+rt(X)*j;I(te,ie,.4),_(te,ie,.435),E.lathe(Ue(te,Ut(te,ie),ie),[[.197,-.08],[.197,.032],[.17,.055],[.177,.069],[.18,.085],[.16,.092],[.173,.118],[.19,.177],[.193,.223],[.177,.288],[.144,.323],[.151,.346],[.188,.35],[.194,.365],[.224,.372],[.23,.38],[.23,.434],[.219,.446],[0,.446]],G(.92),24),$(te,ie,.12,.12,Ut(te,ie)+.446,5)}$(-10,3,.45,.45,1.7,28);const H=(L,X)=>{const j=Mt(5318424),te=Mt(4728091),ie=q=>q.map(([re,le])=>[re*X,le*X]);y.lathe(L,ie([[.095,-.008],[.114,.009],[.112,.026],[.138,.039],[.165,.072],[.191,.132],[.198,.197],[.19,.247],[.171,.284],[.117,.322],[.094,.332],[.088,.373],[.11,.379],[.11,.398],[.102,.407]]),j,40);for(const q of[.032,.292,.304])y.lathe(L,ie([[q>.1?.143:.111,q],[q>.1?.165:.125,q+.003],[q>.1?.151:.121,q+.01]]),te,28);const W=Mt(12789270);b.lathe(L,ie([[.159,.286],[.148,.307],[.112,.34],[.096,.36],[.118,.395],[.12,.419],[.099,.431],[0,.436]]),W,44,(q,re,le,oe)=>q.addScaledVector(Ue(St(re),0,rt(re)),X*.011*rt(13*re)).addScaledVector(Ue(0,1,0),Wt(0,.36*X-oe)*(.24*St(re*4)+.12*rt(13*re))));for(let q=0;q<3;q++)b.lathe(L,ie([[.104,.35+q*.009],[.119,.354+q*.009],[.109,.36+q*.009]]),Mt(13212255),30);for(const q of[-1,1])b.pipe([[.111,.368,0],[.173,.381,.052*q],[.184,.354,.067*q],[.118,.364,.004*q],[.159,.318,.042*q],[.208,.232,.05*q]].map(([re,le,oe])=>L.clone().add(Ue(re*X,le*X,oe*X))),.006*X,Mt(15186035),5,!0)},B=Ue(-10.19,1.7,2.866);H(B,.89),H(Ue(-10.49,.93,3.54),1.25),H(Ue(-10.85,.93,3.2),1.04);for(const[L,X]of[[-9.76,3.13],[-10.08,3.34],[-9.86,2.73]]){const j=Ue(L,1.7,X);_(L,X,.087,1.7,.68),y.lathe(j,[[.033,0],[.033,.012],[.025,.014],[.031,.02],[.053,.042],[.061,.067],[.064,.082],[.061,.085],[.057,.083],[.052,.058],[.04,.039],[.022,.024],[0,.024]],Mt(12905952),24),y.lathe(j,[[.061,.076],[.063,.077],[.063,.081],[.061,.083]],Mt(4552313),24)}typeof document<"u"&&Fe(B)}function Fe(U){const H=document.createElement("canvas");H.width=1024,H.height=512;const B=H.getContext("2d");B.fillStyle="#241612",B.fillRect(0,0,1024,256),B.fillStyle="#b12e14",B.fillRect(0,256,256,256),B.fillStyle="#20140c",B.font='bold 158px "Kaiti SC", STKaiti, KaiTi, serif',B.textAlign="center",B.save(),B.translate(128,384),B.rotate(Gn*.25),B.fillText("酒",0,53),B.restore(),B.strokeStyle="#d09c53",B.fillStyle="#f6ce81",B.strokeRect(15,12,994,232),B.strokeRect(24,20,976,216),B.font='bold 190px "Kaiti SC", STKaiti, KaiTi, serif',Array.from("亭花聽").forEach((re,le)=>B.fillText(re,244+le*268,192)),B.fillStyle="#a33a22",B.fillRect(80,145,45,58),B.fillStyle="#f5c695",B.font="35px serif",B.fillText("印",102,186),B.save(),B.translate(256,256),B.fillStyle="#ead7b6",B.fillRect(0,0,768,256),B.strokeStyle="#915d33",B.lineWidth=5,B.strokeRect(4,8,760,240),B.fillStyle="#c49a54",B.fillRect(0,14,768,6),B.fillRect(0,240,768,4),B.strokeStyle="#59342c";for(let re=0;re<3;re++)B.lineWidth=8-re*2,B.beginPath(),B.moveTo(0,184+16*re),B.quadraticCurveTo(122+156*re,187-83*re,345+135*re,51+re*50),B.stroke();for(let re=0;re<44;re++){const le=t(),oe=110+le*444,ge=113-26*le+n(67),O=4+t()*10;B.fillStyle=t()<.7?"#c54654":"#e58991";for(let pe=0;pe<5;pe++)B.beginPath(),B.arc(oe+St(1.257*pe)*O,ge+rt(1.257*pe)*O,O*.76,0,Kt),B.fill()}B.fillStyle="#991f1c",B.fillRect(664,139,36,51),B.fillStyle="#ebccac",B.fillText("印",681,179),B.restore();const L=new Vo(H);L.colorSpace=Lt,L.anisotropy=4;const X=new Gt("题匾与酒签",a(.7,{map:L})),j=Mt(16777215),te=(re,le)=>J(0,2.602,.744-.488*re,2.403+.344*le);u.beam(J(0,2.54,.242,2.57),J(0,2.54,.758,2.57),.092,.388,ne(),.012),X.patch(1,1,te,j,1,.5,null,0,.5);const ie=ks(1),W=J(1,2.04,.37,.466),q=(re,le,oe)=>W.clone().add(Ue(le*St(ie+(re-.5)*2.02),oe,le*rt(ie+(re-.5)*2.02)));X.patch(32,1,(re,le)=>q(re,.128+le*.181,.009+.008*(Math.round(re*32)%2)),j,.743,.49,(re,le)=>.77+.23*(Math.round(re*32)%2),.254,.005);for(let re=0;re<=16;re++){const le=re/16;u.beam(W,q(le,.303,.004),.008,.007,Mt(12289873),0)}M.lathe(W,[[.01,0],[.011,.01],[.009,.022],[0,.024]],me(),9),k=X.i.length,X.patch(8,8,(re,le)=>{const oe=.71+(le-re)*.616,ge=(re+le-1)*.102,O=.179-1.75*ge*ge-Wt(0,ge-.05)*.33;return U.clone().add(Ue(O*St(oe),.167+ge,O*rt(oe)))},j,.245,.488,null,.002,.005),P=X.add(i,!1)}function F(){for(const U of[1,-1])for(const[H,B,L]of[[-2.72,.89,10],[-1.97,.51,4],[.1,.26,2],[5.55,.87,7],[6.28,.53,4]])for(let X=0;X<L;X++){const j=H+n(.25),te=U*1.198,ie=5+Ai((.43+t()*.75)*B*19),W=n(.22),q=t()*Kt,re=[],le=Dt(j)-.14;for(let oe=0;oe<=ie;oe++){const ge=oe/ie,O=j+ge*W+.022*rt(ge*8+q),pe=te+U*(.026*rt(ge*3)+ge*ge*.053),fe=Ue(O,le-.041*oe,pe);re.push(fe);for(let ue=0;ue<2;ue++){const he=Mt([7835961,5467182,5139250,9478203][Ai(t()*4)],.72+n(.23)),ce=(oe+ue)%2===0?-1:1,ye=(.052+t()*.051)*(1-.48*ge*ge),ke=n(.43);C.patch(2,2,(at,$e)=>{const qt=(at-.5)*ye*($e===.5?1:.015);return fe.clone().add(Ue(ce*ye*$e*.6+qt*.64,-$e*$e*ye*(.72+ke)+ce*qt*.56,U*(ye*$e*.56+Sn(qt)*.315)))},he,1,1,(at,$e)=>.72+$e*.35)}}C.pipe(re,oe=>.0045-.002*oe,Mt(6117675),3,!0)}}_e(),be(),ve(),we(),F();const Le=w.add(i,!1);Le.receiveShadow=!1;for(const U of[m,x,g,p,u,S,M,E,y,b,A,v,C])U.mesh=U.add(i,U!==v&&U!==C);const Ie=[M,A,u].map(U=>U.mesh.geometry.attributes.position);for(const U of Ie)U.setUsage(Fo);function et(U){for(const H of Ie)H.clearUpdateRanges();for(const{parts:H,pivot:B,phase:L}of D){const X=.041*rt(U*1.72+L)+.022*rt(U*.75+L*.43),j=.032*rt(U*1.31+L*.91),te=.5*(X*X+j*j);for(const{batch:ie,start:W,rest:q}of H){const re=ie.mesh.geometry.attributes.position,le=re.array;for(let oe=0;oe<q.length;oe+=3){const ge=q[oe]-B.x,O=q[oe+1]-B.y,pe=q[oe+2]-B.z;le[W+oe]=q[oe]-X*O,le[W+oe+1]=q[oe+1]+X*ge+j*pe-te*O,le[W+oe+2]=q[oe+2]-j*O}re.addUpdateRange(W,q.length)}}for(const H of Ie)H.needsUpdate=!0}const Re=[Le,v.mesh,C.mesh];for(const U of Re)U.layers.set(1);const st=Ue(2,1,0),De=Ue(-10,1.5,3);function Be(U,H,B){const L=[.74,1,1.35][B]||1,X=H.position.distanceTo(st),j=H.position.distanceTo(De);for(const te of[y,b])te.mesh.visible=j<39*L;P&&P.geometry.setDrawRange(0,y.mesh.visible?1/0:k),X<35*L&&et(U),C.mesh.visible=X<36*L,Le.visible=X<44*L,v.mesh.visible=X<65*L}function N(U,H){if(Sn(U-2)<=5&&Sn(H)<1.185)return Dt(U);const B=il(U,H);return B<=2.835*xe?yi:B<=3.145*xe?yi-.14:B<=3.46*xe?yi-.265:Ut(U,H)+.045*Fr((.92-Di(U,H))*5)}function T(U,H){if(U>-2.98&&U<6.98&&Sn(H)>.794&&Sn(H)<1.275)return!0;for(const[B,L,X]of V)if((U-B)**2+(H-L)**2<X*X)return!0;return!1}return{floor:N,collides:T,update:Be}}const qm=`
varying vec3 world;
varying vec4 clipPosition;
varying vec4 reflectionCoords;
varying vec2 creekUV;
uniform mat4 mirrorVP;
void main(){
  world=position;
  creekUV=uv;
  clipPosition=projectionMatrix*viewMatrix*vec4(position,1.);
  reflectionCoords=mirrorVP*vec4(position,1.);
  gl_Position=clipPosition;
}`,Ym=`
varying vec3 world;
varying vec4 clipPosition;
varying vec4 reflectionCoords;
varying vec2 creekUV;
uniform sampler2D reflection,rawScene,rawDepth,flow;
uniform float creekTime;
uniform vec2 planes;
uniform vec3 sunlight;
uniform mat4 cameraVP;
float viewDistance(vec2 uv){
  float z=texture2D(rawDepth,uv).r;
  return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
}
float edgeMask(vec2 p){
  vec2 k=min(p,vec2(1.)-p);
  return smoothstep(.004,.073,min(k.x,k.y));
}
void main(){
  vec2 uv=clipPosition.xy/clipPosition.w*.5+.5;
  vec3 eye=cameraPosition-world;
  float dist=length(eye);
  vec3 V=eye/dist;
  float bedDepth=max(0.,viewDistance(uv)-clipPosition.w);
  vec2 p=world.xz;
  // Stream coordinates advect from upstream to the bridge. Wind and
  // cross-current ripples travel at two shorter, independent wavelengths.
  float t=creekTime;
  vec2 stream=vec2(creekUV.x,creekUV.y-.19*t);
  vec2 swell=texture2D(flow,stream*vec2(.087,.19)).rg-.5;
  vec2 wind=texture2D(flow,p*vec2(.22,.48)+swell*.055-t*vec2(.035,.04)).bg-.5;
  vec2 micro=texture2D(flow,p*.83+wind*.08+t*vec2(.018,-.096)).rg-.5;
  vec2 ripple=vec2(.033,.057)*swell+vec2(.026,.051)*wind+.029*micro;
  ripple.y+=.009*sin(p.y*19.+swell.x*5.+p.x*1.7-3.1*t);
  vec3 N=normalize(vec3(ripple.x,1.,ripple.y));
  vec3 R=reflect(-V,N);
  float f=clamp(dot(N,V),0.,1.);
  float fresnel=.0204+.9796*pow(1.-f,5.);
  // Reproject a refracted ray towards the estimated bed. Reject foreground
  // taps (reeds, shore and bridge) against the pre-water z buffer.
  float path=min(3.,bedDepth*dist/max(.02,clipPosition.w));
  vec3 bent=refract(-V,N,.75019);
  vec4 q=cameraVP*vec4(world+bent*path,1.);
  vec2 sampleUV=q.xy/q.w*.5+.5;
  vec2 delta=sampleUV-uv;
  delta*=min(1.,.059/max(.0001,length(delta)));
  // Bound each axis independently. A short smoothstep here causes the
  // refracted image to stretch into a band along the lower frame edge.
  vec2 margin=mix(uv,1.-uv,step(vec2(0.),delta));
  sampleUV=uv+delta*margin/(margin+2.*abs(delta)+.0001);
  float valid=smoothstep(.001,.12,viewDistance(sampleUV)-clipPosition.w);
  sampleUV=mix(uv,sampleUV,valid);
  vec3 transmission=texture2D(rawScene,sampleUV).rgb;
  // Unresolved specular hotspots on the stream bed are blurred by the
  // water column. Preserve air-side radiance around the shoreline.
  float hot=max(0.,max(transmission.r,max(transmission.g,transmission.b))-.39);
  transmission/=1.+hot*1.06*smoothstep(.16,.64,path);
  vec3 extinction=exp(-vec3(1.41,.62,.55)*path);
  transmission=transmission*extinction+vec3(.034,.149,.137)*(1.-extinction)*(.79+.27*wind.x);
  vec2 plane=reflectionCoords.xy/reflectionCoords.w*.5+.5;
  vec2 perturb=(viewMatrix*vec4(N-vec3(0.,1.,0.),0.)).xy;
  perturb.y+=ripple.y*.65;
  plane+=perturb*.53*smoothstep(0.,.34,bedDepth)*edgeMask(plane);
  vec3 refl=texture2D(reflection,clamp(plane,.0005,.9995)).rgb;
  refl=mix(vec3(.25,.41,.47),refl,smoothstep(-.13,-.015,min(min(plane.x,plane.y),min(1.-plane.x,1.-plane.y)))*step(0.,reflectionCoords.w));
  float sun=max(dot(R,sunlight),0.);
  float opening=smoothstep(.21,1.35,dot(refl,vec3(.35,.55,.1)));
  float glint=(pow(sun,3300.)*11.+pow(sun,320.)*.49)*opening;
  vec3 col=mix(transmission,refl,clamp(.11+fresnel*.87,0.,1.));
  col+=glint*vec3(1.,.76,.43);
  float rim=(1.-smoothstep(0.,.086,bedDepth))*(.153+wind.x*.61);
  col+=rim*vec3(.13,.15,.14);
  col=mix(col,texture2D(rawScene,uv).rgb,smoothstep(47.,139.,dist));
  gl_FragColor=vec4(col,1.);
}`;function jm(i,e){const{renderer:t,scene:n,camera:r,sunDir:s,windTime:a}=i,o=new Rl,l=new sn,c=new $n(4,4,{type:un,depthBuffer:!0,generateMipmaps:!1});c.texture.name="溪面 · 反射";const h=new Vt({uniforms:{creekTime:a,flow:{value:e},sunlight:{value:s},reflection:{value:c.texture},rawScene:{value:null},rawDepth:{value:null},mirrorVP:{value:new Ze},cameraVP:{value:new Ze},planes:{value:new je(r.near,r.far)}},vertexShader:qm,fragmentShader:Ym}),f=new Ot,d=[],m=[],x=[];for(let D=0;D<=680;D++){const P=D*.4-136,k=hn(P),I=Yn(P)+.51;d.push(k-I,.002,P,k+I,.002,P),m.push(-I,P,I,P);const G=D*2;D&&x.push(G-2,G,G+1,G-2,G+1,G-1)}f.setAttribute("position",new lt(d,3)),f.setAttribute("uv",new lt(m,2)),f.setIndex(x);const g=new Et(f,h);g.name="桃溪 · 水面",o.add(g);const p=[],u=new Ii;for(let D=0;D<680;D+=20)p.push(new Kn().setFromArray(d.slice(6*D,6*(D+21))).expandByScalar(.03));const S=new si,M=new mt,E=new mt,y=new ee,b=new ee(0,1,0),A=new ee(1e3,1e3,0),w=new hi;let _=-10;function v(D){const P=l.position.copy(D.position);P.y*=-1,l.up.set(0,1,0).applyQuaternion(D.quaternion).reflect(b),D.getWorldDirection(y).reflect(b),l.lookAt(y.add(P)),l.near=D.near,l.far=D.far,l.updateMatrixWorld();const k=l.projectionMatrix.copy(D.projectionMatrix);h.uniforms.mirrorVP.value.multiplyMatrices(k,l.matrixWorldInverse),S.set(b,.008).applyMatrix4(l.matrixWorldInverse),E.set(S.normal.x,S.normal.y,S.normal.z,S.constant);const I=k.elements;M.set((Math.sign(E.x)+I[8])/I[0],(Math.sign(E.y)+I[9])/I[5],-1,(1+I[10])/I[14]),E.multiplyScalar(2/E.dot(M)),I[2]=E.x,I[6]=E.y,I[10]=E.z+1,I[14]=E.w,l.projectionMatrixInverse.copy(k).invert();const G=t.getRenderTarget(),{autoUpdate:z,needsUpdate:K}=t.shadowMap;t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!1,t.setRenderTarget(c),t.autoClear||t.clear(),t.render(n,l),t.shadowMap.autoUpdate=z,t.shadowMap.needsUpdate=K,t.setRenderTarget(G)}function C(D,P){h.uniforms.rawScene.value=D,h.uniforms.rawDepth.value=P}function V(D,P,k=1){if(P.updateMatrixWorld(),h.uniforms.cameraVP.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),h.uniforms.planes.value.set(P.near,P.far),u.setFromProjectionMatrix(h.uniforms.cameraVP.value),g.visible=p.some(me=>u.intersectsBox(me)),!g.visible)return;const I=[426,704,1024][k],G=Math.max(148,Math.round(I*Math.min(1,P.aspect))),z=Math.max(148,Math.round(I*Math.min(1,1/P.aspect))),K=P.position.distanceToSquared(A),ne=P.quaternion.angleTo(w),de=K>.12||ne>.053?0:K>.002||ne>.007?[.09,.049,.021][k]:[.26,.14,.075][k];(G!==c.width||z!==c.height||D-_>=de)&&(c.setSize(G,z),v(P),_=D,A.copy(P.position),w.copy(P.quaternion))}return{update:V,setupWater:C,waterScene:o}}const{PI:Bl,sin:fn,cos:Tn,pow:La,abs:Lr,min:Gs,max:rl,hypot:zl,floor:sl,sqrt:$m}=Math,Ts=2*Bl;function ir(i,e){const t=zl(i,e),n=Ut(i,e),r=it(96,159,t)*it(.27,.055,Lr((i+7)/(12-e)-.38))*(e<-65?1:0);return on(n+it(103,183,t)*(13+11*fn(i*.07+e*.04)+2*fn(i*.17-e*.23)),Gs(15,n*.46),r)}function ws(i,e){let t=Math.imul(i,118178101)^Math.imul(e,183025799);return t=Math.imul(t^t>>>17,2246822519),((t^t>>>15)>>>0)*23283064365386963e-26-.5}function An(i,e){const t=sl(i),n=sl(e),r=it(0,1,i-t),s=it(0,1,e-n);return on(on(ws(t,n),ws(t+1,n),r),on(ws(t,n+1),ws(t+1,n+1),r),s)}function wr(i,e){return An(i,e)+.61*An(i*2.18,e*2.18)+.33*An(i*4.5,e*4.5)+.2*An(i*9,e*9)+.125*An(i*18,e*18)}const Km=`
  varying vec3 wm,wn;
  varying float leaf;
  attribute float cover;
  void main(){
    leaf=cover;
    wm=position;
    wn=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }
`,Zm=`
  varying vec3 wm,wn;
  varying float leaf;
  uniform sampler2D strata;
  uniform float time;
  uniform vec3 sun;
  void main(){
    vec3 ray=wm-cameraPosition;
    float d=length(ray);
    vec3 v=ray/d;
    vec3 n=normalize(wn);
    vec2 ridgeUV=vec2(.83*wm.x+.57*wm.z,wm.y);
    vec3 fissure=texture2D(strata,ridgeUV*vec2(.057,.009)).rgb-.5;
    vec3 crag=texture2D(strata,wm.xz*.041+wm.y*.011).rgb-.5;
    vec3 detail=texture2D(strata,ridgeUV*vec2(.23,.151)).rgb-.5;
    
    vec3 strata2=texture2D(strata,ridgeUV*vec2(.186,.021)+.05*crag.rg).rgb-.5;
    float green=smoothstep(.085,.47,n.y+crag.g*1.25+detail.b*.72+fissure.g*.94);
    n=normalize(n+1.34*(fissure+.37*detail)+.7*strata2);
    float ravine=clamp(.61+fissure.b*.85+crag.b*.43+strata2.g*.46,.08,1.);
    float cracks=fissure.r*.67+detail.b*.37+fissure.b*.53;
    vec3 wall=vec3(.33,.319,.278)*max(.28,1.+1.7*cracks+crag.g*.61);
    vec3 trees=vec3(.046,.088,.067)*max(.3,1.+detail.g*1.03+crag.r);
    float sunFacing=max(0.,dot(n,normalize(sun+vec3(.306,.42,.04)))+cracks*.45);
    float up=clamp(.5+.5*n.y,0.,1.);
    vec3 col=mix(wall,trees,green)*(vec3(.41,.57,.69)*up*(.49+ravine)+sunFacing*vec3(1.83,1.08,.49));
    col=mix(col,vec3(.035,.062,.043)*(.75+detail.b+green*.34),leaf);
    float alignment=max(0.,dot(v,sun));
    float amber=pow(alignment,10.);
    float beam=pow(alignment,100.);
    // Aerial perspective. Narrow atmospheric layers wrap the feet of each
    // cliff instead of imposing one horizontal world-space fog boundary.
    vec3 banks=texture2D(strata,wm.xz*.00275+wm.y*.0018-vec2(.00065,.00024)*time).rgb-.5;
    float level=(wm.y-20.-15.*banks.r-7.*banks.b)/30.;
    float mist=exp(-max(0.,level))*.84;
    float distanceFog=1.-exp(-d*.00241);
    vec3 sky=mix(vec3(.442,.581,.722),vec3(1.026,.724,.507),amber);
    float scatter=clamp(distanceFog*.79+.38*mist+.27*banks.g*mist,.0,.94);
    col=mix(col,sky,scatter);
    col+=vec3(1.,.54,.28)*beam*.29;
    gl_FragColor=vec4(col,1.);
  }
`;function Jm(i,e){const t=Ln(8862),n=[],r=[],s=(d,m)=>r.push(d-m-1,d-m,d,d-m-1,d,d-1);for(let d=0;d<3;d++){const g=[210,330,516][d],p=d*37;for(let u=0;u<=8;u++){const S=u/8;for(let M=0;M<=1080;M++){const E=M/1080*Ts,y=fn(E),b=Tn(E),A=g*(.84+S*.34+.065*An(14*y,14*b+p)),w=wr(y*5+p,b*5),_=.88*wr(y*12,b*12+p)+.143*An(y*74,b*74+p),v=it(.995,.94,Tn(E-.34)),C=on(.104+d*.019,.292+d*.067,v),V=.117*w+.081*_+.062*An(y*15+p,b*15),D=rl(.069,C+V*on(.23,1,v)),P=.42*An(16*y+p,16*b)+.074*fn(26*E),k=1-La(Gs(1,Lr(S-.55-P*.37)*2.26),1.41),I=A*D*k*(1+.064*wr(19*y+S,22*b+p+S))-(1-k)*15;n.push(A*y,I,-A*b),u&&M&&s(n.length/3-1,1081)}}}function a(d,m,x,g,p,u=0,S=!1){const M=t()*258,E=[17,28,58][u],y=[11,18,31][u],b=g*(t()-.5)*.63,A=t()*Ts,w=.52+.19*t();for(let _=0;_<=y;_++){const v=_/y,C=.5-.5*Tn(v*Bl),V=$m(rl(0,1-La(it(w,1,C),2.8))),D=(1.18+La(1-C,2)*1.06-.504*C)*V;for(let P=0;P<=E;P++){const k=Ts*P/E,I=fn(k),G=Tn(k),z=wr(G*3.08+M+.51*C,I*2.83+M+C*.73),K=An(I*4+M,G*5+C*17),ne=D*(1+.43*z+.24*K+.19*fn(k*3+A)),de=(.173*wr(G*V*2+M,I*V*2)+.053*K)*V,me=g*G*ne+b*(C-.45);let $=p*I*ne+.082*p*fn(C*5+M);S&&I>0&&Lr(me)<g*.67&&($=on($,p*(.72+.1*K)*Gs(1,V*1.39),it(.67,.21,Lr(me)/g)));const _e=-4+(x+4)*C*(1+de);if(n.push(d+me,_e,m+$),P&&_){const be=n.length/3-1,Q=E+1;r.push(be-Q-1,be-1,be,be-Q-1,be,be-Q)}}}}for(let d=0;d<31;d++){const m=(d+t()*.77)*Ts/31,x=it(.993,.89,Tn(m-.34));if(x<.26||m<.24)continue;const g=130+t()*74,p=fn(m)*g,u=-Tn(m)*g,S=g*(.258+.38*t())*(.43+x*.57),M=12+16*t();a(p,u,S,M,M*(.67+.45*t()),1);for(let E=0;E<3;E++)a(p+(t()-.5)*M*2.51,u+(t()-.5)*M*1.86,S*(.54+.52*t()),M*(.34+t()*.55),M*.75)}a(10,-146,67,18.5,20,2,!0),a(-13,-159,81,16,18,2),a(-28,-132,53,11,13,1),a(28,-163,42,11,16,1),a(99,-118,87,21,19,2,!0),a(-7,-136,54,9,11,1),a(-17,-119,61,7,11,1),a(-4,-153,72,10,11,1),a(15,-166,74,13,11,1),a(62,-155,22,11,13,1),a(69,-148,28,8,11,1),a(74,-140,43,10,14,1),a(88,-146,60,9,13,1),a(76,-184,36,9,13,1),a(126,-128,107,19,22,1),a(128,-99,81,13,13,1),a(43,-226,63,14,20,1),a(56,-217,54,9,15,1),a(125,-236,81,13,17,1),a(141,-248,93,16,26,1),a(103,-211,48,15,19,1),a(85,-344,76,16,21,1),a(157,-337,71,12,18,1),a(118,-346,60,14,16,1);const o=n.length/3;for(let d=o-1;d>0;d--){const m=n[d*3],x=n[d*3+1],g=n[d*3+2],p=zl(m,g);if(p>176||x<23||x<.245*p||t()>.39||Lr(m-10)<3.8&&g<-120&&g>-144)continue;const u=g/p,S=-m/p,M=.3+1.35*t();for(let E=0;E<3;E++){const y=n.length/3,b=(.28+.47*t())*M,A=(t()-.5)*.49*M,w=m+A*u,_=g+A*S,v=M*(.54+.59*t());n.push(w-b*u,x-.47,_-b*S,w+A*.27,x+v,_+A*.29,w+b*u,x-.46,_+b*S),r.push(y,y+1,y+2)}}const l=new Float32Array(n.length/3);l.fill(1,o);const c=new Ot;c.setAttribute("cover",new lt(l,1)),c.setAttribute("position",new lt(n,3)),c.setIndex(r),c.computeVertexNormals();const h=new Vt({vertexShader:Km,fragmentShader:Zm,side:It,uniforms:{sun:{value:i.sunDir},strata:{value:e},time:i.windTime}}),f=new Et(c,h);f.name="远黛 · 层峦",i.scene.add(f)}function Qm(i,e){const t=new Vt({side:It,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{time:i.windTime,strata:{value:e}},vertexShader:`
      varying vec2 vUv;
      varying vec3 w;
      uniform float time;
      void main(){
        vUv=uv;w=position;
        w.x+=cos(.18*position.y+time*.63)*uv.y*.53+.14*sin(position.y*.29)+.16*cos(position.y*.66);
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,fragmentShader:`
      uniform sampler2D strata;
      uniform float time;
      varying vec2 vUv;
      varying vec3 w;
      void main(){
        float h=vUv.y;
        float eddy=texture2D(strata,vec2(vUv.x*.25,h*1.42)).b-.5;
        vec2 slide=vec2(vUv.x*.49+.25*eddy,sqrt(h+.03)*3.1-time*.38);
        vec3 veil=texture2D(strata,slide*vec2(1.7,.39)).rgb;
        vec3 fine=texture2D(strata,slide*vec2(4.,1.43)).rgb;
        float u=abs(2.*vUv.x-1.+.27*eddy+.12*(veil.r-.5));
        float edge=1.-smoothstep(.14,1.,u+.45*(fine.g-.45));
        float flow=clamp(-.02+veil.b*.74+fine.g*.63-.26*h+.77*eddy,.09,.82);
        float lace=smoothstep(.0,.03,h)*(1.-smoothstep(.45,.96,h));
        float holes=smoothstep(.12,.47,veil.g+.36*(fine.b-.5));
        lace*=.31+.69*holes;
        vec3 color=mix(vec3(.56,.62,.67),vec3(1.39,1.37,1.35),.63*veil.r+.37*fine.r);
        gl_FragColor=vec4(color,edge*flow*lace);
      }`});function n(r,s,a,o,l){const c=new pr(o,1,5,33),h=c.attributes.position,f=c.attributes.uv;for(let m=0;m<h.count;m++){const x=1-f.getY(m);f.setY(m,x),h.setXYZ(m,r+h.getX(m)*(.61+1.08*x+x*.22*fn(x*18))+l*x*x*3,a*(1-x*x),s+Gs(1,x*5)*8+x*6+Tn(h.getX(m)*5)*.22)}const d=new Et(c,t);d.name="飞瀑",d.renderOrder=1,i.scene.add(d)}n(10,-137,64.35,3.86,-.34),n(11.17,-137,64,1.47,.38),n(9.15,-136.7,63.85,.74,-.88),n(8.69,-137.3,63.31,.9,-1.73),n(97,-110,76.2,3.11,1),n(97.44,-110,76.35,1.18,2)}function ex(i,e){const t=Ln(789),n=[],r=[],s=[],a=[];function o(f,d,m,x,g,p){const u=n.length/3,S=t()*9;for(let M=0;M<4;M++){const E=M%2,y=M>>1;n.push(f+(E-.5)*x*Tn(p),d+(y-.5)*g,m+(E-.5)*x*fn(p)),r.push(E,y),a.push(S)}s.push(u,u+1,u+3,u,u+3,u+2)}for(let f=0;f<86;f++){const d=f*2.39996,m=121+t()*189;o(fn(d)*m,17+t()*37,-Tn(d)*m,82+t()*141,17+t()*28,d)}for(let f=0;f<34;f++){const d=f*2.39996,m=61+t()*58;o(fn(d)*m,4+t()*21,-Tn(d)*m,42+t()*97,5+t()*21,d)}o(7,12,-108,47,22,.25),o(11,19,-113,32,25,.18),o(17,24,-103,69,12,.16),o(7,27,-119,27,14,.12),o(43,44,-195,107,18,.31),o(114,47,-193,117,18,.43),o(101,31,-94,74,26,.54);const l=new Ot;l.setAttribute("position",new lt(n,3)),l.setAttribute("uv",new lt(r,2)),l.setAttribute("seed",new lt(a,1)),l.setIndex(s);const c=new Vt({uniforms:{time:i.windTime,strata:{value:e},sun:{value:i.sunDir}},transparent:!0,depthWrite:!1,side:It,forceSinglePass:!0,vertexShader:`
      attribute float seed;
      varying vec2 vUv;
      varying vec3 w;
      varying float f;
      void main(){
        f=seed;
        vUv=uv;
        w=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 vUv;
      varying vec3 w;
      varying float f;
      uniform sampler2D strata;
      uniform vec3 sun;
      uniform float time;
      void main(){
        vec2 uv=vUv;
        uv.x-=time*.00152;
        vec3 wind=texture2D(strata,uv*vec2(1.39,.45)+f).rgb-.5;
        vec3 veil=texture2D(strata,uv*vec2(3.79,.95)+wind.xy*.16+f-time*.001).rgb-.5;
        vec2 d=2.*vUv-1.;
        float depth=1.-smoothstep(.0,1.,dot(d,d));
        depth*=.281+.83*wind.x+.52*veil.y;
        float facing=max(0.,dot(normalize(w-cameraPosition),sun));
        depth*=1.-.91*smoothstep(.992,.9999,facing);
        vec3 color=mix(vec3(.56,.73,.864),vec3(1.17,.864,.62),pow(facing,8.));
        color+=vec3(.66,.41,.21)*pow(facing,108.);
        gl_FragColor=vec4(color*(.95+.19*wind.g+.2*vUv.y),clamp(depth,.0,.71));
      }`}),h=new Et(l,c);h.name="云海 · 层雾",h.renderOrder=2,i.scene.add(h)}function tx(i,e){Jm(i,e),Qm(i,e),ex(i,e)}const{sin:rr,cos:Us,abs:Ua,hypot:Ur,pow:Ei,PI:Ia}=Math;function nx(){const i=new Ru,e=(t,n=!1)=>{const r=i.load(t);return r.wrapS=r.wrapT=Ci,r.anisotropy=4,n&&(r.colorSpace=Lt),r};return{soil:e(new URL(""+new URL("loam-DnNhhlvz.png",import.meta.url).href,import.meta.url).href,!0),soilN:e(new URL(""+new URL("loam-n-ecde2rNo.png",import.meta.url).href,import.meta.url).href),moss:e(new URL(""+new URL("moss-DpQsqywS.png",import.meta.url).href,import.meta.url).href,!0),mossN:e(new URL(""+new URL("moss-n-B2EkJAXu.png",import.meta.url).href,import.meta.url).href),rock:e(new URL(""+new URL("gneiss-B4IryUp-.png",import.meta.url).href,import.meta.url).href,!0),rockN:e(new URL(""+new URL("gneiss-n-gjJKudwW.png",import.meta.url).href,import.meta.url).href),strata:e(new URL(""+new URL("strata-BR_aLj6x.png",import.meta.url).href,import.meta.url).href)}}function Vl(i,e,t){const n=new qs({normalMap:t?e.rockN:e.soilN,normalScale:new je(.66,.66),vertexColors:!t});return n.customProgramCacheKey=()=>t?"gneiss":"loam",n.onBeforeCompile=r=>{Object.assign(r.uniforms,{landTime:i.windTime,landAlbedo:{value:t?e.rock:e.soil},moss:{value:e.moss},mossN:{value:e.mossN},strata:{value:e.strata}}),r.vertexShader=`varying vec3 vTerra;
`+r.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      #ifdef USE_INSTANCING
        vTerra=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
        vTerra=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif`),r.fragmentShader=`
      varying vec3 vTerra;
      uniform float landTime;
      uniform sampler2D landAlbedo,moss,mossN,strata;
    `+r.fragmentShader.replace("#include <map_fragment>",`
      vec2 baseUV=vNormalMapUv;
      vec4 rockSample=texture2D(landAlbedo,baseUV);
      vec4 rockN=texture2D(normalMap,baseUV);
      vec4 mossSample=texture2D(moss,baseUV*1.39);
      vec4 mossNormal=texture2D(mossN,baseUV*1.39);
      vec3 strataN=texture2D(strata,vTerra.xz*.058+vTerra.y*.13).rgb-.5;
      float wet=1.-smoothstep(.01,.39,vTerra.y+.28*strataN.y);
      float slope=dot(normalize(vNormal),viewMatrix[1].xyz);
      float lichen=smoothstep(.05,.33,
        ${t?"slope*.58-.32+strataN.x*.76+strataN.z*.56":"strataN.x*.93+strataN.z*.61+.24"}
        +(mossNormal.a-rockN.a)*.68)*smoothstep(-.04,.41,vTerra.y+.21*strataN.z);
      vec4 land=mix(rockSample,mossSample,lichen);
      land.rgb*=mix(1.,.57,wet)*(.96+strataN.g*.54);
      vec3 landN=mix(rockN.xyz,mossNormal.xyz,lichen)*2.-1.;
      if(vTerra.y<.0){
        vec2 causticUV=(vTerra.xz+vec2(.36,-.91)*vTerra.y*.27)*.32;
        vec2 wave=texture2D(strata,causticUV*.51-landTime*vec2(.028,.061)).rg;
        vec2 ribbons=texture2D(strata,causticUV+wave*.081+vec2(.014,-.043)*landTime).gb;
        float caustic=pow(1.-clamp(abs(ribbons.r+ribbons.g-1.)*1.86,0.,1.),7.);
        land.rgb*=mix(vec3(1.),vec3(.82,1.13,1.22)*(1.+caustic*1.45),smoothstep(.012,.33,-vTerra.y));
      }
      diffuseColor.rgb*=land.rgb;`).replace("#include <normal_fragment_maps>",`
      landN.xy*=normalScale;
      normal=normalize(tbn*landN);`).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=max(.26,land.a*(1.-.57*wet*smoothstep(-.14,.03,vTerra.y)));`)},i.gi(n)}function ix(i,e){function t(d,m,x){const g=[0];for(let p=0;p<191;)p+=p<d?.263:p<m?.73:p<x?2.43:5.75,g.unshift(-p),g.push(p);return g}const n=t(11.5,25,63),r=t(17,36,72),s=n.length,a=new Ot,o=[],l=[],c=[],h=[];for(let d=0;d<r.length;d++){const m=r[d];for(let x=0;x<s;x++){const g=hn(m)+n[x],p=Ur(g,m),u=ir(g,m);o.push(g,u,m),l.push(g*.436,-m*.436);const S=it(14,50,p),M=1-.24*(1-it(.3,1.25,Di(g,m))),E=.64+rr(g*.23+m*.11)*.14+Us(m*.23)*.06;if(h.push(M*on(1,E*.76,S),M*on(1,E,S),M*on(1,E*.94,S)),x&&d){const y=x+d*s;c.push(y-s-1,y-1,y,y-s-1,y,y-s)}}}a.setIndex(c),a.setAttribute("position",new lt(o,3)),a.setAttribute("uv",new lt(l,2)),a.setAttribute("color",new lt(h,3)),a.computeVertexNormals();const f=new Et(a,Vl(i,e,!1));f.receiveShadow=!0,f.name="桃溪 · 河床与山谷",i.scene.add(f)}function rx(i,e){const t=Ln(277),n=[],r=new Map,s=Vl(i,e,!0),a=Array.from({length:11},()=>[]),o=new Ft;function l(f,d,m,x,g,p=0){if(Ur(f-12,d+6)<4.2+m||Ur(f+10,d-3)<2.3+m||Di(f,d)<.94+m)return;const u=Ut(f,d);if(u>0&&Ua(d)<1.36&&Ua(f-2)<6.4)return;if(o.position.set(f,u+p*m,d),o.rotation.set((t()-.5)*.71,t()*Ia*2,(t()-.5)*.85),o.scale.set(m,m*x,m*g),o.updateMatrix(),m*(x+p)>.36){const y=o.matrix.elements,b=(1+.12/m)**2,A=(y[0]**2+y[4]**2+y[8]**2)*b,w=(y[2]**2+y[6]**2+y[10]**2)*b,_=(y[0]*y[2]+y[4]*y[6]+y[8]*y[10])*b,v=Math.sqrt(A),C=Math.sqrt(w),V={x:f,z:d,a:A,b:_,c:w,det:A*w-_*_};for(let D=Math.floor((f-v)/4);D<=Math.floor((f+v)/4);D++)for(let P=Math.floor((d-C)/4);P<=Math.floor((d+C)/4);P++){const k=D*256+P;r.has(k)||r.set(k,[]),r.get(k).push(V)}}const S=Ur(f,d);if(m<.104&&S>28||m<.25&&S>41)return;const M=m<.117?8+Math.floor(t()*3):m<.38||S>23?5+Math.floor(t()*3):Math.floor(t()*5),E=new Je().setHSL(.07+.09*t(),.02+.18*t(),.43+.53*t());a[M].push([o.matrix.clone(),E])}for(let f=0;f<183;f++){const d=t()*123-59,m=hn(d)+(Yn(d)+t()*1.84-.89)*(t()>.5?1:-1),x=.17+.89*Ei(t(),3);l(m,d,x,.39+.62*t(),.51+.5*t(),-.11);for(let g=0;g<8;g++){const p=Ia*2*t(),u=x*(.56+1.06*t());l(m+Us(p)*u,d+rr(p)*u,x*(.056+Ei(t(),2)*.45),.34+.6*t(),.6+.44*t())}}for(let f=0;f<86;f++){const d=t()*97-49,m=t()*89-41,x=.31+Ei(t(),2)*2;if(!(Ur(d,m)<14)){l(d,m,x,.56+.7*t(),.76+t()*.44,-.26);for(let g=0;g<5;g++)l(d+(t()-.5)*x*2.67,m+(t()-.5)*x*2.67,x*(.08+.62*t()),.48+.48*t(),.68+.44*t(),-.15)}}for(const[f,d,m,x]of[[2.92,1,.49,.11],[5.73,1,.96,.16],[6.6,1,.66,.34],[8.68,1,.59,.48],[9.2,1,.87,.15],[11.11,1,.92,-.35],[14.91,1,1.13,.35],[3.71,-1,.49,.04],[6.05,-1,.82,.01],[8.22,-1,.69,.19],[10.67,-1,1.15,.47],[13.52,-1,.85,-.27],[-4.26,1,.81,.4],[-5.22,1,.57,.27],[-8.44,-1,1.17,.19],[-9.69,-1,.85,-.46]]){const g=hn(f)+(Yn(f)+x)*d;l(g,f,m,.64+.45*t(),.67+.29*t(),-.08);for(let p=0;p<19;p++){const u=Ia*2*t(),S=m*(.65+1.09*t());l(g+Us(u)*S,f+rr(u)*S,m*(.041+.39*Ei(t(),2)),.38+.58*t(),.54+.58*t(),-.09)}}for(let f=0;f<4500;f++){const d=t()*54-23,m=hn(d)+(t()*2-1)*(Yn(d)+.89);l(m,d,.017+.103*Ei(t(),2.4),.23+.5*t(),.5+.46*t(),.13)}for(let f=0;f<1120;f++){const d=t()*31-15,m=t()*43-18;l(d,m,.021+.093*Ei(t(),2.1),.47,.72)}for(let f=0;f<a.length;f++){const d=f<5,m=f<8,x=new jr(1,d?17:m?9:6,d?11:m?6:3),g=x.attributes.position,p=x.attributes.uv,u=t()*45,S=.62+t()*.35,M=y=>Math.sign(y)*Ei(Ua(y),S);for(let y=0;y<g.count;y++){let b=g.getX(y),A=g.getY(y),w=g.getZ(y);const _=1+.111*rr(b*4.2+u+w*2.9)*Us(A*3.9-b*1.93)+.084*rr(w*4+A*2+u)+.04*rr(b*16+w*12-A*9);g.setXYZ(y,(M(b)+A*.28)*_,M(A)*_,M(w)*_),p.setXY(y,p.getX(y)*(d?2:1),p.getY(y)*(d?1.07:m?.51:.27))}if(x.computeVertexNormals(),!m){const y=new Map;for(const b of a[f]){const A=Math.floor(b[0].elements[14]/9);y.has(A)||y.set(A,[]),y.get(A).push(b)}for(const b of y.values()){const A=new Wr(x,s,b.length);b.sort((w,_)=>_[0].determinant()-w[0].determinant()),b.forEach(([w,_],v)=>{A.setMatrixAt(v,w),A.setColorAt(v,_)}),A.receiveShadow=!0,A.layers.set(1),A.name="溪砂",A.computeBoundingBox(),i.scene.add(A),n.push(A)}continue}const E=new Wr(x,s,a[f].length);a[f].forEach(([y,b],A)=>{E.setMatrixAt(A,y),E.setColorAt(A,b)}),E.receiveShadow=!0,E.castShadow=d,d||E.layers.set(1),E.name=d?"苔石":"溪砂",i.scene.add(E)}function c(f,d){const m=r.get(Math.floor(f/4)*256+Math.floor(d/4));if(!m)return!1;for(const x of m){const g=f-x.x,p=d-x.z;if(x.c*g*g-2*x.b*g*p+x.a*p*p<x.det)return!0}return!1}function h(f,d,m=1){for(const x of n){const g=x.boundingBox.distanceToPoint(d.position),p=1-it(5,24,g);x.count=Math.ceil(x.instanceMatrix.count*p*[.49,.85,1][m]),x.visible=x.count>0}}return{collides:c,detail:h}}function sx(i){const e=nx();ix(i,e);const{detail:t,collides:n}=rx(i,e);tx(i,e.strata);const r=jm(i,e.strata);return{...r,collides:n,update(s,a,o){t(s,a,o),r.update(s,a,o)}}}const{sin:Qe,cos:ut,PI:Kr,sqrt:ax,min:Xo,max:jn,floor:pt,abs:yn,hypot:Li,pow:To}=Math,At=Kr*2,He=(i,e,t)=>new ee(i,e,t),wt=He(0,1,0),dt=i=>new Je(i);function Cn(i){return(e=0,t=1)=>(i=Math.imul(i,1664525)+1013904223>>>0,e+(t-e)*(i/4294967296))}const Ui=(i,e=0,t=1)=>Xo(t,jn(i,e));function qo(i,e=i){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function wo(i){const e=new Vo(i);return e.colorSpace=Lt,e.anisotropy=4,e}function ox(){const t=new Float32Array(65536),n=Cn(33);for(let f=0;f<t.length;f++)t[f]=n();const r=(f,d,m,x)=>{f*=m,d*=x;let g=pt(f),p=pt(d),u=f-g,S=d-p;u=u*u*(3-2*u),S=S*S*(3-2*S);let M=g&m-1,E=g+1&m-1,y=(p&x-1)*256,b=(p+1&x-1)*256;return(1-S)*((1-u)*t[M+y]+u*t[E+y])+S*((1-u)*t[M+b]+u*t[E+b])},s=new Float32Array(262144),a=new Uint8ClampedArray(262144*4),o=a.slice(),l=a.slice();for(let f=0;f<262144;f++){const d=f%512/512,m=pt(f/512)/512,x=d+.055*r(d,m,8,4)+.015*r(d,m,32,16)+.006*r(d,m,64,32);let g=r(x,m,32,4)*.52+r(x,m,64,8)*.28+r(x,m,128,16)*.2,p=r(x,m,16,128),u=n()-.5;const S=To(yn(2*g-1),.42),M=Ui((r(d,m,8,8)*.46+.22*r(d,m,32,32)+.2*r(d,m,64,64)+.12*n()-.59)*8);let E=s[f]=S*.57+g*.27+r(x,m,256,64)*.14+.1*u-.17*jn(0,(p-.76)*6);const y=jn(15,18+94*E+19*u+17*(p-.5)+18*r(d,m,16,16));a.set([y+6*M,y*.82+33*M,y*.72+8*M,255],f*4),l.set([222,Ui(238-38*p+u*32,146,255),230,255],f*4)}for(let f=0;f<262144;f++){const d=(s[(f+262144-1)%262144]-s[(f+1)%262144])*3.7,m=(s[(f+262144-512)%262144]-s[(f+512)%262144])*4.6,x=127/Li(d,m,1);o.set([128+d*x,128+m*x,128+x,255],f*4)}const c=f=>{const d=new hr(new Uint8Array(f.buffer),512,512);return d.generateMipmaps=!0,d.minFilter=Mn,d.magFilter=bt,d.wrapS=d.wrapT=Ci,d.anisotropy=4,d.needsUpdate=!0,d},h=c(a);return h.colorSpace=Lt,{map:h,normalMap:c(o),roughnessMap:c(l),roughness:.95}}function cx(){const e=qo(1024),t=e.getContext("2d"),n=Cn(37313);function r(a,o,l){if(t.save(),t.translate(a,o),t.rotate(n(0,At)),t.scale(l,l*n(.53,1.05)),n()<.13)t.fillStyle="#cc4768",t.beginPath(),t.ellipse(0,0,.47,.62,0,0,At),t.fill(),t.fillStyle="#ffb8b4",t.beginPath(),t.ellipse(-.1,-.15,.26,.4,.35,0,At),t.fill();else{const c=n();let h=t.createRadialGradient(0,0,.04,0,0,1);h.addColorStop(0,"#c53760"),h.addColorStop(.37,c<.15?"#ed7399":"#ffb6ce"),h.addColorStop(1,c<.15?"#ffcad9":c<.6?"#ffeaf1":"#fffaf4");for(let f=0;f<5;f++)t.rotate(At/5+n(-.1,.1)),t.save(),t.scale(n(.84,1.13),n(.89,1.14)),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-.35,-.25,-.77,-1.15,0,-.98),t.bezierCurveTo(.51,-1.11,.65,-.42,0,0),t.fillStyle=h,t.fill(),t.strokeStyle="rgba(231,94,141,.52)",t.lineWidth=.021,t.stroke(),t.restore();for(let f=0;f<11;f++){let d=n()*At,m=n(.12,.46),x=ut(d)*m,g=Qe(d)*m;t.strokeStyle="#ffe8cc",t.lineWidth=.028,t.beginPath(),t.moveTo(0,0),t.lineTo(x,g),t.stroke(),t.fillStyle="#f3a044",t.beginPath(),t.arc(x,g,.05,0,At),t.fill()}}t.restore()}function s(a,o,l,c){t.save(),t.translate(a,o),t.rotate(l),t.scale(c,c),t.fillStyle=n()<.5?"#91a139":"#aab74e",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-.24,-.55,0,-1),t.quadraticCurveTo(.26,-.4,0,0),t.fill(),t.strokeStyle="#d2cb79",t.lineWidth=.02,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-.96),t.stroke(),t.restore()}for(let a=0;a<4;a++){let c=function(f,d,m,x,g,p){let u=f,S=d;for(let M=1;M<=g;M++){const E=M/g,y=f+(m-f)*E+n(-6,6),b=d+(x-d)*E+n(-5,5);if(t.strokeStyle=M<g*.42?"#623829":"#99484c",t.lineWidth=p*(1-E*.83),t.lineCap="round",t.beginPath(),t.moveTo(u,S),t.lineTo(y,b),t.stroke(),n()>.16){n()<.21&&l.push([y,b,n(-1.4,1.4),n(22,46)]);for(let A=0;A<(n()<.42?3:1);A++)o.push([y+n(-15,15),b+n(-11,11),n(12,22)])}u=y,S=b}};t.save(),t.translate(512*(a%2),512*(a>>1));const o=[],l=[],h=n(-37,37);c(256,510,256+h,48,17,7);for(let f=0;f<(a===0?4:a===1?6:9);f++){let d=n(.08,.69),m=f%2?1:-1,x=256+d*h,g=510-d*460;c(x,g,256+m*n(96,205),jn(54,g-n(87,218)),pt(n(5,11)),3.5)}l.forEach(f=>s(...f)),o.forEach(f=>r(...f)),t.restore()}return e}function lx(i){const e=i.width,t=i.height,n=e*t,r=i.getContext("2d").getImageData(0,0,e,t).data,s=new Float32Array(n),a=new Uint8ClampedArray(n*4);for(let l=0;l<n;l++){const c=l*4,h=r[c+1]/255,f=r[c+3]/255;s[l]=f*(.29+.71*h),a[c+3]=214-38*h*f}for(let l=0;l<n;l++){const c=l*4,h=(s[(l-1+n)%n]-s[(l+1)%n])*1.34,f=(s[(l+e)%n]-s[(l-e+n)%n])*1.34,d=127/Li(h,f,1);a[c]=128+h*d,a[c+1]=128+f*d,a[c+2]=128+d}const o=new hr(new Uint8Array(a.buffer),e,t);return o.generateMipmaps=!0,o.minFilter=Mn,o.magFilter=bt,o.flipY=!0,o.needsUpdate=!0,o}class wn{constructor(){Fi(this,"p",[]);Fi(this,"n",[]);Fi(this,"uv",[]);Fi(this,"c",[]);Fi(this,"idx",[])}add(e,t,n,r=0,s=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n.r,n.g,n.b),this.uv.push(r,s),this.p.length/3-1}quad(e,t,n,r){this.idx.push(e,t,n,e,n,r)}geometry(){const e=new Ot;for(const[t,n,r]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.uv,2]])e.setAttribute(t,new lt(n,r));return e.setIndex(this.idx),e.computeBoundingSphere(),e}}function Is(i,e,t,n,r,s,a){let o=He(1,0,0),l=0,c=t[0],h=s(),f=s(),d=s(0,At);const m=jn(1,Math.round(c*8));for(let x=0;x<=n;x++){const g=Math.round(x*(e.length-1)/n),p=e[g],u=c>.18&&n>6?2:1,S=e[Xo(g+u,e.length-1)].clone().sub(e[jn(g-u,0)]).normalize();g>0&&(l+=p.distanceTo(e[Math.round((x-1)*(e.length-1)/n)])),o.addScaledVector(S,-o.dot(S)).normalize();const M=S.clone().cross(o),E=a.clone().multiplyScalar(.98-.52*Ui(1-p.y*1.3));E.g*=1+.21*Ui(1-p.y);for(let y=0;y<=r;y++){let b=y*At/r;const A=.085*Qe(b*5+d+l*1.25)+.057*Qe(b*3+l*2)+.038*ut(b*8+l*4),w=o.clone().multiplyScalar(ut(b)).addScaledVector(M,Qe(b));let _=p.clone().addScaledVector(w,t[g]*(1+A));const v=i.add(_,w,E,h+y*m/r,f+l*1.23);y&&x&&i.quad(v-r-2,v-r-1,v,v-1)}}}function Ao(i,e,t,n,r,s){const a=He(0,1,.3).cross(t).normalize(),o=t.clone().cross(a),l=(g,p,u,S)=>e.clone().addScaledVector(a,(ut(g)*p-Qe(g)*u)*n).addScaledVector(o,(Qe(g)*p+ut(g)*u)*n).addScaledVector(t,n*S),c=dt(12069716),h=dt(16756678).multiply(s),f=dt(16773872).multiply(s),d=r(.07,.37);for(let g=0;g<5;g++){const p=g*At/5+r(-.12,.12),u=r(.85,1.13),S=d+r(-.16,.15),M=i.add(l(p,.39*u,0,.068+S*.39),t,h,4.39,0),E=[[0,0,0],[.32,-.26,.14],[.59,-.393,.22],[.77,-.405,.26],[.91,-.346,.247],[1,-.219,.215],[1.01,-.08,.201],[.978,0,.19],[1.019,.117,.217],[.98,.248,.23],[.885,.365,.277],[.75,.415,.277],[.596,.392,.212],[.299,.23,.127]];for(let y=0;y<E.length;y++){const[b,A,w]=E[y],_=l(p,b*u,A,w+S*b),v=t.clone().addScaledVector(_.clone().sub(e),-.38/n).normalize(),C=b>.7?f:b>0?h:c;i.add(_,v,C,4+b,A),i.idx.push(M,M+y+1,M+1+(y+1)%E.length)}}const m=dt(16773073),x=dt(16758327);for(let g=0;g<10;g++){const p=g*2.4,u=r(.12,.41),S=r(.24,.45),M=i.add(e,t,m);i.add(l(p,u,-.02,S),t,m),i.add(l(p,u,.02,S),t,m),i.add(l(p,u-.035,-.05,S),t,x),i.add(l(p,u-.035,.05,S),t,x),i.add(l(p,u+.045,0,S+.05),t,x),i.idx.push(M,M+1,M+2,M+3,M+4,M+5)}}function fx(i){const e=Cn(9257+i*241),t=new wn,n=dt(i===0?16763348:16775162);function r(s,a,o,l,c){const h=He(0,0,1).cross(a).normalize(),f=a.clone().cross(h);let d=[s],m=[c?.008:.0044];for(let x=1;x<=l;x++){const g=x/l;let p=s.clone().addScaledVector(a,o*g).addScaledVector(h,.018*Qe(g*9+i)).addScaledVector(f,.024*Qe(g*4));d.push(p),m.push(m[0]*(1-.86*g));const u=x*2.399+e(-.22,.22),S=h.clone().multiplyScalar(ut(u)).addScaledVector(f,Qe(u)).addScaledVector(a,.34).normalize();if(e()<.24){const M=t.p.length/3,E=S.clone().cross(a).normalize(),y=dt(11124553),b=dt(6783530);for(let A=0;A<=3;A++){let w=A/3,_=p.clone().addScaledVector(S,.074*w).addScaledVector(a,.048*w-.016*w*w),v=Qe(w*Kr)*.013+8e-4;for(let C=-1;C<=1;C++){const V=a.clone().addScaledVector(E,-C*.51).normalize();t.add(_.clone().addScaledVector(E,C*v).addScaledVector(a,yn(C)*v*.41),V,C?b:y)}}for(let A=M+3;A<M+12;A+=3)t.quad(A-3,A-2,A+1,A),t.quad(A-2,A-1,A+2,A+1)}if(x===l||e()<.18){const M=S.clone().cross(a).normalize(),E=S.clone().cross(M),y=t.p.length/3;t.add(p,S,dt(10171729));for(let b=0;b<8;b++){const A=M.clone().multiplyScalar(ut(b*At/8)).addScaledVector(E,Qe(b*At/8));t.add(p.clone().addScaledVector(S,.012).addScaledVector(A,.011),A,dt(13975653)),t.add(p.clone().addScaledVector(S,.023).addScaledVector(A,.0095),A,dt(b%2?16751790:16743574));const w=y+1+2*b,_=y+1+2*((b+1)%8);t.quad(w,_,_+1,w+1),t.idx.push(y,w,_,y+17,_+1,w+1)}t.add(p.clone().addScaledVector(S,.028),S,dt(16761805))}else if(Ao(t,p.clone().addScaledVector(S,.004),S,e(.028,.049),e,n),e()<.29){const M=S.clone().multiplyScalar(-1).addScaledVector(a,.54).normalize();Ao(t,p,M,e(.026,.043),e,n)}if(c&&x%3===2&&x<=10){const M=h.clone().multiplyScalar((x%2?1:-1)*e(.72,1.29)).addScaledVector(a,.97).addScaledVector(f,e(-.68,.68)).normalize();r(p,M,e(.26,.43),5,!1)}}Is(t,d,m,l,4,e,dt(8406072))}return r(He(0,0,0),wt,.91,13,!0),t.geometry()}function ux(i,e,t){const n=li(i,{},"twig"),r=Array.from({length:3},(u,S)=>{const M=new Wr(fx(S),n,96);return M.count=0,M.name="近枝 · 花药与初叶",M.frustumCulled=!1,M.receiveShadow=!0,M.layers.set(1),i.scene.add(M),M}),s=He(),a=He(),o=new Ze,l=new Ze,c=dt(16777215),h=new Ze,f=new Ii,d=new pi;let m=He(1/0,1/0,1/0),x=He(),g=He(),p=-1;return function(S,M,E){if(S.getWorldDirection(x),!E&&m.distanceToSquared(S.position)<.019&&x.dot(g)>.99&&M===p)return;m.copy(S.position),g.copy(x),p=M,f.setFromProjectionMatrix(h.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));const y=[];for(const b of t){if(a.set(b.x,b.y+b.h*.5,b.z).distanceToSquared(S.position)>121)continue;const A=e[b.i].shoots;for(let w=0;w<A.length;w++){const _=A[w];s.copy(_.a).addScaledVector(_.Y,_.len*.53).applyMatrix4(b.m);const v=s.distanceToSquared(S.position);v>[3.7,6.1,9.6][M]||(d.center.copy(s),d.radius=.98,f.intersectsSphere(d)&&y.push({d:v,t:b,s:_,i:w}))}}y.sort((b,A)=>b.d-A.d);for(const b of r)b.count=0;for(let b=0;b<Xo(y.length,[19,43,80][M]);b++){const{s:A,t:w,i:_}=y[b],v=r[_%3];l.makeBasis(A.X,A.Y,A.Z).scale(s.set(A.w,A.len,A.len)).setPosition(A.a),o.multiplyMatrices(w.m,l),v.setMatrixAt(v.count,o),v.setColorAt(v.count++,c.copy(A.tint).multiply(w.tint))}for(const b of r)b.visible=b.count>0,b.visible&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0)}}function dx(i,e){const t=Cn(30613+i*611),n=Cn(1800+i),r=Cn(1117+i),s=new wn,a=new wn,o=new wn,l=new wn,c=[],h=new wn;let f=-1;const d=t(.29,.46),m=t(1.53,2.14),x=t(.17,.59),g=t(.91,1.14),p=t(.76,1.18),u=dt(16774377).multiplyScalar(t(.8,1.15));let S=0;function M(I,G,z){const K=[I[0]],ne=[G[0]];if(z<3)for(let de=1;de<I.length-1;de++)for(let me of[-1,1])K.push(I[de].clone().lerp(I[de+me],.24)),ne.push(.76*G[de]+.24*G[de+me]);else K.push(...I.slice(1,-1)),ne.push(...G.slice(1,-1));if(K.push(I.at(-1)),ne.push(G.at(-1)),z<3){const de=I.at(-1).clone().sub(I.at(-2)).normalize(),me=G.at(-1);for(let $ of[.61,.94])K.push(I.at(-1).clone().addScaledVector(de,me*$)),ne.push(me*ax(1-$*$))}Is(s,K,ne,K.length-1,[16,10,6,4,6][z],n,u),z<2&&Is(h,I,G,3,z===0?5:3,n,u),z<3&&Is(a,I,G,[5,4,2][z],[7,5,3][z],n,u)}function E(I,G,z,K){const ne=pt(t(0,4)),de=ne%2*.5,me=pt(ne/2)*.5,$=G.clone().normalize(),_e=He(t(-1,1),t(-1,1),t(-1,1)).cross($).normalize(),be=$.clone().cross(_e),Q=t(-.22,.22),J=$.clone().multiplyScalar(.55).addScaledVector(wt,.47).addScaledVector(be,.19).normalize(),xe=z*t(.68,1.12),Ee=K.clone().multiplyScalar(t(.84,1.16)),ve=o.p.length/3;for(let Te=0;Te<3;Te++){let Xe=Te*.5,we=I.clone().addScaledVector($,z*Xe).addScaledVector(be,Q*Xe*Xe*z);S=jn(S,we.y);for(let Fe=0;Fe<2;Fe++){const F=Fe-.5,Le=we.clone().addScaledVector(_e,xe*F).addScaledVector(be,Q*F*z*Xe);o.add(Le,J.clone().addScaledVector(_e,.52*F).normalize(),Ee,de+.005+.49*Fe,me+.005+Xe*.49)}}o.quad(ve,ve+1,ve+3,ve+2),o.quad(ve+2,ve+3,ve+5,ve+4),c.push({a:I,X:_e,Y:$,Z:_e.clone().cross($),len:z,w:xe,tile:ne,tint:Ee,group:f})}function y(I,G,z,K,ne,de){const me=[0,10,6,4][de],$=[I],_e=[ne*1.2],be=t(-.68,.68),Q=t(.17,.61),J=t(0,At),xe=[0,.155,.114,.08][de],Ee=t(.65,1.25);for(let we=1;we<=me;we++){let Fe=we/me,F=G+be*(Fe-.45)+.32*Qe(Fe*6.5+J)*Ee+t(-.28,.28),Le=z+Q*ut(At*Fe)+t(-.27,.27)+.21*Fe,Ie=$[we-1].clone().addScaledVector(He(ut(F)*ut(Le),Qe(Le),Qe(F)*ut(Le)),K*t(.79,1.19)/me);Ie.y<1.58&&de>1&&(Ie.y+=.15),$.push(Ie),_e.push(ne*To(1-Fe*(1-xe),.98)*t(.88,1.1))}if(M($,_e,de),de<3){const we=pt(de===1?t(3,6):t(3,5));for(let Fe=0;Fe<we;Fe++){let F=Math.round(me*(.34+.66*Fe/(we-1)));const Le=G+be*.4+(Fe===we-1?t(-.33,.33):(Fe%2?-1:1)*t(.5,1.51)),Ie=t(-.29,1.14)+.12*z;y($[F],Le,Ie,(de===1?t(1.02,1.74):t(.53,.98))*g,_e[F]*t(.5,.84),de+1)}}const ve=t(.58,1.22)*p,Te=de===3?Math.round(7*ve):de===2?Math.round(3*ve):t()<.67?2:0,Xe=dt(t()<.29?16764637:16774900).multiplyScalar(.75+.24*Ui(($[me].y-1.7)*.52));for(let we=0;we<Te;we++){const Fe=Math.round(me*(1-.8*we/Te)),F=G+we*2.4+t(-.35,.35),Le=we===0?z+t(.11,.43):t(-.61,1.52),Ie=He(ut(F)*ut(Le),Qe(Le),Qe(F)*ut(Le));E($[Fe],Ie,t(.54,.98)*(de===1?.79:1),Xe)}if(de===3&&(I.y<3.4||r()<.14))for(let we=0;we<3;we++){const Fe=pt(r(0,me)),F=$[Fe].clone().lerp($[Fe+1],r()),Le=He(r(-1,1),r(-1,.8),r(-1,1)).normalize();F.addScaledVector(Le,_e[Fe]*.5),Ao(l,F,Le,r(.032,.053),r,Xe)}}const b=[],A=[],w=t(-.48,.48);for(let I=0;I<=14;I++){let G=I/14,z=G*(m+.37)-.37;b.push(He(x*G+.14*Qe(G*6.8)-.1+.007*Qe(I*4),z,w*G-.083*Qe(G*7.1)+.009*Qe(I*1.83))),A.push(d*(1-.33*G+.61*To(jn(0,1-z*1.74),2)*.53+.08*ut(I*1.08)))}M(b,A,0);for(let I=0;I<8;I++){let G=At*I/8+t(-.23,.23),z=t(.89,1.76),K=d*t(.45,.76);const ne=[],de=[];for(let me=0;me<8;me++){const $=me/7,_e=G+.23*Qe($*5.1);ne.push(He($*z*ut(_e),.46*(1-$)**3+.13*Qe($*4.4)+.04*ut($*7+I)-.38*$**4,$*z*Qe(_e))),de.push(K*(1-.95*$)*t(.86,1.15))}M(ne,de,4)}let _=pt(t(4,7));for(let I=0;I<_;I++){const G=Math.round(9+5*I/(_-1));f=I;let z=b[G],K=I*2.4+t(-.36,.36);y(z,K,I===_-1?t(.86,1.34):t(.02,.74),t(1.88,2.85)*g,A[G]*t(.42,.73),1)}const v=new wn,C=288,V=qo(C*3,C*2),D=V.getContext("2d"),P=[];for(let I=0;I<_;I++){const G=c.filter(J=>J.group===I),z=new Kn;for(const J of G)z.expandByPoint(J.a),z.expandByPoint(J.a.clone().addScaledVector(J.Y,J.len));const K=z.getCenter(He()),ne=z.getSize(He()),de=He(K.x,0,K.z).normalize(),me=Li(ne.x,ne.z)*.93+.68,$=ne.y+.84,_e=I%3,be=pt(I/3),Q=J=>[C*(_e+.5+J.clone().sub(K).dot(de)/me),C*(be+.5-(J.y-K.y)/$)];D.save(),D.beginPath(),D.rect(C*_e+2,C*be+2,C-4,C-4),D.clip();for(const J of G){const[xe,Ee]=Q(J.a),[ve,Te]=Q(J.a.clone().addScaledVector(J.Y,J.len)),Xe=J.w*C/me;D.save(),D.translate(xe,Ee),D.rotate(Math.atan2(ve-xe,Ee-Te)),D.globalAlpha=.96;const we=jn(Xe*.76,Li(ve-xe,Te-Ee));D.drawImage(e,J.tile%2*512,pt(J.tile/2)*512,512,512,-.54*Xe,-we,Xe*1.08,we),D.restore()}D.restore();for(let J=0;J<2;J++){const xe=v.p.length/3,Ee=J?K.clone().lerp(b[14],.47).addScaledVector(wt,.77):K;for(let ve=0;ve<2;ve++)for(let Te=0;Te<2;Te++){const Xe=He(de.x*(Te-.5),ve*.77+.4,de.z*(Te-.5)).normalize();v.add(Ee,Xe,dt(ve?16774903:11371402).multiplyScalar(J?.71:.93),(_e+(J?1-Te:Te))/3,1-(be+1-ve)/2),P.push((Te-.5)*me*(J?.86:1.11),(ve-.5)*$*(J?.81:1.14))}v.quad(xe,xe+1,xe+3,xe+2)}}const k=v.geometry();return k.setAttribute("branchOffset",new lt(P,2)),{shoots:c,wood:s.geometry(),medium:a.geometry(),sprays:o.geometry(),close:l.geometry(),far:k,spine:h.geometry(),board:V,trunkR:d,h:S}}function li(i,e,t){const n=new qs({vertexColors:!0,side:It,roughness:.84,...e}),r=t==="grass"||t==="meadow",s=t==="sprig"||t==="flower"||t==="far"||t==="twig";return n.customProgramCacheKey=()=>"orchard-"+t,n.onBeforeCompile=a=>{a.uniforms.orchardTime=i.windTime,a.uniforms.orchardSun={value:i.sunDir},a.vertexShader=`uniform float orchardTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec3 wp=position;
    #ifdef USE_INSTANCING
      wp=(instanceMatrix*vec4(wp,1.)).xyz;
    #endif
    float breeze=sin(wp.x*.78+wp.z*.43-orchardTime*1.64)+.42*sin(wp.z*.93-orchardTime*1.1+wp.y*1.78);
    ${r?"transformed.xz+=vec2(.05,.016)*breeze*uv.y*uv.y;":t==="litter"?"":`float force=${t==="twig"?"smoothstep(-.1,1.,position.y)":"smoothstep(.86,4.85,position.y)"};
      transformed+=force*vec3(.052,.011,.016)*breeze;
      ${s&&t!=="far"?"transformed.z+=.012*force*sin(dot(wp,vec3(3.1,1.5,2.4))-orchardTime*3.4);":""}`}
    `),(t==="twig"||t==="flower")&&(a.vertexShader=`varying vec2 corolla;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        corolla=uv-vec2(4.,0.);`),a.fragmentShader=`varying vec2 corolla;
`+a.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        if(length(vViewPosition)<.22)discard;
        if(corolla.x>=-.001){
          float line=atan(corolla.y,corolla.x+.052);
          float veins=pow(.5+.5*cos(line*39.+.62*sin(corolla.x*7.24)),11.);
          diffuseColor.rgb*=vec3(1.,.81,.90)+vec3(0.,.19,.1)*smoothstep(.34,.85,corolla.x);
          diffuseColor.rgb*=1.-vec3(.048,.26,.18)*veins*(1.-smoothstep(.6,.98,corolla.x));
        }`)),t==="wood"&&(a.vertexShader=`attribute vec2 slope;
`+a.vertexShader.replace("#include <project_vertex>",`
        transformed.y+=dot(wp.xz-instanceMatrix[3].xz,slope)*(1.-smoothstep(.24,.94,position.y));
        #include <project_vertex>`)),t==="far"&&(a.vertexShader=`attribute vec2 branchOffset;
`+a.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        mvPosition.xy+=branchOffset*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        gl_Position=projectionMatrix*mvPosition;`)),t==="sprig"&&(a.fragmentShader=a.fragmentShader.replace("#include <alphatest_fragment>",`
          if(diffuseColor.a*smoothstep(.86,1.79,length(vViewPosition))<alphaTest)discard;`).replace("#include <roughnessmap_fragment>",`vec4 skin=texture2D(normalMap,vNormalMapUv);
          float roughnessFactor=skin.a;`).replace("#include <normal_fragment_maps>",`
          vec3 petalNormal=skin.xyz*2.-1.;
          normal=normalize(tbn*vec3(.6*petalNormal.xy,petalNormal.z*faceDirection));`)),(s||r)&&(a.fragmentShader=`uniform vec3 orchardSun;
`+a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          normal*=faceDirection;`).replace("#include <opaque_fragment>",`
          vec3 litDir=normalize(mat3(viewMatrix)*orchardSun);
          float through=pow(max(0.,dot(litDir,-normalize(vViewPosition))),4.);
          float scatter=.23+.77*through;
          float facing=sqrt(abs(dot(normal,litDir)));
          outgoingLight+=diffuseColor.rgb*vec3(1.,.75,.60)*scatter*(.24+.67*facing)*${r?".56":"1.14"};
          #include <opaque_fragment>`))},i.gi(n),n}function hx(i){const{scene:e}=i,t=[],n=cx(),r=wo(n),s=Array.from({length:8},(_,v)=>dx(v,n)),a=li(i,ox(),"wood"),o=li(i,{},"flower"),l=li(i,{map:r,normalMap:lx(n),alphaTest:.25},"sprig"),c=Cn(7429),h=[16758211,16765407,16772594,16775418,16766943,16756674,16753591,16745375,16762320,16767717,16774891];function f(_,v,C,V=pt(c(0,s.length)),D=c(0,At),P=h[pt(c(0,h.length))]){let k=s[V],I=ir(_,v);const G=C*c(.91,1.1),z=C*c(.87,1.15);let K=new Ze().makeRotationY(D).scale(He(C,G,z)).setPosition(_,I-.055*C,v);const ne=(ir(_+.5,v)-ir(_-.5,v))/G,de=(ir(_,v+.5)-ir(_,v-.5))/G;t.push({x:_,z:v,y:I,slopeX:ne,slopeZ:de,r:k.trunkR*C,h:k.h*G,m:K,i:V,tint:dt(P),s:C})}f(-9.9,9.3,1.22,1,.64,16765657),f(-12.9,3.7,1.34,3,.4,16756153),f(-7.85,-1.1,1.19,6,1,16768990),f(-4.38,-3.84,1.07,0,-.78,16757957),f(-5.03,14,1.08,5,1.55,16773612),f(5.7,6.1,1.16,7,-2.1,16756667),f(5.9,11.8,1.04,2,2.6,16764629),f(9.1,-11.78,1.22,4,.34,16757954),f(16.5,-2.8,1.02,2,3.5,16772593);for(let _=0;_<10400;_++){const v=c(-141,141),C=c(-141,141),V=Li(v,C);if(V>142||!Em(v,C)||V<20&&v>-8.6&&v<8.7&&C>-3.9&&C<12.4)continue;const D=.5+.24*Qe(v*.21+C*.126)+.26*ut(C*.31-v*.07);if(V>21&&D<.16&&c()>.13)continue;const P=c(.61,1.31)*(V>47?1.22:1),k=V<24?4.65:3.31+(1-D)*1.22;let I=!0;for(let G=t.length-1;G>=0;G--){const z=t[G],K=v-z.x,ne=C-z.z;if(K*K+ne*ne<(k*(P+z.s)*.5)**2){I=!1;break}}I&&f(v,C,P)}const d=s.map((_,v)=>{const C=t.filter(P=>P.i===v).length,V=(P,k,I=!1,G=!1)=>{k===a&&P.setAttribute("slope",new zs(new Float32Array(C*2),2));const z=new Wr(P,k,C);return z.name="桃树 "+v+" · "+k.customProgramCacheKey(),z.count=0,z.frustumCulled=!1,z.instanceMatrix.setUsage(Fo),z.castShadow=I,z.receiveShadow=I||G,G&&z.layers.set(1),e.add(z),z},D=li(i,{map:wo(_.board),alphaTest:.32},"far");return{wood:V(_.wood,a,!0),medium:V(_.medium,a,!0),sprays:V(_.sprays,l,!0),close:V(_.close,o,!1,!0),far:V(_.far,D),spine:V(_.spine,a)}}),m=He(),x=new Ze,g=new Ii,p=new pi;function u(_,v,C=!1){_.geometry.attributes.slope&&_.geometry.attributes.slope.setXY(_.count,v.slopeX,v.slopeZ),C&&_.setColorAt(_.count,v.tint),_.setMatrixAt(_.count++,v.m)}const S=gx(i,t),M=ux(i,s,t);let E=new Ze,y=-1,b=He(1/0,1/0,1/0),A=He();function w(_,v,C=1){const V=!v.projectionMatrix.equals(E);if(V&&E.copy(v.projectionMatrix),S.update(v,C,V),M(v,C,V),v.getWorldDirection(m),!V&&y===C&&b.distanceToSquared(v.position)<.17&&m.dot(A)>.995)return;b.copy(v.position),A.copy(m),y=C,x.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),g.setFromProjectionMatrix(x);for(const P of d)for(const k of Object.values(P))k.count=0;const D=[.76,1,1.29][C]||1;for(const P of t){const k=d[P.i],I=p.center.set(P.x,P.y+P.h*.5,P.z),G=v.position.distanceTo(I);p.radius=6.5*P.s+G*.14;const z=g.intersectsSphere(p);if(!z){if(G>32*D)continue;const K=Math.min(32,(P.h+1)/Math.max(.17,i.sunDir.y));if(I.addScaledVector(i.sunDir,-K*.5),p.radius+=K*.5,!g.intersectsSphere(p))continue}G<33*D+P.s*2?(z&&G<12*D?u(k.wood,P):u(k.medium,P),u(k.sprays,P,!0),z&&G<7.7*D&&u(k.close,P,!0)):(u(k.far,P,!0),u(k.spine,P))}for(const P of d)for(const k of Object.values(P))k.visible=k.count>0,k.visible&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.geometry.attributes.slope&&(k.geometry.attributes.slope.needsUpdate=!0))}return{trees:t,update:w}}function Na(i){const e=new wn,t=Cn(152+i),n=[19,12,11][i],r=dt(3618070),s=dt(5137189),a=dt(10007363);for(let o=0;o<n;o++){const l=o*2.4+t(-.12,.12),c=t(0,At),h=t(0,i===1?.032:.16),f=He(ut(l)*h,-.031,Qe(l)*h),d=He(ut(c),0,Qe(c)),m=i===1?t(.18,.42):t(.1,.29),x=i===1?t(.025,.045):t(.004,.011),g=i===1?t(.65,1.38):t(.12,.92),p=He(-Qe(c),t(-.16,.27),ut(c)),u=d.clone().multiplyScalar(-.62).addScaledVector(wt,.75).normalize(),S=f.clone().addScaledVector(wt,m*(1-.39*g)).addScaledVector(d,m*g),M=a.clone().lerp(s,t(.06,.7)).multiplyScalar(t(.72,1.22));if(i===1){e.p.length/3;for(let E=0;E<5;E++){const y=E*.25,b=f.clone().addScaledVector(wt,m*(y*1.55-y*y*(.55+.39*g))).addScaledVector(d,m*y**1.6*g),A=x*(.06+.94*Qe(Kr*y)),w=u.clone().lerp(d,.65*y).normalize();for(let _=-1;_<=1;_++){const v=(E?M:s).clone().multiplyScalar(_===0?1.32:1),C=b.clone().addScaledVector(p,_*A).addScaledVector(wt,_===0?0:.31*A),V=e.add(C,w.clone().addScaledVector(p,-_*.6).normalize(),v,(_+1)/2,y);_>-1&&E>0&&e.quad(V-4,V-3,V,V-1)}}}else{const E=f.clone().addScaledVector(p,-x),y=e.add(E,u,r,0,0);if(e.add(f.clone().addScaledVector(p,x),u,r,1,0),i===0){const b=f.clone().addScaledVector(wt,m*.53).addScaledVector(d,m*g*.31);e.add(b.clone().addScaledVector(p,-x*.65),u,M,0,.56),e.add(b.clone().addScaledVector(p,x*.65),u,M,1,.56),e.add(S,wt,M.clone().multiplyScalar(1.3),.5,1),e.quad(y,y+1,y+3,y+2),e.idx.push(y+2,y+3,y+4)}else e.add(S,wt,M,.5,1),e.idx.push(y,y+1,y+2)}}return e.geometry()}function px(){const i=new wn,e=dt(16751284),t=dt(16773615);return i.add(He(0,.002,-.021),wt,e),i.add(He(-.014,.004,.001),wt,t),i.add(He(0,0,.002),wt,t),i.add(He(.014,.003,.001),wt,t),i.add(He(-.009,.007,.018),wt,t),i.add(He(.009,.004,.018),wt,t),i.idx.push(0,1,2,0,2,3,1,4,2,4,5,2,2,5,3),i.geometry()}function mx(){const i=qo(512,256),e=i.getContext("2d"),t=Cn(41175);e.lineCap="round";for(let n=0;n<310;n++){const r=t(52,460),s=t(-49,49),a=t(56,201)*(.52+.48*Qe(r*Kr/512)),o=r+s,l=252-a,c=t(.37,1.14),h=t(1.7,4.5),f=e.createLinearGradient(r,250,r,l);if(f.addColorStop(0,"#272617"),f.addColorStop(.38,"rgb("+pt(97*c)+","+pt(115*c)+","+pt(53*c)+")"),f.addColorStop(1,"rgb("+pt(171*c)+","+pt(177*c)+","+pt(85*c)+")"),e.fillStyle=f,e.beginPath(),e.moveTo(r-h,255),e.quadraticCurveTo(r+s*.23-h*.72,l+a*.28,o,l),e.quadraticCurveTo(r+s*.23+h*.72,l+a*.28,r+h,255),e.fill(),a>111&&t()<.088){e.strokeStyle="#d1c279",e.lineWidth=1.3,e.beginPath(),e.moveTo(o,l),e.lineTo(o+s*.14,l-14),e.stroke();for(let d=0;d<5;d++){const m=(d+.2)/5;e.beginPath(),e.ellipse(o+s*.14*m+(d%2?2:-2),l-14*m,1.4,2.4,d%2?.6:-.6,0,At),e.fill()}}}return wo(i)}function xx(){const i=new wn;for(let e=0;e<3;e++){const t=Kr*e/3,n=He(ut(t),0,Qe(t)),r=He(-Qe(t),0,ut(t));let s=i.p.length/3;for(let a=0;a<2;a++)for(let o of[-1,1]){const l=n.clone().multiplyScalar(.39*o).addScaledVector(wt,.37*a-.052);l.addScaledVector(r,.07*(e-1)+.055*a),i.add(l,wt.clone().addScaledVector(n,.21*o).normalize(),dt(a?16777215:11840914),.5+.5*o,a)}i.quad(s,s+1,s+3,s+2)}return i.geometry()}function gx(i,e){const t=li(i,{},"grass"),n=li(i,{},"litter"),r=li(i,{map:mx(),alphaTest:.32},"meadow"),s=Cn(617353),a=new Map;function o(D,P){let k=pt(D/5),I=pt(P/5),G=k+I*100,z=a.get(G);if(!z){let K=k*5+2.5,ne=I*5+2.5;z={sphere:new pi(He(K,Ut(K,ne),ne),4.94),blade:[],shrub:[],fallen:[],fur:[]},a.set(G,z)}return z}function l(D,P){return Ui(.47+.22*Qe(1.31*D+.97*P)+.31*ut(D*.57-P*1.13)+.14*ut(3.1*D+3.8*P)+.09*ut(9*D-3*P))}const c=[16773838,16767923,15204322,16772816,14805481,13041642,16771500];for(let D=0;D<73e3;D++){const P=s(-30,30),k=s(-31,56),I=yn(P-hn(k))-Yn(k);if(I<-.08||Li(P-12,k+6)<3.2||yn(k)<1.19&&yn(P-2)<5.36)continue;const G=Ut(P,k),z=Di(P,k);if(z<.84||s()>(.07+.93*l(P,k))*(I<.74?1.35:1))continue;const K=(.41+l(P+.2,k+.36))*s(.39,1.18)*Ui((z-.5)*.91,.1,1)*(I<.73?1.76:1.25),ne=z>1.12&&s()<(I<1.5?.066:.039),de=o(P,k),me=new Ze().makeRotationY(s(0,At)).scale(He(s(.72,1.13),K,s(.68,1.27))).setPosition(P,G-.009,k),$=dt(c[pt(s(0,c.length))]).multiplyScalar(s(.63,1.17));(ne||s()<.68)&&de[ne?"shrub":"blade"].push([me,$]),ne||de.fur.push([me,$.clone().lerp(dt(9699191),.11+.29*l(P+4.2,k-.7)).multiplyScalar(1.44)])}const h=[16095666,16760781,16767459,15822994,16760526,16776177],f=He(),d=new hi,m=new hi;function x(D,P){const k=Ut(D,P);if(k<.04||Di(D,P)<.68||Li(D-12,P+6)<3.2)return;const I=s(.8,1.62);f.set(k-Ut(D+.03,P),.03,k-Ut(D,P+.03)).normalize(),d.setFromUnitVectors(wt,f).multiply(m.setFromAxisAngle(wt,s(0,At)));const G=l(D,P),z=G>.4?G*s(.009,.115):s(.007,.017),K=new Ze().compose(He(D,k+z,P),d,He(I,s(.57,1.4),I));o(D,P).fallen.push([K,dt(h[pt(s(0,h.length))]).multiplyScalar(s(.76,1.13))])}for(const D of e)if(!(yn(D.x)>27||D.z>52||D.z<-26))for(let P=0;P<24*D.s;P++){const k=s(0,At),I=s(.4,5.2),G=D.x+I*ut(k),z=D.z+I*Qe(k),K=s(.16,1.23);for(let ne=0,de=s(14,36);ne<de;ne++)x(G+s(-K,K),z+s(-K,K)*.58)}for(let D=0;D<17e3;D++)x(s(-22,22),s(-21,45));for(let D=0;D<510;D++){const[P,k]=Wn[pt(s(0,Wn.length))];if(yn(P-2)<6.4&&yn(k)<1.46)continue;const I=s()<.5?1:-1,G=s(.81,1.51);for(let z=0,K=s(9,51);z<K;z++)x(P+I*G+s(-.23,.23),k+s(-.39,.39))}for(let D=0;D<123;D++){const P=s(1,21),I=Wn.reduce((z,K)=>yn(K[1]-P)<yn(z[1]-P)?K:z)[0]+(s()<.45?1:-1)*s(.81,1.13),G=s(34,109);for(let z=0;z<G;z++)x(I+s(-.145,.145),P+s(-.29,.29))}const g=(D,P,k,I)=>{const G=new Wr(P,k,I);return G.count=0,G.frustumCulled=!1,G.receiveShadow=!0,G.layers.set(1),G.name=D,G.instanceMatrix.setUsage(Fo),i.scene.add(G),G},p=g("嫩草",Na(0),t,6600),u=g("草坡",Na(2),t,9200),S=g("溪边草木",Na(1),t,1024),M=g("落英",px(),n,32e3),E=g("春草",xx(),r,17500),y=[p,u,S,M,E];function b(D,P){const k=D.instanceMatrix.count;for(const[I,G]of P){if(D.count===k)break;D.setMatrixAt(D.count,I),D.setColorAt(D.count++,G)}}const A=He(1/0,1/0,1/0),w=He(),_=He(),v=new Ii,C=new Ze;let V=-1;return{update(D,P,k){if(D.getWorldDirection(_),!k&&A.distanceToSquared(D.position)<.46&&_.dot(w)>.996&&P===V)return;V=P,A.copy(D.position),w.copy(_),v.setFromProjectionMatrix(C.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(const G of y)G.count=0;const I=[.74,1,1.25][P]||1;for(const G of[...a.values()].sort((z,K)=>z.sphere.center.distanceToSquared(D.position)-K.sphere.center.distanceToSquared(D.position))){const z=G.sphere.center.distanceTo(D.position);z>27*I||!v.intersectsSphere(G.sphere)||(z<18*I&&b(z<9*I?p:u,G.blade),b(E,G.fur),z<15*I&&b(S,G.shrub),z<12.5*I&&b(M,G.fallen))}for(const G of y)G.visible=G.count>0,G.visible&&(G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0)}}}const kl=performance.now();async function Ar(i){console.info(Math.round(performance.now()-kl),i),document.querySelector("#progress").textContent=i,await new Promise(e=>requestAnimationFrame(e))}async function _x(){const i=new bm({canvas:document.querySelector("#view"),antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i.extensions.has("EXT_color_buffer_float")&&!i.extensions.has("EXT_color_buffer_half_float"))throw new Error("当前设备缺少 HDR 浮点渲染支持。");i.info.autoReset=!1;const e=new Rl,t=new sn(61,innerWidth/innerHeight,.055,1600);t.layers.enable(1);const n={renderer:i,scene:e,camera:t,sunDir:new ee(.404,.257,-.91).normalize(),windTime:{value:0}},r=Im(n),s=Um(n);n.gi=s.apply,await Ar("采集晨光"),await Lm(n),await Ar("铺设石径");const a=Xm(n);n.floor=a.floor;const o=sx(n);await Ar("桃枝舒展");const l=hx(n);await Ar("计算林间反射"),s.bake(l.trees),await Ar("晨雾渐开");const c=Hm(n,o,r);let h=1;function f(){t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix();const b=Math.min(devicePixelRatio,[1,1.2,2][h],Math.sqrt([8e5,165e4,37e5][h]/(innerWidth*innerHeight))),A=Math.round(innerWidth*b),w=Math.round(innerHeight*b);i.setSize(A,w,!1),i.domElement.style.cssText="width:100vw;height:100dvh;",c.resize(A,w,h)}addEventListener("resize",f),f();let d=0,m=!0,x=performance.now();const g=Am(n),p=Pm(),u=wm(n,a,l,o),S=u.place;function M(b){h=b,f(),m=!0}const E=Zl({ctx:n,movement:u,sound:p,qualityChange:M});function y(b){let A=Math.min(.1,(b-x)*.001);x=b,n.windTime.value=d+=A,i.info.reset(),m=u.update(A)||m,g.update(d,h),p.update(d,t),t.updateMatrixWorld(),l.update(d,t,h),a.update(d,t,h),r.update(d,t,h,m),m=!1,o.update(d,t,h),c.render(A,u.mode==="film",n.brightness),E(b),requestAnimationFrame(y)}y(performance.now()),document.querySelector("#loading").remove(),window.taolin={ctx:n,arch:a,forest:l,land:o,sky:r,post:c,place:S,movement:u,sound:p,quality:M,get time(){return d}},console.info("Ready",Math.round(performance.now()-kl))}_x().catch(i=>{console.error(i.stack||i),document.querySelector("#progress").textContent="无法启动场景，请检查 WebGL 2 支持。"+i.message});
