(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ac="170",sf=0,Yc=1,rf=2,Ch=1,Ph=2,Fn=3,ei=0,Ne=1,ke=2,Bn=0,Ki=1,Hs=2,$c=3,Zc=4,of=5,gi=100,af=101,cf=102,lf=103,hf=104,uf=200,ff=201,df=202,pf=203,oa=204,aa=205,mf=206,gf=207,xf=208,vf=209,_f=210,Mf=211,yf=212,Sf=213,bf=214,ca=0,la=1,ha=2,ns=3,ua=4,fa=5,da=6,pa=7,Lh=0,Ef=1,wf=2,Jn=0,Dh=1,Ih=2,Uh=3,cc=4,Tf=5,Nh=6,Fh=7,Oh=300,is=301,ss=302,ma=303,ga=304,Qr=306,Gr=1e3,vi=1001,xa=1002,Je=1003,Af=1004,lr=1005,_n=1006,ho=1007,_i=1008,Hn=1009,zh=1010,Bh=1011,Gs=1012,lc=1013,yi=1014,Mn=1015,yn=1016,hc=1017,uc=1018,rs=1020,kh=35902,Hh=1021,Gh=1022,mn=1023,Vh=1024,Wh=1025,Ji=1026,os=1027,fc=1028,dc=1029,Xh=1030,pc=1031,mc=1033,Fr=33776,Or=33777,zr=33778,Br=33779,va=35840,_a=35841,Ma=35842,ya=35843,Sa=36196,ba=37492,Ea=37496,wa=37808,Ta=37809,Aa=37810,Ra=37811,Ca=37812,Pa=37813,La=37814,Da=37815,Ia=37816,Ua=37817,Na=37818,Fa=37819,Oa=37820,za=37821,kr=36492,Ba=36494,ka=36495,qh=36283,Ha=36284,Ga=36285,Va=36286,Rf=3200,Cf=3201,Yh=0,Pf=1,jn="",Be="srgb",us="srgb-linear",to="linear",re="srgb",Pi=7680,jc=519,Lf=512,Df=513,If=514,$h=515,Uf=516,Nf=517,Ff=518,Of=519,Kc=35044,Jc="300 es",On=2e3,Vr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Wa=180/Math.PI;function ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function zf(n,t){return(n%t+t)%t}function fo(n,t,e){return(1-e)*n+e*t}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,i,s,r,o,a,c,l){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],_=s[4],v=s[7],R=s[2],b=s[5],E=s[8];return r[0]=o*x+a*M+c*R,r[3]=o*m+a*_+c*b,r[6]=o*p+a*v+c*E,r[1]=l*x+h*M+u*R,r[4]=l*m+h*_+u*b,r[7]=l*p+h*v+u*E,r[2]=f*x+d*M+g*R,r[5]=f*m+d*_+g*b,r[8]=f*p+d*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const po=new kt;function Zh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){const n=Wr("canvas");return n.style.display="block",n}const Qc={};function Ns(n){n in Qc||(Qc[n]=!0,console.warn(n))}function kf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Hf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:us,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(n.r=kn(n.r),n.g=kn(n.g),n.b=kn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===jn?to:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const tl=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],nl=[.3127,.329],il=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[us]:{primaries:tl,whitePoint:nl,transfer:to,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:tl,whitePoint:nl,transfer:re,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Li;class Vf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Wr("canvas")),Li.width=t.width,Li.height=t.height;const i=Li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wf=0;class jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mo(s[o].image)):r.push(mo(s[o]))}else r=mo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function mo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xf=0;class Fe extends fs{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,i=vi,s=vi,r=_n,o=_i,a=mn,c=Hn,l=Fe.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ds(),this.name="",this.source=new jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Oh;Fe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,R=(p+1)/2,b=(h+f)/4,E=(u+x)/4,w=(g+m)/4;return _>v&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=E/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=w/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Fe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends qf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Kh extends Fe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yf extends Fe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),b=Math.atan2(R,p*M);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R}const v=a*M;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new I,rl=new Ei;class wi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),ur.subVectors(this.max,ws),Di.subVectors(t.a,ws),Ii.subVectors(t.b,ws),Ui.subVectors(t.c,ws),Wn.subVectors(Ii,Di),Xn.subVectors(Ui,Ii),si.subVectors(Di,Ui);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-si.z,si.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,si.z,0,-si.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-si.y,si.x,0];return!xo(e,Di,Ii,Ui,ur)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Di,Ii,Ui,ur))?!1:(fr.crossVectors(Wn,Xn),e=[fr.x,fr.y,fr.z],xo(e,Di,Ii,Ui,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new I,new I,new I,new I,new I,new I,new I,new I],ln=new I,hr=new wi,Di=new I,Ii=new I,Ui=new I,Wn=new I,Xn=new I,si=new I,ws=new I,ur=new I,fr=new I,ri=new I;function xo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ri.fromArray(n,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=i.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $f=new wi,Ts=new I,vo=new I;class ps{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):$f.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ts,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(vo)),this.expandByPoint(Ts.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new I,_o=new I,dr=new I,qn=new I,Mo=new I,pr=new I,yo=new I;class gc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_o.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(_o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(dr),a=qn.dot(this.direction),c=-qn.dot(dr),l=qn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_o).addScaledVector(dr,f),d}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,i,s,r){Mo.subVectors(e,t),pr.subVectors(i,t),yo.crossVectors(Mo,pr);let o=this.direction.dot(yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);const c=a*this.direction.dot(pr.crossVectors(qn,pr));if(c<0)return null;const l=a*this.direction.dot(Mo.cross(qn));if(l<0||c+l>o)return null;const h=-a*qn.dot(yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,jf)}lookAt(t,e,i){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Yn.crossVectors(i,Ye),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Yn.crossVectors(i,Ye)),Yn.normalize(),mr.crossVectors(Ye,Yn),s[0]=Yn.x,s[4]=mr.x,s[8]=Ye.x,s[1]=Yn.y,s[5]=mr.y,s[9]=Ye.y,s[2]=Yn.z,s[6]=mr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],_=i[7],v=i[11],R=i[15],b=s[0],E=s[4],w=s[8],y=s[12],S=s[1],P=s[5],N=s[9],D=s[13],z=s[2],$=s[6],G=s[10],H=s[14],F=s[3],U=s[7],q=s[11],J=s[15];return r[0]=o*b+a*S+c*z+l*F,r[4]=o*E+a*P+c*$+l*U,r[8]=o*w+a*N+c*G+l*q,r[12]=o*y+a*D+c*H+l*J,r[1]=h*b+u*S+f*z+d*F,r[5]=h*E+u*P+f*$+d*U,r[9]=h*w+u*N+f*G+d*q,r[13]=h*y+u*D+f*H+d*J,r[2]=g*b+x*S+m*z+p*F,r[6]=g*E+x*P+m*$+p*U,r[10]=g*w+x*N+m*G+p*q,r[14]=g*y+x*D+m*H+p*J,r[3]=M*b+_*S+v*z+R*F,r[7]=M*E+_*P+v*$+R*U,r[11]=M*w+_*N+v*G+R*q,r[15]=M*y+_*D+v*H+R*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,R=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,b=e*M+i*_+s*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=M*E,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=v*E,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*E,t[12]=R*E,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,_=c*h,v=c*u,R=i.x,b=i.y,E=i.z;return s[0]=(1-(x+p))*R,s[1]=(d+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+_)*E,s[9]=(m-M)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const l=1/r,h=1/o,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=On){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===On)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=On){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h;let g,x;if(a===On)g=(o+r)*u,x=-2*u;else if(a===Vr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ni=new I,hn=new Wt,Zf=new I(0,0,0),jf=new I(1,1,1),Yn=new I,mr=new I,Ye=new I,ol=new Wt,al=new Ei;class gn{constructor(t=0,e=0,i=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ol,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kf=0;const cl=new I,Fi=new Ei,Dn=new Wt,gr=new I,As=new I,Jf=new I,Qf=new Ei,ll=new I(1,0,0),hl=new I(0,1,0),ul=new I(0,0,1),fl={type:"added"},td={type:"removed"},Oi={type:"childadded",child:null},So={type:"childremoved",child:null};class Ce extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new I,e=new gn,i=new Ei,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new kt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return cl.copy(t).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?gr.copy(t):gr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(As,gr,this.up):Dn.lookAt(gr,As,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new I,In=new I,bo=new I,Un=new I,zi=new I,Bi=new I,dl=new I,Eo=new I,wo=new I,To=new I,Ao=new ae,Ro=new ae,Co=new ae;class pn{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){un.subVectors(s,e),In.subVectors(i,e),bo.subVectors(t,e);const o=un.dot(un),a=un.dot(In),c=un.dot(bo),l=In.dot(In),h=In.dot(bo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ao.setScalar(0),Ro.setScalar(0),Co.setScalar(0),Ao.fromBufferAttribute(t,e),Ro.fromBufferAttribute(t,i),Co.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Ro,r.y),o.addScaledVector(Co,r.z),o}static isFrontFacing(t,e,i,s){return un.subVectors(i,e),In.subVectors(t,e),un.cross(In).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;zi.subVectors(s,i),Bi.subVectors(r,i),Eo.subVectors(t,i);const c=zi.dot(Eo),l=Bi.dot(Eo);if(c<=0&&l<=0)return e.copy(i);wo.subVectors(t,s);const h=zi.dot(wo),u=Bi.dot(wo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(zi,o);To.subVectors(t,r);const d=zi.dot(To),g=Bi.dot(To);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Bi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return dl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(dl,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(zi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Po(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=$t.workingColorSpace){if(t=zf(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Po(o,r,t+1/3),this.g=Po(o,r,t),this.b=Po(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=Jh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return $t.fromWorkingColorSpace(De.copy(this),t),Math.round(we(De.r*255,0,255))*65536+Math.round(we(De.g*255,0,255))*256+Math.round(we(De.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(De.copy(this),e);const i=De.r,s=De.g,r=De.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Be){$t.fromWorkingColorSpace(De.copy(this),t);const e=De.r,i=De.g,s=De.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(xr);const i=fo($n.h,xr.h,e),s=fo($n.s,xr.s,e),r=fo($n.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new wt;wt.NAMES=Jh;let ed=0;class ms extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ds(),this.name="",this.blending=Ki,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oa&&(i.blendSrc=this.blendSrc),this.blendDst!==aa&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ti extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new I,vr=new rt;class Ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kc,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}}class Qh extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class tu extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nd=0;const en=new Wt,Lo=new Ce,ki=new I,$e=new wi,Rs=new wi,be=new I;class _e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?tu:Qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,i){return en.makeTranslation(t,e,i),this.applyMatrix4(en),this}scale(t,e,i){return en.makeScale(t,e,i),this.applyMatrix4(en),this}lookAt(t){return Lo.lookAt(t),Lo.updateMatrix(),this.applyMatrix4(Lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors($e.min,Rs.min),$e.expandByPoint(be),be.addVectors($e.max,Rs.max),$e.expandByPoint(be)):($e.expandByPoint(Rs.min),$e.expandByPoint(Rs.max))}$e.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)be.fromBufferAttribute(a,l),c&&(ki.fromBufferAttribute(t,l),be.add(ki)),s=Math.max(s,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new I,c[w]=new I;const l=new I,h=new I,u=new I,f=new rt,d=new rt,g=new rt,x=new I,m=new I;function p(w,y,S){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[w].add(x),a[y].add(x),a[S].add(x),c[w].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,y=M.length;w<y;++w){const S=M[w],P=S.start,N=S.count;for(let D=P,z=P+N;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new I,v=new I,R=new I,b=new I;function E(w){R.fromBufferAttribute(s,w),b.copy(R);const y=a[w];_.copy(y),_.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(b,y);const P=v.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,P)}for(let w=0,y=M.length;w<y;++w){const S=M[w],P=S.start,N=S.count;for(let D=P,z=P+N;D<z;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new Wt,oi=new gc,_r=new ps,ml=new I,Mr=new I,yr=new I,Sr=new I,Do=new I,br=new I,gl=new I,Er=new I;class ee extends Ce{constructor(t=new _e,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Do.fromBufferAttribute(u,t),o?br.addScaledVector(Do,h):br.addScaledVector(Do.sub(e),h))}e.add(br)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(_r.containsPoint(oi.origin)===!1&&(oi.intersectSphere(_r,ml)===null||oi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),oi.copy(t.ray).applyMatrix4(pl),!(i.boundingBox!==null&&oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,R=_;v<R;v+=3){const b=a.getX(v),E=a.getX(v+1),w=a.getX(v+2);s=wr(this,p,t,i,l,h,u,b,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=wr(this,o,t,i,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,R=_;v<R;v+=3){const b=v,E=v+1,w=v+2;s=wr(this,p,t,i,l,h,u,b,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,_=m+1,v=m+2;s=wr(this,o,t,i,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function id(n,t,e,i,s,r,o,a){let c;if(t.side===Ne?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ei,a),c===null)return null;Er.copy(a),Er.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Er);return l<e.near||l>e.far?null:{distance:l,point:Er.clone(),object:n}}function wr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Mr),n.getVertexPosition(c,yr),n.getVertexPosition(l,Sr);const h=id(n,t,e,i,Mr,yr,Sr,gl);if(h){const u=new I;pn.getBarycoord(gl,Mr,yr,Sr,u),s&&(h.uv=pn.getInterpolatedAttribute(s,a,c,l,u,new rt)),r&&(h.uv1=pn.getInterpolatedAttribute(r,a,c,l,u,new rt)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};pn.getNormal(Mr,yr,Sr,f.normal),h.face=f,h.barycoord=u}return h}class de extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(x,m,p,M,_,v,R,b,E,w,y){const S=v/E,P=R/w,N=v/2,D=R/2,z=b/2,$=E+1,G=w+1;let H=0,F=0;const U=new I;for(let q=0;q<G;q++){const J=q*P-D;for(let ct=0;ct<$;ct++){const Ct=ct*S-N;U[x]=Ct*M,U[m]=J*_,U[p]=z,l.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[p]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(ct/E),u.push(1-q/w),H+=1}}for(let q=0;q<w;q++)for(let J=0;J<E;J++){const ct=f+J+$*q,Ct=f+J+$*(q+1),Y=f+(J+1)+$*(q+1),Q=f+(J+1)+$*q;c.push(ct,Ct,Q),c.push(Ct,Y,Q),F+=6}a.addGroup(d,F,y),d+=F,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ze(n){const t={};for(let e=0;e<n.length;e++){const i=as(n[e]);for(const s in i)t[s]=i[s]}return t}function sd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Vs={clone:as,merge:ze};var rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class nu extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new I,xl=new rt,vl=new rt;class Ze extends nu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,xl,vl),e.subVectors(vl,xl)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Gi=1;class ad extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Hi,Gi,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Hi,Gi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Hi,Gi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Hi,Gi,t,e);a.layers=this.layers,this.add(a);const c=new Ze(Hi,Gi,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Hi,Gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class iu extends Fe{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cd extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new iu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ne,blending:Bn});r.uniforms.tEquirect.value=e;const o=new ee(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=_n),new ad(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Io=new I,ld=new I,hd=new kt;class di{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Io.subVectors(i,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Io),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||hd.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new ps,Tr=new I;class vc{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,m-d,v-p).normalize(),i[1].setComponents(c+r,f+l,m+d,v+p).normalize(),i[2].setComponents(c+o,f+h,m+g,v+M).normalize(),i[3].setComponents(c-o,f-h,m-g,v-M).normalize(),i[4].setComponents(c-a,f-u,m-x,v-_).normalize(),e===On)i[5].setComponents(c+a,f+u,m+x,v+_).normalize();else if(e===Vr)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Tr.x=s.normal.x>0?t.max.x:t.min.x,Tr.y=s.normal.y>0?t.max.y:t.min.y,Tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ud(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class er extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let _=0;_<l;_++){const v=_*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const _=M+l*p,v=M+l*(p+1),R=M+1+l*(p+1),b=M+1+l*p;d.push(_,v,b),d.push(v,R,b)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.width,t.height,t.widthSegments,t.heightSegments)}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:fd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:_d,batching_pars_vertex:Md,batching_vertex:yd,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Pd,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Id,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:zd,displacementmap_vertex:Bd,emissivemap_fragment:kd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sp,envmap_vertex:$d,fog_vertex:Zd,fog_pars_vertex:jd,fog_fragment:Kd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:cp,lights_physical_fragment:lp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:fp,lights_fragment_end:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:Mp,map_particle_pars_fragment:yp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Ep,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Ip,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:Bp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:$p,shadowmap_vertex:Zp,shadowmask_pars_fragment:jp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:Qp,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:om,uv_pars_fragment:am,uv_pars_vertex:cm,uv_vertex:lm,worldpos_vertex:hm,background_vert:um,background_frag:fm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:Mm,equirect_vert:ym,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:Em,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Im,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:Bm,points_frag:km,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Vm,sprite_frag:Wm},ft={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},vn={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vn.physical={uniforms:ze([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Ar={r:0,b:0,g:0},ci=new gn,Xm=new Wt;function qm(n,t,e,i,s,r,o){const a=new wt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const v=g(M);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){const v=g(_);v&&(v.isCubeTexture||v.mapping===Qr)?(h===void 0&&(h=new ee(new de(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:as(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(_.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(ci)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ee(new er(2,2),new Ue({name:"BackgroundMaterial",uniforms:as(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Ar,eu(n)),i.buffers.color.setClear(Ar.r,Ar.g,Ar.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m}}function Ym(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,P,N,D,z){let $=!1;const G=u(D,N,P);r!==G&&(r=G,l(r.object)),$=d(S,D,N,z),$&&g(S,D,N,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(S,P,N,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,P,N){const D=N.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let $=z[P.id];$===void 0&&($={},z[P.id]=$);let G=$[D];return G===void 0&&(G=f(c()),$[D]=G),G}function f(S){const P=[],N=[],D=[];for(let z=0;z<e;z++)P[z]=0,N[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,P,N,D){const z=r.attributes,$=P.attributes;let G=0;const H=N.getAttributes();for(const F in H)if(H[F].location>=0){const q=z[F];let J=$[F];if(J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(S,P,N,D){const z={},$=P.attributes;let G=0;const H=N.getAttributes();for(const F in H)if(H[F].location>=0){let q=$[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),z[F]=J,G++}r.attributes=z,r.attributesNum=G,r.index=D}function x(){const S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const N=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;N[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),z[S]!==P&&(n.vertexAttribDivisor(S,P),z[S]=P)}function M(){const S=r.newAttributes,P=r.enabledAttributes;for(let N=0,D=P.length;N<D;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function _(S,P,N,D,z,$,G){G===!0?n.vertexAttribIPointer(S,P,N,z,$):n.vertexAttribPointer(S,P,N,D,z,$)}function v(S,P,N,D){x();const z=D.attributes,$=N.getAttributes(),G=P.defaultAttributeValues;for(const H in $){const F=$[H];if(F.location>=0){let U=z[H];if(U===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),U!==void 0){const q=U.normalized,J=U.itemSize,ct=t.get(U);if(ct===void 0)continue;const Ct=ct.buffer,Y=ct.type,Q=ct.bytesPerElement,st=Y===n.INT||Y===n.UNSIGNED_INT||U.gpuType===lc;if(U.isInterleavedBufferAttribute){const tt=U.data,vt=tt.stride,Dt=U.offset;if(tt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<F.locationSize;Nt++)p(F.location+Nt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Nt=0;Nt<F.locationSize;Nt++)m(F.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let Nt=0;Nt<F.locationSize;Nt++)_(F.location+Nt,J/F.locationSize,Y,q,vt*Q,(Dt+J/F.locationSize*Nt)*Q,st)}else{if(U.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)p(F.location+tt,U.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let tt=0;tt<F.locationSize;tt++)m(F.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let tt=0;tt<F.locationSize;tt++)_(F.location+tt,J/F.locationSize,Y,q,J*Q,J/F.locationSize*tt*Q,st)}}else if(G!==void 0){const q=G[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}M()}function R(){w();for(const S in i){const P=i[S];for(const N in P){const D=P[N];for(const z in D)h(D[z].object),delete D[z];delete P[N]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const D=P[N];for(const z in D)h(D[z].object),delete D[z];delete P[N]}delete i[S.id]}function E(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const D=N[S.id];for(const z in D)h(D[z].object),delete D[z];delete N[S.id]}}function w(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function $m(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==mn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Hn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mn&&!w)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function jm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new di,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,_=M*4;let v=p.clippingState||null;c.value=v,v=h(g,f,_,d);for(let R=0;R!==_;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Km(n){let t=new WeakMap;function e(o,a){return a===ma?o.mapping=is:a===ga&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ma||a===ga)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cd(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class _c extends nu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zi=4,_l=[.125,.215,.35,.446,.526,.582],xi=20,Uo=new _c,Ml=new wt;let No=null,Fo=0,Oo=0,zo=!1;const pi=(1+Math.sqrt(5))/2,Vi=1/pi,yl=[new I(-pi,Vi,0),new I(pi,Vi,0),new I(-Vi,0,pi),new I(Vi,0,pi),new I(0,pi,-Vi),new I(0,pi,Vi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,Fo,Oo),this._renderer.xr.enabled=zo,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:yn,format:mn,colorSpace:us,depthBuffer:!1},s=Sl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Qm(r,t,e)}return s}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,i,s){const a=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ml),h.toneMapping=Jn,h.autoClear=!1;const d=new Ti({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new ee(new de,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Ml),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;Rr(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Rr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Uo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yl[(s-r-1)%yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let M=0;for(let E=0;E<xi;++E){const w=E/x,y=Math.exp(-w*w/2);p.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;const v=this._sizeLods[s],R=3*v*(s>_-Zi?s-_+Zi:0),b=4*(this._cubeSize-v);Rr(e,R,b,3*v,2*v),c.setRenderTarget(e),c.render(u,Uo)}}function Jm(n){const t=[],e=[],i=[];let s=n;const r=n-Zi+1+_l.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zi?c=_l[o-n+Zi-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,w=b>2?0:-1,y=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];M.set(y,x*g*b),_.set(f,m*g*b);const S=[b,b,b,b,b,b];v.set(S,p*g*b)}const R=new _e;R.setAttribute("position",new Ie(M,x)),R.setAttribute("uv",new Ie(_,m)),R.setAttribute("faceIndex",new Ie(v,p)),t.push(R),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sl(n,t,e){const i=new on(n,t,e);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qm(n,t,e){const i=new Float32Array(xi),s=new I(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function bl(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function El(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function t0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ma||c===ga,h=c===is||c===ss;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xa(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Xa(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function e0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ns("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n0(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){const R=M[_+0],b=M[_+1],E=M[_+2];f.push(R,b,b,E,E,R)}}else if(g!==void 0){const M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const R=_+0,b=_+1,E=_+2;f.push(R,b,b,E,E,R)}}else return;const m=new(Zh(f)?tu:Qh)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function i0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r0(n,t,e){const i=new WeakMap,s=new ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*R*4*u),E=new Kh(b,v,R,u);E.type=Mn,E.needsUpdate=!0;const w=_*4;for(let S=0;S<u;S++){const P=m[S],N=p[S],D=M[S],z=v*R*4*S;for(let $=0;$<P.count;$++){const G=$*w;d===!0&&(s.fromBufferAttribute(P,$),b[z+G+0]=s.x,b[z+G+1]=s.y,b[z+G+2]=s.z,b[z+G+3]=0),g===!0&&(s.fromBufferAttribute(N,$),b[z+G+4]=s.x,b[z+G+5]=s.y,b[z+G+6]=s.z,b[z+G+7]=0),x===!0&&(s.fromBufferAttribute(D,$),b[z+G+8]=s.x,b[z+G+9]=s.y,b[z+G+10]=s.z,b[z+G+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new rt(v,R)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o0(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ru extends Fe{constructor(t,e,i,s,r,o,a,c,l,h=Ji){if(h!==Ji&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ji&&(i=yi),i===void 0&&h===os&&(i=rs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ou=new Fe,wl=new ru(1,1),au=new Kh,cu=new Yf,lu=new iu,Tl=[],Al=[],Rl=new Float32Array(16),Cl=new Float32Array(9),Pl=new Float32Array(4);function gs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Tl[s];if(r===void 0&&(r=new Float32Array(s),Tl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eo(n,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function l0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function u0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Pl.set(i),n.uniformMatrix2fv(this.addr,!1,Pl),Se(e,i)}}function f0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Cl.set(i),n.uniformMatrix3fv(this.addr,!1,Cl),Se(e,i)}}function d0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Rl.set(i),n.uniformMatrix4fv(this.addr,!1,Rl),Se(e,i)}}function p0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function g0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function x0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function v0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function M0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function y0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function S0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wl.compareFunction=$h,r=wl):r=ou,e.setTexture2D(t||r,s)}function b0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cu,s)}function E0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||lu,s)}function w0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||au,s)}function T0(n){switch(n){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return h0;case 35674:return u0;case 35675:return f0;case 35676:return d0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return _0;case 36295:return M0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return w0}}function A0(n,t){n.uniform1fv(this.addr,t)}function R0(n,t){const e=gs(t,this.size,2);n.uniform2fv(this.addr,e)}function C0(n,t){const e=gs(t,this.size,3);n.uniform3fv(this.addr,e)}function P0(n,t){const e=gs(t,this.size,4);n.uniform4fv(this.addr,e)}function L0(n,t){const e=gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D0(n,t){const e=gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function I0(n,t){const e=gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function U0(n,t){n.uniform1iv(this.addr,t)}function N0(n,t){n.uniform2iv(this.addr,t)}function F0(n,t){n.uniform3iv(this.addr,t)}function O0(n,t){n.uniform4iv(this.addr,t)}function z0(n,t){n.uniform1uiv(this.addr,t)}function B0(n,t){n.uniform2uiv(this.addr,t)}function k0(n,t){n.uniform3uiv(this.addr,t)}function H0(n,t){n.uniform4uiv(this.addr,t)}function G0(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ou,r[o])}function V0(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cu,r[o])}function W0(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lu,r[o])}function X0(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||au,r[o])}function q0(n){switch(n){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return z0;case 36294:return B0;case 36295:return k0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}class Y0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=T0(e.type)}}class $0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q0(e.type)}}class Z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function Ll(n,t){n.seq.push(t),n.map[t.id]=t}function j0(n,t,e){const i=n.name,s=i.length;for(Bo.lastIndex=0;;){const r=Bo.exec(i),o=Bo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ll(e,l===void 0?new Y0(a,n,t):new $0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Z0(a),Ll(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);j0(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Dl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const K0=37297;let J0=0;function Q0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Il=new kt;function tg(n){$t._getMatrix(Il,$t.workingColorSpace,n);const t=`mat3( ${Il.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ul(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q0(n.getShaderSource(t),o)}else return s}function eg(n,t){const e=tg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(n,t){let e;switch(t){case Dh:e="Linear";break;case Ih:e="Reinhard";break;case Uh:e="Cineon";break;case cc:e="ACESFilmic";break;case Nh:e="AgX";break;case Fh:e="Neutral";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cr=new I;function ig(){$t.getLuminanceCoefficients(Cr);const n=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function rg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function og(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Fs(n){return n!==""}function Nl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(n){return n.replace(ag,lg)}const cg=new Map;function lg(n,t){let e=Gt[t];if(e===void 0){const i=cg.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ol(n){return n.replace(hg,ug)}function ug(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function fg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ef:t="ENVMAP_BLENDING_MIX";break;case wf:t="ENVMAP_BLENDING_ADD";break}return t}function gg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function xg(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fg(e),l=dg(e),h=pg(e),u=mg(e),f=gg(e),d=sg(e),g=rg(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=qa(o),o=Nl(o,e),o=Fl(o,e),a=qa(a),a=Nl(a,e),a=Fl(a,e),o=Ol(o),a=Ol(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+o,v=M+p+a,R=Dl(s,s.VERTEX_SHADER,_),b=Dl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(b).trim();let $=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,b);else{const H=Ul(s,R,"vertex"),F=Ul(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+H+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||z==="")&&(G=!1);G&&(P.diagnostics={runnable:$,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(R),s.deleteShader(b),w=new Hr(s,x),y=og(s,x)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,K0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}let vg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Mg(t),e.set(t,i)),i}}class Mg{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}}function yg(n,t,e,i,s,r,o){const a=new xc,c=new _g,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,P,N,D){const z=N.fog,$=D.geometry,G=y.isMeshStandardMaterial?N.environment:null,H=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),F=H&&H.mapping===Qr?H.image.height:null,U=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const q=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,J=q!==void 0?q.length:0;let ct=0;$.morphAttributes.position!==void 0&&(ct=1),$.morphAttributes.normal!==void 0&&(ct=2),$.morphAttributes.color!==void 0&&(ct=3);let Ct,Y,Q,st;if(U){const se=vn[U];Ct=se.vertexShader,Y=se.fragmentShader}else Ct=y.vertexShader,Y=y.fragmentShader,c.update(y),Q=c.getVertexShaderID(y),st=c.getFragmentShaderID(y);const tt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,Nt=D.isBatchedMesh===!0,Zt=!!y.map,nt=!!y.matcap,lt=!!H,L=!!y.aoMap,Pt=!!y.lightMap,ot=!!y.bumpMap,yt=!!y.normalMap,ut=!!y.displacementMap,It=!!y.emissiveMap,_t=!!y.metalnessMap,C=!!y.roughnessMap,T=y.anisotropy>0,V=y.clearcoat>0,j=y.dispersion>0,it=y.iridescence>0,K=y.sheen>0,Et=y.transmission>0,dt=T&&!!y.anisotropyMap,Mt=V&&!!y.clearcoatMap,Vt=V&&!!y.clearcoatNormalMap,at=V&&!!y.clearcoatRoughnessMap,St=it&&!!y.iridescenceMap,Ut=it&&!!y.iridescenceThicknessMap,Ft=K&&!!y.sheenColorMap,bt=K&&!!y.sheenRoughnessMap,Yt=!!y.specularMap,Ht=!!y.specularColorMap,ce=!!y.specularIntensityMap,O=Et&&!!y.transmissionMap,pt=Et&&!!y.thicknessMap,Z=!!y.gradientMap,et=!!y.alphaMap,xt=y.alphaTest>0,mt=!!y.alphaHash,zt=!!y.extensions;let ge=Jn;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ge=n.toneMapping);const Pe={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:Y,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:us,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:nt,envMap:lt,envMapMode:lt&&H.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:Pt,bumpMap:ot,normalMap:yt,displacementMap:f&&ut,emissiveMap:It,normalMapObjectSpace:yt&&y.normalMapType===Pf,normalMapTangentSpace:yt&&y.normalMapType===Yh,metalnessMap:_t,roughnessMap:C,anisotropy:T,anisotropyMap:dt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:St,iridescenceThicknessMap:Ut,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:bt,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:ce,transmission:Et,transmissionMap:O,thicknessMap:pt,gradientMap:Z,opaque:y.transparent===!1&&y.blending===Ki&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:mt,combine:y.combine,mapUv:Zt&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:Pt&&x(y.lightMap.channel),bumpMapUv:ot&&x(y.bumpMap.channel),normalMapUv:yt&&x(y.normalMap.channel),displacementMapUv:ut&&x(y.displacementMap.channel),emissiveMapUv:It&&x(y.emissiveMap.channel),metalnessMapUv:_t&&x(y.metalnessMap.channel),roughnessMapUv:C&&x(y.roughnessMap.channel),anisotropyMapUv:dt&&x(y.anisotropyMap.channel),clearcoatMapUv:Mt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(y.sheenRoughnessMap.channel),specularMapUv:Yt&&x(y.specularMap.channel),specularColorMapUv:Ht&&x(y.specularColorMap.channel),specularIntensityMapUv:ce&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:pt&&x(y.thicknessMap.channel),alphaMapUv:et&&x(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(yt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Zt||et),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&$t.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:It&&y.emissiveMap.isVideoTexture===!0&&$t.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let P;if(S){const N=vn[S];P=Vs.clone(N.uniforms)}else P=y.uniforms;return P}function R(y,S){let P;for(let N=0,D=h.length;N<D;N++){const z=h[N];if(z.cacheKey===S){P=z,++P.usedTimes;break}}return P===void 0&&(P=new xg(n,S,y,r),h.push(P)),P}function b(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:w}}function Sg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function bg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Bl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||bg),i.length>1&&i.sort(f||Bl),s.length>1&&s.sort(f||Bl)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Eg(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new kl,n.set(i,[o])):s>=r.length?(o=new kl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function wg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new wt};break;case"SpotLight":e={position:new I,direction:new I,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Tg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ag=0;function Rg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cg(n){const t=new wg,e=Tg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new Wt,o=new Wt;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,_=0,v=0,R=0,b=0,E=0;l.sort(Rg);for(let y=0,S=l.length;y<S;y++){const P=l[y],N=P.color,D=P.intensity,z=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],D);E++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,F=e.get(P);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=G,d++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(N).multiplyScalar(D),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[x]=G;const H=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,H.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[x]=H.matrix,P.castShadow){const F=e.get(P);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=$,v++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(N).multiplyScalar(D),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const H=P.shadow,F=e.get(P);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(D),G.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==_||w.numSpotShadows!==v||w.numSpotMaps!==R||w.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=_,w.numSpotShadows=v,w.numSpotMaps=R,w.numLightProbes=E,i.version=Ag++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Hl(n){const t=new Cg(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Pg(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hl(n),t.set(s,[a])):r>=o.length?(a=new Hl(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Lg extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dg extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Ng(n,t,e){let i=new vc;const s=new rt,r=new rt,o=new ae,a=new Lg({depthPacking:Cf}),c=new Dg,l={},h=e.maxTextureSize,u={[ei]:Ne,[Ne]:ei,[ke]:ke},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ig,fragmentShader:Ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(b,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Bn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=p!==Fn&&this.type===Fn,z=p===Fn&&this.type!==Fn;for(let $=0,G=b.length;$<G;$++){const H=b[$],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const U=F.getFrameExtents();if(s.multiply(U),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,F.mapSize.y=r.y)),F.map===null||D===!0||z===!0){const J=this.type!==Fn?{minFilter:Je,magFilter:Je}:{};F.map!==null&&F.map.dispose(),F.map=new on(s.x,s.y,J),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const q=F.getViewportCount();for(let J=0;J<q;J++){const ct=F.getViewport(J);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),N.viewport(o),F.updateMatrices(H,J),i=F.getFrustum(),v(E,w,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===Fn&&M(F,w),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,S,P)};function M(b,E){const w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new on(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(E,null,w,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(E,null,w,d,x,null)}function _(b,E,w,y){let S=null;const P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=w.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=S.uuid,D=E.uuid;let z=l[N];z===void 0&&(z={},l[N]=z);let $=z[D];$===void 0&&($=S.clone(),z[D]=$,E.addEventListener("dispose",R)),S=$}if(S.visible=E.visible,S.wireframe=E.wireframe,y===Fn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=w}return S}function v(b,E,w,y,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Fn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=t.update(b),z=b.material;if(Array.isArray(z)){const $=D.groups;for(let G=0,H=$.length;G<H;G++){const F=$[G],U=z[F.materialIndex];if(U&&U.visible){const q=_(b,U,y,S);b.onBeforeShadow(n,b,E,w,D,q,F),n.renderBufferDirect(w,null,D,q,b,F),b.onAfterShadow(n,b,E,w,D,q,F)}}}else if(z.visible){const $=_(b,z,y,S);b.onBeforeShadow(n,b,E,w,D,$,null),n.renderBufferDirect(w,null,D,$,b,null),b.onAfterShadow(n,b,E,w,D,$,null)}}const N=b.children;for(let D=0,z=N.length;D<z;D++)v(N[D],E,w,y,S)}function R(b){b.target.removeEventListener("dispose",R);for(const w in l){const y=l[w],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Fg={[ca]:la,[ha]:da,[ua]:pa,[ns]:fa,[la]:ca,[da]:ha,[pa]:ua,[fa]:ns};function Og(n,t){function e(){let O=!1;const pt=new ae;let Z=null;const et=new ae(0,0,0,0);return{setMask:function(xt){Z!==xt&&!O&&(n.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){O=xt},setClear:function(xt,mt,zt,ge,Pe){Pe===!0&&(xt*=ge,mt*=ge,zt*=ge),pt.set(xt,mt,zt,ge),et.equals(pt)===!1&&(n.clearColor(xt,mt,zt,ge),et.copy(pt))},reset:function(){O=!1,Z=null,et.set(-1,0,0,0)}}}function i(){let O=!1,pt=!1,Z=null,et=null,xt=null;return{setReversed:function(mt){if(pt!==mt){const zt=t.get("EXT_clip_control");pt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const ge=xt;xt=null,this.setClear(ge)}pt=mt},getReversed:function(){return pt},setTest:function(mt){mt?tt(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!O&&(n.depthMask(mt),Z=mt)},setFunc:function(mt){if(pt&&(mt=Fg[mt]),et!==mt){switch(mt){case ca:n.depthFunc(n.NEVER);break;case la:n.depthFunc(n.ALWAYS);break;case ha:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case ua:n.depthFunc(n.EQUAL);break;case fa:n.depthFunc(n.GEQUAL);break;case da:n.depthFunc(n.GREATER);break;case pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=mt}},setLocked:function(mt){O=mt},setClear:function(mt){xt!==mt&&(pt&&(mt=1-mt),n.clearDepth(mt),xt=mt)},reset:function(){O=!1,Z=null,et=null,xt=null,pt=!1}}}function s(){let O=!1,pt=null,Z=null,et=null,xt=null,mt=null,zt=null,ge=null,Pe=null;return{setTest:function(se){O||(se?tt(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(se){pt!==se&&!O&&(n.stencilMask(se),pt=se)},setFunc:function(se,an,Rn){(Z!==se||et!==an||xt!==Rn)&&(n.stencilFunc(se,an,Rn),Z=se,et=an,xt=Rn)},setOp:function(se,an,Rn){(mt!==se||zt!==an||ge!==Rn)&&(n.stencilOp(se,an,Rn),mt=se,zt=an,ge=Rn)},setLocked:function(se){O=se},setClear:function(se){Pe!==se&&(n.clearStencil(se),Pe=se)},reset:function(){O=!1,pt=null,Z=null,et=null,xt=null,mt=null,zt=null,ge=null,Pe=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,R=null,b=null,E=new wt(0,0,0),w=0,y=!1,S=null,P=null,N=null,D=null,z=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,H=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=H>=2);let U=null,q={};const J=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Ct=new ae().fromArray(J),Y=new ae().fromArray(ct);function Q(O,pt,Z,et){const xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(O,mt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Z;zt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(pt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}const st={};st[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(ns),ot(!1),yt(Yc),tt(n.CULL_FACE),L(Bn);function tt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Dt(O,pt){return u[O]!==pt?(n.bindFramebuffer(O,pt),u[O]=pt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Nt(O,pt){let Z=d,et=!1;if(O){Z=f.get(pt),Z===void 0&&(Z=[],f.set(pt,Z));const xt=O.textures;if(Z.length!==xt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,zt=xt.length;mt<zt;mt++)Z[mt]=n.COLOR_ATTACHMENT0+mt;Z.length=xt.length,et=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,et=!0);et&&n.drawBuffers(Z)}function Zt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const nt={[gi]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};nt[lf]=n.MIN,nt[hf]=n.MAX;const lt={[uf]:n.ZERO,[ff]:n.ONE,[df]:n.SRC_COLOR,[oa]:n.SRC_ALPHA,[_f]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[aa]:n.ONE_MINUS_SRC_ALPHA,[vf]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[yf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[bf]:n.ONE_MINUS_CONSTANT_ALPHA};function L(O,pt,Z,et,xt,mt,zt,ge,Pe,se){if(O===Bn){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),O!==of){if(O!==m||se!==y){if((p!==gi||v!==gi)&&(n.blendEquation(n.FUNC_ADD),p=gi,v=gi),se)switch(O){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,_=null,R=null,b=null,E.set(0,0,0),w=0,m=O,y=se}return}xt=xt||pt,mt=mt||Z,zt=zt||et,(pt!==p||xt!==v)&&(n.blendEquationSeparate(nt[pt],nt[xt]),p=pt,v=xt),(Z!==M||et!==_||mt!==R||zt!==b)&&(n.blendFuncSeparate(lt[Z],lt[et],lt[mt],lt[zt]),M=Z,_=et,R=mt,b=zt),(ge.equals(E)===!1||Pe!==w)&&(n.blendColor(ge.r,ge.g,ge.b,Pe),E.copy(ge),w=Pe),m=O,y=!1}function Pt(O,pt){O.side===ke?vt(n.CULL_FACE):tt(n.CULL_FACE);let Z=O.side===Ne;pt&&(Z=!Z),ot(Z),O.blending===Ki&&O.transparent===!1?L(Bn):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const et=O.stencilWrite;a.setTest(et),et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),It(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function yt(O){O!==sf?(tt(n.CULL_FACE),O!==P&&(O===Yc?n.cullFace(n.BACK):O===rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),P=O}function ut(O){O!==N&&(G&&n.lineWidth(O),N=O)}function It(O,pt,Z){O?(tt(n.POLYGON_OFFSET_FILL),(D!==pt||z!==Z)&&(n.polygonOffset(pt,Z),D=pt,z=Z)):vt(n.POLYGON_OFFSET_FILL)}function _t(O){O?tt(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function C(O){O===void 0&&(O=n.TEXTURE0+$-1),U!==O&&(n.activeTexture(O),U=O)}function T(O,pt,Z){Z===void 0&&(U===null?Z=n.TEXTURE0+$-1:Z=U);let et=q[Z];et===void 0&&(et={type:void 0,texture:void 0},q[Z]=et),(et.type!==O||et.texture!==pt)&&(U!==Z&&(n.activeTexture(Z),U=Z),n.bindTexture(O,pt||st[O]),et.type=O,et.texture=pt)}function V(){const O=q[U];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){Ct.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ct.copy(O))}function bt(O){Y.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Yt(O,pt){let Z=l.get(pt);Z===void 0&&(Z=new WeakMap,l.set(pt,Z));let et=Z.get(O);et===void 0&&(et=n.getUniformBlockIndex(pt,O.name),Z.set(O,et))}function Ht(O,pt){const et=l.get(pt).get(O);c.get(pt)!==et&&(n.uniformBlockBinding(pt,et,O.__bindingPointIndex),c.set(pt,et))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},U=null,q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,R=null,b=null,E=new wt(0,0,0),w=0,y=!1,S=null,P=null,N=null,D=null,z=null,Ct.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:vt,bindFramebuffer:Dt,drawBuffers:Nt,useProgram:Zt,setBlending:L,setMaterial:Pt,setFlipSided:ot,setCullFace:yt,setLineWidth:ut,setPolygonOffset:It,setScissorTest:_t,activeTexture:C,bindTexture:T,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:St,texImage3D:Ut,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:Vt,texStorage3D:at,texSubImage2D:K,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:Mt,scissor:Ft,viewport:bt,reset:ce}}function Gl(n,t,e,i){const s=zg(i);switch(e){case Hh:return n*t;case Vh:return n*t;case Wh:return n*t*2;case fc:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case Xh:return n*t*2/s.components*s.byteLength;case pc:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case mc:return n*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zr:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:case ya:return Math.max(n,16)*Math.max(t,8)/4;case va:case Ma:return Math.max(n,8)*Math.max(t,8)/2;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kr:case Ba:case ka:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qh:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ga:case Va:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(n){switch(n){case Hn:case zh:return{byteLength:1,components:1};case Gs:case Bh:case yn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case yi:case lc:case Mn:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Bg(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return d?new OffscreenCanvas(C,T):Wr("canvas")}function x(C,T,V){let j=1;const it=_t(C);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(j*it.width),Et=Math.floor(j*it.height);u===void 0&&(u=g(K,Et));const dt=T?g(K,Et):u;return dt.width=K,dt.height=Et,dt.getContext("2d").drawImage(C,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Et+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,T,V,j,it=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=T;if(T===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),T===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),T===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),T===n.RGBA){const Et=it?to:$t.getTransfer(j);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Et===re?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(C,T){let V;return C?T===null||T===yi||T===rs?V=n.DEPTH24_STENCIL8:T===Mn?V=n.DEPTH32F_STENCIL8:T===Gs&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===rs?V=n.DEPTH_COMPONENT24:T===Mn?V=n.DEPTH_COMPONENT32F:T===Gs&&(V=n.DEPTH_COMPONENT16),V}function R(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){const T=C.target;T.removeEventListener("dispose",b),w(T),T.isVideoTexture&&h.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),S(T)}function w(C){const T=i.get(C);if(T.__webglInit===void 0)return;const V=C.source,j=f.get(V);if(j){const it=j[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(C),Object.keys(j).length===0&&f.delete(V)}i.remove(C)}function y(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const V=C.source,j=f.get(V);delete j[T.__cacheKey],o.memory.textures--}function S(C){const T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let it=0;it<T.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(T.__webglFramebuffer[j][it]);else n.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)n.deleteFramebuffer(T.__webglFramebuffer[j]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=C.textures;for(let j=0,it=V.length;j<it;j++){const K=i.get(V[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(C)}let P=0;function N(){P=0}function D(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function z(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function $(C,T){const V=i.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,C,T);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function G(C,T){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function H(C,T){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,T);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function F(C,T){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Q(V,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}const U={[Gr]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[xa]:n.MIRRORED_REPEAT},q={[Je]:n.NEAREST,[Af]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ho]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},J={[Lf]:n.NEVER,[Of]:n.ALWAYS,[Df]:n.LESS,[$h]:n.LEQUAL,[If]:n.EQUAL,[Ff]:n.GEQUAL,[Uf]:n.GREATER,[Nf]:n.NOTEQUAL};function ct(C,T){if(T.type===Mn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===ho||T.magFilter===lr||T.magFilter===_i||T.minFilter===_n||T.minFilter===ho||T.minFilter===lr||T.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,U[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,U[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,U[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,q[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==lr&&T.minFilter!==_i||T.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ct(C,T){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));const j=T.source;let it=f.get(j);it===void 0&&(it={},f.set(j,it));const K=z(T);if(K!==C.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[K].usedTimes++;const Et=it[C.__cacheKey];Et!==void 0&&(it[C.__cacheKey].usedTimes--,Et.usedTimes===0&&y(T)),C.__cacheKey=K,C.__webglTexture=it[K].texture}return V}function Y(C,T,V){let j=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=n.TEXTURE_3D);const it=Ct(C,T),K=T.source;e.bindTexture(j,C.__webglTexture,n.TEXTURE0+V);const Et=i.get(K);if(K.version!==Et.__version||it===!0){e.activeTexture(n.TEXTURE0+V);const dt=$t.getPrimaries($t.workingColorSpace),Mt=T.colorSpace===jn?null:$t.getPrimaries(T.colorSpace),Vt=T.colorSpace===jn||dt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let at=x(T.image,!1,s.maxTextureSize);at=It(T,at);const St=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type);let Ft=_(T.internalFormat,St,Ut,T.colorSpace,T.isVideoTexture);ct(j,T);let bt;const Yt=T.mipmaps,Ht=T.isVideoTexture!==!0,ce=Et.__version===void 0||it===!0,O=K.dataReady,pt=R(T,at);if(T.isDepthTexture)Ft=v(T.format===os,T.type),ce&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ft,at.width,at.height,0,St,Ut,null));else if(T.isDataTexture)if(Yt.length>0){Ht&&ce&&e.texStorage2D(n.TEXTURE_2D,pt,Ft,Yt[0].width,Yt[0].height);for(let Z=0,et=Yt.length;Z<et;Z++)bt=Yt[Z],Ht?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,St,Ut,bt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,bt.width,bt.height,0,St,Ut,bt.data);T.generateMipmaps=!1}else Ht?(ce&&e.texStorage2D(n.TEXTURE_2D,pt,Ft,at.width,at.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,St,Ut,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,at.width,at.height,0,St,Ut,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ht&&ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Ft,Yt[0].width,Yt[0].height,at.depth);for(let Z=0,et=Yt.length;Z<et;Z++)if(bt=Yt[Z],T.format!==mn)if(St!==null)if(Ht){if(O)if(T.layerUpdates.size>0){const xt=Gl(bt.width,bt.height,T.format,T.type);for(const mt of T.layerUpdates){const zt=bt.data.subarray(mt*xt/bt.data.BYTES_PER_ELEMENT,(mt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,mt,bt.width,bt.height,1,St,zt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,bt.width,bt.height,at.depth,St,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,bt.width,bt.height,at.depth,St,Ut,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,bt.width,bt.height,at.depth,0,St,Ut,bt.data)}else{Ht&&ce&&e.texStorage2D(n.TEXTURE_2D,pt,Ft,Yt[0].width,Yt[0].height);for(let Z=0,et=Yt.length;Z<et;Z++)bt=Yt[Z],T.format!==mn?St!==null?Ht?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,St,Ut,bt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,bt.width,bt.height,0,St,Ut,bt.data)}else if(T.isDataArrayTexture)if(Ht){if(ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Ft,at.width,at.height,at.depth),O)if(T.layerUpdates.size>0){const Z=Gl(at.width,at.height,T.format,T.type);for(const et of T.layerUpdates){const xt=at.data.subarray(et*Z/at.data.BYTES_PER_ELEMENT,(et+1)*Z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,St,Ut,xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Ut,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,St,Ut,at.data);else if(T.isData3DTexture)Ht?(ce&&e.texStorage3D(n.TEXTURE_3D,pt,Ft,at.width,at.height,at.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Ut,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,St,Ut,at.data);else if(T.isFramebufferTexture){if(ce)if(Ht)e.texStorage2D(n.TEXTURE_2D,pt,Ft,at.width,at.height);else{let Z=at.width,et=at.height;for(let xt=0;xt<pt;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ft,Z,et,0,St,Ut,null),Z>>=1,et>>=1}}else if(Yt.length>0){if(Ht&&ce){const Z=_t(Yt[0]);e.texStorage2D(n.TEXTURE_2D,pt,Ft,Z.width,Z.height)}for(let Z=0,et=Yt.length;Z<et;Z++)bt=Yt[Z],Ht?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,St,Ut,bt):e.texImage2D(n.TEXTURE_2D,Z,Ft,St,Ut,bt);T.generateMipmaps=!1}else if(Ht){if(ce){const Z=_t(at);e.texStorage2D(n.TEXTURE_2D,pt,Ft,Z.width,Z.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Ut,at)}else e.texImage2D(n.TEXTURE_2D,0,Ft,St,Ut,at);m(T)&&p(j),Et.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,V){if(T.image.length!==6)return;const j=Ct(C,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const K=i.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(n.TEXTURE0+V);const Et=$t.getPrimaries($t.workingColorSpace),dt=T.colorSpace===jn?null:$t.getPrimaries(T.colorSpace),Mt=T.colorSpace===jn||Et===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Vt=T.isCompressedTexture||T.image[0].isCompressedTexture,at=T.image[0]&&T.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!Vt&&!at?St[et]=x(T.image[et],!0,s.maxCubemapSize):St[et]=at?T.image[et].image:T.image[et],St[et]=It(T,St[et]);const Ut=St[0],Ft=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),Yt=_(T.internalFormat,Ft,bt,T.colorSpace),Ht=T.isVideoTexture!==!0,ce=K.__version===void 0||j===!0,O=it.dataReady;let pt=R(T,Ut);ct(n.TEXTURE_CUBE_MAP,T);let Z;if(Vt){Ht&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Yt,Ut.width,Ut.height);for(let et=0;et<6;et++){Z=St[et].mipmaps;for(let xt=0;xt<Z.length;xt++){const mt=Z[xt];T.format!==mn?Ft!==null?Ht?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,Yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Ft,bt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,Yt,mt.width,mt.height,0,Ft,bt,mt.data)}}}else{if(Z=T.mipmaps,Ht&&ce){Z.length>0&&pt++;const et=_t(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Yt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Ht?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,Ft,bt,St[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Yt,St[et].width,St[et].height,0,Ft,bt,St[et].data);for(let xt=0;xt<Z.length;xt++){const zt=Z[xt].image[et].image;Ht?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,zt.width,zt.height,Ft,bt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,Yt,zt.width,zt.height,0,Ft,bt,zt.data)}}else{Ht?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ft,bt,St[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Yt,Ft,bt,St[et]);for(let xt=0;xt<Z.length;xt++){const mt=Z[xt];Ht?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Ft,bt,mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,Yt,Ft,bt,mt.image[et])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=it.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function st(C,T,V,j,it,K){const Et=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Mt=_(V.internalFormat,Et,dt,V.colorSpace),Vt=i.get(T),at=i.get(V);if(at.__renderTarget=T,!Vt.__hasExternalTextures){const St=Math.max(1,T.width>>K),Ut=Math.max(1,T.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Mt,St,Ut,T.depth,0,Et,dt,null):e.texImage2D(it,K,Mt,St,Ut,0,Et,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,ot(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(C,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const j=T.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=v(T.stencilBuffer,it),Et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=ot(T);yt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,C)}else{const j=T.textures;for(let it=0;it<j.length;it++){const K=j[it],Et=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),Mt=_(K.internalFormat,Et,dt,K.colorSpace),Vt=ot(T);V&&yt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Mt,T.width,T.height):yt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,Mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const it=j.__webglTexture,K=ot(T);if(T.depthTexture.format===Ji)yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(T.depthTexture.format===os)yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Dt(C){const T=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=j}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");vt(T.__webglFramebuffer,C)}else if(V){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=n.createRenderbuffer(),tt(T.__webglDepthbuffer[j],C,!1);else{const it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),tt(T.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(C,T,V){const j=i.get(C);T!==void 0&&st(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Dt(C)}function Zt(C){const T=C.texture,V=i.get(C),j=i.get(T);C.addEventListener("dispose",E);const it=C.textures,K=C.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=T.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)V.__webglFramebuffer[dt][Mt]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Et)for(let dt=0,Mt=it.length;dt<Mt;dt++){const Vt=i.get(it[dt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const Mt=it[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Vt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),St=_(Mt.internalFormat,Vt,at,Mt.colorSpace,C.isXRRenderTarget===!0),Ut=ot(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,St,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ct(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)st(V.__webglFramebuffer[dt][Mt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Mt);else st(V.__webglFramebuffer[dt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,Mt=it.length;dt<Mt;dt++){const Vt=it[dt],at=i.get(Vt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),ct(n.TEXTURE_2D,Vt),st(V.__webglFramebuffer,C,Vt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(Vt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),ct(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)st(V.__webglFramebuffer[Mt],C,T,n.COLOR_ATTACHMENT0,dt,Mt);else st(V.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,dt,0);m(T)&&p(dt),e.unbindTexture()}C.depthBuffer&&Dt(C)}function nt(C){const T=C.textures;for(let V=0,j=T.length;V<j;V++){const it=T[V];if(m(it)){const K=M(C),Et=i.get(it).__webglTexture;e.bindTexture(K,Et),p(K),e.unbindTexture()}}}const lt=[],L=[];function Pt(C){if(C.samples>0){if(yt(C)===!1){const T=C.textures,V=C.width,j=C.height;let it=n.COLOR_BUFFER_BIT;const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(C),dt=T.length>1;if(dt)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const Vt=i.get(T[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),c===!0&&(lt.length=0,L.length=0,lt.push(n.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(lt.push(K),L.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const Vt=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ot(C){return Math.min(s.maxSamples,C.samples)}function yt(C){const T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function It(C,T){const V=C.colorSpace,j=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==us&&V!==jn&&($t.getTransfer(V)===re?(j!==mn||it!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=Nt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=yt}function kg(n,t){function e(i,s=jn){let r;const o=$t.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Gs)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===mn)return n.RGBA;if(i===Vh)return n.LUMINANCE;if(i===Wh)return n.LUMINANCE_ALPHA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===Xh)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===Fr||i===Or||i===zr||i===Br)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===_a||i===Ma||i===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sa||i===ba||i===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sa||i===ba)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wa||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Da||i===Ia||i===Ua||i===Na||i===Fa||i===Oa||i===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ta)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Aa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===La)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Da)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ia)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ua)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Na)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kr||i===Ba||i===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kr)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===Ha||i===Ga||i===Va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Hg extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gg={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`;class Xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:Vg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qg extends fs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new Xg,m=e.getContextAttributes();let p=null,M=null;const _=[],v=[],R=new rt;let b=null;const E=new Ze;E.viewport=new ae;const w=new Ze;w.viewport=new ae;const y=[E,w],S=new Hg;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=_[Y];return Q===void 0&&(Q=new ko,_[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=_[Y];return Q===void 0&&(Q=new ko,_[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=_[Y];return Q===void 0&&(Q=new ko,_[Y]=Q),Q.getHandSpace()};function D(Y){const Q=v.indexOf(Y.inputSource);if(Q===-1)return;const st=_[Q];st!==void 0&&(st.update(Y.inputSource,Y.frame,l||o),st.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<_.length;Y++){const Q=v[Y];Q!==null&&(v[Y]=null,_[Y].disconnect(Q))}P=null,N=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new on(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,st=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?os:Ji,st=m.stencil?rs:yi);const vt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new on(f.textureWidth,f.textureHeight,{format:mn,type:Hn,depthTexture:new ru(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Y){for(let Q=0;Q<Y.removed.length;Q++){const st=Y.removed[Q],tt=v.indexOf(st);tt>=0&&(v[tt]=null,_[tt].disconnect(st))}for(let Q=0;Q<Y.added.length;Q++){const st=Y.added[Q];let tt=v.indexOf(st);if(tt===-1){for(let Dt=0;Dt<_.length;Dt++)if(Dt>=v.length){v.push(st),tt=Dt;break}else if(v[Dt]===null){v[Dt]=st,tt=Dt;break}if(tt===-1)break}const vt=_[tt];vt&&vt.connect(st)}}const G=new I,H=new I;function F(Y,Q,st){G.setFromMatrixPosition(Q.matrixWorld),H.setFromMatrixPosition(st.matrixWorld);const tt=G.distanceTo(H),vt=Q.projectionMatrix.elements,Dt=st.projectionMatrix.elements,Nt=vt[14]/(vt[10]-1),Zt=vt[14]/(vt[10]+1),nt=(vt[9]+1)/vt[5],lt=(vt[9]-1)/vt[5],L=(vt[8]-1)/vt[0],Pt=(Dt[8]+1)/Dt[0],ot=Nt*L,yt=Nt*Pt,ut=tt/(-L+Pt),It=ut*-L;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const _t=Nt+ut,C=Zt+ut,T=ot-It,V=yt+(tt-It),j=nt*Zt/C*_t,it=lt*Zt/C*_t;Y.projectionMatrix.makePerspective(T,V,j,it,_t,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function U(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,st=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(st=x.depthFar)),S.near=w.near=E.near=Q,S.far=w.far=E.far=st,(P!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,N=S.far),E.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,S.layers.mask=E.layers.mask|w.layers.mask;const tt=Y.parent,vt=S.cameras;U(S,tt);for(let Dt=0;Dt<vt.length;Dt++)U(vt[Dt],tt);vt.length===2?F(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),q(Y,S,tt)};function q(Y,Q,st){st===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(st.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Wa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let J=null;function ct(Y,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const st=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let tt=!1;st.length!==S.cameras.length&&(S.cameras.length=0,tt=!0);for(let Dt=0;Dt<st.length;Dt++){const Nt=st[Dt];let Zt=null;if(d!==null)Zt=d.getViewport(Nt);else{const lt=u.getViewSubImage(f,Nt);Zt=lt.viewport,Dt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(M))}let nt=y[Dt];nt===void 0&&(nt=new Ze,nt.layers.enable(Dt),nt.viewport=new ae,y[Dt]=nt),nt.matrix.fromArray(Nt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Nt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Dt===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),tt===!0&&S.cameras.push(nt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const Dt=u.getDepthInformation(st[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,s.renderState)}}for(let st=0;st<_.length;st++){const tt=v[st],vt=_[st];tt!==null&&vt!==void 0&&vt.update(tt,Q,l||o)}J&&J(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ct=new su;Ct.setAnimationLoop(ct),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}}const li=new gn,Yg=new Wt;function $g(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,eu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,li.copy(v),li.x*=-1,li.y*=-1,li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(li)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zg(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;i.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const R=_.program;i.updateUBOMapping(M,R);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const _=u();M.__bindingPointIndex=_;const v=n.createBuffer(),R=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,E=v.length;b<E;b++){const w=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,S=w.length;y<S;y++){const P=w[y];if(d(P,b,y,R)===!0){const N=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let $=0;$<D.length;$++){const G=D[$],H=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+z,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,z),z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,v,R){const b=M.value,E=_+"_"+v;if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:R[E]=b.clone(),!0;{const w=R[E];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return R[E]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(M){const _=M.uniforms;let v=0;const R=16;for(let E=0,w=_.length;E<w;E++){const y=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,P=y.length;S<P;S++){const N=y[S],D=Array.isArray(N.value)?N.value:[N.value];for(let z=0,$=D.length;z<$;z++){const G=D[z],H=x(G),F=v%R,U=F%H.boundary,q=F+U;v+=U,q!==0&&R-q<H.storage&&(v+=R-q),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=H.storage}}}const b=v%R;return b>0&&(v+=R-b),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class jg{constructor(t={}){const{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Jn,this.toneMappingExposure=1;const v=this;let R=!1,b=0,E=0,w=null,y=-1,S=null;const P=new ae,N=new ae;let D=null;const z=new wt(0);let $=0,G=e.width,H=e.height,F=1,U=null,q=null;const J=new ae(0,0,G,H),ct=new ae(0,0,G,H);let Ct=!1;const Y=new vc;let Q=!1,st=!1;const tt=new Wt,vt=new Wt,Dt=new I,Nt=new ae,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function lt(){return w===null?F:1}let L=i;function Pt(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),L===null){const B="webgl2";if(L=Pt(B,A),L===null)throw Pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ot,yt,ut,It,_t,C,T,V,j,it,K,Et,dt,Mt,Vt,at,St,Ut,Ft,bt,Yt,Ht,ce,O;function pt(){ot=new e0(L),ot.init(),Ht=new kg(L,ot),yt=new Zm(L,ot,t,Ht),ut=new Og(L,ot),yt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),It=new s0(L),_t=new Sg,C=new Bg(L,ot,ut,_t,yt,Ht,It),T=new Km(v),V=new t0(v),j=new ud(L),ce=new Ym(L,j),it=new n0(L,j,It,ce),K=new o0(L,it,j,It),Ft=new r0(L,yt,C),at=new jm(_t),Et=new yg(v,T,V,ot,yt,ce,at),dt=new $g(v,_t),Mt=new Eg,Vt=new Pg(ot),Ut=new qm(v,T,V,ut,K,d,c),St=new Ng(v,K,yt),O=new Zg(L,It,yt,ut),bt=new $m(L,ot,It),Yt=new i0(L,ot,It),It.programs=Et.programs,v.capabilities=yt,v.extensions=ot,v.properties=_t,v.renderLists=Mt,v.shadowMap=St,v.state=ut,v.info=It}pt();const Z=new qg(v,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(G,H,!1))},this.getSize=function(A){return A.set(G,H)},this.setSize=function(A,B,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,H=B,e.width=Math.floor(A*F),e.height=Math.floor(B*F),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(G*F,H*F).floor()},this.setDrawingBufferSize=function(A,B,W){G=A,H=B,F=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,B,W,X){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,B,W,X),ut.viewport(P.copy(J).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,B,W,X){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,B,W,X),ut.scissor(N.copy(ct).multiplyScalar(F).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){ut.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){U=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(A=!0,B=!0,W=!0){let X=0;if(A){let k=!1;if(w!==null){const ht=w.texture.format;k=ht===mc||ht===pc||ht===dc}if(k){const ht=w.texture.type,gt=ht===Hn||ht===yi||ht===Gs||ht===rs||ht===hc||ht===uc,Tt=Ut.getClearColor(),At=Ut.getClearAlpha(),Ot=Tt.r,Bt=Tt.g,Rt=Tt.b;gt?(g[0]=Ot,g[1]=Bt,g[2]=Rt,g[3]=At,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ot,x[1]=Bt,x[2]=Rt,x[3]=At,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}B&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Mt.dispose(),Vt.dispose(),_t.dispose(),T.dispose(),V.dispose(),K.dispose(),ce.dispose(),O.dispose(),Et.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Bc),Z.removeEventListener("sessionend",kc),ii.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=It.autoReset,B=St.enabled,W=St.autoUpdate,X=St.needsUpdate,k=St.type;pt(),It.autoReset=A,St.enabled=B,St.autoUpdate=W,St.needsUpdate=X,St.type=k}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function zt(A){const B=A.target;B.removeEventListener("dispose",zt),ge(B)}function ge(A){Pe(A),_t.remove(A)}function Pe(A){const B=_t.get(A).programs;B!==void 0&&(B.forEach(function(W){Et.releaseProgram(W)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,X,k,ht){B===null&&(B=Zt);const gt=k.isMesh&&k.matrixWorld.determinant()<0,Tt=tf(A,B,W,X,k);ut.setMaterial(X,gt);let At=W.index,Ot=1;if(X.wireframe===!0){if(At=it.getWireframeAttribute(W),At===void 0)return;Ot=2}const Bt=W.drawRange,Rt=W.attributes.position;let Qt=Bt.start*Ot,le=(Bt.start+Bt.count)*Ot;ht!==null&&(Qt=Math.max(Qt,ht.start*Ot),le=Math.min(le,(ht.start+ht.count)*Ot)),At!==null?(Qt=Math.max(Qt,0),le=Math.min(le,At.count)):Rt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,Rt.count));const ue=le-Qt;if(ue<0||ue===1/0)return;ce.setup(k,X,Tt,W,At);let He,ne=bt;if(At!==null&&(He=j.get(At),ne=Yt,ne.setIndex(He)),k.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*lt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(k.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),ut.setLineWidth(Lt*lt()),k.isLineSegments?ne.setMode(L.LINES):k.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else k.isPoints?ne.setMode(L.POINTS):k.isSprite&&ne.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Lt=k._multiDrawStarts,Cn=k._multiDrawCounts,ie=k._multiDrawCount,cn=At?j.get(At).bytesPerElement:1,Ci=_t.get(X).currentProgram.getUniforms();for(let qe=0;qe<ie;qe++)Ci.setValue(L,"_gl_DrawID",qe),ne.render(Lt[qe]/cn,Cn[qe])}else if(k.isInstancedMesh)ne.renderInstances(Qt,ue,k.count);else if(W.isInstancedBufferGeometry){const Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Cn=Math.min(W.instanceCount,Lt);ne.renderInstances(Qt,ue,Cn)}else ne.render(Qt,ue)};function se(A,B,W){A.transparent===!0&&A.side===ke&&A.forceSinglePass===!1?(A.side=Ne,A.needsUpdate=!0,cr(A,B,W),A.side=ei,A.needsUpdate=!0,cr(A,B,W),A.side=ke):cr(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=Vt.get(W),p.init(B),_.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let gt=0;gt<ht.length;gt++){const Tt=ht[gt];se(Tt,W,k),X.add(Tt)}else se(ht,W,k),X.add(ht)}),_.pop(),p=null,X},this.compileAsync=function(A,B,W=null){const X=this.compile(A,B,W);return new Promise(k=>{function ht(){if(X.forEach(function(gt){_t.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){k(A);return}setTimeout(ht,10)}ot.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let an=null;function Rn(A){an&&an(A)}function Bc(){ii.stop()}function kc(){ii.start()}const ii=new su;ii.setAnimationLoop(Rn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(A){an=A,Z.setAnimationLoop(A),A===null?ii.stop():ii.start()},Z.addEventListener("sessionstart",Bc),Z.addEventListener("sessionend",kc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,w),p=Vt.get(A,_.length),p.init(B),_.push(p),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(vt),st=this.localClippingEnabled,Q=at.init(this.clippingPlanes,st),m=Mt.get(A,M.length),m.init(),M.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&lo(ht,B,-1/0,v.sortObjects)}lo(A,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(U,q),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&Ut.addToRenderList(m,A),this.info.render.frame++,Q===!0&&at.beginShadows();const W=p.state.shadowsArray;St.render(W,A,B),Q===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ht=B.cameras;if(k.length>0)for(let gt=0,Tt=ht.length;gt<Tt;gt++){const At=ht[gt];Gc(X,k,A,At)}nt&&Ut.render(A);for(let gt=0,Tt=ht.length;gt<Tt;gt++){const At=ht[gt];Hc(m,A,At,At.viewport)}}else k.length>0&&Gc(X,k,A,B),nt&&Ut.render(A),Hc(m,A,B);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(v,A,B),ce.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function lo(A,B,W,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){X&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const gt=K.update(A),Tt=A.material;Tt.visible&&m.push(A,gt,Tt,W,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const gt=K.update(A),Tt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){const At=gt.groups;for(let Ot=0,Bt=At.length;Ot<Bt;Ot++){const Rt=At[Ot],Qt=Tt[Rt.materialIndex];Qt&&Qt.visible&&m.push(A,gt,Qt,W,Nt.z,Rt)}}else Tt.visible&&m.push(A,gt,Tt,W,Nt.z,null)}}const ht=A.children;for(let gt=0,Tt=ht.length;gt<Tt;gt++)lo(ht[gt],B,W,X)}function Hc(A,B,W,X){const k=A.opaque,ht=A.transmissive,gt=A.transparent;p.setupLightsView(W),Q===!0&&at.setGlobalState(v.clippingPlanes,W),X&&ut.viewport(P.copy(X)),k.length>0&&ar(k,B,W),ht.length>0&&ar(ht,B,W),gt.length>0&&ar(gt,B,W),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Gc(A,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new on(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?yn:Hn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],gt=X.viewport||P;ht.setSize(gt.z,gt.w);const Tt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(z),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Ut.render(W);const At=v.toneMapping;v.toneMapping=Jn;const Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&at.setGlobalState(v.clippingPlanes,X),ar(A,W,X),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Rt=0,Qt=B.length;Rt<Qt;Rt++){const le=B[Rt],ue=le.object,He=le.geometry,ne=le.material,Lt=le.group;if(ne.side===ke&&ue.layers.test(X.layers)){const Cn=ne.side;ne.side=Ne,ne.needsUpdate=!0,Vc(ue,W,X,He,ne,Lt),ne.side=Cn,ne.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}v.setRenderTarget(Tt),v.setClearColor(z,$),Ot!==void 0&&(X.viewport=Ot),v.toneMapping=At}function ar(A,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ht=A.length;k<ht;k++){const gt=A[k],Tt=gt.object,At=gt.geometry,Ot=X===null?gt.material:X,Bt=gt.group;Tt.layers.test(W.layers)&&Vc(Tt,B,W,At,Ot,Bt)}}function Vc(A,B,W,X,k,ht){A.onBeforeRender(v,B,W,X,k,ht),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,B,W,X,A,ht),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=Ne,k.needsUpdate=!0,v.renderBufferDirect(W,B,X,k,A,ht),k.side=ei,k.needsUpdate=!0,v.renderBufferDirect(W,B,X,k,A,ht),k.side=ke):v.renderBufferDirect(W,B,X,k,A,ht),A.onAfterRender(v,B,W,X,k,ht)}function cr(A,B,W){B.isScene!==!0&&(B=Zt);const X=_t.get(A),k=p.state.lights,ht=p.state.shadowsArray,gt=k.state.version,Tt=Et.getParameters(A,k.state,ht,B,W),At=Et.getProgramCacheKey(Tt);let Ot=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",zt),Ot=new Map,X.programs=Ot);let Bt=Ot.get(At);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===gt)return Xc(A,Tt),Bt}else Tt.uniforms=Et.getUniforms(A),A.onBeforeCompile(Tt,v),Bt=Et.acquireProgram(Tt,At),Ot.set(At,Bt),X.uniforms=Tt.uniforms;const Rt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=at.uniform),Xc(A,Tt),X.needsLights=nf(A),X.lightsStateVersion=gt,X.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function Wc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Hr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Xc(A,B){const W=_t.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function tf(A,B,W,X,k){B.isScene!==!0&&(B=Zt),C.resetTextureUnits();const ht=B.fog,gt=X.isMeshStandardMaterial?B.environment:null,Tt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:us,At=(X.isMeshStandardMaterial?V:T).get(X.envMap||gt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,le=!!W.morphAttributes.color;let ue=Jn;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ue=v.toneMapping);const He=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=He!==void 0?He.length:0,Lt=_t.get(X),Cn=p.state.lights;if(Q===!0&&(st===!0||A!==S)){const tn=A===S&&X.id===y;at.setState(X,A,tn)}let ie=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Cn.state.version||Lt.outputColorSpace!==Tt||k.isBatchedMesh&&Lt.batching===!1||!k.isBatchedMesh&&Lt.batching===!0||k.isBatchedMesh&&Lt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Lt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Lt.instancing===!1||!k.isInstancedMesh&&Lt.instancing===!0||k.isSkinnedMesh&&Lt.skinning===!1||!k.isSkinnedMesh&&Lt.skinning===!0||k.isInstancedMesh&&Lt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Lt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Lt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Lt.instancingMorph===!1&&k.morphTexture!==null||Lt.envMap!==At||X.fog===!0&&Lt.fog!==ht||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==Bt||Lt.morphTargets!==Rt||Lt.morphNormals!==Qt||Lt.morphColors!==le||Lt.toneMapping!==ue||Lt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Lt.__version=X.version);let cn=Lt.currentProgram;ie===!0&&(cn=cr(X,B,k));let Ci=!1,qe=!1,Ss=!1;const fe=cn.getUniforms(),xn=Lt.uniforms;if(ut.useProgram(cn.program)&&(Ci=!0,qe=!0,Ss=!0),X.id!==y&&(y=X.id,qe=!0),Ci||S!==A){ut.buffers.depth.getReversed()?(tt.copy(A.projectionMatrix),Hf(tt),Gf(tt),fe.setValue(L,"projectionMatrix",tt)):fe.setValue(L,"projectionMatrix",A.projectionMatrix),fe.setValue(L,"viewMatrix",A.matrixWorldInverse);const Gn=fe.map.cameraPosition;Gn!==void 0&&Gn.setValue(L,Dt.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&fe.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&fe.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,qe=!0,Ss=!0)}if(k.isSkinnedMesh){fe.setOptional(L,k,"bindMatrix"),fe.setOptional(L,k,"bindMatrixInverse");const tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),fe.setValue(L,"boneTexture",tn.boneTexture,C))}k.isBatchedMesh&&(fe.setOptional(L,k,"batchingTexture"),fe.setValue(L,"batchingTexture",k._matricesTexture,C),fe.setOptional(L,k,"batchingIdTexture"),fe.setValue(L,"batchingIdTexture",k._indirectTexture,C),fe.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&fe.setValue(L,"batchingColorTexture",k._colorsTexture,C));const bs=W.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Ft.update(k,W,cn),(qe||Lt.receiveShadow!==k.receiveShadow)&&(Lt.receiveShadow=k.receiveShadow,fe.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(xn.envMap.value=At,xn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(xn.envMapIntensity.value=B.environmentIntensity),qe&&(fe.setValue(L,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&ef(xn,Ss),ht&&X.fog===!0&&dt.refreshFogUniforms(xn,ht),dt.refreshMaterialUniforms(xn,X,F,H,p.state.transmissionRenderTarget[A.id]),Hr.upload(L,Wc(Lt),xn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hr.upload(L,Wc(Lt),xn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&fe.setValue(L,"center",k.center),fe.setValue(L,"modelViewMatrix",k.modelViewMatrix),fe.setValue(L,"normalMatrix",k.normalMatrix),fe.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const tn=X.uniformsGroups;for(let Gn=0,Vn=tn.length;Gn<Vn;Gn++){const qc=tn[Gn];O.update(qc,cn),O.bind(qc,cn)}}return cn}function ef(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function nf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,B,W){_t.get(A.texture).__webglTexture=B,_t.get(A.depthTexture).__webglTexture=W;const X=_t.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const W=_t.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,W=0){w=A,b=B,E=W;let X=!0,k=null,ht=!1,gt=!1;if(A){const At=_t.get(A);if(At.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(At.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(At.__hasExternalTextures)C.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Rt=A.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(gt=!0);const Bt=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?k=Bt[B][W]:k=Bt[B],ht=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?k=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[W]:k=Bt,P.copy(A.viewport),N.copy(A.scissor),D=A.scissorTest}else P.copy(J).multiplyScalar(F).floor(),N.copy(ct).multiplyScalar(F).floor(),D=Ct;if(ut.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&ut.drawBuffers(A,k),ut.viewport(P),ut.scissor(N),ut.setScissorTest(D),ht){const At=_t.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,W)}else if(gt){const At=_t.get(A.texture),Ot=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,W||0,Ot)}y=-1},this.readRenderTargetPixels=function(A,B,W,X,k,ht,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){ut.bindFramebuffer(L.FRAMEBUFFER,Tt);try{const At=A.texture,Ot=At.format,Bt=At.type;if(!yt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&W>=0&&W<=A.height-k&&L.readPixels(B,W,X,k,Ht.convert(Ot),Ht.convert(Bt),ht)}finally{const At=w!==null?_t.get(w).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,X,k,ht,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){const At=A.texture,Ot=At.format,Bt=At.type;if(!yt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-X&&W>=0&&W<=A.height-k){ut.bindFramebuffer(L.FRAMEBUFFER,Tt);const Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(B,W,X,k,Ht.convert(Ot),Ht.convert(Bt),0);const Qt=w!==null?_t.get(w).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Qt);const le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await kf(L,le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.deleteBuffer(Rt),L.deleteSync(le),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,W=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(A.image.width*X),ht=Math.floor(A.image.height*X),gt=B!==null?B.x:0,Tt=B!==null?B.y:0;C.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,gt,Tt,k,ht),ut.unbindTexture()},this.copyTextureToTexture=function(A,B,W=null,X=null,k=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],B=arguments[2],k=arguments[3]||0,W=null);let ht,gt,Tt,At,Ot,Bt,Rt,Qt,le;const ue=A.isCompressedTexture?A.mipmaps[k]:A.image;W!==null?(ht=W.max.x-W.min.x,gt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,At=W.min.x,Ot=W.min.y,Bt=W.isBox3?W.min.z:0):(ht=ue.width,gt=ue.height,Tt=ue.depth||1,At=0,Ot=0,Bt=0),X!==null?(Rt=X.x,Qt=X.y,le=X.z):(Rt=0,Qt=0,le=0);const He=Ht.convert(B.format),ne=Ht.convert(B.type);let Lt;B.isData3DTexture?(C.setTexture3D(B,0),Lt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Lt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const Cn=L.getParameter(L.UNPACK_ROW_LENGTH),ie=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ci=L.getParameter(L.UNPACK_SKIP_ROWS),qe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);const Ss=A.isDataArrayTexture||A.isData3DTexture,fe=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const xn=_t.get(A),bs=_t.get(B),tn=_t.get(xn.__renderTarget),Gn=_t.get(bs.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Vn=0;Vn<Tt;Vn++)Ss&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,k,Bt+Vn),A.isDepthTexture?(fe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,k,le+Vn),L.blitFramebuffer(At,Ot,ht,gt,Rt,Qt,ht,gt,L.DEPTH_BUFFER_BIT,L.NEAREST)):fe?L.copyTexSubImage3D(Lt,k,Rt,Qt,le+Vn,At,Ot,ht,gt):L.copyTexSubImage2D(Lt,k,Rt,Qt,le+Vn,At,Ot,ht,gt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fe?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Lt,k,Rt,Qt,le,ht,gt,Tt,He,ne,ue.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,k,Rt,Qt,le,ht,gt,Tt,He,ue.data):L.texSubImage3D(Lt,k,Rt,Qt,le,ht,gt,Tt,He,ne,ue):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Rt,Qt,ht,gt,He,ne,ue.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Rt,Qt,ue.width,ue.height,He,ue.data):L.texSubImage2D(L.TEXTURE_2D,k,Rt,Qt,ht,gt,He,ne,ue);L.pixelStorei(L.UNPACK_ROW_LENGTH,Cn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ci),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qe),k===0&&B.generateMipmaps&&L.generateMipmap(Lt),ut.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,X=null,k=0){return A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],B=arguments[3],k=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,X,k)},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){b=0,E=0,w=null,ut.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class yc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vl extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kg extends Fe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Je,h=Je,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wl extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Wt,Xl=new Wt,Pr=[],ql=new wi,Jg=new Wt,Cs=new ee,Ps=new ps;class Ya extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),ql.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),Ps.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),Xl.multiplyMatrices(i,Wi),Cs.matrixWorld=Xl,Cs.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){const c=Pr[o];c.instanceId=r,c.object=this,e.push(c)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kg(new Float32Array(s*this.count),s,this.count,fc,Mn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $a extends ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yl=new Wt,Za=new gc,Lr=new ps,Dr=new I;class $l extends Ce{constructor(t=new _e,e=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Yl.copy(s).invert(),Za.copy(t.ray).applyMatrix4(Yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);Dr.fromBufferAttribute(u,m),Zl(Dr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Dr.fromBufferAttribute(u,g),Zl(Dr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zl(n,t,e,i,s,r,o){const a=Za.distanceSqToPoint(n);if(a<e){const c=new I;Za.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qg extends Fe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],r=[],o=[],a=new I,c=new Wt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sc extends Tn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tx extends Sc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Ir=new I,Ho=new bc,Go=new bc,Vo=new bc;class ex extends Tn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),l=Ir);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ho.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Go.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Vo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Go.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Vo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ho.calc(c),Go.calc(c),Vo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function nx(n,t){const e=1-n;return e*e*t}function ix(n,t){return 2*(1-n)*n*t}function sx(n,t){return n*n*t}function Os(n,t,e,i){return nx(n,t)+ix(n,e)+sx(n,i)}function rx(n,t){const e=1-n;return e*e*e*t}function ox(n,t){const e=1-n;return 3*e*e*n*t}function ax(n,t){return 3*(1-n)*n*n*t}function cx(n,t){return n*n*n*t}function zs(n,t,e,i,s){return rx(n,t)+ox(n,e)+ax(n,i)+cx(n,s)}class hu extends Tn{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lx extends Tn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uu extends Tn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hx extends Tn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends Tn{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ux extends Tn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y),Os(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(jl(a,c.x,l.x,h.x,u.x),jl(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var ja=Object.freeze({__proto__:null,ArcCurve:tx,CatmullRomCurve3:ex,CubicBezierCurve:hu,CubicBezierCurve3:lx,EllipseCurve:Sc,LineCurve:uu,LineCurve3:hx,QuadraticBezierCurve:fu,QuadraticBezierCurve3:ux,SplineCurve:du});class fx extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new ja[s.type]().fromJSON(s))}return this}}class Ka extends fx{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new uu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new fu(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new hu(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new du(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Sc(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nr extends _e{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new rt,d=new I,g=new I,x=new I;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){const _=i+M*h*s,v=Math.sin(_),R=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*R,o.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),a.push(f.x,f.y);const E=c[3*b+0]*v,w=c[3*b+1],y=c[3*b+0]*R;l.push(E,w,y)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const v=_+M*t.length,R=v,b=v+t.length,E=v+t.length+1,w=v+1;r.push(R,b,w),r.push(E,w,b)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.points,t.segments,t.phiStart,t.phiLength)}}class Xr extends nr{constructor(t=1,e=1,i=4,s=8){const r=new Ka;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Xr(t.radius,t.length,t.capSegments,t.radialSegments)}}class ir extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qe extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function M(){const v=new I,R=new I;let b=0;const E=(e-t)/i;for(let w=0;w<=r;w++){const y=[],S=w/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,z=D*c+a,$=Math.sin(z),G=Math.cos(z);R.x=P*$,R.y=-S*i+m,R.z=P*G,u.push(R.x,R.y,R.z),v.set($,E,G).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-S),y.push(g++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){const S=x[y][w],P=x[y+1][w],N=x[y+1][w+1],D=x[y][w+1];(t>0||y!==0)&&(h.push(S,P,D),b+=3),(e>0||y!==r-1)&&(h.push(P,N,D),b+=3)}l.addGroup(p,b,0),p+=b}function _(v){const R=g,b=new rt,E=new I;let w=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const z=N/s*c+a,$=Math.cos(z),G=Math.sin(z);E.x=y*G,E.y=m*S,E.z=y*$,u.push(E.x,E.y,E.z),f.push(0,S,0),b.x=$*.5+.5,b.y=G*.5*S+.5,d.push(b.x,b.y),g++}for(let N=0;N<s;N++){const D=R+N,z=P+N;v===!0?h.push(z,z+1,D):h.push(z+1,z,D),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends Qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new sr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ec extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new I,v=new I,R=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],v),d(e[b+2],R),c(_,v,R,M)}function c(M,_,v,R){const b=R+1,E=[];for(let w=0;w<=b;w++){E[w]=[];const y=M.clone().lerp(v,w/b),S=_.clone().lerp(v,w/b),P=b-w;for(let N=0;N<=P;N++)N===0&&w===b?E[w][N]=y:E[w][N]=y.clone().lerp(S,N/P)}for(let w=0;w<b;w++)for(let y=0;y<2*(b-w)-1;y++){const S=Math.floor(y/2);y%2===0?(f(E[w][S+1]),f(E[w+1][S]),f(E[w][S])):(f(E[w][S+1]),f(E[w+1][S+1]),f(E[w+1][S]))}}function l(M){const _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const _=o[M+0],v=o[M+2],R=o[M+4],b=Math.max(_,v,R),E=Math.min(_,v,R);b>.9&&E<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const M=new I,_=new I,v=new I,R=new I,b=new rt,E=new rt,w=new rt;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),b.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),R.copy(M).add(_).add(v).divideScalar(3);const P=m(R);x(b,S+0,M,P),x(E,S+2,_,P),x(w,S+4,v,P)}}function x(M,_,v,R){R<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.vertices,t.indices,t.radius,t.details)}}class pu extends Ka{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ka().fromJSON(s))}return this}}const dx={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=mu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=vx(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ws(r,o,e,a,c,d,0),o}};function mu(n,t,e,i,s){let r,o;if(s===Cx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Kl(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Kl(r,n[r],n[r+1],o);return o&&no(o,o.next)&&(qs(o),o=o.next),o}function Si(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(no(e,e.next)||me(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ws(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bx(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?mx(n,i,s,r):px(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),qs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=gx(Si(n),t,e),Ws(n,t,e,i,s,r,2)):o===2&&xx(n,t,e,i,s,r):Ws(Si(n),t,e,i,s,r,1);break}}}function px(n){const t=n.prev,e=n,i=n.next;if(me(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ji(s,a,r,c,o,l,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(me(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ja(d,g,t,e,i),M=Ja(x,m,t,e,i);let _=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ji(a,h,c,u,l,f,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ji(a,h,c,u,l,f,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ji(a,h,c,u,l,f,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ji(a,h,c,u,l,f,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gx(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!no(s,r)&&gu(s,i,i.next,r)&&Xs(s,r)&&Xs(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),qs(i),qs(i.next),i=n=r),i=i.next}while(i!==n);return Si(i)}function xx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tx(o,a)){let c=xu(o,a);o=Si(o,o.next),c=Si(c,c.next),Ws(o,t,e,i,s,r,0),Ws(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vx(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=mu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(wx(l));for(s.sort(_x),r=0;r<s.length;r++)e=Mx(s[r],e);return e}function _x(n,t){return n.x-t.x}function Mx(n,t){const e=yx(n,t);if(!e)return t;const i=xu(e,n);return Si(i,i.next),Si(e,e.next)}function yx(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ji(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Xs(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Sx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Sx(n,t){return me(n.prev,n,t.prev)<0&&me(t.next,n,n.next)<0}function bx(n,t,e,i){let s=n;do s.z===0&&(s.z=Ja(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ex(s)}function Ex(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ja(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ji(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Tx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ax(n,t)&&(Xs(n,t)&&Xs(t,n)&&Rx(n,t)&&(me(n.prev,n,t.prev)||me(n,t.prev,t))||no(n,t)&&me(n.prev,n,n.next)>0&&me(t.prev,t,t.next)>0)}function me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function no(n,t){return n.x===t.x&&n.y===t.y}function gu(n,t,e,i){const s=Nr(me(n,t,e)),r=Nr(me(n,t,i)),o=Nr(me(e,i,n)),a=Nr(me(e,i,t));return!!(s!==r&&o!==a||s===0&&Ur(n,e,t)||r===0&&Ur(n,i,t)||o===0&&Ur(e,n,i)||a===0&&Ur(e,t,i))}function Ur(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nr(n){return n>0?1:n<0?-1:0}function Ax(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xs(n,t){return me(n.prev,n,n.next)<0?me(n,t,n.next)>=0&&me(n,n.prev,t)>=0:me(n,t,n.prev)<0||me(n,n.next,t)<0}function Rx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xu(n,t){const e=new Qa(n.i,n.x,n.y),i=new Qa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Kl(n,t,e,i){const s=new Qa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Bs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Jl(t),Ql(i,t);let o=t.length;e.forEach(Jl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ql(i,e[c]);const a=dx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ql(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class wc extends _e{constructor(t=new pu([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Px;let _,v=!1,R,b,E,w;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,R=p.computeFrenetFrames(h,!1),b=new I,E=new I,w=new I),f||(m=0,d=0,g=0,x=0);const y=a.extractPoints(l);let S=y.shape;const P=y.holes;if(!Bs.isClockWise(S)){S=S.reverse();for(let nt=0,lt=P.length;nt<lt;nt++){const L=P[nt];Bs.isClockWise(L)&&(P[nt]=L.reverse())}}const D=Bs.triangulateShape(S,P),z=S;for(let nt=0,lt=P.length;nt<lt;nt++){const L=P[nt];S=S.concat(L)}function $(nt,lt,L){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(lt,L)}const G=S.length,H=D.length;function F(nt,lt,L){let Pt,ot,yt;const ut=nt.x-lt.x,It=nt.y-lt.y,_t=L.x-nt.x,C=L.y-nt.y,T=ut*ut+It*It,V=ut*C-It*_t;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(T),it=Math.sqrt(_t*_t+C*C),K=lt.x-It/j,Et=lt.y+ut/j,dt=L.x-C/it,Mt=L.y+_t/it,Vt=((dt-K)*C-(Mt-Et)*_t)/(ut*C-It*_t);Pt=K+ut*Vt-nt.x,ot=Et+It*Vt-nt.y;const at=Pt*Pt+ot*ot;if(at<=2)return new rt(Pt,ot);yt=Math.sqrt(at/2)}else{let j=!1;ut>Number.EPSILON?_t>Number.EPSILON&&(j=!0):ut<-Number.EPSILON?_t<-Number.EPSILON&&(j=!0):Math.sign(It)===Math.sign(C)&&(j=!0),j?(Pt=-It,ot=ut,yt=Math.sqrt(T)):(Pt=ut,ot=It,yt=Math.sqrt(T/2))}return new rt(Pt/yt,ot/yt)}const U=[];for(let nt=0,lt=z.length,L=lt-1,Pt=nt+1;nt<lt;nt++,L++,Pt++)L===lt&&(L=0),Pt===lt&&(Pt=0),U[nt]=F(z[nt],z[L],z[Pt]);const q=[];let J,ct=U.concat();for(let nt=0,lt=P.length;nt<lt;nt++){const L=P[nt];J=[];for(let Pt=0,ot=L.length,yt=ot-1,ut=Pt+1;Pt<ot;Pt++,yt++,ut++)yt===ot&&(yt=0),ut===ot&&(ut=0),J[Pt]=F(L[Pt],L[yt],L[ut]);q.push(J),ct=ct.concat(J)}for(let nt=0;nt<m;nt++){const lt=nt/m,L=d*Math.cos(lt*Math.PI/2),Pt=g*Math.sin(lt*Math.PI/2)+x;for(let ot=0,yt=z.length;ot<yt;ot++){const ut=$(z[ot],U[ot],Pt);tt(ut.x,ut.y,-L)}for(let ot=0,yt=P.length;ot<yt;ot++){const ut=P[ot];J=q[ot];for(let It=0,_t=ut.length;It<_t;It++){const C=$(ut[It],J[It],Pt);tt(C.x,C.y,-L)}}}const Ct=g+x;for(let nt=0;nt<G;nt++){const lt=f?$(S[nt],ct[nt],Ct):S[nt];v?(E.copy(R.normals[0]).multiplyScalar(lt.x),b.copy(R.binormals[0]).multiplyScalar(lt.y),w.copy(_[0]).add(E).add(b),tt(w.x,w.y,w.z)):tt(lt.x,lt.y,0)}for(let nt=1;nt<=h;nt++)for(let lt=0;lt<G;lt++){const L=f?$(S[lt],ct[lt],Ct):S[lt];v?(E.copy(R.normals[nt]).multiplyScalar(L.x),b.copy(R.binormals[nt]).multiplyScalar(L.y),w.copy(_[nt]).add(E).add(b),tt(w.x,w.y,w.z)):tt(L.x,L.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const lt=nt/m,L=d*Math.cos(lt*Math.PI/2),Pt=g*Math.sin(lt*Math.PI/2)+x;for(let ot=0,yt=z.length;ot<yt;ot++){const ut=$(z[ot],U[ot],Pt);tt(ut.x,ut.y,u+L)}for(let ot=0,yt=P.length;ot<yt;ot++){const ut=P[ot];J=q[ot];for(let It=0,_t=ut.length;It<_t;It++){const C=$(ut[It],J[It],Pt);v?tt(C.x,C.y+_[h-1].y,_[h-1].x+L):tt(C.x,C.y,u+L)}}}Y(),Q();function Y(){const nt=s.length/3;if(f){let lt=0,L=G*lt;for(let Pt=0;Pt<H;Pt++){const ot=D[Pt];vt(ot[2]+L,ot[1]+L,ot[0]+L)}lt=h+m*2,L=G*lt;for(let Pt=0;Pt<H;Pt++){const ot=D[Pt];vt(ot[0]+L,ot[1]+L,ot[2]+L)}}else{for(let lt=0;lt<H;lt++){const L=D[lt];vt(L[2],L[1],L[0])}for(let lt=0;lt<H;lt++){const L=D[lt];vt(L[0]+G*h,L[1]+G*h,L[2]+G*h)}}i.addGroup(nt,s.length/3-nt,0)}function Q(){const nt=s.length/3;let lt=0;st(z,lt),lt+=z.length;for(let L=0,Pt=P.length;L<Pt;L++){const ot=P[L];st(ot,lt),lt+=ot.length}i.addGroup(nt,s.length/3-nt,1)}function st(nt,lt){let L=nt.length;for(;--L>=0;){const Pt=L;let ot=L-1;ot<0&&(ot=nt.length-1);for(let yt=0,ut=h+m*2;yt<ut;yt++){const It=G*yt,_t=G*(yt+1),C=lt+Pt+It,T=lt+ot+It,V=lt+ot+_t,j=lt+Pt+_t;Dt(C,T,V,j)}}}function tt(nt,lt,L){c.push(nt),c.push(lt),c.push(L)}function vt(nt,lt,L){Nt(nt),Nt(lt),Nt(L);const Pt=s.length/3,ot=M.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Zt(ot[0]),Zt(ot[1]),Zt(ot[2])}function Dt(nt,lt,L,Pt){Nt(nt),Nt(lt),Nt(Pt),Nt(lt),Nt(L),Nt(Pt);const ot=s.length/3,yt=M.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);Zt(yt[0]),Zt(yt[1]),Zt(yt[3]),Zt(yt[1]),Zt(yt[2]),Zt(yt[3])}function Nt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Zt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Lx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ja[s.type]().fromJSON(s)),new wc(i,t.options)}}const Px={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,c),new rt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-u),new rt(f,1-g),new rt(x,1-p)]:[new rt(a,1-c),new rt(h,1-u),new rt(d,1-g),new rt(m,1-p)]}};function Lx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tc extends Ec{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tc(t.radius,t.detail)}}class Sn extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const M=[],_=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const b=R/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const _=h[p][M+1],v=h[p][M],R=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&d.push(_,v,b),(p!==i-1||c<Math.PI)&&d.push(v,R,b)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ys extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dx extends Ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class je extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wo extends je{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vu extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Xo=new Wt,th=new I,eh=new I;class _u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nh=new Wt,Ls=new I,qo=new I;class Ix extends _u{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ls),qo.copy(i.position),qo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qo),i.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh)}}class Mu extends vu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ix}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ux extends _u{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nx extends vu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ux}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ih();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ih(){return performance.now()}const sh=new Wt;class Ox{constructor(t,e,i=0,s=1/0){this.ray=new gc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(t,e=!0,i=[]){return tc(t,this,i,e),i.sort(rh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)tc(t[s],this,i,e);return i.sort(rh),i}}function rh(n,t){return n.distance-t.distance}function tc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)tc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function yu(n){if(!Number.isInteger(n)||n<1)throw new Error("createFrameSampler needs an integer capacity of at least 1");const t=new Float64Array(n),e=new Float64Array(n);let i=0,s=0,r=0;const o=l=>{let h=0,u=i;for(;h<u;){const f=h+u>>>1;(e[f]??0)<l?h=f+1:u=f}return h},a=l=>i===0?0:e[Math.min(i,Math.max(1,Math.ceil(l*i)))-1]??0,c=()=>i===0?0:r/i;return{push(l){if(!Number.isFinite(l))return;if(i===n){const u=t[s]??0,f=o(u);e.copyWithin(f,f+1,i),i--,r-=u}t[s]=l,s=(s+1)%n;const h=o(l);if(e.copyWithin(h+1,h,i),e[h]=l,i++,r+=l,s===0){r=0;for(let u=0;u<i;u++)r+=t[u]??0}},quantile:a,mean:c,stats(l={count:0,mean:0,p50:0,p95:0,p99:0,min:0,max:0}){return l.count=i,l.mean=c(),l.p50=a(.5),l.p95=a(.95),l.p99=a(.99),l.min=a(0),l.max=a(1),l},reset(){i=0,s=0,r=0},get count(){return i},capacity:n,get last(){return i===0?0:t[(s+n-1)%n]??0}}}const zx=n=>1e3/n.targetFps,Bx={p50:.5,p95:.95,p99:.99};function kx({levels:n,targetMs:t,targetFps:e,performance:i,downAfter:s=3,upAfter:r=6,hysteresis:o=.2,window:a=30,statistic:c="p95",maxBackoff:l=16,start:h=0,onChange:u=null}){const f=n??i?.quality??[];if(f.length===0)throw new Error("createQualityGovernor needs at least one quality level");const d=e??i?.targetFps,g=t??(d?1e3/d:NaN);if(!(g>0&&Number.isFinite(g)))throw new Error("createQualityGovernor needs a positive targetMs or targetFps");const x=yu(a),m=f.map(()=>1),p=g*(1-o);let M=Math.min(f.length-1,Math.max(0,Math.trunc(h))),_=0,v=0,R=0,b=!1;const E=()=>f[M],w=(P,N)=>{!N&&b&&R<=s+r&&(m[M]=Math.min(l,(m[M]??1)*2)),M=P,b=N,_=v=R=0,u?.(E(),M)},y=P=>(R++,P>g?(_++,v=0):P<p?(v++,_=0):_=v=0,_>=s&&M<f.length-1?w(M+1,!1):M>0&&v>=r*(m[M-1]??1)&&w(M-1,!0),E()),S=()=>{m.fill(1),x.reset(),_=v=R=0,b=!1};return{get level(){return E()},get index(){return M},levels:f,targetMs:g,frame(P){if(x.push(P),x.count<a)return E();const N=c==="mean"?x.mean():x.quantile(Bx[c]);return x.reset(),y(N)},judge:y,set(P){const N=typeof P=="number"?P:f.indexOf(P);!Number.isInteger(N)||N<0||N>=f.length||(S(),N!==M&&w(N,!1))},reset:S}}function io(n){return Number.isFinite(n)?Math.trunc(n)>>>0:0}function $s(n){return Hx(io(n)^2654435769)}function Hx(n){let t=n;const e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,int(i,s){const r=Math.ceil(Math.min(i,s)),o=Math.floor(Math.max(i,s));return r+Math.floor(e()*(o-r+1))},range(i,s){return i+e()*(s-i)},pick(i){if(i.length===0)throw new Error("pick() needs at least one item");return i[Math.floor(e()*i.length)]},bool(i=.5){return e()<i},state(){return t}}}function bn(n,t){let e=2166136261^io(n);for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function An(n=1){const t=(s,r,o)=>{let a=Math.imul(s,374761393)+Math.imul(r,668265263)+Math.imul(o+n,982451653)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},e=(s,r,o=0,a=0)=>{const c=Math.floor(s),l=Math.floor(r),h=s-c,u=r-l,f=_=>a?(_%a+a)%a:_,d=t(f(c),f(l),o),g=t(f(c+1),f(l),o),x=t(f(c),f(l+1),o),m=t(f(c+1),f(l+1),o),p=h*h*(3-2*h),M=u*u*(3-2*u);return d+(g-d)*p+(x-d)*M+(d-g-x+m)*p*M};return{hash:t,value:e,fbm:(s,r,o=0,a=5,c=0)=>{let l=0,h=.5,u=1,f=0;for(let d=0;d<a;d++)l+=h*e(s*u,r*u,o+d*17,c*u),f+=h,h*=.5,u*=2;return l/f}}}const Te=(n,t,e)=>Math.min(e,Math.max(t,n)),te=(n,t,e)=>n+(t-n)*e;function Kt(n,t,e){const i=Te((e-n)/(t-n),0,1);return i*i*(3-2*i)}const Qn=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ke=(n,t)=>t>0?1-Math.exp(-n/t):1,Su={chase:{name:"Chase",kind:"follow",distance:6.2,height:1.9,lookAhead:4,lookHeight:1,lag:.14,fov:[60,74],recenter:1,pitch:[-.35,.5]},shoulder:{name:"Third person",kind:"orbit",distance:3.4,height:1.55,shoulder:.45,lag:.07,fov:[60,66],pitch:[-1,.75],recenter:2}},Xi=n=>n.kind==="mount";function Gx(n,{views:t=[Su.chase],start:e=0,ground:i=null,occlude:s=null,near:r={outside:.25,inside:.05},onChange:o=null}={}){if(t.length===0)throw new Error("createCameraRig needs at least one view");let a=Te(e,0,t.length-1),c=0,l=0,h=0,u=1,f=n.fov,d=null,g=null,x=1,m=!0;const p=new I,M=new I,_=new I,v=new I,R=new I,b=new I,E=new I,w=new I,y=new I,S=new Ei,P=new I,N=G=>t[G],D=G=>{n.near=Xi(G)?r.inside:r.outside,n.updateProjectionMatrix()};D(N(a));function z(G){const H=typeof G=="number"?(G%t.length+t.length)%t.length:t.findIndex(q=>q.name===G);if(H<0||H===a)return;const F=N(a),U=N(H);!Xi(F)&&!Xi(U)?(x=0,p.copy(_).sub(R),M.copy(v).sub(R)):x=1,a=H,c=0,l=0,g=null,m=!0,D(U),o?.(U,H)}function $(G,H,F={x:0,y:0}){const U=N(a),q=H.object;q.updateWorldMatrix(!0,!1),R.setFromMatrixPosition(q.matrixWorld),P.set(0,0,1).applyQuaternion(q.getWorldQuaternion(S));const J=Math.atan2(P.x,P.z),ct=H.speed??0,Ct=H.topSpeed??1,Y=Xi(U)&&U.free===!0;h=Math.abs(F.x)+Math.abs(F.y)>1e-5?0:h+G,d??=J,m&&(Y&&(c=J),m=!1),d+=Qn(J-d)*Ke(G,U.kind==="follow"||U.kind==="orbit"?U.lag:.12);let Q=J;if(U.kind==="orbit"?(g??=J,g-=F.x,h>(U.recenter??1/0)&&ct>.5&&(g+=Qn(J-g)*Ke(G,.6)),Q=g):Y?c-=F.x:c=Te(c-F.x,-((Xi(U)?U.yaw:void 0)??1.5),(Xi(U)?U.yaw:void 0)??1.5),l=Te(l-F.y,U.pitch?.[0]??-1.2,U.pitch?.[1]??1.2),!Y&&U.kind!=="orbit"&&h>(U.recenter??1/0)){const st=Ke(G,.35);c-=c*st,l-=l*st}if(U.kind==="mount"){const st=H.mounts?.[U.mount]??{x:0,y:1.6,z:0};_.set(st.x,st.y,st.z),(H.mountObject??q).localToWorld(_);const tt=Y?c:J+c;Q=tt,v.set(Math.sin(tt)*Math.cos(l),Math.sin(l),Math.cos(tt)*Math.cos(l)).multiplyScalar(U.lookAhead).add(_)}else if(U.kind==="orbit"){const st=g??J;b.copy(R).y+=U.height,E.set(-Math.cos(st),0,Math.sin(st)),w.set(-Math.sin(st)*Math.cos(l),-Math.sin(l),-Math.cos(st)*Math.cos(l)),_.copy(b).addScaledVector(E,U.shoulder);let tt=U.distance;const vt=s?.(_,w,U.distance);vt!=null&&(tt=Math.max(.4,vt-.2)),u=tt<u*U.distance?tt/U.distance:u+(1-u)*Ke(G,.3),v.copy(_).addScaledVector(w,-4),_.addScaledVector(w,U.distance*Math.min(u,tt/U.distance))}else if(U.kind==="fixed")_.set(R.x,R.y+Math.sin(U.angle)*U.distance,R.z-Math.cos(U.angle)*U.distance),v.copy(R),Q=0;else{const st=d+c,tt=U.distance+ct*.02;if(Q=J+c,_.set(R.x-Math.sin(st)*tt,R.y+U.height+Math.sin(-l)*tt*.6,R.z-Math.cos(st)*tt),v.set(R.x+Math.sin(d)*U.lookAhead+(H.velocity?.x??0)*.06,R.y+U.lookHeight,R.z+Math.cos(d)*U.lookAhead+(H.velocity?.z??0)*.06),s){y.copy(_).sub(v).normalize();const vt=_.distanceTo(v),Dt=s(v,y,vt);Dt!==null&&Dt<vt&&_.copy(v).addScaledVector(y,Math.max(.6,Dt-.25))}}if(i&&U.kind!=="mount"&&(_.y=Math.max(_.y,i(_.x,_.z)+.35)),x<1){x=Math.min(1,x+G/.35);const st=Kt(0,1,x);_.sub(R).lerp(p,1-st).add(R),v.sub(R).lerp(M,1-st).add(R)}return n.position.copy(_),n.up.set(0,1,0),n.lookAt(v),f+=(U.fov[0]+(U.fov[1]-U.fov[0])*Te(ct/Ct,0,1)-f)*Ke(G,.3),Math.abs(n.fov-f)>.01&&(n.fov=f,n.updateProjectionMatrix()),{view:U,heading:Q,pitch:l}}return{get view(){return N(a)},get index(){return a},views:t,setView:z,next:()=>z(a+1),update:$}}class Vx extends Error{constructor(t){super(`Invalid game contracts:
- ${t.join(`
- `)}`),this.problems=t,this.name="ContractError"}problems}const hi=n=>typeof n=="number"&&Number.isFinite(n)&&n>0,oh=new Set(["+x","-x","+y","-y","+z","-z"]);function Wx(n){const t=[];(!n.name||typeof n.name!="string")&&t.push("name must be a non-empty string");const e=n.spatial;["meter","pixel","tile"].includes(e.unit)||t.push(`spatial.unit "${e.unit}" must be meter, pixel or tile`),oh.has(e.up)||t.push(`spatial.up "${e.up}" is not an axis`),e.forward!==void 0&&!oh.has(e.forward)&&t.push(`spatial.forward "${e.forward}" is not an axis`),e.forward!==void 0&&e.forward.slice(1)===e.up.slice(1)&&t.push("spatial.forward must not lie on the up axis"),e.ground==="xz"&&e.up.slice(1)!=="y"&&t.push('spatial.ground "xz" needs up on the y axis'),e.unit==="tile"&&!hi(e.tileSizePx)&&t.push("spatial.tileSizePx is required and positive when unit is tile"),e.pixelsPerMeter!==void 0&&!hi(e.pixelsPerMeter)&&t.push("spatial.pixelsPerMeter must be positive");for(const[o,a]of Object.entries(e.scales??{}))hi(a)||t.push(`spatial.scales.${o} must be a positive size`);if(e.bounds){const{min:o,max:a}=e.bounds;o.length!==a.length&&t.push("spatial.bounds min and max must have the same length"),o.forEach((c,l)=>{c<(a[l]??-1/0)||t.push(`spatial.bounds min[${l}] must be below max[${l}]`)})}const i=n.simulation;(!Number.isInteger(i.hz)||i.hz<10||i.hz>1e3)&&t.push(`simulation.hz ${i.hz} must be an integer from 10 to 1000`),i.maxStepsPerFrame!==void 0&&(!Number.isInteger(i.maxStepsPerFrame)||i.maxStepsPerFrame<1)&&t.push("simulation.maxStepsPerFrame must be a positive integer"),i.order.length===0&&t.push("simulation.order must name at least one system"),new Set(i.order).size!==i.order.length&&t.push("simulation.order has duplicate systems");for(const[o,a]of Object.entries(i.owners??{}))i.order.includes(a)||t.push(`simulation.owners.${o} names "${a}", which is not in simulation.order`);for(const[o,a]of Object.entries(e.transformOwners??{}))!i.order.includes(a)&&a!=="presentation"&&t.push(`spatial.transformOwners.${o} names "${a}", which is neither a simulation system nor "presentation"`);const s=n.interaction;if(s){for(const[o,a]of Object.entries(s.actions))/^[a-z][A-Za-z0-9]*$/.test(o)||t.push(`interaction action "${o}" must be lowerCamelCase`),a.devices.length===0&&t.push(`interaction action "${o}" has no device`);s.minTouchTargetPx!==void 0&&s.minTouchTargetPx<24&&t.push("interaction.minTouchTargetPx below 24 px is not reliably tappable")}const r=n.performance;if(r){(!hi(r.targetFps)||r.targetFps>240)&&t.push("performance.targetFps must be in (0, 240]"),hi(r.simulationBudgetMs)?hi(r.targetFps)&&r.simulationBudgetMs>=1e3/r.targetFps&&t.push("performance.simulationBudgetMs must leave frame time for rendering"):t.push("performance.simulationBudgetMs must be positive"),r.targetHardware||t.push("performance.targetHardware must describe the slowest supported device");for(const o of["maxDrawCalls","maxTriangles","textureMemoryMB"])r[o]!==void 0&&!hi(r[o])&&t.push(`performance.${o} must be positive`)}if(n.events){new Set(n.events).size!==n.events.length&&t.push("events has duplicate names");for(const o of n.events)/^[a-z][A-Za-z0-9.:-]*$/.test(o)||t.push(`event "${o}" must start with a lowercase letter`)}return t}function bu(n){if(n&&typeof n=="object"&&!Object.isFrozen(n)){Object.freeze(n);for(const t of Object.values(n))bu(t)}return n}function Xx(n){const t=Wx(n);if(t.length>0)throw new Vx(t);return bu(n)}const qx=n=>1/n.simulation.hz,so=(n,t)=>t<=0?0:Math.max(1,Math.round(t/1e3*n.simulation.hz));function Yx(n,t){const e=[],i=1e3/n.targetFps;return t.frameMs!==void 0&&t.frameMs>i&&e.push(`frame ${t.frameMs.toFixed(2)} ms > ${i.toFixed(2)} ms`),t.simulationMs!==void 0&&t.simulationMs>n.simulationBudgetMs&&e.push(`simulation ${t.simulationMs.toFixed(2)} ms > ${n.simulationBudgetMs} ms`),t.drawCalls!==void 0&&n.maxDrawCalls!==void 0&&t.drawCalls>n.maxDrawCalls&&e.push(`draw calls ${t.drawCalls} > ${n.maxDrawCalls}`),t.triangles!==void 0&&n.maxTriangles!==void 0&&t.triangles>n.maxTriangles&&e.push(`triangles ${t.triangles} > ${n.maxTriangles}`),t.textureMemoryMB!==void 0&&n.textureMemoryMB!==void 0&&t.textureMemoryMB>n.textureMemoryMB&&e.push(`texture memory ${t.textureMemoryMB} MB > ${n.textureMemoryMB} MB`),{ok:e.length===0,overruns:e}}function $x({seed:n=1,maxOffset:t=1,maxAngle:e=.05,decay:i=1,frequency:s=18,exponent:r=2,reducedMotion:o=!1}={}){const a=An(bn(n,"shake")),c={x:0,y:0,angle:0};let l=0,h=0,u=o;const f=d=>a.value(h*s,0,d)*2-1;return{get trauma(){return l},get reducedMotion(){return u},set reducedMotion(d){u=d},add(d){l=Te(l+d,0,1)},update(d){h+=d,l=Math.max(0,l-i*d);const g=u?0:l**r;return c.x=g===0?0:g*t*f(0),c.y=g===0?0:g*t*f(1),c.angle=g===0?0:g*e*f(2),c},reset(){l=0,h=0,c.x=c.y=c.angle=0}}}const ah={onFoot:{axes:{moveX:{keys:[["KeyA","ArrowLeft"],["KeyD","ArrowRight"]],pad:{axis:0},touch:"stickX"},moveY:{keys:[["KeyS","ArrowDown"],["KeyW","ArrowUp"]],pad:{axis:1,invert:!0},touch:"stickY"}},look:{mouse:.0022,touch:.006,pad:{x:2,y:3,speed:2.6},invertY:!1}}};function ec(n,t,e=.15){const i=Math.hypot(n,t);if(i<=e)return[0,0];const s=Math.min(1,(i-e)/(1-e))/i;return[n*s,t*s]}function Zx(){return{keys:new Set,taps:new Set,mouse:new Set,mouseTaps:new Set,look:{x:0,y:0},wheel:0,pad:null,touch:{stick:{x:0,y:0},held:new Set,taps:new Set,look:{x:0,y:0}}}}function jx(n,t){return n===void 0?0:n==="stickX"?t.touch.stick.x:n==="stickY"?t.touch.stick.y:t.touch.held.has(n)||t.touch.taps.has(n)?1:0}function Kx(n,t){return!n||!t?0:"axis"in n?(t.axes[n.axis]??0)*(n.invert?-1:1):t.buttons[n.button]??0}function Jx(n,t){const e=(o=[])=>o.some(a=>t.keys.has(a)||t.taps.has(a)),i=(o=[])=>o.some(a=>t.mouse.has(a)||t.mouseTaps.has(a)),s={};for(const[o,a]of Object.entries(n.axes??{})){let c=0;a.keys&&(c+=(e(a.keys[1])?1:0)-(e(a.keys[0])?1:0)),a.mouse&&(c+=(i([a.mouse[1]])?1:0)-(i([a.mouse[0]])?1:0)),c+=Kx(a.pad,t.pad)+jx(a.touch,t)*(a.touchInvert?-1:1),s[o]=Te(c,-1,1)}const r=new Set;for(const[o,a]of Object.entries(n.buttons??{})){const c=t.pad!==null&&(a.pad??[]).some(h=>(t.pad?.buttons[h]??0)>.5),l=a.touch!==void 0&&(t.touch.held.has(a.touch)||t.touch.taps.has(a.touch));(e(a.keys)||i(a.mouse)||c||l)&&r.add(o)}return{axes:s,held:r}}function Qx(n,t,e){const i=n.look??{},s=i.invertY?-1:1,r=t.pad&&i.pad?[t.pad.axes[i.pad.x]??0,t.pad.axes[i.pad.y]??0]:[0,0],o=(i.pad?.speed??0)*e;return{x:t.look.x*(i.mouse??0)+t.touch.look.x*(i.touch??0)+(r[0]??0)*o,y:(t.look.y*(i.mouse??0)+t.touch.look.y*(i.touch??0)+(r[1]??0)*o)*s,wheel:t.wheel}}const ch=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],tv=["LS X","LS Y","RS X","RS Y"],ev={ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Space:"Space",Escape:"Esc",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",Enter:"Enter",Tab:"Tab"};function lh(n){return ev[n]??n.replace(/^Key|^Digit/,"")}function nv(n,t,e,i={}){const s=n.axes?.[t],r=n.buttons?.[t],o=s??r;if(!o)return t;if(e==="gamepad"){if(s?.pad)return"axis"in s.pad?tv[s.pad.axis]??`Axis ${s.pad.axis}`:ch[s.pad.button]??`B${s.pad.button}`;const c=r?.pad?.[0];return c===void 0?t:ch[c]??`B${c}`}if(e==="touch")return o.touch&&i[o.touch]||t;if(s?.keys)return[s.keys[0][0],s.keys[1][0]].filter(c=>!!c).map(lh).join("/")||t;const a=r?.keys?.[0];return a?lh(a):t}function iv(n){return{w:n.width??n.size??72,h:n.height??n.size??72,x:n.left!==void 0?{from:"left",px:n.left}:{from:"right",px:n.right??24},y:n.top!==void 0?{from:"top",px:n.top}:{from:"bottom",px:n.bottom??24}}}const sv=`
.gdi-root{position:fixed;inset:0;z-index:20;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;display:none}
.gdi-root.on{display:block}
.gdi-btn{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.45);color:#fff;font:700 14px system-ui,sans-serif;letter-spacing:.06em;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);box-sizing:border-box;transition:transform .06s,background .06s}
.gdi-btn.pedal{border-radius:18px}
.gdi-btn.down{background:rgba(255,255,255,.4);transform:scale(.94)}
.gdi-base{position:absolute;width:128px;height:128px;margin:-64px 0 0 -64px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);display:none;pointer-events:none}
.gdi-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.45)}`;function rv(n,t,e){const i=document.createElement("style");i.textContent=sv,document.head.append(i);const s=document.createElement("div");s.className="gdi-root";const r=document.createElement("div"),o=document.createElement("div");r.className="gdi-base",o.className="gdi-knob",r.append(o),s.append(r);const a=u=>`env(safe-area-inset-${u}, 0px)`;for(const u of t.buttons??[]){const f=document.createElement("div");f.className=`gdi-btn${u.shape==="pedal"?" pedal":""}`,f.dataset.id=u.id,f.textContent=u.label;const{w:d,h:g,x,y:m}=iv(u);Object.assign(f.style,{width:`${d}px`,height:`${g}px`}),f.style[x.from]=`calc(${x.px}px + ${a(x.from)})`,f.style[m.from]=`calc(${m.px}px + ${a(m.from)})`,s.append(f)}document.body.append(s);const c=t.stickRadius??56,l=new Map;s.addEventListener("pointerdown",u=>{if(u.pointerType==="mouse")return;u.preventDefault(),e(),s.setPointerCapture(u.pointerId);const f=u.target?.closest?.(".gdi-btn");if(f){const d=f.dataset.id??"";n.touch.held.add(d),n.touch.taps.add(d),f.classList.add("down"),navigator.vibrate?.(8),l.set(u.pointerId,{kind:"button",el:f})}else t.stick&&u.clientX<innerWidth*.45&&![...l.values()].some(d=>d.kind==="stick")?(l.set(u.pointerId,{kind:"stick",x0:u.clientX,y0:u.clientY}),Object.assign(r.style,{display:"block",left:`${u.clientX}px`,top:`${u.clientY}px`}),o.style.transform="translate(0px,0px)"):t.look&&l.set(u.pointerId,{kind:"look",x:u.clientX,y:u.clientY})}),s.addEventListener("pointermove",u=>{const f=l.get(u.pointerId);if(f)if(f.kind==="stick"){let d=u.clientX-f.x0,g=u.clientY-f.y0;const x=Math.hypot(d,g);x>c&&(d*=c/x,g*=c/x);const[m,p]=ec(d/c,g/c,.12);n.touch.stick.x=m,n.touch.stick.y=t.stick==="x"?0:-p,o.style.transform=`translate(${d}px,${t.stick==="x"?0:g}px)`}else f.kind==="look"&&(n.touch.look.x+=u.clientX-f.x,n.touch.look.y+=u.clientY-f.y,f.x=u.clientX,f.y=u.clientY)});const h=u=>{const f=l.get(u);f&&(l.delete(u),f.kind==="button"?[...l.values()].some(g=>g.kind==="button"&&g.el===f.el)||(n.touch.held.delete(f.el.dataset.id??""),f.el.classList.remove("down")):f.kind==="stick"&&(n.touch.stick.x=n.touch.stick.y=0,r.style.display="none"))};for(const u of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(u,f=>h(f.pointerId));return s.addEventListener("contextmenu",u=>u.preventDefault()),{show(u){s.classList.toggle("on",u)},release(){for(const u of[...l.keys()])h(u)},remove(){s.remove(),i.remove()}}}function ov({element:n=document.body,bindings:t,touchLayout:e=null,mouseLook:i="lock",onDevice:s=null}){const r=Zx();let o=e&&matchMedia("(pointer: coarse)").matches?"touch":"keyboard",a=new Set,c=-1e9;const l=new Set;for(const w of Object.values(t.axes??{}))for(const y of w.keys?.flat()??[])l.add(y);for(const w of Object.values(t.buttons??{}))for(const y of w.keys??[])l.add(y);const h=Object.fromEntries((e?.buttons??[]).map(w=>[w.id,w.label])),u=w=>{w!==o&&(o=w,f?.show(w==="touch"),s?.(w))},f=e?rv(r,e,()=>{c=performance.now(),u("touch")}):null;f?.show(o==="touch");const d=w=>y=>{l.has(y.code)&&(y.preventDefault(),!y.repeat&&(w?(r.keys.add(y.code),r.taps.add(y.code)):r.keys.delete(y.code),u("keyboard")))},g=()=>{r.keys.clear(),r.mouse.clear(),r.touch.held.clear(),r.touch.stick.x=r.touch.stick.y=0,f?.release()},x=w=>{w.pointerType!=="mouse"||performance.now()-c<800||(r.mouse.add(w.button),r.mouseTaps.add(w.button),u("keyboard"),i==="lock"&&t.look?.mouse&&document.pointerLockElement!==n&&n.requestPointerLock?.())},m=w=>{w.pointerType==="mouse"&&r.mouse.delete(w.button)},p=w=>{const y=document.pointerLockElement===n;(i==="lock"&&y||i==="drag"&&r.mouse.size>0)&&(r.look.x+=w.movementX,r.look.y+=w.movementY)},M=w=>{r.wheel+=Math.sign(w.deltaY),w.preventDefault()},_=()=>{document.hidden&&g()},v=w=>w.preventDefault(),R=d(!0),b=d(!1);addEventListener("keydown",R),addEventListener("keyup",b),addEventListener("blur",g),document.addEventListener("visibilitychange",_),n.addEventListener("pointerdown",x),addEventListener("pointerup",m),document.addEventListener("mousemove",p),n.addEventListener("wheel",M,{passive:!1}),n.addEventListener("contextmenu",v);const E=()=>{const w=[...navigator.getGamepads?.()??[]].find(D=>!!D);if(!w){r.pad=null;return}const[y,S]=ec(w.axes[0]??0,w.axes[1]??0),[P,N]=ec(w.axes[2]??0,w.axes[3]??0);r.pad={axes:[y,S,P,N],buttons:w.buttons.map(D=>D.value)},(Math.hypot(y,S)+Math.hypot(P,N)>.3||r.pad.buttons.some(D=>D>.5))&&u("gamepad")};return{get device(){return o},raw:r,sample(){E();const{axes:w,held:y}=Jx(t,r),S=new Set([...y].filter(N=>!a.has(N))),P=new Set([...a].filter(N=>!y.has(N)));return a=y,r.taps.clear(),r.mouseTaps.clear(),r.touch.taps.clear(),{axes:w,held:y,pressed:S,released:P,device:o}},takeLook(w){const y=Qx(t,r,w);return r.look.x=r.look.y=r.touch.look.x=r.touch.look.y=0,r.wheel=0,y},prompt:w=>nv(t,w,o,h),dispose(){removeEventListener("keydown",R),removeEventListener("keyup",b),removeEventListener("blur",g),document.removeEventListener("visibilitychange",_),n.removeEventListener("pointerdown",x),removeEventListener("pointerup",m),document.removeEventListener("mousemove",p),n.removeEventListener("wheel",M),n.removeEventListener("contextmenu",v),f?.remove()}}}class av{constructor(t=60,e=5){this.hz=t,this.maxStepsPerFrame=e}hz;maxStepsPerFrame;acc=0;advance(t){this.acc+=Math.min(t,250);const e=1e3/this.hz;let i=0;for(;this.acc>=e&&i<this.maxStepsPerFrame;)this.acc-=e,i++;return i===this.maxStepsPerFrame&&(this.acc=0),i}get alpha(){return Math.min(.999,this.acc*this.hz/1e3)}reset(){this.acc=0}}function cv({hz:n=60,maxStepsPerFrame:t=5,tick:e,render:i}){const s=new av(n,t);let r=performance.now(),o=0,a=!0;const c=l=>{if(!a)return;const h=l-r;r=l;for(let u=s.advance(h);u>0;u--)e();i(s.alpha,Math.min(.1,h/1e3)),o=requestAnimationFrame(c)};return o=requestAnimationFrame(c),{stop(){a=!1,cancelAnimationFrame(o)}}}function Eu(n){const t=()=>{document.hidden&&n()};return document.addEventListener("visibilitychange",t),addEventListener("blur",n),()=>{document.removeEventListener("visibilitychange",t),removeEventListener("blur",n)}}const hh=["pointerdown","touchend","keydown"];function lv(n,t=window){const e=()=>{for(const i of hh)t.removeEventListener(i,e);n()};for(const i of hh)t.addEventListener(i,e)}function hv(n,{name:t="__game",flag:e="dev"}={}){return new URLSearchParams(location.search).has(e)?(globalThis[t]=n,!0):!1}const wu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uv=new _c(-1,1,1,-1,0,1);class fv extends _e{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const dv=new fv;class Ac{constructor(t){this._mesh=new ee(dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Tu extends xs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ac(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class uh extends xs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class pv extends xs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tu(wu),this.copyPass.material.blending=Bn,this.clock=new Fx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uh!==void 0&&(o instanceof uh?i=!0:o instanceof pv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const gv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xv extends xs{constructor(){super();const t=gv;this.uniforms=Vs.clone(t.uniforms),this.material=new Dx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ac(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vv extends xs{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const _v={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class cs extends xs{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new on(r,o,{type:yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new on(r,o,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=_v;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=wu;this.copyUniforms=Vs.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wt,this.oldClearAlpha=1,this.basic=new Ti,this.fsQuad=new Ac(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}cs.BlurDirectionX=new rt(1,0);cs.BlurDirectionY=new rt(0,1);const Ve=(n,t)=>typeof n=="object"&&n!==null&&n[t]===!0,Au=n=>typeof n=="object"&&n!==null&&typeof n.dispose=="function";function Mv({textures:n=!0,keep:t=[]}){const e=new Set(t),i={geometries:0,materials:0,textures:0,renderTargets:0,others:0,skipped:0},s=(l,h)=>{e.has(l)||(e.add(l),l.dispose(),i[h]++)},r=l=>{Ve(l,"isTexture")&&(Ve(l,"isRenderTargetTexture")?e.has(l)||(e.add(l),i.skipped++):s(l,"textures"))},o=l=>{if(!e.has(l)&&(s(l,"materials"),!!n)){for(const h of Object.values(l))r(h);for(const h of Object.values(l.uniforms??{})){const u=h?.value;Array.isArray(u)?u.forEach(r):r(u)}}},a=l=>l.traverse(h=>{const{geometry:u,material:f}=h;Ve(u,"isBufferGeometry")&&!Ve(h,"isSprite")&&s(u,"geometries"),Array.isArray(f)?f.forEach(o):Ve(f,"isMaterial")&&o(f),(Ve(h,"isInstancedMesh")||Ve(h,"isLight")&&h.shadow)&&s(h,"others");const d=h.skeleton;d&&s(d,"others"),n&&Ve(h,"isScene")&&(r(h.background),r(h.environment))}),c=l=>{Array.isArray(l)?l.forEach(c):Ve(l,"isObject3D")?a(l):Ve(l,"isMaterial")?o(l):Ve(l,"isBufferGeometry")?s(l,"geometries"):Ve(l,"isTexture")?r(l):Ve(l,"isRenderTarget")?s(l,"renderTargets"):Au(l)&&s(l,"others")};return{counts:i,any:c}}function Ru(n={}){const t=new Set,e=[...n.keep??[]];return{track(i){if(i==null)return i;if(!(Array.isArray(i)||["isObject3D","isMaterial","isBufferGeometry","isTexture","isRenderTarget"].some(r=>Ve(i,r)))&&!Au(i))throw new TypeError("track() needs a three.js resource, an Object3D or an object with dispose()");return t.add(i),i},untrack(i){t.delete(i)},get size(){return t.size},dispose(){const i=Mv({textures:n.textures??!0,keep:e});for(const s of t)i.any(s);return t.clear(),i.counts}}}function Kn(n,t,e){const i=(n%360+360)%360,s=r=>{const o=(r+i/60)%6;return e-e*t*Math.max(0,Math.min(o,4-o,1))};return new wt().setRGB(s(5),s(3),s(1),Be)}const fh=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,dh=(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),ph=n=>{const t=Math.hypot(n.x,n.y,n.z);return{x:n.x/t,y:n.y/t,z:n.z/t}},Yo=(n,t)=>({x:n.x+t.x,y:n.y+t.y,z:n.z+t.z});function yv({focus:n,ahead:t,sunDirection:e,distance:i,texel:s}){const r=Yo(n,{x:e.x*i,y:e.y*i,z:e.z*i}),o=ph({x:t.x-r.x,y:t.y-r.y,z:t.z-r.z}),a=dh(o,{x:0,y:1,z:0}),c=Math.hypot(a.x,a.y,a.z)<1e-9?{x:1,y:0,z:0}:ph(a),l=dh(c,o),h=g=>Math.round(g/s)*s-g,u=h(fh(r,c)),f=h(fh(r,l)),d={x:c.x*u+l.x*f,y:c.y*u+l.y*f,z:c.z*u+l.z*f};return{light:Yo(r,d),target:Yo(t,d)}}function Cu(n,t,e,{srgb:i=!0,anisotropy:s=8,repeat:r=!1}={}){const o=document.createElement("canvas");o.width=n,o.height=t;const a=o.getContext("2d");if(!a)throw new Error("2D canvas is not available");e(a,n,t);const c=new Qg(o);return i&&(c.colorSpace=Be),r&&(c.wrapS=c.wrapT=Gr),c.anisotropy=s,c}function vs({size:n=512,sample:t,normalStrength:e=2,anisotropy:i=8}){const s=n*n,r=new Float32Array(s),o=new ImageData(n,n),a=new ImageData(n,n),c=new ImageData(n,n),l=[0,0,0];for(let f=0;f<n;f++)for(let d=0;d<n;d++){const g=f*n+d,x=t(d,f,d/n,f/n);r[g]=x.h,o.data.set([x.r*255,x.g*255,x.b*255,255],g*4),a.data.set([x.rough*255,x.rough*255,x.rough*255,255],g*4)}const h=(f,d)=>r[(d+n)%n*n+(f+n)%n]??0;for(let f=0;f<n;f++)for(let d=0;d<n;d++){const g=(h(d+1,f)-h(d-1,f))*e,x=(h(d,f+1)-h(d,f-1))*e,m=Math.hypot(g,x,1),p=f*n+d;c.data.set([(-g/m*.5+.5)*255,(x/m*.5+.5)*255,(1/m*.5+.5)*255,255],p*4);for(let M=0;M<3;M++)l[M]=(l[M]??0)+(o.data[p*4+M]??0)/255/s}const u=(f,d)=>Cu(n,n,g=>g.putImageData(f,0,0),{srgb:d,anisotropy:i,repeat:!0});return{map:u(o,!0),roughnessMap:u(a,!1),normalMap:u(c,!1),average:new wt().setRGB(l[0]??0,l[1]??0,l[2]??0,Be)}}const Sv=`
uniform vec3 sunDir, zenith, horizon, sunColor; uniform float time, cloudCover; varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++){ v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
void main(){
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  vec3 col = mix(horizon, zenith, pow(h, 0.5));
  float s = max(dot(d, sunDir), 0.0);
  col += sunColor * (pow(s, 6.0) * 0.22 + pow(s, 90.0) * 0.6);
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.12) * 0.9 + vec2(time * 0.004, 0.0);
    float c = fbm(uv);
    float cover = smoothstep(0.74 - 0.22 * cloudCover, 0.74, c) * smoothstep(0.0, 0.18, d.y);
    float lit = smoothstep(-0.12, 0.12, c - fbm(uv + sunDir.xz * 0.06));
    vec3 cloud = mix(vec3(0.42, 0.46, 0.54), vec3(1.05, 1.0, 0.94), lit) * (0.85 + 0.5 * pow(s, 4.0));
    col = mix(col, cloud, cover * 0.92);
  }
  col += sunColor * smoothstep(0.99975, 0.9999, s) * 30.0 * smoothstep(-0.01, 0.02, d.y);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function bv({sunDirection:n,zenith:t=new wt(.13,.27,.62),horizon:e=new wt(.6,.69,.8),sunColor:i=new wt(1,.86,.66),cloudCover:s=1,fog:r=8e-4,sunIntensity:o=3.1,shadowExtent:a=55,exposure:c=.95,environmentIntensity:l=.75,fov:h=60,far:u=3e3,bloom:f={strength:.22,radius:.5,threshold:1.6},vignette:d=.32,quality:g="high",container:x=document.body}){const m=g==="low",p=Ru(),M=p.track,_=new jg({antialias:m,powerPreference:"high-performance"});_.setPixelRatio(Math.min(globalThis.devicePixelRatio??1,m?1:1.5)),_.setSize(innerWidth,innerHeight),_.shadowMap.enabled=!0,_.shadowMap.type=Ph,_.toneMapping=cc,_.toneMappingExposure=c,x.prepend(_.domElement);const v=new Vl,R=new wt(e),b=new Ue({side:Ne,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:n},zenith:{value:new wt(t)},horizon:{value:R},sunColor:{value:new wt(i)},time:{value:0},cloudCover:{value:s}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Sv}),E=u*.85,w=M(new ee(new Sn(E,48,24),b));w.renderOrder=-1,w.frustumCulled=!1,v.add(w),r>0&&(v.fog=new yc(R,r));const y=new Xa(_),S=M(new Vl);S.add(new ee(new Sn(50,32,16),b)),v.environment=M(y.fromScene(S,.02,.1,200)).texture,v.environmentIntensity=l,y.dispose();const P=M(new Nx(new wt(i).lerp(new wt(1,1,1),.5),o));P.castShadow=!0,P.shadow.mapSize.setScalar(m?1024:2048);const N=2*a/P.shadow.mapSize.x;Object.assign(P.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:320}),P.shadow.bias=-4e-4,P.shadow.normalBias=.03,v.add(P,P.target);const D=new Ze(h,innerWidth/innerHeight,.25,u);let z=null;m||(z=M(new mv(_,new on(innerWidth,innerHeight,{samples:4,type:yn}))),z.setPixelRatio(_.getPixelRatio()),z.addPass(M(new vv(v,D))),f&&z.addPass(M(new cs(new rt(innerWidth,innerHeight),f.strength,f.radius,f.threshold))),d>0&&z.addPass(M(new Tu({uniforms:{tDiffuse:{value:null},strength:{value:d}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float strength; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; c.rgb *= 1.0 - strength * dot(d, d) * 2.0; gl_FragColor = c; }"}))),z.addPass(M(new xv)));const $=()=>{D.aspect=innerWidth/innerHeight,D.updateProjectionMatrix(),_.setSize(innerWidth,innerHeight),z?.setSize(innerWidth,innerHeight)};addEventListener("resize",$);const G=b.uniforms.time,H=150;return{renderer:_,scene:v,camera:D,sun:P,canvas:_.domElement,anisotropy:Math.min(8,_.capabilities.getMaxAnisotropy()),render(F,U,q=U){w.position.copy(D.position),w.scale.setScalar(Math.min(1,D.far*.9/E)),G.value+=F;const J=yv({focus:U,ahead:q,sunDirection:n,distance:H,texel:N});P.position.set(J.light.x,J.light.y,J.light.z),P.target.position.set(J.target.x,J.target.y,J.target.z),z?z.render():_.render(v,D)},dispose(){removeEventListener("resize",$),p.dispose(),_.dispose(),_.domElement.remove()}}}const fn={chin:.87,shoulder:.818,elbow:.63,wrist:.485,fingertip:.377,hip:.53,knee:.285,ankle:.039,shoulderWidth:.259,hipWidth:.191,footLength:.152},Ev={realistic:{heads:7.5,build:1},heroic:{heads:8,build:1.12},stylized:{heads:6,build:1.05},compact:{heads:4,build:1.15},chibi:{heads:2.5,build:1.25}};function Rc({height:n=1.75,style:t="realistic",heads:e,build:i}={}){const s=Ev[t],r=n,o=e??s.heads,a=i??s.build,c=r/o,l=r-c,h=x=>x/fn.chin*l,u={top:r,eye:r-c*.48,chin:l,neck:l+c*.08,shoulder:h(fn.shoulder),elbow:h(fn.elbow),wrist:h(fn.wrist),fingertip:h(fn.fingertip),hip:h(fn.hip),knee:h(fn.knee),ankle:h(fn.ankle)},f=fn.shoulderWidth*r*a,d=fn.hipWidth*r*a,g=x=>Math.max(x*r*a,c*.14);return{height:r,heads:o,head:c,y:u,shoulderWidth:f,hipWidth:d,headSize:{w:c*.7,h:c,d:c*.85},radius:{upperArm:g(.026),forearm:g(.021),thigh:g(.044),shin:g(.031),neck:g(.03)},chest:{w:f*.82,d:.13*r*a},shoulderX:f/2-g(.026),hipX:d*.27,footLength:Math.max(fn.footLength*r,c*.8),capsule:{radius:Math.max(.25,f*.66),height:r}}}const ro=n=>Kt(2,3.5,n),wv=n=>Kt(.05,.5,n)*te(.42,.85,ro(n));function Pu(n,t){return Math.max(.3,4*n.y.hip*Math.sin(wv(t))*(1+.35*ro(t)))}function Lu(n,t,e,i){return(n+e*i/Pu(t,e))%1}function Du(n,t,e,i=0,s=()=>0){const r=ro(e),o=Kt(.05,.5,e),a=n.y.hip-n.radius.thigh*.5,c=a-n.y.knee,l=n.y.knee-n.y.ankle,h=(c+l)*.999,u=E=>({...E,y:E.y+s(E.z),pitch:E.pitch+Math.atan((s(E.z+.05)-s(E.z-.05))/.1)}),f=u(mh(n,t,e)),d=u(mh(n,t+.5,e)),g=E=>E.y+Math.sqrt(Math.max(0,h*h-E.z*E.z))-a,x=Math.min(0,g(f),g(d))-.04*r,m=a+x,p=E=>{const w=Te(Math.hypot(E.z,m-E.y),1e-4,c+l-1e-4),y=Math.atan2(E.z,m-E.y),S=Math.acos(Te((c*c+w*w-l*l)/(2*c*w),-1,1)),P=Math.PI-Math.acos(Te((c*c+l*l-w*w)/(2*c*l),-1,1)),N=-(y+S);return{hip:N,knee:P,ankle:-E.pitch-N-P}},M=p(f),_=p(d),v=t*Math.PI*2,R=o*te(.3,.85,r),b=-(.15+te(.15,1.3,r)*o);return{pelvisY:x,torsoPitch:o*te(.04,.2,r)+.012*Math.sin(i*1.7)*(1-o),torsoYaw:-Math.cos(v)*.1*o,hipL:M.hip,hipR:_.hip,kneeL:M.knee,kneeR:_.knee,ankleL:M.ankle,ankleR:_.ankle,shoulderL:Math.cos(v)*R,shoulderR:-Math.cos(v)*R,elbowL:b,elbowR:b,armSpread:.07}}function mh(n,t,e){const i=ro(e),s=Kt(.05,.5,e),r=Pu(n,e),o=te(.6,.26,i),a=o*r/2,c=te(.1,.14,i),l=n.y.ankle,h=n.footLength*.2,u=n.footLength*.8,f=.25*s,d=te(.6,.9,i)*s,g=(R,b,E)=>[R*Math.cos(E)-b*Math.sin(E),R*Math.sin(E)+b*Math.cos(E)],x=R=>{const b=(a*(1-2*R)-c)*s;if(R<.15){const E=f*(1-Kt(0,.15,R)),[w,y]=g(-h,-l,E);return{z:b-h-w,y:-y,pitch:E}}if(R>.55){const E=-d*Kt(.55,1,R),[w,y]=g(u,-l,E);return{z:b+u-w,y:-y,pitch:E}}return{z:b,y:l,pitch:0}},m=(t%1+1)%1;if(m<o)return x(m/o);const p=(m-o)/(1-o),M=x(1),_=x(0),v=.5-.5*Math.cos(Math.PI*p);return{z:te(M.z,_.z,v),y:te(M.y,_.y,v)+te(.07,.18,i)*s*Math.sin(Math.PI*p),pitch:te(M.pitch,_.pitch,v)}}function Tv({skin:n=13012586,top:t=3493995,bottom:e=2829104,shoe:i=1579034,hair:s=2759956}={}){const r=(o,a=.8)=>new je({color:o,roughness:a});return{skin:r(n,.6),top:r(t),bottom:r(e),shoe:r(i,.5),hair:r(s,.9)}}function Iu(n=Rc(),t={}){const e=n,i=Tv(t),s=e.y,r={},o=(x,m,p,M,_=0)=>{const v=new ve;return v.name=x,v.position.set(p,M,_),m.add(v),r[x]=v,v},a=(x,m,p,M=0,_=0,v=0)=>{const R=new ee(m,p);return R.position.set(M,_,v),R.castShadow=!0,R.receiveShadow=!0,x.add(R),R},c=(x,m,p,M)=>a(x,new Xr(m,Math.max(.001,p-2*m),4,10),M,0,-p/2),l=new ve,h=o("pelvis",l,0,s.hip);a(h,new Sn(1,16,10),i.bottom,0,-.01).scale.set(e.hipWidth/2,(s.hip-s.knee)*.22,e.chest.d*.48);const u=o("torso",h,0,0),f=s.shoulder-s.hip;a(u,new Xr(.5,1,4,14),i.top,0,f*.55).scale.set(e.chest.w,f*.5,e.chest.d);const d=o("neck",u,0,s.neck-s.hip-e.radius.neck);a(d,new Qe(e.radius.neck,e.radius.neck*1.1,e.radius.neck*2.4,10),i.skin,0,e.radius.neck*.6);const g=o("head",d,0,s.chin-(s.neck-e.radius.neck));a(g,new Sn(.5,20,14),i.skin,0,e.head/2).scale.set(e.headSize.w,e.headSize.h,e.headSize.d),a(g,new Sn(.5,20,14,0,Math.PI*2,0,Math.PI*.55),i.hair,0,e.head*.53,-e.head*.03).scale.set(e.headSize.w*1.06,e.headSize.h*1.02,e.headSize.d*1.06),a(g,new de(e.headSize.w*.12,e.head*.16,e.head*.12),i.skin,0,e.head*.4,e.headSize.d*.47);for(const[x,m]of[["L",1],["R",-1]]){const p=o(`shoulder${x}`,u,m*e.shoulderX,s.shoulder-s.hip-e.radius.upperArm*.4);c(p,e.radius.upperArm,s.shoulder-s.elbow,i.top);const M=o(`elbow${x}`,p,0,-(s.shoulder-s.elbow));c(M,e.radius.forearm,s.elbow-s.wrist,i.skin);const _=o(`wrist${x}`,M,0,-(s.elbow-s.wrist));a(_,new de(e.radius.forearm*1.6,(s.wrist-s.fingertip)*.9,e.radius.forearm*2.4),i.skin,0,-(s.wrist-s.fingertip)*.45);const v=o(`hip${x}`,h,m*e.hipX,-e.radius.thigh*.5);c(v,e.radius.thigh,s.hip-e.radius.thigh*.5-s.knee,i.bottom);const R=o(`knee${x}`,v,0,-(s.hip-e.radius.thigh*.5-s.knee));c(R,e.radius.shin,s.knee-s.ankle,i.bottom);const b=o(`ankle${x}`,R,0,-(s.knee-s.ankle));a(b,new de(e.radius.shin*2.1,s.ankle*1.6,e.footLength),i.shoe,0,-s.ankle*.2,e.footLength*.3)}return{root:l,joints:r,layout:e,materials:i,mounts:{eye:{x:0,y:s.eye,z:e.headSize.d*.3}}}}function Uu(n,t){const e=n.joints;e.pelvis.position.y=n.layout.y.hip+t.pelvisY,e.torso.rotation.set(t.torsoPitch,t.torsoYaw,0),e.head.rotation.set(-t.torsoPitch*.6,-t.torsoYaw*.8,0);for(const[i,s]of[["L",1],["R",-1]])e[`hip${i}`].rotation.x=t[`hip${i}`],e[`knee${i}`].rotation.x=t[`knee${i}`],e[`ankle${i}`].rotation.x=t[`ankle${i}`],e[`shoulder${i}`].rotation.set(t[`shoulder${i}`],0,s*t.armSpread),e[`elbow${i}`].rotation.x=t[`elbow${i}`]}const Re=Xx({name:"last-light",spatial:{unit:"meter",up:"+y",forward:"+z",ground:"xz",bounds:{min:[-42,-42],max:[42,42]},scales:{playerHeight:1.75,playerRadius:.3,zombieHeight:1.75,zombieRadius:.3,doorHeight:2.1,storeyHeight:3,navCell:.5},transformOwners:{player:"movement",zombie:"ai",camera:"presentation"}},simulation:{hz:60,maxStepsPerFrame:5,deterministic:!0,order:["input","movement","interaction","ai","rules"],owners:{"player.position":"movement","lanterns.lit":"interaction","zombie.position":"ai",phase:"rules"}},interaction:{actions:{moveX:{kind:"axis",devices:["keyboard","gamepad","touch"]},moveY:{kind:"axis",devices:["keyboard","gamepad","touch"]},look:{kind:"look",devices:["mouse","gamepad","touch"]},jump:{kind:"button",devices:["keyboard","gamepad","touch"]},interact:{kind:"button",devices:["keyboard","gamepad","touch"]},restart:{kind:"button",devices:["keyboard","gamepad","touch"]},pause:{kind:"button",devices:["keyboard","gamepad","touch"]}},minTouchTargetPx:48,reducedMotion:!0},performance:{targetFps:60,targetHardware:"mid-range phone, 2022",simulationBudgetMs:2,maxDrawCalls:150,maxTriangles:5e5,textureMemoryMB:128,quality:["high","low"]},events:["jump","land","lanternLit","zombieAlert","zombieLost","caught","won","restart"]}),gh=qx(Re),oe={world:{half:Re.spatial.bounds.max[0],plazaRadius:9,wellRadius:1.1,houseCount:{min:11,max:15},houseWidth:[6.5,10],houseDepth:[5.5,8],streetGap:3.6,treeCount:34,treeSpacing:4.2,treeClearOfHouses:1.8,lanternCount:6,lanternSpacing:13,lanternClearance:1.6,firstLanternDistance:[7,15],attempts:24},player:{radius:Re.spatial.scales.playerRadius,height:Re.spatial.scales.playerHeight,ground:{jog:3.6,sprint:3.6,toTop:.2,toStop:.12,airControl:.35,overspeed:1.15,turnTau:.11,turnMinSpeed:.3,jump:4.6,gravity:19,coyoteTime:.1,jumpBuffer:.12},spawn:{x:0,z:-5.5}},use:{range:2.2,rootSeconds:.4},zombie:{radius:Re.spatial.scales.zombieRadius,catchRadius:.8,minSpawnDistance:32,huntSpeed:1.8,chaseSpeed:2.9,perLantern:.11,accel:7,sightEnter:22,sightExit:30,noticeSeconds:.35,forgetSeconds:1.5,scentSeconds:7,sightEveryTicks:6,repathEveryTicks:20,maxExpansions:9e3,navMargin:.15}},qi=Rc({height:oe.player.height});function Nu(n){n.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}function Av(){const n=Iu(qi,{skin:12882034,top:5981746,bottom:3027776,shoe:1775380,hair:3810840}),t=new ee(new Ys(qi.radius.neck*2.1,qi.radius.neck*.9,8,16),new je({color:10235682,roughness:.85}));t.rotation.x=Math.PI/2,t.position.y=qi.radius.neck*.4,n.joints.neck.add(t);const e=new ve,i=new je({color:2763306,roughness:.5,metalness:.7}),s=new je({color:3811860,emissive:new wt(16757082),emissiveIntensity:2.2,roughness:.2}),r=new ee(new Qe(.05,.05,.12,10),s),o=new ee(new sr(.065,.06,10),i);o.position.y=.09;const a=new ee(new Qe(.06,.06,.02,10),i);a.position.y=-.07;const c=new ee(new Ys(.04,.006,6,12,Math.PI),i);c.position.y=.12,e.add(r,o,a,c),e.position.set(0,-(qi.y.wrist-qi.y.fingertip)-.1,.02),n.joints.wristR.add(e);const l=new Mu(16754784,2.4,9,2);l.position.set(0,0,0),e.add(l),Nu(n.root),r.castShadow=!1;const h=new ve,u=new ve;return h.add(n.root),u.add(h),{root:u,tilt:h,rig:n,lamp:l,lampGlass:s,phase:0,air:0,strike:0,fall:0}}function Rv(){const n=Iu(Rc({height:oe.player.height,build:.95}),{skin:9674876,top:4934203,bottom:3485738,shoe:2235672,hair:2763044}),t=new Ti({color:new wt(6,.45,.2)}),e=n.layout;for(const r of[1,-1]){const o=new ee(new Sn(.017,8,6),t);o.position.set(r*e.headSize.w*.2,e.head*.55,e.headSize.d*.47),n.joints.head.add(o)}Nu(n.root);const i=new ve,s=new ve;return i.add(n.root),s.add(i),{root:s,tilt:i,rig:n,eyes:t,phase:0,reach:0,fall:0}}function Cv(n,t,e){n.air+=((t.grounded?0:1)-n.air)*Ke(e,.07),n.strike+=((t.striking?1:0)-n.strike)*Ke(e,.06),n.fall+=((t.lost?1:0)-n.fall)*Ke(e,.18),n.phase=Lu(n.phase,n.rig.layout,t.grounded?t.speed:0,e);const i=Du(n.rig.layout,n.phase,t.grounded?t.speed:0,t.time);i.shoulderR=i.shoulderR*.35-.25,i.elbowR=-.55;const s=n.air,r=Te(t.vy/4,-1,1);i.hipL=te(i.hipL,-.55-.2*r,s),i.hipR=te(i.hipR,-.25,s),i.kneeL=te(i.kneeL,.9,s),i.kneeR=te(i.kneeR,.55,s),i.shoulderL=te(i.shoulderL,-.6,s),i.shoulderL=te(i.shoulderL,-2.2,n.strike),i.elbowL=te(i.elbowL,-.35,n.strike),i.torsoPitch=te(i.torsoPitch,.08,n.strike),Uu(n.rig,i),n.tilt.rotation.x=-1.45*Kt(0,1,n.fall),n.tilt.position.y=.12*n.fall,n.lamp.intensity=2.4*(1-.7*n.fall)}function Pv(n,t,e){const i=t.mode==="notice"?1:0;n.reach+=(i-n.reach)*Ke(e,.08),n.fall+=((t.destroyed?1:0)-n.fall)*Ke(e,.35);const s=t.speed*.8;n.phase=Lu(n.phase,n.rig.layout,s,e);const r=Du(n.rig.layout,n.phase,s,t.time*.7),o=Math.sin(n.phase*Math.PI*2);r.torsoPitch+=.24-.35*n.reach,r.torsoYaw+=.12*o,r.shoulderL=-1.3+.12*o-.5*n.reach,r.shoulderR=-1.15-.1*o-.55*n.reach,r.elbowL=-.2,r.elbowR=-.35,r.armSpread=.16+.2*n.reach,Uu(n.rig,r);const a=n.rig.joints.head;a.rotation.z=.28+.06*Math.sin(t.time*1.3),a.rotation.x+=-.35*n.reach,n.tilt.rotation.x=1.5*Kt(0,1,n.fall),n.eyes.color.setRGB(6*(1-n.fall),.45*(1-n.fall),.2*(1-n.fall))}const Lv={state:"unavailable",muted:!0,toggleMute(){},setPaused(){},footstep(){},jump(){},land(){},light(){},screech(){},won(){},lost(){},click(){},restart(){},update(){}};function Dv(n){const t=globalThis.AudioContext??globalThis.webkitAudioContext;if(!t)return Lv;const e=new t,i=$s(bn(n,"audio")),s=e.createGain(),r=e.createDynamicsCompressor();r.threshold.value=-6,r.knee.value=0,r.ratio.value=20,r.attack.value=.003,r.release.value=.15,s.connect(r).connect(e.destination);const o=H=>{const F=e.createGain();return F.gain.value=H,F.connect(s),F},a={sfx:.8,ui:.6,music:.4,ambience:.5},c={sfx:o(a.sfx),ui:o(a.ui),music:o(a.music),ambience:o(a.ambience)};let l=!1;const h=()=>{e.state!=="running"&&e.resume()};lv(h),addEventListener("pointerup",h),addEventListener("keydown",h),Eu(()=>{document.hidden&&e.suspend()}),document.addEventListener("visibilitychange",()=>{document.hidden||h()});const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate);{const H=u.getChannelData(0),F=$s(bn(n,"noise"));for(let U=0;U<H.length;U++)H[U]=F.next()*2-1}const f=new Map,d=H=>{const F=f.get(H)??{last:-1,live:0};return f.set(H,F),e.currentTime-F.last<.04||F.live>=4?!1:(F.last=e.currentTime,F.live++,!0)},g=H=>()=>{const F=f.get(H);F&&(F.live=Math.max(0,F.live-1))},x=(H,F,U,q,J)=>{const ct=e.createGain();return ct.gain.setValueAtTime(0,H),ct.gain.linearRampToValueAtTime(J,H+Math.max(.005,F)),ct.gain.setValueAtTime(J,H+F+U),ct.gain.exponentialRampToValueAtTime(1e-4,H+F+U+Math.max(.005,q)),ct},m=(H,F,{dur:U,type:q,freq:J,q:ct=1,peak:Ct,attack:Y=.004,sweep:Q})=>{if(!d(H))return;const st=e.currentTime,tt=e.createBufferSource(),vt=e.createBiquadFilter();tt.buffer=u,tt.playbackRate.value=.9+i.next()*.2,vt.type=q,vt.frequency.setValueAtTime(J,st),vt.Q.value=ct,Q&&vt.frequency.exponentialRampToValueAtTime(Q,st+U);const Dt=x(st,Y,0,U,Ct);tt.connect(vt).connect(Dt).connect(F),tt.onended=g(H),tt.start(st,i.next()*1.5),tt.stop(st+U+.05)},p=(H,{type:F="sine",freq:U,to:q,at:J=0,dur:ct,peak:Ct,attack:Y=.01})=>{const Q=e.currentTime+J,st=e.createOscillator();st.type=F,st.frequency.setValueAtTime(U,Q),q&&st.frequency.exponentialRampToValueAtTime(q,Q+ct);const tt=x(Q,Y,0,ct,Ct);st.connect(tt).connect(H),st.start(Q),st.stop(Q+Y+ct+.05)},M=(H,F)=>{const U=e.createStereoPanner(),q=e.createGain();return U.pan.value=Te(H,-.7,.7),q.gain.value=F,U.connect(q).connect(c.sfx),U},_=e.createBufferSource(),v=e.createBiquadFilter(),R=e.createGain(),b=e.createOscillator(),E=e.createGain();_.buffer=u,_.loop=!0,v.type="lowpass",v.frequency.value=420,v.Q.value=.7,b.frequency.value=.06,E.gain.value=220,b.connect(E).connect(v.frequency),R.gain.value=.32,_.connect(v).connect(R).connect(c.ambience),_.start(),b.start();const w=e.createGain(),y=e.createBiquadFilter();w.gain.value=0,y.type="lowpass",y.frequency.value=260,y.connect(w).connect(c.music);for(const[H,F,U]of[[55,"sine",.5],[82.4,"sine",.3],[110.3,"sawtooth",.06],[164.2,"triangle",.08]]){const q=e.createOscillator(),J=e.createGain();q.type=F,q.frequency.value=H,q.detune.value=(i.next()-.5)*12,J.gain.value=U,q.connect(J).connect(y),q.start()}w.gain.setTargetAtTime(.22,e.currentTime+.5,2);let S=0,P=2+i.next()*3,N=0,D=0;const z=(H,F,U)=>{if(!d("groan"))return;const q=e.currentTime,J=.9+i.next()*.8,ct=(U?120:92)*(.9+i.next()*.2),Ct=e.createOscillator(),Y=e.createOscillator(),Q=e.createGain(),st=e.createBiquadFilter(),tt=e.createBiquadFilter();Ct.type="sawtooth",Ct.frequency.setValueAtTime(ct,q),Ct.frequency.linearRampToValueAtTime(ct*.78,q+J),Y.frequency.value=5+i.next()*3,Q.gain.value=ct*.04,Y.connect(Q).connect(Ct.frequency),st.type="bandpass",st.frequency.value=480+i.next()*160,st.Q.value=3,tt.type="lowpass",tt.frequency.value=900;const vt=x(q,.12,J*.5,J*.5,.55);Ct.connect(st).connect(tt).connect(vt).connect(M(H,F)),Ct.onended=g("groan"),Ct.start(q),Y.start(q),Ct.stop(q+J+.3),Y.stop(q+J+.3)},$=(H,F,U)=>{const q=F-H.x,J=U-H.z,ct=Math.hypot(q,J),Ct=ct>.01?(q*-Math.cos(H.yaw)+J*Math.sin(H.yaw))/ct:0,Y=3/(3+Math.max(0,ct-3));return{d:ct,pan:Ct,gain:Y}};let G={x:0,z:0,yaw:0};return{get state(){return e.state},get muted(){return l},toggleMute(){l=!l,s.gain.setTargetAtTime(l?0:1,e.currentTime,.03)},setPaused(H){const F=H?.25:1;c.sfx.gain.setTargetAtTime(a.sfx*F,e.currentTime,.05),c.ambience.gain.setTargetAtTime(a.ambience*F,e.currentTime,.05),c.music.gain.setTargetAtTime(a.music*F,e.currentTime,.05)},footstep(H){m("step",c.sfx,{dur:.07+i.next()*.03,type:"bandpass",freq:380+i.next()*260,q:1.4,peak:.35*H})},jump(){m("jump",c.sfx,{dur:.16,type:"bandpass",freq:500,q:.8,peak:.18,sweep:1400})},land(H){m("land",c.sfx,{dur:.12,type:"lowpass",freq:600,peak:.35+.3*H}),p(c.sfx,{freq:90,to:45,dur:.14,peak:.25+.25*H})},light(){m("strike",c.sfx,{dur:.14,type:"highpass",freq:2400,peak:.45,attack:.002}),m("whoosh",c.sfx,{dur:.55,type:"bandpass",freq:300,q:.7,peak:.4,attack:.08,sweep:1800});for(const[H,F]of[[523.25,.12],[659.25,.2],[783.99,.28],[1046.5,.36]])p(c.sfx,{freq:H,at:F,dur:1.6,peak:.09,attack:.02})},screech(H,F){const U=$(G,H,F),q=M(U.pan,Math.max(.35,U.gain));p(q,{type:"sawtooth",freq:320,to:760,dur:.55,peak:.25,attack:.04}),p(q,{type:"square",freq:333,to:690,dur:.5,peak:.08,attack:.04}),m("screech",q,{dur:.6,type:"bandpass",freq:1500,q:2,peak:.25,attack:.05})},won(){w.gain.setTargetAtTime(.05,e.currentTime,.5);for(const[H,F]of[[261.63,0],[329.63,.15],[392,.3],[523.25,.45],[659.25,.6],[783.99,.75]])p(c.sfx,{type:"triangle",freq:H,at:F,dur:2.8,peak:.12,attack:.05})},lost(){w.gain.setTargetAtTime(0,e.currentTime,.8),m("hit",c.sfx,{dur:.4,type:"lowpass",freq:900,peak:.7,attack:.002});for(const H of[65.4,69.3,98,103.8])p(c.sfx,{type:"sawtooth",freq:H,to:H*.7,dur:2.2,peak:.08,attack:.02})},click(){p(c.ui,{type:"triangle",freq:880,dur:.05,peak:.12,attack:.002})},restart(){w.gain.cancelScheduledValues(e.currentTime),w.gain.setTargetAtTime(.22,e.currentTime,.8),P=D+3+i.next()*3},update(H,F,U,q){if(G=F,D+=H,e.state!=="running")return;const J=e.currentTime,ct=$(F,U.x,U.z),Ct=U.active?Te(1-(ct.d-2)/14,0,1):0;if(D>S&&(S=D+.5+i.next()*1.4+Ct*2,Ct<.6)){const Y=M(i.next()*1.4-.7,.5);for(let Q=0;Q<3;Q++)p(Y,{freq:4200+i.next()*300,at:Q*.028,dur:.018,peak:.025*(1-Ct),attack:.003})}if(U.active&&D>P){const Y=U.mode!=="hunt";P=D+(Y?1.6:3.2)+i.next()*(Y?1.5:3.5),z(ct.pan,ct.gain,Y)}if(Ct>0&&D>N){const Y=te(1.1,2.6,Ct);N=D+1/Y,p(c.sfx,{freq:62,to:40,dur:.12,peak:.45*Ct}),p(c.sfx,{freq:58,to:38,at:.17,dur:.1,peak:.3*Ct})}y.frequency.setTargetAtTime(240+q*70+Ct*260,J,.5)}}}const Iv={axes:ah.onFoot.axes,buttons:{jump:{keys:["Space"],pad:[0],touch:"jump"},interact:{keys:["KeyE"],pad:[2],touch:"use"},restart:{keys:["KeyR"],pad:[8]},pause:{keys:["KeyP"],pad:[9],touch:"pause"},mute:{keys:["KeyM"]}},look:ah.onFoot.look},Uv={stick:!0,look:!0,stickRadius:60,buttons:[{id:"use",label:"USE",size:84,right:28,bottom:34},{id:"jump",label:"JUMP",size:68,right:128,bottom:40},{id:"pause",label:"II",size:48,right:22,top:20}]},Yi=128,$i=70;function Nv(n,t,e){const i=$s(bn(t,"effects")),s=new Float32Array(Yi*3),r=new Float32Array(Yi*3),o=new Float32Array(Yi*3),a=new Float32Array(Yi),c=new _e;c.setAttribute("position",new Ie(s,3)),c.setAttribute("color",new Ie(r,3));const l=new $a({size:.09,map:n,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hs,sizeAttenuation:!0}),h=new $l(c,l);h.frustumCulled=!1;let u=0;const f=new Float32Array($i*3),d=new Float32Array($i*3),g=Array.from({length:$i},()=>({x:i.range(-e,e),z:i.range(-e,e),y:i.range(.6,2.6),r:i.range(.6,2.2),w:i.range(.2,.6),p:i.range(0,6.28),b:i.range(.5,1.4)})),x=new _e;x.setAttribute("position",new Ie(f,3)),x.setAttribute("color",new Ie(d,3));const m=new $a({size:.07,map:n,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hs}),p=new $l(x,m);p.frustumCulled=!1;let M=$i;const _=()=>{a.fill(0),r.fill(0),c.getAttribute("color").needsUpdate=!0};return _(),{points:[h,p],burst(v,R){for(let b=0;b<R;b++){const E=u,w=i.range(0,Math.PI*2),y=i.range(.5,2.6),S=i.range(.4,1.8);u=(u+1)%Yi,s.set([v.x,v.y,v.z],E*3),o.set([Math.cos(w)*S,y,Math.sin(w)*S],E*3),a[E]=i.range(.5,1.1)}},update(v,R){for(let b=0;b<Yi;b++){const E=a[b]??0;if(E<=0){r[b*3]=r[b*3+1]=r[b*3+2]=0;continue}const w=E-v;a[b]=w;const y=Math.max(0,w)/1.1;o[b*3+1]=(o[b*3+1]??0)-3.5*v;for(let S=0;S<3;S++)o[b*3+S]=(o[b*3+S]??0)*(1-1.4*v),s[b*3+S]=(s[b*3+S]??0)+(o[b*3+S]??0)*v;r[b*3]=3*y,r[b*3+1]=1.7*y,r[b*3+2]=.5*y}c.getAttribute("position").needsUpdate=!0,c.getAttribute("color").needsUpdate=!0;for(let b=0;b<$i;b++){const E=g[b],w=R*E.w+E.p;f[b*3]=E.x+Math.cos(w)*E.r,f[b*3+1]=E.y+Math.sin(w*1.7)*.4,f[b*3+2]=E.z+Math.sin(w*.8)*E.r;const y=b<M?Math.max(0,Math.sin(R*E.b+E.p*3))**3:0;d[b*3]=1.6*y,d[b*3+1]=2*y,d[b*3+2]=.6*y}x.getAttribute("position").needsUpdate=!0,x.getAttribute("color").needsUpdate=!0},clear:_,setFireflies(v){M=Math.max(0,Math.min($i,v))},dispose(){c.dispose(),l.dispose(),x.dispose(),m.dispose()}}}const Fv=`
html,body{margin:0;height:100%;overflow:hidden;background:#0d0f16;color:#f4ead8;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
canvas{display:block;touch-action:none}
.hud{position:fixed;pointer-events:none;z-index:10;text-shadow:0 1px 4px rgba(0,0,0,.65)}
#hud-lamps{top:calc(16px + env(safe-area-inset-top,0px));left:calc(18px + env(safe-area-inset-left,0px));display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;background:rgba(10,12,20,.42)}
#hud-lamps .label{font-size:12px;letter-spacing:.14em;font-weight:700;opacity:.85}
#hud-lamps .icons{display:flex;gap:6px}
#hud-lamps .lamp{width:14px;height:18px;border-radius:5px 5px 7px 7px;border:2px solid rgba(220,230,255,.55);box-sizing:border-box}
#hud-lamps .lamp.lit{background:#ffb25a;border-color:#ffe2b0;box-shadow:0 0 10px 2px rgba(255,170,80,.75)}
#hud-lamps .count{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;min-width:44px}
#hud-threat{top:calc(18px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font-size:16px;font-weight:700;letter-spacing:.08em;padding:6px 14px;border-radius:999px;display:flex;gap:8px;align-items:center;transition:opacity .2s}
#hud-threat.sees{background:rgba(120,10,10,.55);color:#ffd9d2}
#hud-threat.near{background:rgba(20,20,30,.45);color:#e6dccb}
#hud-threat .eye{width:18px;height:10px;border-radius:50%;background:#ff3b2a;box-shadow:0 0 8px #ff3b2a}
#hud-banner{top:13%;left:50%;transform:translateX(-50%);font-size:22px;font-weight:700;text-align:center;max-width:90vw;transition:opacity .25s}
#hud-prompt{transform:translate(-50%,-120%);font-size:16px;font-weight:700;padding:6px 12px;border-radius:8px;background:rgba(12,12,18,.6);white-space:nowrap;border:1px solid rgba(255,210,150,.5)}
#hud-prompt .key{display:inline-block;min-width:22px;padding:1px 6px;margin-right:8px;border-radius:5px;background:#f4ead8;color:#1a1410;text-align:center}
#hud-hint{bottom:calc(18px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);font-size:15px;text-align:center;max-width:min(92vw,760px);opacity:.92;padding:6px 12px;border-radius:8px;background:rgba(10,12,20,.35)}
body.touch #hud-hint{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px))}
#hud-guide{width:0;height:0;border-left:12px solid transparent;border-right:12px solid transparent;border-bottom:22px solid rgba(255,190,110,.85);filter:drop-shadow(0 0 6px rgba(255,170,80,.8))}
#flash{position:fixed;inset:0;pointer-events:none;z-index:9;opacity:0}
.overlay{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:radial-gradient(ellipse at center,rgba(10,10,18,.55),rgba(5,5,10,.86));text-align:center;padding:24px;box-sizing:border-box}
.overlay.on{display:flex}
.overlay h1{margin:0;font-size:clamp(34px,7vw,64px);letter-spacing:.12em;font-weight:800;color:#ffd7a0;text-shadow:0 0 24px rgba(255,150,60,.55)}
.overlay h2{margin:0;font-size:clamp(24px,4.5vw,40px);letter-spacing:.06em}
.overlay p{margin:0;font-size:17px;max-width:560px;line-height:1.45;opacity:.92}
.overlay .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.overlay button{font:700 17px system-ui,sans-serif;letter-spacing:.06em;color:#1a1410;background:#f2d7aa;border:0;border-radius:12px;padding:14px 22px;min-width:150px;min-height:52px;cursor:pointer}
.overlay button.ghost{background:rgba(255,255,255,.12);color:#f4ead8;border:1px solid rgba(255,255,255,.35)}
.overlay button:focus-visible{outline:3px solid #ffb25a;outline-offset:3px}
#overlay-end.lost h2{color:#ff9d8f}
#overlay-end.won h2{color:#ffd7a0}
.small{font-size:13px;opacity:.7}
`,Oe=(n,t={},e="")=>{const i=document.createElement(n);for(const[s,r]of Object.entries(t))i.setAttribute(s,r);return e&&(i.innerHTML=e),i};function Ov(n){const t=Oe("style");t.textContent=Fv,document.head.append(t);const e=Oe("div",{id:"hud-lamps",class:"hud"}),i=Oe("span",{class:"label"},"LANTERNS"),s=Oe("span",{class:"icons"}),r=Oe("span",{class:"count"}),o=Array.from({length:n},()=>s.appendChild(Oe("span",{class:"lamp"})));e.append(i,s,r);const a=Oe("div",{id:"hud-threat",class:"hud"}),c=Oe("div",{id:"hud-banner",class:"hud","aria-live":"polite"}),l=Oe("div",{id:"hud-prompt",class:"hud"}),h=Oe("div",{id:"hud-hint",class:"hud"}),u=Oe("div",{id:"hud-guide",class:"hud"}),f=Oe("div",{id:"flash"}),d=Oe("div",{id:"overlay-title",class:"overlay"},'<h1>LAST LIGHT</h1><p>Dusk is falling on the village. Light all six lanterns before the dead one finds you. It cannot pass through houses, and neither can you.</p><p id="title-controls" class="small"></p><div class="row"><button id="btn-start">Begin</button></div>'),g=Oe("div",{id:"overlay-pause",class:"overlay"},'<h2>Paused</h2><div class="row"><button id="btn-resume">Resume</button><button id="btn-restart" class="ghost">Restart</button><button id="btn-sound" class="ghost">Sound: on</button></div>'),x=Oe("div",{id:"overlay-end",class:"overlay"},'<h2 id="end-title"></h2><p id="end-detail"></p><div class="row"><button id="btn-again">Play again</button><button id="btn-new" class="ghost">New village</button></div><p id="end-hint" class="small"></p>');document.body.append(e,a,c,l,h,u,f,d,g,x);for(const b of[l,u])b.style.display="none";let m=0,p=0,M=0,_=0;const v=b=>document.querySelector(b),R={start:"#btn-start",resume:"#btn-resume",restart:"#btn-restart",again:"#btn-again",newVillage:"#btn-new",sound:"#btn-sound"};return{setLanterns(b,E){o.forEach((w,y)=>w.classList.toggle("lit",y<b)),r.textContent=`${b} / ${E}`},setThreat(b){a.className=`hud${b?` ${b}`:""}`,a.innerHTML=b==="sees"?'<span class="eye"></span>IT SEES YOU':b==="near"?"Something is close…":"",a.style.opacity=b?"1":"0"},banner(b,E=2.4){c.textContent=b,c.style.opacity="1",m=E},prompt(b,E,w,y){l.style.display="block",l.style.left=`${b}px`,l.style.top=`${E}px`;const S=`<span class="key">${w}</span>${y}`;l.innerHTML!==S&&(l.innerHTML=S)},hidePrompt(){l.style.display="none"},hint(b){h.textContent=b??"",h.style.display=b?"block":"none"},guide(b){if(b===null){u.style.display="none";return}const E=Math.min(innerWidth,innerHeight)*.36;u.style.display="block",u.style.left=`${innerWidth/2+Math.sin(b)*E-12}px`,u.style.top=`${innerHeight/2-Math.cos(b)*E-11}px`,u.style.transform=`rotate(${b}rad)`},flash(b,E){f.style.background=b,_=Math.min(.4,E),M=p=.15},title(b,E){d.classList.toggle("on",b),v("#title-controls").textContent=E,b&&v("#btn-start").focus()},pause(b,E){g.classList.toggle("on",b),v("#btn-sound").textContent=`Sound: ${E?"on":"off"}`,b&&v("#btn-resume").focus()},end(b,E,w){x.classList.toggle("on",b!==null),x.classList.toggle("won",b==="won"),x.classList.toggle("lost",b==="lost"),b&&(v("#end-title").textContent=b==="won"?"The village is lit":"The dead caught you",v("#end-detail").textContent=E,v("#end-hint").textContent=w,v("#btn-again").focus())},setDevice(b){document.body.classList.toggle("touch",b==="touch")},update(b){m>0&&(m-=b,m<=0&&(c.style.opacity="0")),p>0&&(p=Math.max(0,p-b),f.style.opacity=String(_*(p/M)))},onButton(b,E){v(R[b]??"").addEventListener("click",w=>{w.preventDefault(),w.stopPropagation(),E()})}}}const Cc=Math.SQRT2,Fu=[1,-1,0,0,1,-1,1,-1],Ou=[0,0,1,-1,1,1,-1,-1];function zu(n){if(!(n===0||n>=1&&Number.isFinite(n)))throw new RangeError(`cell cost ${n} must be 0 (blocked) or a finite number >= 1`);return n}function zv(n,t,e=1){if(!Number.isInteger(n)||!Number.isInteger(t)||n<1||t<1)throw new RangeError("grid size must be positive integers");const i=new Float64Array(n*t);for(let s=0;s<t;s++)for(let r=0;r<n;r++)i[s*n+r]=zu(typeof e=="number"?e:e(r,s));return{width:n,height:t,cost:i}}const Pc=(n,t,e)=>t>=0&&e>=0&&t<n.width&&e<n.height&&Number.isInteger(t)&&Number.isInteger(e),qr=(n,t,e)=>Pc(n,t,e)&&n.cost[e*n.width+t]>0,Zs=(n,t,e)=>t>=0&&e>=0&&t<n.width&&e<n.height&&n.cost[e*n.width+t]>0;function xh(n,t,e,i){if(!Pc(n,t,e))throw new RangeError(`cell ${t},${e} is off the grid`);n.cost[e*n.width+t]=zu(i)}const Bv={octile:(n,t)=>n+t+(Cc-2)*Math.min(n,t),manhattan:(n,t)=>n+t,euclidean:(n,t)=>Math.hypot(n,t),chebyshev:(n,t)=>Math.max(n,t)};class Bu{constructor(t,e,i){this.f=e,this.h=i,this.items=new Int32Array(t),this.pos=new Int32Array(t)}f;h;items;pos;size=0;less(t,e){const i=this.f[t],s=this.f[e];if(i!==s)return i<s;const r=this.h?this.h[t]:0,o=this.h?this.h[e]:0;return r!==o?r<o:t<e}place(t,e){this.items[e]=t,this.pos[t]=e}up(t){const e=this.items[t];for(;t>0;){const i=t-1>>1,s=this.items[i];if(!this.less(e,s))break;this.place(s,t),t=i}this.place(e,t)}down(t){const e=this.items[t],i=this.size;for(;;){const s=2*t+1;if(s>=i)break;const r=s+1,o=r<i&&this.less(this.items[r],this.items[s])?r:s,a=this.items[o];if(!this.less(a,e))break;this.place(a,t),t=o}this.place(e,t)}push(t){this.place(t,this.size++),this.up(this.size-1)}decrease(t){this.up(this.pos[t])}pop(){const t=this.items[0],e=this.items[--this.size];return this.size>0&&(this.place(e,0),this.down(0)),t}}const vh=new WeakMap;function kv(n){let t=vh.get(n);const e=n.width*n.height;if(!t||t.g.length!==e){const i=new Float64Array(e),s=new Float64Array(e);t={gen:0,seen:new Uint32Array(e),closed:new Uint32Array(e),g:new Float64Array(e),f:i,h:s,parent:new Int32Array(e),heap:new Bu(e,i,s)},vh.set(n,t)}return++t.gen>4294967294&&(t.seen.fill(0),t.closed.fill(0),t.gen=1),t.heap.size=0,t}function Lc(n,t,e,i,s,r){const o=Zs(n,t+i,e),a=Zs(n,t,e+s);return r?o||a:o&&a}function ku(n,t,e,i={}){const{diagonal:s=!0,cutCorners:r=!1,maxExpansions:o=1/0}=i,a=i.heuristic??(s?"octile":"manhattan");if(s&&a==="manhattan")throw new RangeError("heuristic 'manhattan' overestimates diagonal steps; use 'octile' or set diagonal: false");const c=typeof a=="function"?a:Bv[a];if(!qr(n,t.x,t.y)||!qr(n,e.x,e.y))return null;const l=n.width,h=n.cost,u=kv(n),{gen:f,seen:d,closed:g,g:x,f:m,h:p,parent:M,heap:_}=u,v=t.y*l+t.x,R=e.y*l+e.x,b=s?8:4;d[v]=f,x[v]=0,M[v]=-1,p[v]=c(Math.abs(e.x-t.x),Math.abs(e.y-t.y)),m[v]=p[v],_.push(v);let E=0;for(;_.size>0;){const w=_.pop();if(w===R){const N=[];for(let D=R;D!==-1;D=M[D])N.push({x:D%l,y:(D-D%l)/l});return{cells:N.reverse(),cost:x[R],expanded:E}}if(g[w]=f,++E>o)return null;const y=w%l,S=(w-y)/l,P=x[w];for(let N=0;N<b;N++){const D=Fu[N],z=Ou[N],$=y+D,G=S+z;if(!Zs(n,$,G))continue;const H=G*l+$;if(g[H]===f||N>=4&&!Lc(n,y,S,D,z,r))continue;const F=P+(N<4?h[H]:h[H]*Cc);d[H]!==f?(d[H]=f,x[H]=F,M[H]=w,p[H]=c(Math.abs(e.x-$),Math.abs(e.y-G)),m[H]=F+p[H],_.push(H)):F<x[H]&&(x[H]=F,M[H]=w,m[H]=F+p[H],_.decrease(H))}}return null}function js(n,t,e,{cutCorners:i=!1}={}){let s=t.x,r=t.y;if(!qr(n,s,r))return!1;const o=Math.abs(e.x-t.x),a=Math.abs(e.y-t.y),c=Math.sign(e.x-t.x),l=Math.sign(e.y-t.y);for(let h=0,u=0;h<o||u<a;){const f=(1+2*h)*a-(1+2*u)*o;if(f===0){if(!Lc(n,s,r,c,l,i))return!1;s+=c,r+=l,h++,u++}else f<0?(s+=c,h++):(r+=l,u++);if(!Zs(n,s,r))return!1}return!0}function Hv(n,t,e={}){if(t.length<=2)return t.slice();const i=[t[0]];let s=t[0];for(let r=1;r<t.length-1;r++)js(n,s,t[r+1],e)||(s=t[r],i.push(s));return i.push(t[t.length-1]),i}function _h(n,t,{diagonal:e=!0,cutCorners:i=!1}={}){const s=n.width,r=s*n.height,o=n.cost,a=e?8:4,c=new Float64Array(r).fill(1/0),l=new Int32Array(r).fill(-1),h=new Uint8Array(r),u=new Bu(r,c,null),f=new Uint8Array(r);if(qr(n,t.x,t.y)){const d=t.y*s+t.x;c[d]=0,u.push(d),f[d]=1}for(;u.size>0;){const d=u.pop(),g=d%s,x=(d-g)/s,m=c[d],p=o[d];h[d]=1;for(let M=0;M<a;M++){const _=Fu[M],v=Ou[M],R=g+_,b=x+v;if(!Zs(n,R,b))continue;const E=b*s+R;if(h[E]||M>=4&&!Lc(n,g,x,_,v,i))continue;const w=m+(M<4?p:p*Cc);w<c[E]&&(c[E]=w,l[E]=d,f[E]?u.decrease(E):(f[E]=1,u.push(E)))}}return{width:s,height:n.height,goal:{x:t.x,y:t.y},distance:c,next:l,direction(d,g,x={x:0,y:0}){if(!Pc(n,d,g))return null;const m=l[g*s+d];return m<0?null:(x.x=m%s-d,x.y=(m-m%s)/s-g,x)}}}function Hu({rng:n,count:t,bounds:e,spacing:i=1,accept:s=()=>!0,maxTries:r=t*30,onShortfall:o}){const[a,c,l,h]=e,u=i/Math.SQRT2,f=new Map,d=[];for(let g=0;g<r&&d.length<t;g++){const x=n.range(a,l),m=n.range(c,h),p=Math.floor(x/u),M=Math.floor(m/u);let _=!0;for(let R=-2;R<=2&&_;R++)for(let b=-2;b<=2&&_;b++){const E=f.get(`${p+R},${M+b}`);E&&Math.hypot(E.x-x,E.z-m)<i&&(_=!1)}if(!_||!s(x,m))continue;const v={x,z:m};f.set(`${p},${M}`,v),d.push(v)}return d.length<t&&o?.(t-d.length),d}const Dc={hatch:{length:4.06,width:1.78,height:1.47,wheelbase:2.56,frontOverhang:.82,wheelDiameter:.63,tireWidth:.21,clearance:.14,noseHeight:.68,cowlHeight:.98,deckHeight:1,tailHeight:.96,cabinRear:.03,roofRear:.1,roofFront:.52,cabinFront:.66,tumblehome:.82,spoiler:!1},sedan:{length:4.78,width:1.84,height:1.45,wheelbase:2.85,frontOverhang:.92,wheelDiameter:.67,tireWidth:.23,clearance:.14,noseHeight:.66,cowlHeight:.97,deckHeight:1,tailHeight:.98,cabinRear:.2,roofRear:.34,roofFront:.6,cabinFront:.72,tumblehome:.8,spoiler:!1},coupe:{length:4.5,width:1.9,height:1.28,wheelbase:2.6,frontOverhang:.98,wheelDiameter:.68,tireWidth:.26,clearance:.11,noseHeight:.6,cowlHeight:.9,deckHeight:.93,tailHeight:.9,cabinRear:.14,roofRear:.38,roofFront:.6,cabinFront:.72,tumblehome:.78,spoiler:!0},suv:{length:4.72,width:1.93,height:1.72,wheelbase:2.84,frontOverhang:.9,wheelDiameter:.76,tireWidth:.25,clearance:.2,noseHeight:.92,cowlHeight:1.16,deckHeight:1.2,tailHeight:1.18,cabinRear:.03,roofRear:.09,roofFront:.6,cabinFront:.69,tumblehome:.86,spoiler:!1}};function Gv(n={}){const t={driverSide:"left",...Dc.coupe,...n},e=t.length,i=e/2,s=t.wheelDiameter/2,r=s*1.12+.03,o=i-t.frontOverhang,a=o-t.wheelbase,c=D=>D*e-i,l=D=>(D+i)/e,h=D=>Kt(.9,1,Math.abs(D)/i)**2,u=D=>Math.abs(D-o)<Math.abs(D-a)?o:a;function f(D){const z=l(D);let $;z<=t.cabinRear?$=te(t.tailHeight,t.deckHeight,Kt(0,Math.max(t.cabinRear,.001),z)):z<=t.cabinFront?$=te(t.deckHeight,t.cowlHeight,(z-t.cabinRear)/(t.cabinFront-t.cabinRear)):$=te(t.cowlHeight,t.noseHeight,((z-t.cabinFront)/(1-t.cabinFront))**1.6);const G=u(D);return $=Math.max($,s+r+.06-.5*Math.max(0,Math.abs(D-G)-r)),$-.07*h(D)}const d=Math.max(.04,s*.8-t.clearance),g=Math.max(.06,s*.95-t.clearance),x=D=>t.clearance+d*Kt(o+r,o+r+.3,D)+g*Kt(a-r,a-r-.3,D)+.05*h(D);function m(D,z){const $=x(D);if(!z)return $;const G=Math.min(r,Math.abs(D-u(D)));return Math.max($,s+Math.sqrt(r*r-G*G))}const p=D=>{const z=Kt(.62,1,Math.abs(D)/i);return t.width/2*(1-(D>0?.14:.08)*z*z)};function M(D){const z=l(D);if(z<t.cabinRear||z>t.cabinFront)return null;const $=t.height-.02,G=f(D);return z<t.roofRear?te(G,$,1-(1-(z-t.cabinRear)/(t.roofRear-t.cabinRear))**2):z<=t.roofFront?$+.02*Math.sin(Math.PI*(z-t.roofRear)/(t.roofFront-t.roofRear)):te($,G,((z-t.roofFront)/(t.cabinFront-t.roofFront))**1.15)}const _=c(t.cabinRear),v=c(t.cabinFront);let R=0;for(let D=0;D<=40;D++)R=Math.max(R,f(te(_,v,D/40)));const b=v-.22,E=b-.28,w=E-.5,y=(t.driverSide==="left"?1:-1)*t.width*.2,S=Math.min(R+.24,(M(w)??t.height)-.1),P=t.width/2-t.tireWidth/2-.02,N=[];for(const[D,z]of[[o,!0],[a,!1]])for(const $ of[1,-1])N.push({x:$*P,y:s,z:D,front:z,side:$});return{spec:t,length:e,half:i,wheelRadius:s,archR:r,frontAxle:o,rearAxle:a,track:P*2,wheels:N,zOf:c,tOf:l,top:f,underside:x,bottom:m,halfWidth:p,roof:M,cabinRearZ:_,cabinFrontZ:v,belt:R,driverX:y,eye:{x:y,y:S,z:w},dash:{y:R+.03,z:b},steeringWheel:{x:y,y:S-.3,z:E}}}const Ic=.07,Yr=.04,Mh=Yr/(Ic+Yr),Vv=1-Ic*Mh**2-Yr*(1-Mh)**2;function $o(n,t,e){const i=n.halfWidth(t),s=n.bottom(t,e),r=n.top(t),o=r-s,a=[];for(let c=0;c<32;c++){const l=-Math.PI/2+c/32*Math.PI*2,h=Math.cos(l),u=Math.sin(l);let f=i*Math.sign(h)*Math.abs(h)**.4,d=(s+r)/2+o/2*Math.sign(u)*Math.abs(u)**.4;const g=(d-s)/o;f*=(1-Ic*g*g-Yr*(1-g)**2)/Vv,d+=.025*(1-(f/i)**2)*Kt(.8,1,g),a.push([f,d,t])}return a}function Wv(n,t){const e=n.top(t),i=e-.12,s=Math.max(e+.01,n.roof(t)??e),r=n.halfWidth(t),o=r*.93,a=r*n.spec.tumblehome,c=Te((s-e)*.3,.01,.045),l=[[o,i],[o,e],[te(o,a,.5),te(e,s-c,.5)],[a,s-c],[a-c*.3,s-c*.3],[a-c,s],[a*.5,s+.012],[0,s+.016]],h=l.map(([u,f])=>[u,f,t]);for(let u=l.length-2;u>=0;u--){const[f,d]=l[u];h.push([-f,d,t])}return h}function Zo(n,{closed:t=!0,cap:e=!1,groupOf:i=null}={}){const s=[],r=[[],[]];if(n.forEach((a,c)=>{const l=a[0]?.length??0,h=s.length/3,u=t?l:l-1;for(const f of a)for(const d of f)s.push(...d);for(let f=0;f<a.length-1;f++)for(let d=0;d<u;d++){const g=h+f*l+d,x=h+f*l+(d+1)%l,m=g+l,p=x+l;r[i?i(c,f,d):0].push(g,x,m,x,p,m)}}),e){const a=n[0]?.[0],c=n.at(-1)?.at(-1);for(const[l,h]of[[a,!1],[c,!0]]){if(!l)continue;const u=l.length,f=s.length/3;s.push(l.reduce((d,g)=>d+g[0],0)/u,l.reduce((d,g)=>d+g[1],0)/u,l[0]?.[2]??0);for(const d of l)s.push(...d);for(let d=0;d<u;d++){const g=f+1+d,x=f+1+(d+1)%u;r[0].push(...h?[f,g,x]:[f,x,g])}}}const o=new _e;return o.setAttribute("position",new Jt(s,3)),o.setIndex([...r[0],...r[1]]),o.addGroup(0,r[0].length,0),o.addGroup(r[0].length,r[1].length,1),o.computeVertexNormals(),o}function Xv({paint:n=9051935,caliper:t=12729122}={}){const e=s=>new je(s),i={color:n,metalness:.45,roughness:.32,clearcoat:1,clearcoatRoughness:.05};return{paint:new Wo({...i,side:ke}),paintOut:new Wo(i),headliner:e({color:2829360,roughness:.95,side:Ne}),hidden:new Ti({visible:!1}),glass:new Wo({color:725528,roughness:.04,transparent:!0,opacity:.62,clearcoat:1,envMapIntensity:1.6,side:ke,depthWrite:!1}),trim:e({color:855568,roughness:.6,metalness:.2}),interior:e({color:1776671,roughness:.85,side:ke}),chrome:e({color:14277857,metalness:1,roughness:.16}),mirror:e({color:8160654,metalness:1,roughness:.06}),rim:e({color:2764083,metalness:.9,roughness:.3,side:ke}),rubber:e({color:1184275,roughness:.9,side:ke}),disc:e({color:7040626,metalness:.8,roughness:.45}),caliper:e({color:t,roughness:.4}),liner:e({color:328965,roughness:1,side:ke}),head:e({color:16777215,emissive:16773852,emissiveIntensity:1.6,roughness:.1}),tail:e({color:3801088,emissive:16718352,emissiveIntensity:1.2,roughness:.2}),plate:e({color:15132384,roughness:.5})}}const he=(n,t,e,i=0,s=0,r=0)=>{const o=new ee(t,e);return o.position.set(i,s,r),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o};function qv(n,t,e){const i=n.wheelRadius,s=n.spec.tireWidth,r=i*.7,o=new ve,a=new ve,c=new ve,l=[[r,-s/2],[i-.035,-s/2],[i-.01,-s/2+.02],[i,-s/2+.045],[i,s/2-.045],[i-.01,s/2-.02],[i-.035,s/2],[r,s/2]];he(c,new nr(l.map(([h,u])=>new rt(h,u)),36).rotateZ(Math.PI/2),t.rubber),he(c,new Qe(r,r,s*.86,28,1,!0).rotateZ(Math.PI/2),t.rim),he(c,new Qe(r*.2,r*.2,.05,16).rotateZ(Math.PI/2),t.chrome,e*(s/2-.03));for(let h=0;h<5;h++){const u=he(c,new de(.035,r*.92,.045).translate(0,r*.46,0),t.chrome,e*(s/2-.04));u.rotation.x=h/5*Math.PI*2}return he(a,new Qe(r*.82,r*.82,.025,28).rotateZ(Math.PI/2),t.disc,e*(s/2-.1)),he(a,new de(.05,r*.5,r*.3),t.caliper,e*(s/2-.085),r*.45,-r*.4).rotation.x=.5,a.add(c),o.add(a),{pivot:o,steer:a,spin:c}}function Yv({preset:n="coupe",paint:t,caliper:e,...i}={}){const s=Gv({...Dc[n],...i}),r=s.spec,o=Xv({...t!==void 0&&{paint:t},...e!==void 0&&{caliper:e}}),a=new ve,c=new ve,l=new ve,h=new ve,u=r.height*.42;c.position.y=u,l.position.y=-u,c.add(l),l.add(h),a.add(c);const f=(U,q,J)=>{const ct=Math.max(2,Math.ceil((q-U)/.05));return Array.from({length:ct+1},(Ct,Y)=>$o(s,te(U,q,Y/ct),J))},d=(U,q)=>[$o(s,U,q),$o(s,U,!q)],g=s.rearAxle,x=s.frontAxle,m=s.archR,p=he(l,Zo([f(-s.half,g-m,!1),d(g-m,!1),f(g-m,g+m,!0),d(g+m,!0),f(g+m,x-m,!1),d(x-m,!1),f(x-m,x+m,!0),d(x+m,!0),f(x+m,s.half,!1)],{cap:!0}),o.paint),M=U=>te(r.cabinRear,r.cabinFront,(U+.5)/48),_=(r.roofRear+r.roofFront)/2-.02,v=(U,q,J)=>{const ct=M(q);return[1,2,11,12].includes(J)?ct>r.roofRear+.02&&ct<r.cabinFront-.03&&Math.abs(ct-_)>.018?1:0:ct>r.roofFront&&J>=4&&J<=9||[5,6,7,8].includes(J)&&ct<r.roofRear?1:0},R=Array.from({length:49},(U,q)=>Wv(s,s.zOf(te(r.cabinRear,r.cabinFront,q/48)))),b=Zo([R],{closed:!1,groupOf:v}),E=he(l,b,[o.paintOut,o.glass]);he(h,b,[o.headliner,o.hidden]).castShadow=!1;for(const U of[g,x])he(l,new Qe(m-.01,m-.01,r.width*.9,24,1,!0,0,Math.PI).rotateZ(Math.PI/2),o.liner,0,s.wheelRadius,U);const w=s.half,y=-s.half,S=U=>(s.top(U)+s.underside(U))/2;for(const U of[1,-1]){he(l,new de(.36,.07,.06),o.head,U*s.halfWidth(w)*.66,S(w)+.03,w-.015),he(l,new de(.28,.08,.06),o.tail,U*s.halfWidth(y)*.7,s.top(y)-.12,y+.01);const q=s.cabinFrontZ-.1,J=U*(s.halfWidth(q)*.93+.08),ct=s.top(q)+.09;he(l,new Sn(1,16,10),o.paint,J,ct,q).scale.set(.075,.05,.06),he(l,new ir(1,24).rotateY(Math.PI),o.mirror,J,ct,q-.061).scale.set(.066,.042,1),he(l,new de(.06,.02,.04),o.trim,J-U*.07,ct-.03,q)}he(l,new de(s.halfWidth(y)*1,.04,.05),o.tail,0,s.top(y)-.12,y+.01),he(l,new de(s.halfWidth(w)*.84,.12,.05),o.trim,0,S(w)-.05,w-.01),he(l,new de(s.halfWidth(y)*1.4,.08,.2),o.trim,0,s.underside(y)+.02,y+.08),he(l,new de(.52,.11,.02),o.plate,0,S(y)-.05,y-.012);for(const U of[-.42,.42])he(l,new Qe(.045,.045,.14,14).rotateX(Math.PI/2),o.chrome,U,s.underside(y)+.04,y-.01);if(r.spoiler){const U=y+.22;he(l,new de(r.width*.8,.03,.26),o.trim,0,s.top(U)+.12,U).rotation.x=-.1;for(const q of[-.5,.5])he(l,new de(.04,.12,.08),o.trim,q,s.top(U)+.06,U)}const P=[];for(let U=0;U<=24;U++){const q=te(s.cabinRearZ+.05,s.cabinFrontZ-.05,U/24),J=s.halfWidth(q)*.9,ct=s.top(q)+.035;P.push([[J,ct,q],[-J,ct,q]])}he(h,Zo([P],{closed:!1}),o.interior);const{eye:N,dash:D,steeringWheel:z}=s;he(h,new de(s.halfWidth(D.z)*1.7,.1,.3),o.interior,0,D.y,D.z);for(const U of[s.driverX,-s.driverX]){const q=N.y+.02-(s.belt-.25);he(h,new de(.46,q,.09),o.interior,U,s.belt-.25+q/2,N.z-.22).rotation.x=-.15}const $=he(h,new Ys(.18,.02,10,28),o.trim,z.x,z.y,z.z);$.rotation.x=.4;const G=s.wheels.map(U=>{const q=qv(s,o,U.side);return q.pivot.position.set(U.x,U.y,U.z),a.add(q.pivot),{...q,front:U.front,side:U.side}}),H=s.cabinFrontZ+.35,F={eye:{...s.eye},hood:{x:0,y:s.top(H)+.14,z:H}};return{root:a,body:c,shell:l,interior:h,hull:p,cabin:E,steeringWheel:$,wheels:G,materials:o,layout:s,mounts:F}}const bi=Re.spatial.scales.navCell,$v=.14;function Zv(n,t=7){if(n==null||n.trim()==="")return t;const e=n.trim();return/^-?\d+$/.test(e)?io(Number(e)):bn(0,e)}function Gu(n,t,e){const i=Math.cos(n.yaw),s=Math.sin(n.yaw),r=t-n.x,o=e-n.z;return{lx:r*i-o*s,lz:r*s+o*i}}function Vu(n,t,e){const i=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:n.x+t*i+e*s,z:n.z-t*s+e*i}}function ls(n,t,e){const{lx:i,lz:s}=Gu(n,t,e);return Math.hypot(Math.max(0,Math.abs(i)-n.hx),Math.max(0,Math.abs(s)-n.hz))}function jv(n,t,e,i=0){const{lx:s,lz:r}=Gu(n,t,e);return Math.abs(s)<n.hx+i&&Math.abs(r)<n.hz+i}function Wu(n,t,e=0){const i=[n.yaw,t.yaw].flatMap(o=>[[Math.cos(o),-Math.sin(o)],[Math.sin(o),Math.cos(o)]]),s=t.x-n.x,r=t.z-n.z;for(const[o,a]of i){const c=l=>{const h=Math.cos(l.yaw),u=Math.sin(l.yaw);return(l.hx+e)*Math.abs(h*o-u*a)+(l.hz+e)*Math.abs(u*o+h*a)};if(Math.abs(s*o+r*a)>=c(n)+c(t))return!1}return!0}const ts=n=>({x:n.x,z:n.z,hx:n.w/2,hz:n.d/2,yaw:n.rot}),Uc=n=>({x:n.x,z:n.z,hx:n.width/2,hz:n.length/2,yaw:n.rot});function Nc(n,t=1.2){return Vu({x:n.x,z:n.z,yaw:n.rot},n.door,n.d/2+t)}function Ai(n){return Math.ceil(2*n/bi)}function Ae(n,t,e){const i=Ai(n);return{x:Math.min(i-1,Math.max(0,Math.floor((t+n)/bi))),y:Math.min(i-1,Math.max(0,Math.floor((e+n)/bi)))}}function $r(n,t){return{x:-n+(t.x+.5)*bi,z:-n+(t.y+.5)*bi}}function Kv(n,t,e,i){let s=1/0;for(const r of n)s=Math.min(s,ls(r,e,i));for(const r of t)s=Math.min(s,Math.hypot(e-r.x,i-r.z)-r.r);return s}function jo(n,t,e,i){const s=Ai(n),r=zv(s,s,1),o=(a,c,l,h,u)=>{const f=Ae(n,a,c),d=Ae(n,l,h);for(let g=f.y;g<=d.y;g++)for(let x=f.x;x<=d.x;x++){const m=$r(n,{x,y:g});u(m.x,m.z)&&xh(r,x,g,0)}};for(let a=0;a<s;a++)for(let c=0;c<s;c++){const l=$r(n,{x:c,y:a});(Math.abs(l.x)>n-i||Math.abs(l.z)>n-i)&&xh(r,c,a,0)}for(const a of t){const c=Math.hypot(a.hx,a.hz)+i;o(a.x-c,a.z-c,a.x+c,a.z+c,(l,h)=>ls(a,l,h)<=i)}for(const a of e){const c=a.r+i;o(a.x-c,a.z-c,a.x+c,a.z+c,(l,h)=>Math.hypot(l-a.x,h-a.z)<=c)}return r}function Mi(n,t,e=8){const i=(s,r)=>s>=0&&r>=0&&s<n.width&&r<n.height&&(n.cost[r*n.width+s]??0)>0;if(i(t.x,t.y))return t;for(let s=1;s<=e;s++){let r=null,o=1/0;for(let a=-s;a<=s;a++)for(let c=-s;c<=s;c++){if(Math.max(Math.abs(c),Math.abs(a))!==s||!i(t.x+c,t.y+a))continue;const l=c*c+a*a;l<o&&(o=l,r={x:t.x+c,y:t.y+a})}if(r)return r}return null}function Jv(n,t){const e=oe.world,i=[],s=n.int(e.houseCount.min,e.houseCount.max);for(let r=0;r<900&&i.length<s;r++){const o=n.range(e.houseWidth[0],e.houseWidth[1]),a=n.range(e.houseDepth[0],e.houseDepth[1]),c=n.range(-t+5,t-5),l=n.range(-t+5,t-5),h=Math.atan2(-c,-l)+n.range(-.3,.3),u=ts({x:c,z:l,w:o,d:a,rot:h}),f=Math.hypot(o,a)/2;if(Math.abs(c)+f>t-4.5||Math.abs(l)+f>t-4.5||ls(u,0,0)<e.plazaRadius+1||i.some(p=>Wu(ts(p),u,e.streetGap/2)))continue;const d=n.bool(.35)?2:1,g=n.range(-o/2+1.3,o/2-1.3),x={x:c,z:l,w:o,d:a,rot:h,storeys:d,door:g,wall:n.int(0,2),roof:n.int(0,2),chimney:n.bool(.7)?n.range(-o/2+1,o/2-1):null,candle:n.bool(.2)},m=Nc(x,2.2);i.some(p=>jv(ts(p),m.x,m.z,.6))||i.push(x)}return i}function Qv(n,t,e){const i=Dc.hatch,s=n.range(0,360),r=(a,c,l)=>({x:a,z:c,rot:l,length:i.length,width:i.width,height:i.height,hue:s}),o=a=>{const c=Uc(a),l=a.length/2+.5;return Math.abs(a.x)+l>t-3||Math.abs(a.z)+l>t-3||Math.hypot(a.x-oe.player.spawn.x,a.z-oe.player.spawn.z)<9||ls(c,0,0)<oe.world.wellRadius+3?!1:!e.some(h=>Wu(ts(h),c,1.15))};for(let a=0;a<200;a++){const c=n.pick(e),l=n.bool()?1:-1,h=Vu({x:c.x,z:c.z,yaw:c.rot},l*(c.w/2+2.5+i.width/2),n.range(-c.d/2+1.5,c.d/2-1.5)),u=r(h.x,h.z,c.rot+(n.bool()?0:Math.PI));if(o(u))return u}for(let a=0;a<400;a++){const c=r(n.range(-t+6,t-6),n.range(-t+6,t-6),n.range(-Math.PI,Math.PI));if(o(c))return c}return r(t-8,t-8,.4)}function t_(n,t,e,i,s,r){const o=oe.world,a=oe.player.spawn,c=[],l=(u,f)=>{const d=Ae(t,u,f);return Number.isFinite(r[d.y*Ai(t)+d.x]??1/0)},h=(u,f)=>l(u,f)&&Kv(e,[i],u,f)>=o.lanternClearance&&Math.abs(u)<t-3&&Math.abs(f)<t-3&&c.every(d=>Math.hypot(d.x-u,d.z-f)>=o.lanternSpacing);for(let u=0;u<400&&c.length===0;u++){const f=n.range(o.firstLanternDistance[0],o.firstLanternDistance[1]),d=n.range(-1.1,1.1),g=a.x+Math.sin(d)*f,x=a.z+Math.cos(d)*f;h(g,x)&&js(s,Ae(t,a.x,a.z),Ae(t,g,x))&&c.push({x:g,z:x})}for(let u=0;u<3e3&&c.length<o.lanternCount;u++){const f=n.range(-t+3,t-3),d=n.range(-t+3,t-3);Math.hypot(f-a.x,d-a.z)<12||h(f,d)&&c.push({x:f,z:d})}return c}function e_(n,t,e,i,s){const r=oe.world,o=oe.player.spawn,a=e.map(ts),c=Uc(i),l=e.map(u=>Nc(u,1.5));return Hu({rng:n,count:r.treeCount,spacing:r.treeSpacing,bounds:[-t+2.5,-t+2.5,t-2.5,t-2.5],accept:(u,f)=>Math.hypot(u,f)>r.plazaRadius+2&&Math.hypot(u-o.x,f-o.z)>5&&a.every(d=>ls(d,u,f)>r.treeClearOfHouses+1.2)&&ls(c,u,f)>2.6&&l.every(d=>Math.hypot(d.x-u,d.z-f)>3)&&s.every(d=>Math.hypot(d.x-u,d.z-f)>3.2)}).map(u=>Xu(n,u.x,u.z))}function Xu(n,t,e){const i=n.bool(.4);return{x:t,z:e,kind:i?"conifer":"broadleaf",trunk:i?n.range(.16,.24):n.range(.2,.32),height:i?n.range(9,13.5):n.range(7,11.5),yaw:n.range(0,Math.PI*2),tint:n.range(0,1)}}function n_(n,t){const e=(i,s)=>{const r=Math.max(Math.abs(i),Math.abs(s));return r>t+2.5&&r<t+16};return Hu({rng:n,count:190,spacing:4.2,bounds:[-t-16,-t-16,t+16,t+16],accept:e,maxTries:9e3}).map(i=>Xu(n,i.x,i.z))}function i_(n,t,e,i,s){const r=oe.player.spawn,o=Ae(t,r.x,r.z),a=Ai(t);let c=null,l=-1/0;for(let h=0;h<160;h++){const u=n.range(-t+3,t-3),f=n.range(-t+3,t-3),d=Ae(t,u,f);if((e.cost[d.y*a+d.x]??0)===0||!Number.isFinite(s[d.y*a+d.x]??1/0))continue;const g=$r(t,d),x=Math.hypot(g.x-r.x,g.z-r.z);if(x<oe.zombie.minSpawnDistance)continue;const p=(!js(i,o,d)?100:0)+Math.min(x,45);p>l&&(l=p,c=g)}return c??{x:t-4,z:t-4}}function s_(n,t,e,i){const s=Ai(n),r=new Uint8Array(s*s),o=Mi(t,Ae(n,0,-3.5));if(!o)return r;const a=[...e.map(c=>Nc(c,1)),...i];for(const c of a){const l=Mi(t,Ae(n,c.x,c.z));if(!l)continue;const h=ku(t,l,o,{maxExpansions:2e4});for(const u of h?.cells??[])r[u.y*s+u.x]=1}return r}function r_(n){const t=oe.world.half,e=io(n);let i=null;for(let s=0;s<oe.world.attempts;s++){const r=P=>$s(bn(e,`${P}:${s}`)),o=Jv(r("houses"),t);if(o.length<oe.world.houseCount.min-2)continue;const a=Qv(r("car"),t,o),c={x:0,z:0,r:oe.world.wellRadius},l=[...o.map(ts),Uc(a)],h=oe.zombie.radius+oe.zombie.navMargin,u=jo(t,l,[],.2),f=oe.player.spawn,d=jo(t,l,[c],h),g=Mi(d,Ae(t,f.x,f.z));if(!g)continue;const x=_h(d,g).distance,m=t_(r("lanterns"),t,l,c,u,x);if(m.length<oe.world.lanternCount)continue;const p=e_(r("trees"),t,o,a,m),M=[c,...p.map(P=>({x:P.x,z:P.z,r:P.trunk})),...m.map(P=>({x:P.x,z:P.z,r:$v}))],_=jo(t,l,M,h),v=Mi(_,Ae(t,f.x,f.z));if(!v)continue;const R=_h(_,v).distance,b=Ai(t),E=m.every(P=>{const N=Mi(_,Ae(t,P.x,P.z),4);return N!==null&&Number.isFinite(R[N.y*b+N.x]??1/0)}),w=i_(r("zombie"),t,_,u,R),y=m[0],S={seed:e,attempt:s,half:t,houses:o,car:a,well:c,trees:p,borderTrees:n_(r("border"),t),lanterns:m,playerSpawn:{x:f.x,z:f.z,facing:Math.atan2(y.x-f.x,y.z-f.z)},zombieSpawn:w,boxes:l,circles:M,nav:_,sight:u,streets:s_(t,_,o,m)};if(i=S,E&&Math.hypot(w.x-f.x,w.z-f.z)>=oe.zombie.minSpawnDistance)return S}if(!i)throw new Error(`no village fits seed ${n}`);return i}function Zr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=yh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const g=yh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function yh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ie(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ks=n=>n-Math.floor(n);function o_(n,t){const e=An(n);return vs({size:t,normalStrength:1.6,sample:(i,s,r,o)=>{const a=e.fbm(r*5,o*5,1,4,5),c=e.hash(i,s,2),l=Math.abs(e.fbm(r*9,o*9,3,3,9)-.5),h=Kt(.012,0,l)*.5,u=.8+.09*(a-.5)+.03*(c-.5)-.12*h;return{h:.5*a+.25*c-h,r:u*1.02,g:u*.99,b:u*.94,rough:.9+.06*c}}})}function a_(n,t){const e=An(n);return vs({size:t,normalStrength:2.2,sample:(i,s,r,o)=>{const a=Math.floor(o*4),c=Ks(o*4),l=Kt(.04,0,c)+Kt(.96,1,c),h=e.fbm(r*2,o*40+a*3.1,4+a,3,0),u=e.value(r*64,o*4+a*7,6,64),f=.42+.12*(h-.5)+.06*(u-.5)+.04*(e.hash(a,0,7)-.5)-.18*l;return{h:h*.6-l,r:f*1.08,g:f*.86,b:f*.66,rough:.82+.1*h}}})}function c_(n,t){const e=An(n);return vs({size:t,normalStrength:2.6,sample:(i,s,r,o)=>{const c=Math.floor(o*8),l=6,h=c%2*.5,u=Ks(r*l+h),f=Ks(o*8),d=Kt(.08,0,u)+Kt(.92,1,u),g=f,x=e.hash(Math.floor(r*l+h),c,9),m=Kt(.62,.8,e.fbm(r*3,o*3,10,3,3))*.35,p=.55+.12*(x-.5)-.2*d-.08*(1-g);return{h:g*.8-d,r:p*(1-m*.4),g:p*(.98+m*.2),b:p*(.95-m*.3),rough:.78+.15*m}}})}function l_(n,t){const e=An(n);return vs({size:t,normalStrength:2.4,sample:(i,s,r,o)=>{const c=Math.floor(o*5),l=e.hash(c,1,11)*.5,h=3+Math.floor(e.hash(c,2,12)*2),u=Ks(r*h+l),f=Ks(o*5),d=Math.max(Kt(.06,0,u)+Kt(.94,1,u),Kt(.08,0,f)+Kt(.92,1,f)),g=e.hash(Math.floor(r*h+l),c,13),x=e.fbm(r*16,o*16,14,3,16),m=Te(.46+.14*(g-.5)+.08*(x-.5)-.18*d,.15,.9);return{h:(1-d)*(.6+.4*x),r:m*1.02,g:m,b:m*.95,rough:.86+.1*d}}})}function h_(n,t){const e=An(n);return vs({size:t,normalStrength:2,sample:(i,s,r,o)=>{const a=e.fbm(r*8,o*8,15,4,8),c=e.fbm(r*48,o*48,16,2,48),l=e.hash(i,s,17),h=Kt(.93,.97,e.value(r*96,o*96,18,96)),u=.82+.12*(a-.5)+.08*(c-.5)+.05*(l-.5)+.12*h;return{h:.5*a+.3*c+.4*h,r:u,g:u,b:u*.97,rough:.92-.2*h}}})}function u_(n,t){const e=An(n);return vs({size:t,normalStrength:2.8,sample:(i,s,r,o)=>{const a=e.fbm(r*12,o*3,19,4,12),c=.2+.1*a+.03*(e.hash(i,s,20)-.5);return{h:a,r:c*1.1,g:c*.92,b:c*.78,rough:.95}}})}function f_(){return Cu(64,64,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,240,200,0.8)"),i.addColorStop(1,"rgba(255,200,120,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})}function d_(n,t){const e=t?128:256;return{plaster:o_(n+1,e),timber:a_(n+2,e),roof:c_(n+3,e),stone:l_(n+4,e),ground:h_(n+5,t?256:512),bark:u_(n+6,t?64:128),glow:f_()}}function nn(n,t={}){return new je({map:n.map,roughnessMap:n.roughnessMap,normalMap:n.normalMap,roughness:1,metalness:0,...t})}const mi=3,Nn=.4,dn=38*Math.PI/180,p_=.45;function qu(n,t){const e=n.getAttribute("position"),i=n.getAttribute("normal"),s=n.getAttribute("uv");for(let r=0;r<e.count;r++){const o=Math.abs(i.getX(r)),a=Math.abs(i.getY(r)),c=Math.abs(i.getZ(r)),l=e.getX(r),h=e.getY(r),u=e.getZ(r);o>=a&&o>=c?s.setXY(r,u/t,h/t):a>=c?s.setXY(r,l/t,u/t):s.setXY(r,l/t,h/t)}return s.needsUpdate=!0,n}const Xt=(n,t,e,i=2)=>qu(new de(n,t,e),i);class m_{map=new Map;m=new Wt;e=new gn;add(t,e,i,s,r,o,a=0,c=0,l=0){const h=e.index?e.toNonIndexed():e;h!==e&&e.dispose(),this.m.makeRotationFromEuler(this.e.set(a,c,l)).setPosition(s,r,o).premultiply(i),h.applyMatrix4(this.m);for(const f of Object.keys(h.attributes))["position","normal","uv"].includes(f)||h.deleteAttribute(f);let u=this.map.get(t);u||this.map.set(t,u=[]),u.push(h)}merged(){const t=[];for(const[e,i]of this.map){const s=Zr(i,!1);for(const r of i)r.dispose();s&&t.push([e,s])}return t}}function g_(n,t,e){const i=new pu;i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(0,t),i.closePath();const s=new wc(i,{depth:e,bevelEnabled:!1});return s.rotateY(Math.PI/2),s.translate(-e/2,0,0),qu(s,3)}function x_(n,t,e){const i=new Wt().makeRotationY(t.rot).setPosition(t.x,0,t.z),s=t.storeys*mi,r=t.w,o=t.d,a=`wall${t.wall}`,c=`roof${t.roof}`,l=o/2*Math.tan(dn),h=s+l;n.add("stone",Xt(r+.14,Nn,o+.14,1.2),i,0,Nn/2,0),n.add(a,Xt(r,s-Nn,o,3),i,0,Nn+(s-Nn)/2,0),n.add(a,g_(o,l,r),i,0,s,0);const u=o/2+p_,f=u/Math.cos(dn)+.12,d=.14;for(const p of[1,-1]){const M=p*(u/2)-p*.05,_=h-u/2*Math.tan(dn),v=p*Math.sin(dn)*(d/2),R=Math.cos(dn)*(d/2);n.add(c,Xt(r+.7,d,f,2),i,0,_+R,M+v,p*dn)}n.add("timber",Xt(r+.8,.16,.22,2),i,0,h+.1,0);for(const p of[1,-1])for(const M of[1,-1]){const _=u/Math.cos(dn);n.add("timber",Xt(.06,.2,_,2),i,p*(r/2+.36),h-u/2*Math.tan(dn)-.06,M*(u/2),M*dn)}if(t.chimney!==null){const p=-o*.22,M=h-Math.abs(p)*Math.tan(dn)-.5,_=h+.8;n.add("stone",Xt(.6,_-M,.6,1.2),i,t.chimney,(M+_)/2,p),n.add("stone",Xt(.72,.1,.72,1.2),i,t.chimney,_,p)}for(const[p,M]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.add("timber",Xt(.2,s-Nn,.2,2),i,p*(r/2-.07),Nn+(s-Nn)/2,M*(o/2-.07));t.storeys===2&&(n.add("timber",Xt(r+.04,.2,.08,2),i,0,mi,o/2+.02),n.add("timber",Xt(r+.04,.2,.08,2),i,0,mi,-o/2-.02),n.add("timber",Xt(.08,.2,o+.04,2),i,r/2+.02,mi,0),n.add("timber",Xt(.08,.2,o+.04,2),i,-r/2-.02,mi,0));const g=.3;n.add("door",Xt(.95,2.1,.08,1),i,t.door,g+1.05,o/2+.03),n.add("timber",Xt(1.25,.16,.14,1),i,t.door,g+2.18,o/2+.05);for(const p of[1,-1])n.add("timber",Xt(.14,2.2,.14,1),i,t.door+p*.545,g+1.1,o/2+.05);n.add("stone",Xt(1.4,g,.7,1.2),i,t.door,g/2,o/2+.35);let x=t.candle;const m=(p,M,_)=>{const v=_==="front"?0:_==="back"?Math.PI:_==="right"?Math.PI/2:-Math.PI/2,R=_==="front"||_==="back"?o/2:r/2,b=(w,y,S,P,N)=>{const D=Math.cos(v),z=Math.sin(v);n.add(w,y,i,S*D+N*z,P,-S*z+N*D,0,v)},E=x&&_==="front"&&e()<.6;if(E&&(x=!1),b(E?"candle":"glass",Xt(.9,1.1,.04,1),p,M,R+.005),b("timber",Xt(1.04,.08,.1,1),p,M+.59,R+.03),b("timber",Xt(1.04,.08,.1,1),p,M-.59,R+.03),b("timber",Xt(.08,1.1,.1,1),p-.48,M,R+.03),b("timber",Xt(.08,1.1,.1,1),p+.48,M,R+.03),b("timber",Xt(.06,1.1,.06,1),p,M,R+.03),b("stone",Xt(1.15,.07,.2,1),p,M-.66,R+.08),e()<.7)for(const w of[1,-1])b("door",Xt(.46,1.16,.04,1),p+w*.76,M,R+.04)};for(let p=0;p<t.storeys;p++){const M=Nn+1.55+p*mi,_=[-(r/2-1.3),r/2-1.3,...r>8.4?[-(r/2-3.1),r/2-3.1]:[]];for(const v of _)(p>0||Math.abs(v-t.door)>1.35)&&m(v,M,"front");p>0&&Math.abs(t.door)<r/2-2.2&&_.every(v=>Math.abs(v-t.door)>1.3)&&m(t.door,M,"front");for(const v of[-r/4,r/4])m(v,M,"back");for(const v of o>7?[-o/4,o/4]:[0])m(-v,M,"right"),m(v,M,"left")}}function v_(n){const t=new Wt,e=[[.82,0],[1.1,0],[1.1,.82],[1.04,.9],[.82,.9],[.82,.02]].map(([r,o])=>new rt(r,o)),i=new nr(e,28),s=i.getAttribute("uv");for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)*5,s.getY(r)*1.2);n.add("stone",i,t,0,0,0),n.add("iron",new ir(.82,24).rotateX(-Math.PI/2),t,0,.35,0);for(const r of[1,-1])n.add("timber",Xt(.14,2.3,.14,1),t,r*.96,1.15,0);n.add("timber",Xt(2.1,.12,.12,1),t,0,2.05,0);for(const r of[1,-1])n.add("roof0",Xt(2.5,.08,1,1),t,0,2.45-.18,r*.38,r*.62);n.add("timber",new Qe(.16,.13,.3,12),t,0,1.3,0)}function __(n,t,e){const i=new Wt;for(const h of[1,-1])for(const u of[.45,.95])n.add("timber",Xt(2*t+.2,.1,.06,2),i,0,u,h*(t+.05)),n.add("timber",Xt(.06,.1,2*t+.2,2),i,h*(t+.05),u,0);const s=2.4,r=Math.round(2*t/s),o=r*4,a=new Ya(Xt(.12,1.15,.12,1),e,o),c=new Wt;let l=0;for(let h=0;h<r;h++){const u=-t+h*s;for(const[f,d]of[[u,-t],[t,u],[-u,t],[-t,-u]])a.setMatrixAt(l++,c.makeTranslation(f*1.0012,.575,d*1.0012))}return a.castShadow=!0,a.receiveShadow=!0,a}function M_(n){const t=An(n),e=(o,a,c,l,h,u,f)=>{const d=new Tc(o,2),g=d.getAttribute("position"),x=[];for(let m=0;m<g.count;m++){const p=g.getX(m),M=g.getY(m),_=g.getZ(m),v=Math.hypot(p,M,_),R=.8+.42*t.fbm(p*.9+f,M*.9,_*.9+f*3,3);g.setXYZ(m,a+p/v*o*R,c+M/v*o*R*.9,l+_/v*o*R);const b=Te(h+(u-h)*Kt(-o,o,M),0,1.3);x.push(b,b,b)}return d.setAttribute("color",new Jt(x,3)),d.deleteAttribute("uv"),d.computeVertexNormals(),d},i=Zr([e(2.7,0,6.6,0,.5,1.05,1),e(1.9,1.3,7.8,.6,.55,1.1,2),e(1.8,-1.2,7.4,-.8,.5,1.05,3),e(1.6,.2,8.6,-.9,.6,1.12,4),e(1.7,-.4,5.6,1.2,.45,.95,5)].map(o=>o.index?o.toNonIndexed():o),!1),s=Zr([0,1,2,3].map(o=>{const a=2.3-o*.48,c=3.6-o*.45,l=2.6+o*2+c/2,h=new sr(a,c,10,2);h.translate(0,l,0);const u=h.getAttribute("position"),f=[];for(let d=0;d<u.count;d++){const g=.85+.3*t.hash(d,o,7);u.setX(d,u.getX(d)*g),u.setZ(d,u.getZ(d)*g);const x=.5+.55*Kt(l-c/2,l+c/2,u.getY(d));f.push(x,x,x)}return h.setAttribute("color",new Jt(f,3)),h.deleteAttribute("uv"),h.computeVertexNormals(),h.index?h.toNonIndexed():h}),!1),r=o=>{const a=new Qe(.16,.27,o,9,3);a.translate(0,o/2,0);const c=a.getAttribute("uv");for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*2,c.getY(l)*o/1.5);return a};return{broadCrown:i,coneCrown:s,broadTrunk:r(6.2),coneTrunk:r(9.5)}}function Sh(n,t,e,i){const s=n.filter(d=>d.kind==="broadleaf"),r=n.filter(d=>d.kind==="conifer"),o=[],a=new Wt,c=new Ei,l=new I,h=new I,u=new I(0,1,0),f=(d,g,x,m,p)=>{if(d.length===0)return;const M=new Ya(g,e.bark,d.length),_=new Ya(x,m,d.length);d.forEach((v,R)=>{const b=v.height/10,E=v.trunk/.27;c.setFromAxisAngle(u,v.yaw),M.setMatrixAt(R,a.compose(l.set(v.x,-.25,v.z),c,h.set(E,b,E))),_.setMatrixAt(R,a.compose(l.set(v.x,-.25,v.z),c,h.set(b,b,b))),_.setColorAt(R,Kn(p+(v.tint-.5)*22,.42+.12*v.tint,.34+.12*v.tint)),M.setColorAt(R,new wt().setScalar(.85+.3*v.tint))});for(const v of[M,_])v.castShadow=i,v.receiveShadow=!0,v.computeBoundingSphere(),o.push(v)};return f(s,t.broadTrunk,t.broadCrown,e.leaf,78),f(r,t.coneTrunk,t.coneCrown,e.needle,118),o}function y_(n){const t=Ai(n.half),e=n.streets,i=new Float32Array(t*t),s=2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=0,c=0;for(let l=-s;l<=s;l++)for(let h=-s;h<=s;h++){const u=o+h,f=r+l;u<0||f<0||u>=t||f>=t||(a+=e[f*t+u]??0,c++)}i[r*t+o]=a/c}return(r,o)=>{const a=(r+n.half)/bi-.5,c=(o+n.half)/bi-.5,l=Math.floor(a),h=Math.floor(c),u=a-l,f=c-h,d=(x,m)=>x<0||m<0||x>=t||m>=t?0:i[m*t+x]??0,g=d(l,h)*(1-u)*(1-f)+d(l+1,h)*u*(1-f)+d(l,h+1)*(1-u)*f+d(l+1,h+1)*u*f;return Kt(.05,.45,g)}}function S_(n,t,e){const r=new er(240,240,240,240).rotateX(-Math.PI/2),o=r.getAttribute("position"),a=r.getAttribute("uv"),c=[],l=An(bn(e,"ground")),h=y_(n),u=Kn(72,.36,.33),f=Kn(48,.3,.38),d=Kn(28,.3,.33),g=Kn(80,.32,.22),x=new wt;for(let M=0;M<o.count;M++){const _=o.getX(M),v=o.getZ(M);a.setXY(M,_/4,v/4);const R=Math.max(Math.abs(_),Math.abs(v))-n.half;x.copy(u).lerp(f,Kt(.55,.75,l.fbm(_/23,v/23,1,3)));let b=h(_,v);for(const E of n.boxes){const w=Math.abs((_-E.x)*Math.cos(E.yaw)-(v-E.z)*Math.sin(E.yaw))-E.hx,y=Math.abs((_-E.x)*Math.sin(E.yaw)+(v-E.z)*Math.cos(E.yaw))-E.hz;b=Math.max(b,.7*Kt(1.6,.2,Math.hypot(Math.max(w,0),Math.max(y,0))))}x.lerp(d,b*(.75+.25*l.fbm(_/3,v/3,2,2))),x.lerp(g,Kt(0,6,R)),c.push(x.r,x.g,x.b)}r.setAttribute("color",new Jt(c,3));const m=nn(t.ground,{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),p=new ee(r,m);return p.receiveShadow=!0,p}function b_(n,t){const e=oe.world.plazaRadius,i=new ir(e,48).rotateX(-Math.PI/2),s=i.getAttribute("position"),r=i.getAttribute("uv");for(let c=0;c<s.count;c++)r.setXY(c,s.getX(c)/1.4,s.getZ(c)/1.4);const o=nn(t.stone,{color:Kn(30,.08,.72),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new ee(i,o);return a.position.y=.01,a.receiveShadow=!0,a}function E_(n,t,e){const i=new Sn(1,10,8),s=new de(.2,.28,.2);return n.lanterns.map((r,o)=>{const a=Math.atan2(-r.x,-r.z)-Math.PI/2,c=new Wt().makeRotationY(a).setPosition(r.x,0,r.z),l=.44,h=1.97;t.add("timber",Xt(.13,2.4,.13,1),c,0,1.2,0),t.add("timber",Xt(.55,.07,.07,1),c,.24,2.3,0),t.add("iron",new sr(.2,.16,4),c,l,h+.22,0,0,Math.PI/4),t.add("iron",Xt(.26,.04,.26,1),c,l,h-.16,0),t.add("iron",Xt(.02,.12,.02,1),c,l,2.22,0);for(const[m,p]of[[1,1],[1,-1],[-1,1],[-1,-1]])t.add("iron",Xt(.025,.32,.025,1),c,l+m*.11,h,p*.11);const u=new I(l,h,0).applyMatrix4(c),f=new je({color:1909808,emissive:new wt(9417983),emissiveIntensity:.18,roughness:.15,metalness:0,transparent:!0,opacity:.85}),d=new ee(s,f);d.position.copy(u),d.rotation.y=a;const g=new ee(i,new Ti({color:new wt(4,2.2,.8)}));g.position.copy(u),g.scale.setScalar(0);const x=new Mu(16754784,0,18,2);return x.position.copy(u),e.add(d,g,x),{index:o,head:u,glass:f,flame:g,light:x,lit:!1,litAt:0}})}function w_(n,t){n.updateMatrixWorld(!0);const e=new Map,i=new ve;n.traverse(s=>{const r=s;if(!r.isMesh)return;if(Array.isArray(r.material)){const c=new ee(r.geometry,r.material);c.matrixAutoUpdate=!1,c.matrix.copy(r.matrixWorld),c.castShadow=r.castShadow,c.receiveShadow=!0,i.add(c);return}const o=(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(r.matrixWorld);for(const c of Object.keys(o.attributes))c!=="position"&&c!=="normal"&&o.deleteAttribute(c);let a=e.get(r.material);a||e.set(r.material,a=[]),a.push(o)});for(const[s,r]of e){const o=Zr(r,!1);for(const c of r)c.dispose();if(!o)continue;const a=new ee(t.track(o),s);a.castShadow=!0,a.receiveShadow=!0,i.add(a)}return i}function T_(n,t,{low:e}){const i=Ru(),s=new ve,r=$s(bn(n.seed,"scenery")),o=(E,w,y)=>Kn(E,w,y),a={wall0:nn(t.plaster,{color:o(38,.14,.86)}),wall1:nn(t.plaster,{color:o(28,.22,.78)}),wall2:nn(t.plaster,{color:o(48,.1,.72)}),roof0:nn(t.roof,{color:o(14,.55,.62)}),roof1:nn(t.roof,{color:o(220,.12,.4)}),roof2:nn(t.roof,{color:o(24,.4,.42)}),stone:nn(t.stone,{color:o(30,.06,.82)}),timber:nn(t.timber,{color:o(25,.25,.55)}),door:nn(t.timber,{color:o(20,.35,.42)}),glass:new je({color:1053980,roughness:.08,metalness:0,envMapIntensity:1.4}),candle:new je({color:2759180,emissive:new wt(16752704),emissiveIntensity:.9,roughness:.3}),iron:new je({color:2829101,roughness:.55,metalness:.7})};for(const E of Object.values(a))i.track(E);const c=new m_;for(const E of n.houses)x_(c,E,()=>r.next());v_(c),s.add(i.track(__(c,n.half,a.timber)));const l=E_(n,c,s);for(const E of l)i.track(E.glass);for(const[E,w]of c.merged()){const y=new ee(i.track(w),a[E]);y.castShadow=E!=="glass"&&E!=="candle",y.receiveShadow=!0,s.add(y)}s.add(i.track(S_(n,t,n.seed)),i.track(b_(n,t)));const h=Yv({preset:"hatch",paint:Kn(n.car.hue,.32,.42)});h.root.position.set(n.car.x,0,n.car.z),h.root.rotation.y=n.car.rot,h.materials.head.emissiveIntensity=0,h.materials.head.color.set(10132118),h.materials.tail.emissiveIntensity=.05,h.body.rotation.z=.004,s.add(w_(h.root,i));for(const E of Object.values(h.materials))i.track(E);const u=M_(bn(n.seed,"trees")),f=i.track(nn(t.bark,{color:o(24,.2,.9)})),d=i.track(new je({vertexColors:!0,roughness:.85})),g=i.track(new je({vertexColors:!0,roughness:.88})),x=Sh(n.trees,u,{bark:f,leaf:d,needle:g},!0),m=Sh(n.borderTrees,u,{bark:f,leaf:d,needle:g},!e);for(const E of[...x,...m])s.add(i.track(E));const p=i.track(new Ti),M=n.houses.map(E=>{const w=E.storeys*mi+E.d/2*Math.tan(dn),y=new ee(i.track(new de(E.w,w,E.d)),p);return y.position.set(E.x,w/2,E.z),y.rotation.y=E.rot,y.updateMatrixWorld(!0),y}),_=new ee(i.track(new de(n.car.width,n.car.height,n.car.length)),p);_.position.set(n.car.x,n.car.height/2,n.car.z),_.rotation.y=n.car.rot,_.updateMatrixWorld(!0),M.push(_);const v=An(bn(n.seed,"flicker")),R=new wt(9417983),b=new wt(16747056);return{root:s,lanterns:l,occluders:M,treeMeshes:x,tracker:i,setLit(E,w,y){const S=l[E];S&&(S.lit=w,S.litAt=y,w||S.flame.scale.setScalar(0),S.glass.emissive.copy(w?b:R),S.glass.emissiveIntensity=w?1.9:.18,S.light.intensity=0)},update(E){for(const w of l){if(!w.lit){w.glass.emissiveIntensity=.14+.1*(.5+.5*Math.sin(E*1.7+w.index*1.3));continue}const y=.85+.3*v.value(E*7,w.index*13,1),S=Kt(0,.5,E-w.litAt);w.light.intensity=9*y*S+30*Math.max(0,1-(E-w.litAt)/.25),w.glass.emissiveIntensity=1.9*y,w.flame.scale.set(.035*y,.07*(.8+.4*y),.035*y)}}}}function A_(n,t,e,i,s,r,o){const a=Math.hypot(n-i,t-s),c=r+e;return a<c&&a>1e-6?(o.x=i+(n-i)/a*c,o.y=s+(t-s)/a*c,!0):(o.x=n,o.y=t,!1)}function R_(n,t,e,i,s){const r=Math.cos(i.yaw),o=Math.sin(i.yaw),a=n-i.x,c=t-i.z,l=a*r-c*o,h=a*o+c*r,u=Math.max(-i.hx,Math.min(i.hx,l)),f=Math.max(-i.hz,Math.min(i.hz,h)),d=l-u,g=h-f;let x=Math.hypot(d,g),m,p;if(x>=e)return s.x=n,s.z=t,!1;if(x>1e-9)m=d/x,p=g/x;else{const R=i.hx-Math.abs(l),b=i.hz-Math.abs(h);R<b?(m=Math.sign(l)||1,p=0,x=-R):(m=0,p=Math.sign(h)||1,x=-b)}const M=e-x,_=l+m*M,v=h+p*M;return s.x=i.x+_*r+v*o,s.z=i.z-_*o+v*r,!0}const Ds={x:0,z:0},C_=1e-9,bh=(n,t)=>n-t>C_?n-t:0;function P_(n,t,e,i,s){if(i.maxSlope===void 0)return!0;const r=s(t,e)-n.y;return r<=0||i.stepHeight!==void 0&&r<=i.stepHeight?!0:r<=Math.tan(i.maxSlope)*Math.hypot(t-n.x,e-n.z)}function L_(n,t,e,i,s,r,o){o.jumped=o.landed=!1;const a=n.grounded,c=Math.min(1,Math.hypot(t.moveX,t.moveY)),l=t.cameraYaw,h=Math.sin(l),u=Math.cos(l),f=-Math.cos(l),d=Math.sin(l),g=h*t.moveY+f*t.moveX,x=u*t.moveY+d*t.moveX,m=Math.hypot(g,x)||1,p=e.jog*c,M=g/m*p,_=x/m*p,v=Math.hypot(n.vx,n.vz),R=(p>v?e.sprint/e.toTop:e.sprint/e.toStop)*i*(n.grounded?1:e.airControl),b=M-n.vx,E=_-n.vz,w=Math.hypot(b,E);if(w>0){const D=Math.min(1,R/w);n.vx+=b*D,n.vz+=E*D}Ds.x=n.x+n.vx*i,Ds.z=n.z+n.vz*i,r&&r(Ds);let y=Ds.x,S=Ds.z;n.grounded&&!P_(n,y,S,e,s)&&(y=n.x,S=n.z);const P=e.sprint*e.overspeed;if(n.vx=(y-n.x)/i,n.vz=(S-n.z)/i,Math.hypot(n.vx,n.vz)>P){const D=P/Math.hypot(n.vx,n.vz);n.vx*=D,n.vz*=D}n.x=y,n.z=S;const N=s(n.x,n.z);return t.jump&&(n.buffer=e.jumpBuffer??0),(n.grounded||(n.coyote??0)>0)&&(t.jump||(n.buffer??0)>0)&&(n.vy=e.jump,n.grounded=!1,o.jumped=!0,n.buffer=0,n.coyote=0),n.grounded&&e.snapDown!==void 0&&n.y-N>e.snapDown&&(n.grounded=!1),n.grounded?n.y=N:(n.vy-=e.gravity*i,n.y+=n.vy*i,n.y<=N&&(n.y=N,n.vy=0,n.grounded=!0,o.landed=!0)),n.coyote=n.grounded?0:a&&!o.jumped?e.coyoteTime??0:bh(n.coyote??0,i),n.buffer=bh(n.buffer??0,i),Math.hypot(n.vx,n.vz)>e.turnMinSpeed&&(n.facing+=Qn(Math.atan2(n.vx,n.vz)-n.facing)*Ke(i,e.turnTau)),o}function D_({capacity:n=1024,allowed:t}={}){const e=t?new Set(t):null,i=new Map;let s=[],r=0,o=0,a=0;const c={tick:0,get size(){return s.length},get dropped(){return o},get rejected(){return a},emit(l,h){return e&&!e.has(l)?(a++,!1):s.length>=n?(o++,!1):(s.push({type:l,payload:h,tick:c.tick,seq:r++}),!0)},on(l,h){if(e&&!e.has(l))throw new RangeError(`event "${l}" is not declared`);const u=h;i.set(l,[...i.get(l)??[],u]);let f=!0;return()=>{if(!f)return;f=!1;const d=i.get(l)??[],g=d.indexOf(u);g>=0&&i.set(l,[...d.slice(0,g),...d.slice(g+1)])}},flush(){const l=s;s=[];let h=0;try{for(;h<l.length;h++){const u=l[h],f=i.get(u.type);if(f)for(const d of f)d(u.payload,u)}}finally{h+1<l.length&&(s=l.slice(h+1).concat(s))}return l},drain(){const l=s;return s=[],l},clear(){s=[],o=0,a=0}};return c}function Yu(n){const{initial:t,transitions:e,onEnter:i,onExit:s}=n;let r=t,o=null,a=0,c=0,l=!1;const h=[],u=d=>{const g=e[r];return g&&Object.prototype.hasOwnProperty.call(g,d)?g[d]:void 0},f=d=>{const g=u(d);if(g===void 0)return c++,!1;const x=r;return s?.(x,g,d),o=x,r=g,a=0,i?.(g,x,d),!0};return{get state(){return r},get previous(){return o},get timeInState(){return a},get rejected(){return c},can:d=>u(d)!==void 0,send(d){if(l)return h.push(d),!1;l=!0;try{const g=f(d);for(let x=0;x<h.length;x++){if(x>=1024)throw new RangeError("state machine hooks sent more than 1024 chained events");f(h[x])}return g}finally{l=!1,h.length=0}},tick(){a++},reset(d=t,g=0){r=d,o=null,a=Math.max(0,Math.trunc(g)||0)}}}const Ko={x:0,z:0},Jo={x:0,y:0};function $u(n,t,e){for(let i=0;i<2;i++){let s=!1;for(const o of n.boxes)Math.abs(t.x-o.x)>o.hx+o.hz+e||Math.abs(t.z-o.z)>o.hx+o.hz+e||R_(t.x,t.z,e,o,Ko)&&(t.x=Ko.x,t.z=Ko.z,s=!0);for(const o of n.circles)Math.abs(t.x-o.x)>o.r+e||Math.abs(t.z-o.z)>o.r+e||A_(t.x,t.z,e,o.x,o.z,o.r,Jo)&&(t.x=Jo.x,t.z=Jo.y,s=!0);const r=n.half-e;if(t.x>r?(t.x=r,s=!0):t.x<-r&&(t.x=-r,s=!0),t.z>r?(t.z=r,s=!0):t.z<-r&&(t.z=-r,s=!0),!s)break}}const _s=(n=0,t=0)=>({x:n,y:t}),hs=(n,t,e)=>(n.x=t,n.y=e,n);function I_(n,t){const e=Math.hypot(n.x,n.y);return e>t&&e>0?hs(n,n.x/e*t,n.y/e*t):n}function Qo(n,t,e,i=_s(),s=0){const r=t.x-n.x,o=t.y-n.y,a=Math.max(s,Math.hypot(r,o));return a>0?hs(i,r/a*e-n.vx,o/a*e-n.vy):hs(i,-n.vx,-n.vy)}function U_(n,t,e,i,s=_s()){const r=t.x-n.x,o=t.y-n.y,a=Math.hypot(r,o);if(a===0)return hs(s,-n.vx,-n.vy);const c=a<i?e*(a/i):e;return hs(s,r/a*c-n.vx,o/a*c-n.vy)}function ta(n,t,e=_s()){let i=0,s=0;for(const[r,o]of n)i+=r.x*o,s+=r.y*o;return I_(hs(e,i,s),t)}function N_(n,t,e,i){n.vx+=t.x*i,n.vy+=t.y*i;const s=Math.hypot(n.vx,n.vy);return s>e&&s>0&&(n.vx=n.vx/s*e,n.vy=n.vy/s*e),n.x+=n.vx*i,n.y+=n.vy*i,n}const Ee=oe.zombie,F_=so(Re,Ee.noticeSeconds*1e3),O_=so(Re,Ee.forgetSeconds*1e3),z_=so(Re,Ee.scentSeconds*1e3),Eh=3.5;function B_(n,t,e){const i=Math.atan2(e.x-n,e.z-t);return{agent:{x:n,y:t,vx:0,vy:0},prevX:n,prevZ:t,facing:i,prevFacing:i,fsm:Yu({initial:"hunt",transitions:{hunt:{spot:"notice"},notice:{charge:"chase"},chase:{forget:"hunt"}}}),sees:!1,lostTicks:0,scentTicks:0,lkp:{...e},path:[],pathIndex:0,pathGoal:null,repathTicks:0,paused:!1,speed:0}}function k_(n,t,e){n.agent.x=n.prevX=t,n.agent.y=n.prevZ=e,n.agent.vx=n.agent.vy=0,n.path=[],n.pathGoal=null,n.repathTicks=0}function H_(n,t,e){n.lkp.x=t,n.lkp.z=e,n.scentTicks=0,n.repathTicks=Ee.repathEveryTicks}const G_=n=>({hunt:Ee.huntSpeed+Ee.perLantern*n,chase:Ee.chaseSpeed+Ee.perLantern*n});function V_(n,t,e){const i=t.half,s=t.nav,r=Mi(s,Ae(i,n.agent.x,n.agent.y)),o=Mi(s,Ae(i,e.x,e.z),10);if(n.pathGoal={x:e.x,z:e.z},n.pathIndex=0,n.repathTicks=0,!r||!o){n.path=[e];return}const a=ku(s,r,o,{maxExpansions:Ee.maxExpansions});if(!a){n.path=[e];return}const c=Hv(s,a.cells).map(l=>$r(i,l));c.shift(),c.push({x:e.x,z:e.z}),n.path=c}const ui=_s(),fi=_s(),W_=_s(),Is={x:0,z:0};function X_(n,t,e){const i=n.agent,{layout:s,player:r}=t,o=s.half;if(n.prevX=i.x,n.prevZ=i.y,n.prevFacing=n.facing,n.paused)return i.vx=i.vy=0,n.speed=0,null;n.fsm.tick();let a=null;const c=Math.hypot(r.x-i.x,r.z-i.y);if(t.tick%Ee.sightEveryTicks===0||c<Eh){const x=n.fsm.state,m=x==="hunt"?Ee.sightEnter:Ee.sightExit;n.sees=c<Eh||c<m&&js(s.sight,Ae(o,i.x,i.y),Ae(o,r.x,r.z))}n.sees?(n.lkp.x=r.x,n.lkp.z=r.z,n.lostTicks=0):n.lostTicks++;const l=n.fsm.state;if(l==="hunt"&&n.sees?(n.fsm.send("spot"),a="zombieAlert"):l==="notice"&&n.fsm.timeInState>=F_?n.fsm.send("charge"):l==="chase"&&n.lostTicks>O_&&(n.fsm.send("forget"),n.scentTicks=0,a="zombieLost"),n.fsm.state==="hunt"){n.scentTicks++;const x=Math.hypot(n.lkp.x-i.x,n.lkp.z-i.y)<1.5;(n.scentTicks>=z_||x&&n.scentTicks>=60)&&(n.lkp.x=r.x,n.lkp.z=r.z,n.scentTicks=0,n.repathTicks=Ee.repathEveryTicks)}const h=G_(t.lit),u=n.fsm.state;if(u==="notice")ta([[Qo(i,i,0,W_),8]],Ee.accel*1.5,ui),n.facing+=Qn(Math.atan2(r.x-i.x,r.z-i.y)-n.facing)*Ke(e,.08);else{const x=u==="chase"?h.chase:h.hunt,m=u==="chase"&&n.sees?r:n.lkp;if(u==="chase"&&n.sees&&js(s.nav,Ae(o,i.x,i.y),Ae(o,r.x,r.z))){const M=Math.min(.4,c/Math.max(x,.1));fi.x=r.x+r.vx*M,fi.y=r.z+r.vz*M,ta([[Qo(i,fi,x),6]],Ee.accel,ui),n.path=[],n.pathGoal=null}else{n.repathTicks++;const M=n.pathGoal?Math.hypot(n.pathGoal.x-m.x,n.pathGoal.z-m.z):1/0;for((n.path.length===0||n.repathTicks>=Ee.repathEveryTicks||M>2)&&V_(n,s,m);n.pathIndex<n.path.length-1;){const R=n.path[n.pathIndex];if(Math.hypot(R.x-i.x,R.z-i.y)>.6)break;n.pathIndex++}const _=n.path[n.pathIndex]??m,v=n.pathIndex>=n.path.length-1;fi.x=_.x,fi.y=_.z,v&&u==="hunt"?U_(i,fi,x,1.5,ui):Qo(i,fi,x,ui),ta([[ui,6]],Ee.accel,ui)}}const f=i.x,d=i.y,g=u==="chase"?h.chase:h.hunt;return N_(i,ui,g,e),Is.x=i.x,Is.z=i.y,$u(s,Is,Ee.radius),i.x=Is.x,i.y=Is.z,i.vx=(i.x-f)/e,i.vy=(i.y-d)/e,n.speed=Math.hypot(i.vx,i.vy),u!=="notice"&&n.speed>.2&&(n.facing+=Qn(Math.atan2(i.vx,i.vy)-n.facing)*Ke(e,.15)),n.facing=Qn(n.facing),a}const wh=oe.player,q_=so(Re,oe.use.rootSeconds*1e3),Y_=()=>0;class $_{layout;tick=0;player;lit;litCount=0;rootTicks=0;strikeIndex=-1;zombie;events;flow;stepOut={jumped:!1,landed:!1};collide=t=>$u(this.layout,t,wh.radius);constructor(t){this.layout=t,this.events=D_({allowed:Re.events,capacity:256}),this.reset()}get phase(){return this.flow.state}reset(){const t=this.layout,e=t.playerSpawn;this.tick=0,this.player={x:e.x,y:0,z:e.z,vx:0,vy:0,vz:0,facing:e.facing,grounded:!0,coyote:0,buffer:0,prevX:e.x,prevY:0,prevZ:e.z,prevFacing:e.facing,peak:0},this.lit=t.lanterns.map(()=>!1),this.litCount=0,this.rootTicks=0,this.strikeIndex=-1,this.zombie=B_(t.zombieSpawn.x,t.zombieSpawn.z,{x:e.x,z:e.z}),this.flow=Yu({initial:"playing",transitions:{playing:{allLit:"won",caught:"lost"}}}),this.events.clear(),this.events.emit("restart",{seed:t.seed})}nearestUnlit(){let t=-1,e=oe.use.range;return this.layout.lanterns.forEach((i,s)=>{if(this.lit[s])return;const r=Math.hypot(i.x-this.player.x,i.z-this.player.z);r<=e&&(e=r,t=s)}),t}placePlayer(t,e,i){const s=this.player;s.x=s.prevX=t,s.z=s.prevZ=e,s.y=s.prevY=0,s.vx=s.vy=s.vz=0,s.facing=s.prevFacing=i,s.grounded=!0,s.coyote=s.buffer=0,s.peak=0,this.rootTicks=0,this.strikeIndex=-1}placeZombie(t,e){k_(this.zombie,t,e)}setZombiePaused(t){this.zombie.paused=t}step(t){this.tick++,this.events.tick=this.tick;const e=this.player,i=this.flow.state==="playing";e.prevX=e.x,e.prevY=e.y,e.prevZ=e.z,e.prevFacing=e.facing;const s=i&&this.rootTicks===0,r={moveX:s?t.moveX:0,moveY:s?t.moveY:0,jump:s&&t.jump,cameraYaw:t.cameraYaw},o=e.grounded,a=L_(e,r,wh.ground,gh,Y_,this.collide,this.stepOut);if(e.grounded||(e.peak=Math.max(e.peak,e.y)),a.jumped&&this.events.emit("jump",{x:e.x,z:e.z}),a.landed&&!o&&(this.events.emit("land",{x:e.x,z:e.z,fall:e.peak}),e.peak=0),this.rootTicks>0&&--this.rootTicks===0&&(this.strikeIndex=-1),!i){const h=this.zombie;h.prevX=h.agent.x,h.prevZ=h.agent.y,h.prevFacing=h.facing,h.speed=0;return}if(t.use&&this.rootTicks===0){const h=this.nearestUnlit();if(h>=0){const u=this.layout.lanterns[h];this.lit[h]=!0,this.litCount++,this.rootTicks=q_,this.strikeIndex=h,this.events.emit("lanternLit",{index:h,lit:this.litCount,x:u.x,z:u.z}),H_(this.zombie,e.x,e.z)}}const c=X_(this.zombie,{layout:this.layout,tick:this.tick,player:e,lit:this.litCount},gh),l=this.zombie.agent;c&&this.events.emit(c,{x:l.x,z:l.y}),this.litCount>=this.layout.lanterns.length?(this.flow.send("allLit"),this.events.emit("won",{lit:this.litCount})):!this.zombie.paused&&Math.hypot(l.x-e.x,l.y-e.z)<=oe.zombie.catchRadius&&(this.flow.send("caught"),this.events.emit("caught",{x:e.x,z:e.z}))}state(){const t=this.player,e=this.zombie.agent;return{x:t.x,y:t.y,z:t.z,grounded:t.grounded,lanterns:this.litCount,phase:this.flow.state,zombie:[e.x,e.y]}}}const jr=new URLSearchParams(location.search),oo=jr.has("dev"),Ms=Zv(jr.get("seed")),Zu=matchMedia("(pointer: coarse)").matches,Fc=jr.get("quality")==="low"?"low":jr.get("quality")==="high"?"high":Zu?"low":"high",rr=Fc==="low",nc=matchMedia("(prefers-reduced-motion: reduce)").matches;addEventListener("unhandledrejection",n=>{/pointer ?lock/i.test(String(n.reason?.message??n.reason))&&n.preventDefault()});const Xe=r_(Ms),jt=new $_(Xe),ti=Xe.lanterns.length,ea=9*Math.PI/180,Z_=new I(-.8*Math.cos(ea),Math.sin(ea),-.6*Math.cos(ea)).normalize(),pe=bv({sunDirection:Z_,zenith:"#151f3b",horizon:"#9a6a5e",sunColor:"#ff8a40",cloudCover:.75,fog:.012,sunIntensity:1.7,environmentIntensity:.55,exposure:1.2,shadowExtent:32,far:520,fov:62,bloom:{strength:.5,radius:.55,threshold:1.3},vignette:.38,quality:Fc});pe.renderer.info.autoReset=!1;const ju=d_(Ms,rr),ni=T_(Xe,ju,{low:rr});pe.scene.add(ni.root);const rn=Av(),es=Rv();pe.scene.add(rn.root,es.root);const ys=Nv(ju.glow,Ms,Xe.half);pe.scene.add(...ys.points);rr&&ys.setFireflies(30);const qt=Ov(ti);qt.setLanterns(0,ti);const Me=Dv(Ms),ks=$x({seed:Ms,maxOffset:.16,maxAngle:.03,decay:1.6,reducedMotion:nc}),ic=n=>n==="touch"?"Left thumb: move stick · Drag the right side to look · JUMP · USE lights a lantern":n==="gamepad"?"Left stick move · Right stick look · A jump · X light · View restart · Menu pause":"WASD move · Mouse look · Space jump · E light · R restart · P pause · M mute";let En="keyboard";const Js=ov({element:pe.canvas,bindings:Iv,touchLayout:Uv,mouseLook:"lock",onDevice:n=>{En=n,qt.setDevice(n),Ri()}});En=Js.device;qt.setDevice(En);const na=new Ox,j_=(n,t,e)=>(na.set(n,t),na.far=e,na.intersectObjects(ni.occluders,!1)[0]?.distance??null),Ku=()=>Gx(pe.camera,{views:[Su.shoulder],ground:()=>0,occlude:j_});let sc=Ku(),sn=Xe.playerSpawn.facing;const Ju={x:0,y:0},rc={object:rn.root,speed:0,topSpeed:oe.player.ground.jog};let wn=oo,zn=!1,We=0,ao=0,Qs=-1,Kr=!1,Th={x:Xe.playerSpawn.x,z:Xe.playerSpawn.z},Jr=!1,Ah=!1;function Ri(){if(!wn||zn||jt.phase!=="playing"){qt.hint(null);return}const n=document.pointerLockElement===pe.canvas;if(En==="keyboard"&&!n&&!oo){qt.hint("Click to look around · "+ic(En));return}qt.hint(Jr?null:ic(En))}function or(n){zn!==n&&(zn=n,Me.setPaused(n),qt.pause(n,!Me.muted),n&&document.pointerLockElement&&document.exitPointerLock(),Ri())}function co(){if(En==="keyboard"&&!Zu&&document.pointerLockElement!==pe.canvas)try{pe.canvas.requestPointerLock?.()?.catch(()=>{})}catch{}}function Oc(){wn||(wn=!0,qt.title(!1,""),co(),qt.banner("Light the six lanterns",3.5),ao=We,Ri())}function zc(){const n=jt.player;rn.root.position.set(n.x,n.y,n.z),rn.root.rotation.y=n.facing,sc=Ku(),sn=sc.update(1/60,rc,Ju).heading}function tr(){jt.reset(),jt.events.drain();for(let n=0;n<ti;n++)ni.setLit(n,!1,We);ys.clear(),ks.reset(),rn.fall=es.fall=rn.strike=es.reach=0,qt.end(null,"",""),qt.setLanterns(0,ti),qt.setThreat(null),qt.banner("Light the six lanterns",3),Me.restart(),Qs=-1,Kr=!1,ao=We,Jr=!1,or(!1),zc(),Ri()}const Rh=n=>{const t=Math.floor(n/Re.simulation.hz);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},K_=()=>En==="touch"?"Tap Play again":En==="gamepad"?"Press A or View to play again":"Press R or Space to play again";qt.onButton("start",()=>{Me.click(),Oc()});qt.onButton("resume",()=>{Me.click(),or(!1),co()});qt.onButton("restart",()=>{Me.click(),tr(),co()});qt.onButton("again",()=>{Me.click(),tr(),co()});qt.onButton("newVillage",()=>{const n=new URLSearchParams(location.search);n.set("seed",String(Math.floor(Math.random()*1e5))),location.search=n.toString()});qt.onButton("sound",()=>{Me.toggleMute(),qt.pause(!0,!Me.muted)});wn||(qt.title(!0,ic(En)),addEventListener("keydown",n=>{!wn&&n.code!=="Escape"&&n.code!=="KeyM"&&Oc()}));document.addEventListener("pointerlockchange",()=>{const n=document.pointerLockElement===pe.canvas;Ah&&!n&&wn&&jt.phase==="playing"&&!oo&&or(!0),Ah=n,Ri()});oo||Eu(()=>{wn&&jt.phase==="playing"&&or(!0)});function J_(){const n=Js.sample();if(n.pressed.has("mute")&&Me.toggleMute(),!wn){n.device==="gamepad"&&n.pressed.size>0&&Oc();return}if(n.pressed.has("restart")){tr();return}if(jt.phase!=="playing"){if(Kr&&(n.pressed.has("jump")||n.pressed.has("interact"))){tr();return}jt.step({moveX:0,moveY:0,jump:!1,use:!1,cameraYaw:sn});return}n.pressed.has("pause")&&or(!zn),!zn&&jt.step({moveX:n.axes.moveX??0,moveY:n.axes.moveY??0,jump:n.pressed.has("jump"),use:n.pressed.has("interact"),cameraYaw:sn})}function Q_(){for(const n of jt.events.drain())switch(n.type){case"jump":Me.jump();break;case"land":{const t=n.payload.fall;Me.land(Te(t/.6,0,1)),ks.add(.08*t);break}case"lanternLit":{const{index:t,lit:e}=n.payload;ni.setLit(t,!0,We);const i=ni.lanterns[t]?.head;i&&ys.burst(i,rr?24:48),Me.light(),qt.setLanterns(e,ti),qt.flash("rgba(255,170,80,1)",nc?0:.22),qt.banner(e<ti?`Lantern lit · ${ti-e} to go`:"The last lantern burns!",2.2),ao=We;break}case"zombieAlert":{const{x:t,z:e}=n.payload;Me.screech(t,e),ks.add(.22);break}case"zombieLost":qt.banner("You lost it… for now",1.8);break;case"caught":Me.lost(),ks.add(.9),qt.flash("rgba(150,0,0,1)",nc?.15:.4),Qs=We;break;case"won":Me.won(),Qs=We;break}}const oc=yu(120),Qu=kx({performance:Re.performance,targetMs:zx(Re.performance)*1.15,hysteresis:.1,start:rr?1:0,onChange:n=>{const t=n==="high";for(const e of ni.treeMeshes)e.castShadow=t;ys.setFireflies(t?70:30)}});let ia=performance.now();const Us=new I,sa=new I;let ra=0;function tM(n,t){const e=performance.now();oc.push(e-ia),Qu.frame(e-ia),ia=e,We+=t,Q_();const i=jt.player,s=jt.zombie,r=s.agent;rn.root.position.set(i.prevX+(i.x-i.prevX)*n,i.prevY+(i.y-i.prevY)*n,i.prevZ+(i.z-i.prevZ)*n);let o=i.prevFacing+Qn(i.facing-i.prevFacing)*n;const a=jt.strikeIndex>=0?Xe.lanterns[jt.strikeIndex]:void 0;a&&(o=Math.atan2(a.x-i.x,a.z-i.z)),rn.root.rotation.y=o;const c=Math.hypot(i.vx,i.vz);Cv(rn,{speed:c,grounded:i.grounded,vy:i.vy,striking:!!a,lost:jt.phase==="lost",time:We},t);const l=rn.phase;i.grounded&&c>.6&&(ra<.5&&l>=.5||l<ra)&&Me.footstep(Te(c/3.6,.4,1)),ra=l,es.root.position.set(s.prevX+(r.x-s.prevX)*n,0,s.prevZ+(r.y-s.prevZ)*n),es.root.rotation.y=s.prevFacing+Qn(s.facing-s.prevFacing)*n,Pv(es,{speed:s.speed,mode:s.fsm.state,destroyed:jt.phase==="won",time:We},t);const h=Js.takeLook(t);if(rc.speed=c,sn=sc.update(t,rc,wn&&!zn?h:Ju).heading,pe.camera.aspect<1){const p=2*Math.atan(Math.tan(62*Math.PI/360)/pe.camera.aspect)*180/Math.PI;pe.camera.fov=Math.min(100,p),pe.camera.updateProjectionMatrix()}const f=ks.update(t);pe.camera.translateX(f.x),pe.camera.translateY(f.y),pe.camera.rotateZ(f.angle),ni.update(We),ys.update(t,We);const d=jt.phase==="playing"&&wn,g=d&&!zn?jt.nearestUnlit():-1;g>=0&&jt.rootTicks===0?(Us.copy(ni.lanterns[g].head).y+=.35,Us.project(pe.camera),Us.z<1?qt.prompt((Us.x+1)/2*innerWidth,(1-Us.y)/2*innerHeight,Js.prompt("interact"),"Light the lantern"):qt.hidePrompt()):qt.hidePrompt();const x=Math.hypot(r.x-i.x,r.y-i.z),m=s.fsm.state;if(qt.setThreat(d?m!=="hunt"?"sees":x<14?"near":null:null),!Jr&&Math.hypot(i.x-Th.x,i.z-Th.z)>8&&(Jr=!0,Ri()),d&&!zn&&We-ao>25){let p=-1,M=1/0;Xe.lanterns.forEach((v,R)=>{const b=Math.hypot(v.x-i.x,v.z-i.z);!jt.lit[R]&&b<M&&(M=b,p=R)});const _=Xe.lanterns[p];if(_){const v=_.x-i.x,R=_.z-i.z;qt.guide(Math.atan2(v*-Math.cos(sn)+R*Math.sin(sn),v*Math.sin(sn)+R*Math.cos(sn)))}else qt.guide(null)}else qt.guide(null);Qs>=0&&!Kr&&We-Qs>(jt.phase==="won"?1.6:1.2)&&(Kr=!0,document.pointerLockElement&&document.exitPointerLock(),qt.end(jt.phase==="won"?"won":"lost",jt.phase==="won"?`All six lanterns burn. The dead one is ash. Time ${Rh(jt.tick)}.`:`You lit ${jt.litCount} of ${ti} lanterns in ${Rh(jt.tick)}.`,K_())),qt.update(t),Me.update(t,{x:i.x,z:i.z,yaw:sn},{x:r.x,z:r.y,mode:m,active:d&&!zn&&!s.paused},jt.litCount),sa.set(rn.root.position.x+Math.sin(sn)*6,0,rn.root.position.z+Math.cos(sn)*6),pe.renderer.info.reset(),pe.render(t,sa,sa)}zc();await pe.renderer.compileAsync(pe.scene,pe.camera);document.getElementById("loading")?.remove();cv({hz:Re.simulation.hz,maxStepsPerFrame:Re.simulation.maxStepsPerFrame,tick:J_,render:tM});Ri();hv({get state(){return jt.state()},place(n,t,e){jt.placePlayer(Number(n),Number(t),Number(e)||0),zc()},placeZombie(n,t){jt.placeZombie(Number(n),Number(t))},pauseZombie(n){jt.setZombiePaused(!!n)},houses(){return Xe.houses.map(({x:n,z:t,w:e,d:i,rot:s})=>({x:n,z:t,w:e,d:i,rot:s}))},restart:tr,seed:Ms,quality:Fc,input:Js,lanterns(){return Xe.lanterns.map((n,t)=>({x:n.x,z:n.z,lit:jt.lit[t]??!1}))},car(){const n=Xe.car;return{x:n.x,z:n.z,rot:n.rot,length:n.length,width:n.width,height:n.height}},trees(){return Xe.trees.map(n=>({x:n.x,z:n.z,r:n.trunk,height:n.height}))},zombieMode(){return jt.zombie.fsm.state},camera(){const n=pe.camera;return{x:n.position.x,y:n.position.y,z:n.position.z,yaw:sn,fov:n.fov,near:n.near}},audioState(){return Me.state},perf(){const n=pe.renderer.info;return{...oc.stats(),level:Qu.level,drawCalls:n.render.calls,triangles:n.render.triangles,geometries:n.memory.geometries,textures:n.memory.textures,programs:n.programs?.length??0,budget:Yx(Re.performance,{frameMs:oc.quantile(.95),drawCalls:n.render.calls,triangles:n.render.triangles})}}});
